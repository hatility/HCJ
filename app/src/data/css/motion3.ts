// 효과 · 움직임 세부 속성: 글 감싸기 여백, 사진 방향, 가리개 크기 · 합치기 · 읽는 법, auto 크기 잇기, 스크롤에 맞춘 움직임, 화면 전환 묶음, 길 위의 자리와 방향, 축마다 스크롤 이어짐
import type { CssEntry } from '../../types'
import { PIC } from '../stage'

// 무대 아래 작은 안내 글
const HINT = '.hint { margin: 8px 0 0; font-size: 11px; color: #5b6170; }'
// 지원하지 않는 브라우저에서만 보이는 안내 글
const no = (test: string) => `.no { display: none; }\n@supports not (${test}) { .no { display: block; margin: 8px 0 0; font-size: 11px; color: #b3400a; } }`
// 가리개 무대: 점선 칸 안의 풍경 그림. 점선과 그림 사이가 가리개로 가려진 곳이에요
const MASKED = (w: number, h: number, mask = '') => `.frame { display: inline-block; outline: 1px dashed #9aa5e8; background: #f4f5ff; }\n.box { width: ${w}px; height: ${h}px; background: url("${PIC}") center / cover; ${mask}}`
// 구름 모양 가리개 (원래 크기 60 × 40)
const CLOUD = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='40'%3E%3Ccircle cx='18' cy='25' r='13'/%3E%3Ccircle cx='33' cy='17' r='15'/%3E%3Ccircle cx='47' cy='27' r='11'/%3E%3Crect x='18' y='24' width='30' height='14'/%3E%3C/svg%3E\")"
// 옆으로 들고 찍은 사진 (64 × 96 으로 누워 저장돼 있고, EXIF 방향 값 6 이 들어 있어요)
const SIDEWAYS = 'data:image/jpeg;base64,/9j/4QAiRXhpZgAATU0AKgAAAAgAAQESAAMAAAABAAYAAAAAAAD/2wBDAAkGBwgHBgkIBwgKCgkLDRYPDQwMDRsUFRAWIB0iIiAdHx8kKDQsJCYxJx8fLT0tMTU3Ojo6Iys/RD84QzQ5Ojf/2wBDAQoKCg0MDRoPDxo3JR8lNzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzf/wAARCABgAEADASIAAhEBAxEB/8QAGwABAQEBAQADAAAAAAAAAAAAAAYHBAIBAwX/xAAsEAACAgEDAgUDBAMAAAAAAAABAgADBAUGESFBEiIxYdETUXEHMjOxQlLS/8QAGgEAAgMBAQAAAAAAAAAAAAAAAgUAAwQBBv/EACQRAAICAgEDBAMAAAAAAAAAAAABAgMEERIFITETIkFxFGHB/9oADAMBAAIRAxEAPwDS4iJpycynFSdr8lFVM7X7UIiIePk1ZEOdb2gbK5VvUkIifDEKCzEAAckntLwASAOT0Ejtzbl8fjw9NceDjiy5T6+yn7e859zbjbLL4eC3GP6PYPWz2/H9yamG/I37YgtmvxERb1nAuvnGypb0taGWHfCCcZdhERL+jYVuNXJ2dnLXb6K8y6Nkko/B4ssSqtrLWCIo5ZieABITce421AnGwyyYo/cfQ2fn29p2b6tzVtqqLcYbjkBf8mH+0kpryLnvgjC2IiJjOGvxER0GIiJCHNqOFVqGHZjXDyuOh7qexEzHUcK3T8yzGuHmQ9D2YdiJq8kt924ZqpqY85inlfD2XvzM2TWnHl8o4yNiIi4E1+IiOgxET8TcevV6XV9Knh8tx5V7IPufiDKSitsg3Hr1el1fSp4fLceVeyD7n4mfXW2X2tbc5exzyzE9SYutsvta25y9jnlmJ6kzxFltrsf6AbEREqIa/ERHQYkNuTbmTVa+ZjNZko5LOD1dfkS5iV2VqxaZGjIJ9WRfXjVNbc3hVZfbi21TkVvlYCiu9QWatR0s79B2MxXVc27LyGFqtWqEgVnp4fz7zJDEk56fg4o7ZYxOOdNP8YiunI9WWtaGWd038WtT5b768a/psURE9GLhERIQSD/UDZC6qr6npVYXPUc2VDoLx/1/cvInU9EMp1fQcrSrQuRwUY+SxR0b4M5EXwqBzzNdvpqyKmqvrWythwVYciQ+vbXtw+b8APdR1LL6snyIpngRqfKtGi/MvvjxsltfSP/Z'
// 길 무대: offset-path 로 쓰는 길을 점선으로 그려 두고, 그 위에 화살표(.box)를 올려요
const ARC_PATH = 'path("M 20 120 Q 120 -20 220 120")'
const ARC = '<div class="wrap"><svg viewBox="0 0 240 158"><path d="M 20 120 Q 120 -20 220 120"/><text x="20" y="151">처음</text><text x="220" y="151">끝</text></svg><div class="box"></div></div>'
const ARC_CSS = '.wrap { position: relative; width: 240px; height: 158px; margin: 0 auto; background: #eef0ff; }\n.wrap path { fill: none; stroke: #7b88d9; stroke-dasharray: 4 4; }\n.wrap text { font-size: 11px; fill: #5b6170; text-anchor: middle; }\n.box { position: absolute; top: 0; left: 0; width: 28px; height: 20px; background: #3451c6; clip-path: polygon(0 0, 100% 50%, 0 100%, 25% 50%); }'

export default [
  {
    id: 'shape-margin', name: 'shape-margin', ko: '모양과 글 사이 여백', cat: 'effect', lv: 3, kind: 'prop',
    easy: '띄운(float) 요소의 모양을 따라 글이 감싸 흐를 때, 그 모양과 글 사이를 얼마나 띄울지 정해요.',
    pro: 'shape-outside 로 정한 도형을 바깥으로 고르게 넓혀서, 글이 그만큼 더 떨어져 흘러요. 퍼센트는 담는 블록의 너비가 기준이에요. 넓힌 도형도 요소의 바깥 여백 상자(margin box)를 넘지는 못해요. 그래서 margin 이 없으면 모서리 쪽 줄만 조금 물러나고, 도형이 상자에 닿는 가운데 줄은 그대로예요.',
    tips: ['margin 도 함께 줘야 글이 넓힌 만큼 물러나요. float: left 면 margin-right 를, float: right 면 margin-left 를 넉넉히 줘요.', 'shape-outside 가 none 이거나 float 가 아닌 요소에는 아무 일도 없어요.', '네모난 상자와 글 사이를 띄울 때는 margin 만으로 충분해요.'],
    demo: {
      html: '<div class="wrap"><div class="box"></div>강릉은 아침에 해가 나다가 오후부터 구름이 많아져요. 바닷바람이 차니 겉옷을 챙기고, 산책은 따뜻한 낮에 해요. 저녁에는 비 소식도 있으니 우산을 꼭 챙겨요.</div>',
      css: '.wrap { width: 236px; font-size: 12px; line-height: 1.6; text-align: left; }\n.box { float: left; width: 70px; height: 70px; margin: 0 26px 10px 0; border-radius: 50%; background: #ffd65a; }',
      base: 'shape-outside: circle(50%) content-box',
      vals: [['16px', '해 둘레로 16픽셀을 띄우고 감싸요'], ['10%', '글 칸 너비의 10%, 여기서는 23.6픽셀이에요'], ['4px', '조금만 띄워요'], ['0', '해에 바짝 붙어 흘러요 (초깃값)']],
    },
    syntax: '<length-percentage [0,∞]>', init: '0', inh: false, applies: 'float 요소', anim: true,
    see: ['shape-outside', 'float', 'margin', 'fn-basic-shape', 'clip-path'],
    kw: '셰이프 마진 글 감싸기 여백 도형 여백 원형 글 흐르기 띄우기 간격 텍스트 랩',
  },
  {
    id: 'image-orientation', name: 'image-orientation', ko: '사진 방향 정보 따르기', cat: 'effect', lv: 3, kind: 'prop', since: 2020,
    easy: '휴대폰을 옆으로 들고 찍은 사진에는 방향 정보가 함께 적혀 있어요. 그 정보대로 사진을 바로 세워 보여 줄지 정해요.',
    pro: '카메라는 픽셀을 돌리지 않고 EXIF 의 방향 값(Orientation)만 적어 두기도 해요. from-image 는 그 값대로 돌려 그리고, none 은 저장된 픽셀 그대로 그려요. 레이아웃에 쓰는 가로세로도 돌린 뒤의 크기를 따라요. 물려받는 속성이고, 배경 그림에도 적용돼요. CORS 허락 없이 가져온 다른 출처의 그림에는 none 이 듣지 않고 늘 방향 정보를 따라요.',
    tips: ['서버에서 픽셀을 이미 돌려 저장했는데 방향 값이 남아 있으면 두 번 돌아가요. 파일에서 방향 값을 지우는 쪽이 확실해요.', '꾸미려고 돌릴 때는 이 속성 대신 rotate 를 써요.', '문법에는 90deg 같은 각도와 flip 도 남아 있지만, 지금 브라우저는 모두 틀린 값으로 보고 버려요.'],
    demo: {
      html: `<img class="box" src="${SIDEWAYS}" alt=""><p class="hint">방향 정보가 든 JPEG 사진이에요</p>`,
      css: `.box { display: block; height: 120px; margin: 0 auto; outline: 1px dashed #9aa5e8; }\n${HINT}`,
      vals: [['none', '저장된 픽셀 그대로라서 옆으로 누워 있어요'], ['from-image', '방향 정보대로 바로 세워요 (초깃값)']],
    },
    syntax: 'from-image | none | [ <angle> || flip ]', init: 'from-image', inh: true, anim: false,
    see: ['html:img', 'rotate', 'object-fit', 'aspect-ratio', 'image-rendering', 'html:attr-crossorigin'],
    kw: '사진 방향 회전 옆으로 누운 사진 휴대폰 사진 돌아감 엑시프 exif orientation 세로 사진 가로로 나옴',
  },
  {
    id: 'mask-size', name: 'mask-size', ko: '가리개 그림 크기', cat: 'effect', lv: 3, kind: 'prop', since: 2023,
    easy: '가리개 그림을 얼마나 크게 쓸지 정해요. 가리개가 커지면 요소가 보이는 곳도 그만큼 넓어져요.',
    pro: 'background-size 와 같은 값을 써요. 길이나 퍼센트를 하나만 적으면 너비이고, 높이는 그림의 비율을 따라가요. contain 은 가리개 그림이 잘리지 않게, cover 는 빈 곳이 없게 맞춰요. 퍼센트의 기준은 mask-origin 이 정하는 상자인데, 초깃값이 배경과 달리 테두리 상자(border-box)예요. 그라디언트는 원래 크기가 없어서 auto, contain, cover 모두 그 상자를 꽉 채워요.',
    tips: ['가리개는 기본으로 바둑판처럼 되풀이돼요. 하나만 쓰려면 mask-repeat: no-repeat 을 함께 줘요.', 'mask 단축 속성에서는 mask: url(cloud.svg) center / contain no-repeat 처럼 자리 뒤에 빗금을 두고 적어요.', '오래된 크롬과 사파리까지 맞추려면 -webkit-mask-size 도 같이 적어요.'],
    demo: {
      html: '<div class="frame"><div class="box"></div></div><p class="hint">구름 그림(60 × 40)을 가리개로 썼어요</p>',
      css: `${MASKED(200, 100, `mask-image: ${CLOUD}; `)}\n${HINT}`,
      base: 'mask-repeat: no-repeat; mask-position: center',
      vals: [['contain', '잘리지 않는 가장 큰 크기로'], ['cover', '칸을 빈틈없이 덮게. 구름의 위아래가 잘려요'], ['100% 100%', '칸의 너비와 높이에 맞춰 늘여요'], ['40px', '너비 40픽셀. 높이는 비율대로 따라가요'], ['auto', '그림의 원래 크기 (초깃값)']],
    },
    syntax: '[ [ <length-percentage [0,∞]> | auto ]{1,2} | cover | contain ]#', init: 'auto', inh: false, anim: true,
    see: ['mask-image', 'mask', 'background-size', 'mask-composite', 'mask-mode', 'object-fit'],
    kw: '마스크 크기 가리개 크기 마스킹 꽉 채우기 비율 아이콘 모양 자르기 webkit-mask-size contain cover',
  },
  {
    id: 'mask-composite', name: 'mask-composite', ko: '가리개 겹 합치기', cat: 'effect', lv: 3, kind: 'prop', since: 2023,
    easy: '가리개를 여러 겹 쓸 때 겹친 곳을 어떻게 셈할지 정해요. 한 모양에서 다른 모양을 파내거나, 겹친 곳만 남길 수 있어요.',
    pro: '가리개 그림을 쉼표로 여러 개 적으면 먼저 적은 것이 위에 놓여요. 값은 겹마다, 그 겹을 아래 겹들과 어떻게 섞을지 정해요. add 는 모두 합치고, subtract 는 위 모양에서 아래 모양과 겹친 곳을 빼요. intersect 는 겹친 곳만, exclude 는 겹치지 않은 곳만 남겨요. 맨 아래 겹은 섞을 상대가 없어서 마지막 값은 쓰이지 않아요.',
    tips: ['subtract 를 쓸 때는 남길 모양을 먼저, 파낼 모양을 나중에 적어요.', 'padding 을 준 상자에서 content-box 로 자른 가리개와 자르지 않은 가리개를 exclude 로 섞으면 가장자리 띠만 남아요.', '옛 -webkit-mask-composite 는 낱말이 달라요. subtract 는 source-out, exclude 는 xor 로 적어요.'],
    demo: {
      html: '<div class="frame"><div class="box"></div></div><p class="hint">왼쪽 동그라미를 먼저, 오른쪽을 나중에 적었어요</p>',
      css: `${MASKED(200, 110)}\n${HINT}`,
      base: 'mask-image: radial-gradient(circle 46px at 36% 50%, black 98%, transparent), radial-gradient(circle 46px at 64% 50%, black 98%, transparent)',
      vals: [['subtract', '왼쪽 동그라미에서 겹친 곳을 파내요. 초승달이 돼요'], ['intersect', '두 동그라미가 겹친 곳만 남겨요'], ['exclude', '겹친 곳만 비우고 나머지를 남겨요'], ['add', '두 동그라미를 모두 보여 줘요 (초깃값)']],
    },
    syntax: '[ add | subtract | intersect | exclude ]#', init: 'add', inh: false, anim: false,
    see: ['mask-image', 'mask', 'mask-mode', 'mask-size', 'clip-path', 'fn-radial-gradient'],
    kw: '마스크 합성 가리개 겹치기 빼기 교집합 합집합 구멍 뚫기 초승달 그라디언트 테두리 webkit-mask-composite xor source-out',
  },
  {
    id: 'mask-mode', name: 'mask-mode', ko: '가리개 읽는 기준', cat: 'effect', lv: 3, kind: 'prop',
    easy: '가리개 그림을 투명도로 읽을지 밝기로 읽을지 정해요. 흑백으로 그린 그림을 가리개로 쓰려면 밝기로 읽게 해요.',
    pro: 'alpha 는 투명도만 봐서, 색이 무엇이든 불투명한 곳이 보여요. luminance 는 밝기에 투명도를 곱해서 봐요. 흰 곳은 보이고 검은 곳은 가려지고, 회색은 밝은 만큼 비쳐요. 초깃값 match-source 는 그림과 그라디언트를 alpha 로 읽어요. url(#id) 로 SVG mask 요소를 가리키면 그 요소의 mask-type 을 따라요. 겹마다 쉼표로 다르게 줄 수 있어요.',
    tips: ['흰 바탕에 검은 무늬를 그린 그림은 투명한 곳이 없어서, alpha 로 읽으면 아무것도 가려지지 않아요. luminance 를 줘요.', 'mask-type 은 SVG mask 요소에, mask-mode 는 가려지는 요소에 줘요. mask-mode 에 alpha 나 luminance 를 적으면 그쪽이 앞서요.', '사파리는 HTML 요소에서 SVG mask 요소를 url(#id) 로 쓰면 밝기 대신 투명도로 읽어요. 이때 luminance 를 주면 요소가 통째로 사라져요.'],
    demo: {
      html: '<div class="frame"><div class="box"></div></div><div class="key"><span>흰색</span><span>회색</span><span>검정</span></div><p class="hint">위 그림에 이 세 색을 가리개로 씌웠어요</p>',
      css: `${MASKED(210, 90)}\n.key { display: flex; width: 210px; margin: 8px auto 0; font-size: 11px; outline: 1px solid #c5cad6; }\n.key span { flex: 1; }\n.key span:nth-child(1) { background: white; color: black; }\n.key span:nth-child(2) { background: gray; color: black; }\n.key span:nth-child(3) { background: black; color: white; }\n${HINT}`,
      base: 'mask-image: linear-gradient(90deg, white 33.3%, gray 33.3% 66.6%, black 66.6%)',
      vals: [['luminance', '밝기를 봐요. 흰 쪽은 다 보이고, 회색은 반쯤, 검정은 안 보여요'], ['alpha', '투명도를 봐요. 세 색 모두 불투명해서 다 보여요'], ['match-source', '그림과 그라디언트는 alpha 로 읽어요 (초깃값)']],
    },
    syntax: '[ alpha | luminance | match-source ]#', init: 'match-source', inh: false, anim: false,
    see: ['mask-type', 'mask-image', 'mask', 'mask-composite', 'mask-size', 'fn-linear-gradient'],
    kw: '마스크 모드 밝기 마스크 투명도 알파 루미넌스 흑백 마스크 가리개 기준',
  },
  {
    id: 'interpolate-size', name: 'interpolate-size', ko: 'auto 크기로 부드럽게', cat: 'motion', lv: 3, kind: 'prop',
    easy: '높이를 0 에서 auto 로 바꿀 때처럼, 숫자와 auto 같은 낱말 사이의 크기 변화도 부드럽게 이어지게 해요. 접었다 펴는 칸에 써요.',
    pro: 'transition 은 크기를 숫자끼리만 이을 수 있어서, height 를 0 에서 auto 로 바꾸면 단번에 열려요. allow-keywords 를 주면 길이와 auto, min-content, max-content, fit-content 사이의 중간 크기를 셈해요. 낱말에서 낱말로 바꿀 때는 이어지지 않아요. 물려받는 속성이라 :root 에 한 번 적으면 페이지 전체에 적용돼요. height: calc-size(auto, size) 처럼 적어 그 속성 하나만 이어지게 할 수도 있는데, 이것도 크롬과 엣지에서만 돼요.',
    tips: ['아직 크롬과 엣지(129 부터)에서만 돼요. 사파리와 파이어폭스는 이 속성을 몰라서, 움직임 없이 예전처럼 단번에 열려요.', '모르는 브라우저에서도 열고 닫는 것은 그대로 돼요. 그래서 :root { interpolate-size: allow-keywords; } 를 미리 적어 두어도 괜찮아요.', '움직임을 줄이고 싶은 사용자를 위해 prefers-reduced-motion 에서는 transition 을 꺼요.'],
    demo: {
      html: `<div class="wrap"><div class="box" tabindex="0"><b>제주 날씨 펼치기</b><div class="panel"><p>아침: 맑음, 14도</p><p>낮: 구름, 18도</p><p>저녁: 비, 12도</p></div></div></div><p class="no">이 브라우저는 아직 이 속성을 몰라서, 어느 값이든 단번에 열려요.</p>`,
      css: `.wrap { width: 210px; height: 124px; margin: 0 auto; outline: 1px dashed #9aa5e8; background: #f4f5ff; text-align: left; }\n.box { padding: 10px 14px; background: #dbe1ff; color: #16205e; cursor: pointer; }\n.panel { height: 0; overflow: hidden; font-size: 13px; transition: height 0.6s ease; }\n.box:hover .panel, .box:focus .panel { height: auto; }\n.panel p { margin: 6px 0 0; }\n${no('interpolate-size: allow-keywords')}`,
      hover: true,
      vals: [['allow-keywords', '0 에서 auto 까지 부드럽게 펼쳐져요'], ['numeric-only', '중간 크기를 셈하지 않고 단번에 열려요 (초깃값)']],
    },
    syntax: 'numeric-only | allow-keywords', init: 'numeric-only', inh: true, anim: false,
    see: ['transition', 'height', 'details-content', 'transition-behavior', 'val-auto', 'mq-prefers-reduced-motion', 'allow-keywords'],
    kw: '높이 auto 트랜지션 애니메이션 아코디언 접기 펼치기 부드럽게 열기 height auto calc-size 크기 보간',
  },
  {
    id: 'animation-range', name: 'animation-range', ko: '움직임이 걸리는 구간', cat: 'motion', lv: 3, kind: 'prop', since: 2026,
    easy: '스크롤에 맞춘 움직임을 어디에서 시작하고 어디에서 끝낼지 정해요. 요소가 화면에 들어오는 동안만 움직이게 할 때 많이 써요.',
    pro: '구간 이름은 요소가 스크롤 상자를 지나는 때를 가리켜요. cover 는 끝에 닿을 때부터 다 나갈 때까지, contain 은 다 들어와 있는 동안이에요. entry 는 들어오는 동안, exit 는 나가는 동안이에요. 이름 뒤에 퍼센트를 붙이면 그 구간 안의 자리를 짚어요. 하나만 적으면 그 구간 전체이고, 둘을 적으면 시작과 끝이에요. 이런 이름은 view() 처럼 요소가 지나는 정도를 따라갈 때 쓰고, scroll() 에는 20% 80% 처럼 적어요. 초깃값 normal 은 처음부터 끝까지 전체예요.',
    tips: ['animation 단축 속성이 이 값을 normal 로 되돌리니, animation 보다 뒤에 적어요.', 'animation-fill-mode: both 를 같이 줘야 구간 앞에서는 처음 모습, 뒤에서는 끝 모습으로 있어요.', '@keyframes 안에 entry 0% 처럼 구간을 바로 적을 수도 있어요.'],
    demo: {
      html: `<div class="wrap">${['서울', '부산', '제주', '강릉', '전주', '여수', '속초'].map((c) => `<div class="box">${c}</div>`).join('')}</div><p class="hint">상자를 굴려 보세요. 파랗게 찬 만큼이 움직임의 진행이에요</p><p class="no">이 브라우저는 스크롤에 맞춘 움직임을 몰라서, 카드가 1초 만에 차요.</p>`,
      css: `.wrap { width: 230px; height: 164px; overflow: auto; margin: 0 auto; padding: 0 12px; outline: 1px dashed #9aa5e8; background: #f4f5ff; }\n.box { margin: 10px 0; padding: 6px 12px; border: 1px solid #9aa5e8; background: linear-gradient(#a9b8ff 0 0) no-repeat white; background-size: 0% 100%; color: #16205e; text-align: left; }\n@keyframes d-fill { from { background-size: 0% 100%; } to { background-size: 100% 100%; } }\n${HINT}\n${no('animation-timeline: view()')}`,
      base: 'animation: d-fill 1s linear both; animation-timeline: view()',
      vals: [['entry', '아래 끝에서 들어오는 동안 차요. 다 들어오면 다 차요'], ['exit', '위 끝으로 나가는 동안 차요'], ['contain', '다 들어온 때부터 나가기 시작할 때까지 차요'], ['entry 100% cover 50%', '다 들어온 때부터 가운데에 올 때까지 차요'], ['normal', '아래 끝에 닿을 때부터 위로 다 나갈 때까지 차요 (초깃값)']],
    },
    syntax: "[ <'animation-range-start'> <'animation-range-end'>? ]#", init: 'normal', inh: false, anim: false,
    parts: ['animation-range-start', 'animation-range-end'],
    see: ['animation-timeline', 'view-timeline', 'fn-scroll-view', 'animation-fill-mode', 'idea-scroll-driven', 'mq-prefers-reduced-motion'],
    kw: '스크롤 애니메이션 구간 시작 끝 entry exit cover contain 나타나기 들어올 때 나갈 때 animation-range-start animation-range-end entry-crossing exit-crossing',
  },
  {
    id: 'scroll-timeline', name: 'scroll-timeline', ko: '스크롤 양에 이름 붙이기', cat: 'motion', lv: 3, kind: 'prop', since: 2026,
    easy: '스크롤 상자에 이름을 붙여요. 다른 요소의 움직임이 그 이름을 따라, 상자를 굴린 만큼 나아가게 할 수 있어요.',
    pro: '이름은 --trip 처럼 대시 두 개로 시작하고, 그 뒤에 어느 축을 셈할지 적어요. 축은 block(초깃값), inline, x, y 예요. 움직일 요소에 animation-timeline: --trip 을 주면 처음 자리가 0%, 끝까지 굴린 자리가 100% 가 돼요. 그 축으로 굴릴 것이 없으면 타임라인이 쉬어서 움직임이 걸리지 않아요. scroll-timeline-name 과 scroll-timeline-axis 를 묶은 단축 속성이고, 쉼표로 이름을 여럿 붙일 수 있어요.',
    tips: ['움직일 요소가 상자 밖에 있으면, 둘을 함께 감싼 요소에 timeline-scope: --trip 을 줘요.', '가장 가까운 스크롤 상자를 따라가기만 하면 되면, 이름 없이 animation-timeline: scroll() 로 충분해요.', '페이지 전체를 내린 정도를 쓰려면 :root 에 scroll-timeline 을 주거나 scroll(root) 를 써요.'],
    demo: {
      html: '<div class="box"><div class="map"><div class="bar"><i></i></div><b class="a">서울</b><b class="b">강릉</b><b class="c">대전</b><b class="d">전주</b><b class="e">부산</b><b class="f">제주</b></div></div><p class="hint">지도를 굴려 보세요. Shift 를 누르고 굴리면 옆으로 가요</p><p class="no">이 브라우저는 스크롤에 맞춘 움직임을 몰라서, 막대가 1초 만에 차요.</p>',
      css: `.box { width: 230px; height: 150px; overflow: auto; overscroll-behavior-x: contain; margin: 0 auto; outline: 1px dashed #9aa5e8; text-align: left; }\n.map { position: relative; width: 440px; height: 320px; background: linear-gradient(#cfd8ff 1px, transparent 1px) 0 0 / 40px 40px, linear-gradient(90deg, #cfd8ff 1px, transparent 1px) 0 0 / 40px 40px, #f4f5ff; }\n.map b { position: absolute; padding: 3px 10px; background: #dbe1ff; color: #16205e; font-size: 13px; }\n.a { left: 50px; top: 40px; }\n.b { left: 290px; top: 34px; }\n.c { left: 150px; top: 104px; }\n.d { left: 70px; top: 168px; }\n.e { left: 320px; top: 206px; }\n.f { left: 40px; top: 274px; }\n.bar { position: sticky; z-index: 1; top: 8px; left: 8px; width: 196px; height: 10px; border-radius: 5px; overflow: clip; background: white; outline: 1px solid #3451c6; }\n.bar i { display: block; height: 100%; background: #3451c6; transform-origin: left; scale: 0 1; animation: d-bar 1s linear both; animation-timeline: --trip; }\n@keyframes d-bar { to { scale: 1 1; } }\n${HINT}\n${no('scroll-timeline: --trip')}`,
      vals: [['--trip', '지도를 아래로 굴린 만큼 막대가 차요'], ['--trip x', '옆으로 굴린 만큼 차요. 아래로 굴리면 그대로예요'], ['none', '이름이 없어 막대가 따라갈 것이 없어요 (초깃값)']],
    },
    syntax: "[ <'scroll-timeline-name'> <'scroll-timeline-axis'>? ]#", init: 'none block', inh: false, applies: '스크롤 상자', anim: false,
    parts: ['scroll-timeline-name', 'scroll-timeline-axis'],
    see: ['animation-timeline', 'view-timeline', 'timeline-scope', 'animation-range', 'fn-scroll-view', 'idea-scroll-driven'],
    kw: '스크롤 타임라인 스크롤 애니메이션 읽기 진행 막대 진행률 가로 스크롤 연동 scroll-timeline-name scroll-timeline-axis',
  },
  {
    id: 'view-timeline', name: 'view-timeline', ko: '지나는 정도에 이름 붙이기', cat: 'motion', lv: 3, kind: 'prop', since: 2026,
    easy: '요소가 스크롤 상자를 지나는 정도에 이름을 붙여요. 그 안에 든 다른 요소가 이 이름을 따라 움직일 수 있어요.',
    pro: '요소가 상자 끝에 닿을 때가 0%, 반대쪽으로 다 나갔을 때가 100% 예요. view() 는 자기 자신이 지나는 정도만 따라가지만, 이름을 붙이면 안의 요소도 animation-timeline 으로 따라가요. 이름 뒤에는 축과 여백(inset)을 적을 수 있어요. 여백은 상자의 양쪽 끝을 그만큼 안으로 당겨 셈하고, 둘을 적으면 앞쪽 끝과 뒤쪽 끝 차례예요. view-timeline-name, view-timeline-axis, view-timeline-inset 을 묶은 단축 속성이에요.',
    tips: ['요소 자신만 움직이면 이름 없이 animation-timeline: view() 로 충분해요.', '카드마다 같은 이름을 붙여도 괜찮아요. 안의 요소는 저를 감싼 카드의 이름을 따라가요.', '이름을 붙인 요소 밖의 요소가 따라가려면, 둘을 함께 감싼 요소에 timeline-scope 를 줘요.'],
    demo: {
      html: `<div class="wrap">${['강릉', '제주', '부산'].map((c) => `<div class="box"><i></i><b>${c}</b></div>`).join('')}</div><p class="hint">상자를 굴려 해가 뜨는 때를 견줘 보세요</p><p class="no">이 브라우저는 스크롤에 맞춘 움직임을 몰라서, 해가 1초 만에 떠요.</p>`,
      css: `.wrap { width: 210px; height: 164px; overflow: auto; margin: 0 auto; padding: 0 12px; outline: 1px dashed #9aa5e8; background: #f4f5ff; }\n.box { position: relative; height: 84px; margin: 40px 0; overflow: clip; background: #bfd7ff; }\n.box i { position: absolute; left: calc(50% - 16px); bottom: 24px; width: 32px; height: 32px; border-radius: 50%; background: #ffc400; translate: 0 32px; animation: d-rise 1s linear both; animation-timeline: --city; }\n.box b { position: absolute; inset: auto 0 0; height: 24px; background: #4f7a5a; color: white; font-size: 13px; line-height: 24px; }\n@keyframes d-rise { to { translate: 0 -24px; } }\n${HINT}\n${no('view-timeline: --city')}`,
      vals: [['--city', '카드가 아래 끝에 닿을 때부터 위로 다 나갈 때까지 해가 떠요'], ['--city block 60px', '위아래 끝을 60픽셀씩 당겨 셈해요. 늦게 뜨고 일찍 다 떠요'], ['--city block 0px 82px', '아래 끝만 82픽셀 당겨요. 카드가 상자 가운데에 닿아야 뜨기 시작해요'], ['none', '이름이 없어 해가 뜨지 않아요 (초깃값)']],
    },
    syntax: "[ <'view-timeline-name'> [ <'view-timeline-axis'> || <'view-timeline-inset'> ]? ]#", init: 'none block auto', inh: false, anim: false,
    parts: ['view-timeline-name', 'view-timeline-axis', 'view-timeline-inset'],
    see: ['animation-range', 'animation-timeline', 'fn-scroll-view', 'timeline-scope', 'scroll-timeline', 'idea-scroll-driven'],
    kw: '뷰 타임라인 보이는 만큼 화면에 들어올 때 스크롤 애니메이션 시차 패럴랙스 view-timeline-name view-timeline-axis view-timeline-inset 여백',
  },
  {
    id: 'timeline-scope', name: 'timeline-scope', ko: '타임라인 이름의 범위', cat: 'motion', lv: 3, kind: 'prop', since: 2026,
    easy: '스크롤에 붙인 이름을 어느 요소 안에서 함께 쓸지 정해요. 목록 밖에 있는 진행 막대가 그 목록을 따라가게 할 때 써요.',
    pro: '--list 를 적으면 이 요소와 그 안의 요소들이 그 이름을 함께 써요. 안쪽 상자가 scroll-timeline 이나 view-timeline 으로 그 이름을 붙이면, 상자의 형제도 그 이름을 따라갈 수 있어요. 크롬은 이 속성이 없으면 이름을 붙인 요소와 그 자손에서만 찾고, 사파리와 파이어폭스는 문서 전체에서 찾아요. 그래서 어디서나 같게 보이려면 꼭 적어 줘요. 범위 안에 그 이름이 없으면 움직임이 걸리지 않아요. 이름이 둘이면 크롬은 걸지 않고, 사파리와 파이어폭스는 뒤의 것을 따라가요.',
    tips: ['목록과 막대를 함께 감싼 요소에 줘요. 크롬에서는 목록이나 막대 자신에게 주면 서로를 찾지 못해요.', '같은 이름을 여러 곳에서 되풀이해 쓰려면, 묶음마다 이 속성을 줘서 서로 섞이지 않게 해요.', '모든 이름을 함께 쓰는 all 값은 크롬이 아직 몰라요. 이름을 하나하나 적어요.'],
    demo: {
      html: `<div class="row">${[['도시', ['서울', '부산', '제주', '강릉', '전주', '여수']], ['챙길 것', ['우산', '충전기', '물병', '지도', '모자', '겉옷']]].map(([t, list]) => `<div class="box"><b>${t}</b><div class="bar"><i></i></div><div class="list">${(list as string[]).map((x) => `<p>${x}</p>`).join('')}</div></div>`).join('')}</div><p class="hint">두 목록을 따로 굴려 보세요. 둘 다 이름이 --list 예요</p><p class="no">이 브라우저는 이 속성을 몰라서, 막대가 목록을 따라가지 못해요.</p>`,
      css: `.row { display: flex; justify-content: center; gap: 12px; }\n.box { width: 110px; padding: 8px 10px; background: #dbe1ff; color: #16205e; font-size: 13px; text-align: left; }\n.bar { height: 8px; margin: 6px 0; background: white; }\n.bar i { display: block; height: 100%; background: #3451c6; transform-origin: left; scale: 0 1; animation: d-bar 1s linear both; animation-timeline: --list; }\n.list { height: 92px; overflow: auto; background: white; scroll-timeline: --list; }\n.list p { margin: 0; padding: 5px 8px; }\n@keyframes d-bar { to { scale: 1 1; } }\n${HINT}\n${no('timeline-scope: --list')}`,
      vals: [['--list', '카드마다 자기 목록을 찾아서, 막대 둘이 따로 차요'], ['none', '크롬은 막대가 목록을 찾지 못해 비어 있어요. 사파리와 파이어폭스는 두 막대가 한 목록만 따라가요 (초깃값)']],
    },
    syntax: 'none | all | <dashed-ident>#', init: 'none', inh: false, anim: false,
    see: ['scroll-timeline', 'view-timeline', 'animation-timeline', 'fn-scroll-view', 'anchor-scope', 'idea-scroll-driven'],
    kw: '타임라인 범위 이름 공유 형제 요소 스크롤 진행 막대 밖에 있는 요소 조상 스코프 scope',
  },
  {
    id: 'view-transition-class', name: 'view-transition-class', ko: '화면 전환 묶음 이름', cat: 'motion', lv: 3, kind: 'idea', since: 2025,
    easy: '전환 이름표가 서로 다른 요소들에 같은 묶음 이름을 붙여요. 화면이 바뀔 때의 움직임을 묶음 하나로 한꺼번에 꾸밀 수 있어요.',
    pro: 'view-transition-name 은 요소마다 달라야 해서, 카드가 스무 장이면 움직임 규칙에도 이름 스무 개를 적어야 해요. 같은 묶음 이름을 주면 ::view-transition-group(.card) 하나로 모두 골라요. 묶음 이름만으로는 따로 움직이지 않으니 view-transition-name 도 꼭 함께 줘요. 빈칸으로 띄어 묶음을 여럿 적을 수 있고, 바뀌기 전과 뒤의 값이 다르면 바뀐 뒤의 값을 써요.',
    tips: ['고를 때는 앞에 점을 붙여 ::view-transition-old(.card) 처럼 적어요. HTML 의 class 속성과는 따로인 이름이에요.', '이름표를 하나하나 짓기 번거로우면 view-transition-name: match-element 와 함께 써요.', '움직임 줄이기를 켠 사람에게는 묶음 규칙 하나로 animation 을 꺼 줄 수 있어요.'],
    code: `.card {
  view-transition-class: card;
  margin-bottom: 6px;
  padding: 8px 12px;
  border: 1px solid #9aa5e8;
  background: #dbe1ff;
}

/* 이름표가 seoul, busan, jeju 로 달라도 한 번에 골라요 */
::view-transition-group(.card) {
  animation-duration: 0.8s;
}

@media (prefers-reduced-motion: reduce) {
  ::view-transition-group(.card) {
    animation: none;
  }
}

.list {
  padding: 0;
  list-style: none;
}`,
    html: `<ul class="list">
  <li class="card" style="view-transition-name: seoul">서울 12도</li>
  <li class="card" style="view-transition-name: busan">부산 15도</li>
  <li class="card" style="view-transition-name: jeju">제주 18도</li>
</ul>
<button>차례 뒤집기</button>
<script>
  const list = document.querySelector('.list');
  function flip() {
    list.append(...[...list.children].reverse());
  }
  document.querySelector('button').addEventListener('click', () => {
    // 화면 전환이 없는 브라우저에서는 바로 바꿔요
    if (document.startViewTransition) document.startViewTransition(flip);
    else flip();
  });
</script>`,
    syntax: 'none | <custom-ident>+', init: 'none', inh: false, anim: false,
    see: ['view-transition-name', 'view-transition-pseudo', 'at-view-transition', 'active-view-transition', 'js:view-transition', 'mq-prefers-reduced-motion'],
    kw: '뷰 트랜지션 화면 전환 여러 요소 한꺼번에 묶음 목록 차례 바꾸기 카드 섞기 view transition class startViewTransition',
    mdn: 'Web/CSS/view-transition-class',
  },
  {
    id: 'offset-distance', name: 'offset-distance', ko: '길 위의 자리', cat: 'motion', lv: 3, kind: 'prop', since: 2022,
    easy: '요소가 offset-path 로 정한 길 위에서 어디쯤에 있을지 정해요. 0% 는 길의 처음, 100% 는 길의 끝이에요.',
    pro: '퍼센트는 길 전체의 길이가 기준이에요. 처음과 끝이 떨어진 길에서는 0% 아래나 100% 위로 적어도 양쪽 끝에서 멈춰요. circle() 이나 Z 로 닫은 path() 처럼 끝이 이어진 길에서는 넘친 만큼 다시 돌아서, 125% 는 25% 와 같은 자리예요. 부드럽게 이어지는 값이라 @keyframes 로 0% 에서 100% 까지 바꾸면 길을 따라 움직여요. 길 위에 놓이는 점은 요소의 가운데가 기본이고, offset-anchor 로 바꿔요.',
    tips: ['offset-path 가 none 이면 아무 일도 없어요. 길을 먼저 정해요.', '여러 요소를 둥글게 놓으려면, 모두 같은 circle() 길을 주고 offset-distance 만 다르게 줘요.', '움직임 줄이기를 켠 사람에게는 길을 따라가는 animation 을 끄고 도착한 자리만 보여 줘요.'],
    demo: {
      html: ARC,
      css: ARC_CSS,
      base: `offset-path: ${ARC_PATH}`,
      vals: [['50%', '길의 한가운데예요'], ['25%', '길이로 따져 처음에서 4분의 1 되는 자리예요'], ['90px', '처음에서 길을 따라 90픽셀 나아간 자리예요'], ['150%', '끝이 이어지지 않은 길이라 끝에서 멈춰요'], ['0', '길의 처음이에요 (초깃값)']],
    },
    syntax: '<length-percentage>', init: '0', inh: false, applies: '변형할 수 있는 요소', anim: true,
    see: ['offset-path', 'offset-rotate', 'fn-ray', 'fn-basic-shape', 'at-keyframes', 'mq-prefers-reduced-motion'],
    kw: '모션 패스 경로 위치 길 따라 움직이기 진행 원형 배치 둥글게 놓기 궤도 offset-anchor motion path motion-distance',
  },
  {
    id: 'offset-rotate', name: 'offset-rotate', ko: '길 따라 도는 방향', cat: 'motion', lv: 3, kind: 'prop', since: 2022,
    easy: '길을 따라가는 요소가 길이 굽는 대로 돌지, 정한 각도 그대로 있을지 정해요.',
    pro: 'auto 는 요소의 오른쪽이 길이 나아가는 방향을 보게 돌려요. reverse 는 그 반대쪽을 봐서 auto 180deg 와 같아요. auto 90deg 처럼 각도를 붙이면 길의 방향에서 그만큼 더 돌고, 각도만 적으면 길과 상관없이 그 각도로 있어요. 이 회전은 rotate 나 transform 으로 준 회전에 더해져요. 각도끼리, 또 auto 가 붙은 값끼리는 부드럽게 이어지지만, auto 와 각도 사이는 중간 없이 바뀌어요.',
    tips: ['위쪽을 보게 그린 그림은 auto 90deg 로 적으면 길이 나아가는 쪽을 봐요.', '돌지 않게 하려면 0 이 아니라 0deg 로 적어요. 단위가 없으면 틀린 값이에요.', '사람이나 글자가 든 요소는 길이 꺾일 때 뒤집힐 수 있으니 0deg 로 세워 둬요.'],
    demo: {
      html: ARC,
      css: `${ARC_CSS}\n@keyframes d-fly { from { offset-distance: 0%; } to { offset-distance: 100%; } }`,
      base: `offset-path: ${ARC_PATH}; animation: d-fly 3s ease-in-out infinite alternate`,
      vals: [['auto', '길이 나아가는 쪽을 보며 돌아요 (초깃값)'], ['reverse', '길을 거슬러 뒤쪽을 봐요'], ['auto 90deg', '길의 방향에서 시계 방향으로 90도 더 돌아요'], ['30deg', '길과 상관없이 늘 30도로 있어요'], ['0deg', '돌지 않고 그린 그대로 있어요']],
    },
    syntax: '[ auto | reverse ] || <angle>', init: 'auto', inh: false, applies: '변형할 수 있는 요소', anim: true,
    see: ['offset-path', 'offset-distance', 'rotate', 'fn-ray', 'unit-deg', 'at-keyframes'],
    kw: '모션 패스 회전 방향 길 따라 돌기 비행기 자동차 앞쪽 보기 뒤집힘 돌지 않게 motion path motion-rotation',
  },
  {
    id: 'overscroll-behavior-axis', name: 'overscroll-behavior-x · overscroll-behavior-y', ko: '축마다 스크롤 이어짐', cat: 'ui', lv: 3, kind: 'prop',
    easy: '안쪽 상자를 끝까지 굴린 뒤 바깥이 이어서 구르는 것을, 가로와 세로 가운데 한쪽만 골라 막을 수 있어요.',
    pro: 'overscroll-behavior 는 두 축을 한 번에, -x 는 가로만, -y 는 세로만 정해요. contain 은 바깥으로 넘기지 않고, none 은 끝에서 튕기는 효과까지 없애요. 글 쓰는 방향을 따르는 이름으로 -inline 과 -block 도 있어요. 새로 생긴 chain 은 바깥으로는 넘기고 튕기는 효과만 없애는 값인데, 크롬 150 과 파이어폭스 157 부터 되고 사파리는 아직 몰라요.',
    tips: ['옆으로 넘기는 카드 칸에는 overscroll-behavior-x: contain 을 줘요. 끝에서 더 밀어도 뒤로 가기가 걸리지 않고, 위아래로는 페이지가 그대로 굴러요.', '두 축을 다르게 주려면 overscroll-behavior: contain auto 처럼 가로, 세로 차례로 한 번에 적어도 돼요.', '내용이 넘치지 않아 굴릴 것이 없는 상자에서는 사파리가 이 속성을 무시하고 바깥을 굴려요.'],
    demo: {
      prop: 'overscroll-behavior-x',
      html: '<div class="page"><div class="wide"><span class="n">바깥 상자</span><div class="box"><div class="in"><span class="a">안쪽 상자</span><span class="b">오른쪽 끝</span><span class="c">아래쪽 끝</span></div></div><span class="e">바깥이 옆으로 굴렀어요</span><span class="s">바깥이 아래로 굴렀어요</span></div></div><p class="hint">파란 칸을 오른쪽 끝까지 굴린 뒤 한 번 더 굴려 보세요.<br>Shift 를 누르고 굴리면 옆으로 가요</p>',
      css: `.page { width: 230px; height: 156px; overflow: auto; overscroll-behavior: contain; margin: 0 auto; outline: 1px dashed #9aa5e8; background: #f4f5ff; font-size: 13px; text-align: left; }\n.wide { position: relative; width: 420px; height: 310px; }\n.wide span { position: absolute; }\n.n { left: 24px; top: 8px; }\n.e { left: 242px; top: 66px; }\n.s { left: 24px; top: 190px; }\n.box { position: absolute; left: 24px; top: 34px; width: 176px; height: 96px; overflow: auto; background: #dbe1ff; color: #16205e; }\n.in { position: relative; width: 330px; height: 190px; }\n.a { left: 10px; top: 8px; }\n.b { right: 10px; top: 8px; }\n.c { left: 10px; bottom: 8px; }\n${HINT}`,
      vals: [['contain', '가로 끝에서 더 굴려도 바깥은 가만히 있어요. 세로는 이어져요'], ['none', 'contain 처럼 막고, 가로 끝에서 튕기는 효과도 없어요'], ['auto', '가로 끝에 닿으면 바깥이 이어서 굴러요 (초깃값)']],
    },
    syntax: 'contain | none | auto | chain', init: 'auto', inh: false, applies: '스크롤 상자', anim: false,
    see: ['overscroll-behavior', 'overflow-x', 'scroll-snap-type', 'touch-action', 'writing-mode', 'js:event-scroll'],
    kw: '가로 스크롤 이어짐 막기 뒤로 가기 막기 스와이프 뒤로가기 방지 캐러셀 스크롤 체이닝 바운스 overscroll-behavior-inline overscroll-behavior-block chain',
    mdn: 'Web/CSS/overscroll-behavior-x',
  },
  {
    id: 'idea-scroll-driven', name: '스크롤 기반 애니메이션', ko: '굴린 만큼 나아가는 움직임', cat: 'idea', lv: 3, kind: 'idea', since: 2026,
    easy: '시간이 흐르는 대신 화면을 굴린 만큼 움직임이 나아가게 하는 방법이에요. 내려가면 나타나는 카드나 읽은 만큼 차는 막대를 JS 없이 만들어요.',
    pro: '네 조각을 이어 만들어요. 바뀌는 모습은 @keyframes 에, 그것을 거는 일은 animation 에 적어요. 시간 대신 따라갈 스크롤은 animation-timeline 에, 그중 어느 구간에 걸지는 animation-range 에 적어요. 상자를 굴린 정도를 따라가려면 scroll() 을, 요소가 상자를 지나는 정도를 따라가려면 view() 를 써요. 크롬 115, 사파리 26, 파이어폭스 159 부터 돼요. 모르는 브라우저는 animation 만 알아듣고 열자마자 시간에 맞춰 움직이니, @supports 로 감싸요.',
    tips: ['animation 은 animation-timeline 과 animation-range 를 초깃값으로 되돌려요. 두 속성은 animation 보다 뒤에 적어요.', '숨긴 모습은 @keyframes 의 from 에만 적어요. 그래야 움직임을 끄거나 모르는 브라우저에서도 내용이 다 보여요.', '거꾸로 굴리면 움직임도 되감겨요. 한 번만 나타나게 하려면 JS 의 IntersectionObserver 가 더 맞아요.'],
    code: `@keyframes rise {
  from {
    opacity: 0;
    translate: 0 40px;
  }
}

@supports (animation-timeline: view()) {
  .note { display: none; }
  @media (prefers-reduced-motion: no-preference) {
    .card {
      animation: rise 1s linear both;
      animation-timeline: view();
      animation-range: entry;
    }
  }
}

.trip {
  height: 200px;
  overflow: auto;
}

.card {
  margin: 12px;
  padding: 20px;
  background: #dbe1ff;
}`,
    html: `<p>상자를 아래로 굴리면 카드가 떠오르며 나타나요.</p>
<p class="note">이 브라우저는 스크롤을 따라 움직일 줄 몰라서, 카드가 다 보여요.</p>
<div class="trip">
  <div class="card">1일째: 서울에서 출발</div>
  <div class="card">2일째: 강릉 바다 걷기</div>
  <div class="card">3일째: 부산 야경 보기</div>
  <div class="card">4일째: 제주 오름 오르기</div>
  <div class="card">5일째: 전주에서 쉬기</div>
</div>`,
    see: ['animation-timeline', 'animation-range', 'fn-scroll-view', 'view-timeline', 'mq-prefers-reduced-motion', 'js:intersection-observer'],
    kw: '스크롤 애니메이션 스크롤 구동 스크롤 연동 스크롤 드리븐 scroll-driven animation 나타나는 카드 등장 효과 페이드 인 읽기 진행 막대 패럴랙스 시차',
    mdn: 'Web/CSS/Guides/Scroll-driven_animations',
  },
] satisfies CssEntry[]

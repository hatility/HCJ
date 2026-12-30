// 값 하나씩 · 움직임 · 커서와 누르기 · 이름 색 · 되돌리는 값. name 은 '속성: 값' 이고, 무대의 첫 값이 그 값이에요
import type { CssEntry } from '../../types'
import { PIC } from '../stage'

// 이징: 곡선 하나를 두 가지로 보여 줘요. 왼쪽은 그래프, 오른쪽은 같은 높이로 오르는 공과 시간을 열로 나눠 그은 눈금이에요.
// 파란 공(.box)에만 값이 들어가고, 회색은 견줄 곡선이에요. 마우스를 올리면 그래프 위의 공이 곡선을 따라가요
type Curve = [x1: number, y1: number, x2: number, y2: number]
const curve = (p: Curve, lane: number) => {
  const at = (a: number, b: number, u: number) => 3 * (1 - u) ** 2 * u * a + 3 * (1 - u) * u * u * b + u ** 3
  const [x, y] = [(t: number) => Math.round(16 + 110 * t), (v: number) => Math.round(124 - 100 * v)]
  let ticks = ''
  for (let i = 0; i <= 10; i++) {
    let lo = 0, hi = 1 // 시간이 i/10 이 되는 자리를 반씩 좁혀 찾아요
    for (let n = 0; n < 20; n++) { const u = (lo + hi) / 2; if (at(p[0], p[2], u) < i / 10) lo = u; else hi = u }
    ticks += `M${lane} ${y(at(p[1], p[3], hi))}h20`
  }
  return `<path d="M16 124C${x(p[0])} ${y(p[1])} ${x(p[2])} ${y(p[3])} 126 24${ticks}"/>`
}
const race = (p: Curve, name: string, at = 'x="124" y="117" text-anchor="end"', other: [string, Curve] = ['linear', [0, 0, 1, 1]]) => `<div class="race">
  <svg viewBox="0 0 240 150">
    <path d="M16 24H234M16 124H234M16 24V124"/>
    ${curve(other[1], 202)}
    <g class="this">${curve(p, 162)}</g>
    <text class="name" ${at}>${name}</text>
    <text x="16" y="11">나아간 만큼</text>
    <text x="126" y="146" text-anchor="end">시간</text>
    <text x="172" y="148" text-anchor="middle">이 값</text>
    <text x="212" y="148" text-anchor="middle">${other[0]}</text>
    <text x="192" y="11" text-anchor="middle">촘촘하면 느려요</text>
  </svg>
  <i class="time"><b class="box dot"></b></i>
  <b class="box ball"></b>
  <b class="ball" style="transition-timing-function: ${other[0]}"></b>
</div>`
const RACE_CSS = `.race { position: relative; width: 240px; height: 150px; }
.race path { fill: none; stroke: #b4bbcf; stroke-width: 2; }
.race .this path { stroke: #3451c6; stroke-width: 3; }
.race text { font-size: 11px; fill: #555; }
.race .name { font-size: 13px; font-weight: 700; fill: #3451c6; stroke: #fff; stroke-width: 4; paint-order: stroke; }
.time, .dot, .ball { position: absolute; border-radius: 50%; background: #8b93a7; transition: translate 1.2s linear; }
.time { left: 16px; top: 124px; }
.dot { width: 14px; height: 14px; margin: -7px; }
.ball { left: 201px; top: 113px; width: 22px; height: 22px; }
.box { background: #3451c6; }
.box.ball { left: 161px; }
.race:hover .time { translate: 110px; }
.race:hover .dot, .race:hover .ball { translate: 0 -100px; }`
const UP = 'x="22" y="41"'

// 커서: 목록 그림에는 포인터가 안 나와서 모양을 그려 넣어요. 무대에 마우스를 올리면 그림은 사라지고 진짜 포인터가 보여요
const CURSORS = {
  pointer: 'M12 5v15M16.5 12v8M21 13v7M25.5 15v6M6 17l5 5M11 20h14.5v3q0 6-5 6h-4.5q-3 0-5-4Z',
  grab: 'M10 8l2 11M15 5v13M20 6v12M25 10l-1 9M4 16l6 6M12 19h12v5q0 5-5 5h-4q-3 0-5-5Z',
  grabbing: 'M11 13v5M15.5 12v6M20 12.5v5.5M24.5 14v5M7 18l4 4M11 18h13.5v5q0 6-5 6h-4q-3 0-5-5Z',
  move: 'M16 5v22M5 16h22M16 4l-3 4h6ZM16 28l-3-4h6ZM4 16l4-3v6ZM28 16l-4-3v6Z',
  no: 'M16 4a12 12 0 1 0 0 24a12 12 0 1 0 0-24ZM16 6a10 10 0 1 1 0 20a10 10 0 1 1 0-20ZM9 9l14 14',
  wait: 'M9 4h14M9 28h14M11 5v3q0 4 5 8q5-4 5-8v-3ZM11 27v-3q0-4 5-8q5 4 5 8v3Z',
  progress: 'M5 4v15l4-3 2 6 3-1-2-6h5ZM20 13h9M20 28h9M21 14v1q0 3 3.5 5q3.5-2 3.5-5v-1ZM21 27v-1q0-3 3.5-5q3.5 2 3.5 5v1Z',
  text: 'M11 5h10M16 5v22M11 27h10',
  cross: 'M16 4v24M4 16h24',
  ew: 'M6 16h20M4 16l5-4v8ZM28 16l-5-4v8Z',
  in: 'M13 4a9 9 0 1 0 0 18a9 9 0 1 0 0-18ZM13 6a7 7 0 1 1 0 14a7 7 0 1 1 0-14ZM13 10v6M10 13h6M20 20l8 8',
  out: 'M13 4a9 9 0 1 0 0 18a9 9 0 1 0 0-18ZM13 6a7 7 0 1 1 0 14a7 7 0 1 1 0-14ZM10 13h6M20 20l8 8',
  help: 'M5 5v17l4.5-3.5 2.5 7 3.5-1.5-2.5-6.5h5.5ZM21 8q0-4 4-4t4 4q0 3-4 4v3M25 20v.1',
  arrow: 'M8 4v19l5-4 3 8 4-2-3-7h6Z',
}
const cur = (k: keyof typeof CURSORS, at: string) => `<svg class="cur" viewBox="0 0 32 32" style="${at}"><path d="${CURSORS[k]}"/></svg>`
const CUR_CSS = `.scene { position: relative; text-align: left; }
.cur { position: absolute; width: 44px; fill: #fff; stroke: #fff; stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; filter: drop-shadow(0 0 1px #16205e) drop-shadow(0 0 1px #16205e); pointer-events: none; }
.scene:hover .cur { opacity: 0; }
`
const TAG_CSS = `.tag { position: absolute; padding: 0 8px; border-radius: 99px; background: #16205e; color: #fff; font-size: 12px; }
`

// 이름 색: 색마다 이름표 하나. '*' 는 흰 글자를 얹어야 읽히는 색(흰색과 4.5:1 이상), '|' 는 이름이 둘인 색이에요
const colors = (list: string, { min = 118, more = '' } = {}) => {
  const all = [...list.matchAll(/(\*?)(\w+)(?:\|(\w+))?(#\w+)/g)]
  return {
    html: `<ul>\n${all.map(([, dark, name, twin, hex]) => `  <li class="${name}${dark && ' dark'}">${name}${twin ? ` · ${twin}` : ''}<br>${hex}</li>`).join('\n')}\n</ul>`,
    code: `ul {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(${min}px, 1fr));
  gap: 4px;
  padding: 0;
  list-style: none;
  font-size: 12px;
}
li {
  padding: 4px 8px;
  color: black;${more}
}
${list.includes('*') ? '.dark { color: white; }\n' : ''}${all.map(([, , name]) => `.${name} { background: ${name}; }`).join('\n')}`,
  }
}

export default [
  // ── 빠르기 곡선
  {
    id: 'ease-linear', name: 'transition-timing-function: linear', ko: '한결같은 빠르기', cat: 'motion', lv: 2, kind: 'val',
    easy: '처음부터 끝까지 같은 빠르기로 움직여요. 뱅글뱅글 도는 로딩 표시나 옆으로 흐르는 글자처럼, 쉬지 않고 이어지는 움직임에 써요.',
    pro: 'cubic-bezier(0, 0, 1, 1) 과 같아서 그래프가 곧은 선이에요. 시간이 절반 지나면 딱 절반을 가 있어요. transition 과 animation 의 초깃값은 ease 라서, 한결같이 움직이려면 따로 적어야 해요. 거꾸로 JS 의 animate() 는 안 적으면 linear 예요. 지나갈 점을 적는 linear() 함수는 괄호가 붙은 다른 값이에요.',
    tips: ['도는 그림이 한 바퀴마다 멈칫하면 이 값이 빠진 거예요. animation: spin 1s linear infinite 처럼 적어요.', '창이나 단추가 이렇게 움직이면 기계처럼 딱딱해 보여요. 자리를 옮기는 것에는 ease-out 이 자연스러워요.', '색이나 투명도만 바뀔 때는 이 값도 어색하지 않아요. 움직이는 물건이 없으면 빠르기가 눈에 띄지 않아요.'],
    demo: { html: race([0, 0, 1, 1], 'linear', undefined, ['ease', [0.25, 0.1, 0.25, 1]]), css: RACE_CSS, prop: 'transition-timing-function', hover: true, vals: [['linear', '눈금이 고르고, 공도 한결같이 올라요'], ['ease', '회색 공과 똑같이 움직여요 (초깃값)'], ['ease-in-out', '가운데에서만 빨라서 곧은 선을 벗어나요']] },
    see: ['transition-timing-function', 'ease-ease', 'ease-out', 'fn-linear-easing', 'anim-infinite', 'make-spinner'],
    kw: '리니어 일정한 속도 등속 로딩 회전 멈칫 끊김 이징 없이 기계처럼',
  },
  {
    id: 'ease-ease', name: 'transition-timing-function: ease', ko: '빨리 나갔다 부드럽게 서기', cat: 'motion', lv: 2, kind: 'val',
    easy: '빠르기를 따로 적지 않으면 이 값으로 움직여요. 얼른 나가서 길게 느려지며 멈춰요. 마우스를 올리면 색이 바뀌는 단추처럼 작은 움직임에 무난해요.',
    pro: 'cubic-bezier(0.25, 0.1, 0.25, 1) 과 같아요. 걸리는 시간의 30% 만 지나도 벌써 절반을 넘고, 절반이 지나면 80% 를 가 있어요. 남은 절반은 천천히 멈추는 데 써요. 이름이 비슷한 ease-in-out 은 앞뒤가 똑같은 곡선이고, ease 는 앞이 짧고 뒤가 길어서 더 재빠르게 느껴져요.',
    tips: ['키프레임이 셋 이상이면 구간마다 이 곡선이 새로 걸려요. 중간 자리에서 한 번씩 주춤하면 animation-timing-function: linear 를 적어 봐요.', '사이트에 쓸 곡선을 하나 골라 --ease 같은 변수에 담아 두면, 여기저기의 움직임이 한 벌처럼 맞아요.'],
    demo: { html: race([0.25, 0.1, 0.25, 1], 'ease'), css: RACE_CSS, prop: 'transition-timing-function', hover: true, vals: [['ease', '초반에 앞서 나가고 끝은 느긋해요 (초깃값)'], ['ease-in-out', '출발도 느려서 한가운데에서 회색과 만나요'], ['linear', '회색 공과 나란히 올라요']] },
    see: ['transition-timing-function', 'ease-in-out', 'ease-out', 'ease-linear', 'fn-cubic-bezier', 'animation-timing-function'],
    kw: '이즈 기본값 초깃값 안 적으면 부드러운 전환 처음 이징 주춤 자연스럽게',
  },
  {
    id: 'ease-in', name: 'transition-timing-function: ease-in', ko: '점점 빨라지며 나가기', cat: 'motion', lv: 2, kind: 'val',
    easy: '천천히 출발해서 점점 빨라져요. 창이 닫히거나 알림이 화면 밖으로 나갈 때 쓰면, 스르르 움직이다 휙 사라져요.',
    pro: 'cubic-bezier(0.42, 0, 1, 1) 과 같고, ease-out 을 거꾸로 돌린 곡선이에요. 시간이 절반 지나도 32% 밖에 못 가고, 가장 빠를 때 끝나요. 그래서 화면 안에서 멈추는 것에 쓰면 벽에 부딪힌 듯 뚝 서요. 화면 밖으로 나가거나 투명해지는 것은 멈추는 순간이 안 보여서 괜찮아요.',
    tips: ['누르면 움직이는 단추에는 맞지 않아요. 처음이 느려서, 눌렀는데 반응이 없는 것처럼 느껴져요.', '열 때와 닫을 때를 다르게 할 수 있어요. 열린 모습의 규칙에 ease-out 을, 닫힌 모습의 규칙에 ease-in 을 적어요. 바뀐 뒤의 규칙을 따라가거든요.', '나가는 시간은 들어오는 시간보다 짧게 잡아요. 0.3초에 열었으면 0.2초에 닫는 식이에요.'],
    demo: { html: race([0.42, 0, 1, 1], 'ease-in', UP), css: RACE_CSS, prop: 'transition-timing-function', hover: true, vals: [['ease-in', '느리게 떼고, 가장 빠를 때 닿아요'], ['cubic-bezier(0.55, 0, 1, 0.45)', '더 오래 머물다 확 튀어 나가요'], ['ease-out', '거꾸로예요. 빨리 나가 느리게 닿아요']] },
    see: ['transition-timing-function', 'ease-out', 'ease-in-out', 'fn-cubic-bezier', 'at-starting-style', 'transition'],
    kw: '이즈인 가속 사라질때 닫힐때 나가는 움직임 퇴장 점점 빠르게 이징',
  },
  {
    id: 'ease-out', name: 'transition-timing-function: ease-out', ko: '점점 느려지며 멈추기', cat: 'motion', lv: 2, kind: 'val',
    easy: '빨리 시작해서 점점 느려지며 부드럽게 멈춰요. 새로 나타나는 것에 쓰면 얼른 나와서 살며시 앉는 느낌이 나요.',
    pro: 'cubic-bezier(0, 0, 0.58, 1) 과 같아요. 시간과 나아간 정도를 잇는 곡선이라, 걸리는 시간은 바뀌지 않고 가는 동안의 빠르기만 달라져요. animation-timing-function 에도 같은 값을 써요. 사라지는 것에는 반대인 ease-in 이 잘 어울려요.',
    tips: ['transition: translate 0.3s ease-out 처럼 단축 속성 안에 적는 일이 더 많아요.', '누르자마자 움직임이 보여서 ease-in 보다 빠르게 느껴져요. 단추나 메뉴에는 이 값이 무난해요.'],
    demo: { html: race([0, 0, 0.58, 1], 'ease-out'), css: RACE_CSS, prop: 'transition-timing-function', hover: true, vals: [['ease-out', '빨리 나갔다가 천천히 멈춰요'], ['ease-in', '천천히 나갔다가 빨라져요'], ['linear', '회색 공과 나란히 한결같이 올라요']] },
    see: ['transition-timing-function', 'ease-in', 'ease-in-out', 'ease-back', 'fn-cubic-bezier', 'transition'],
    kw: '이징 감속 부드럽게 나타날때 애니메이션 속도 곡선 이즈아웃 자연스럽게',
  },
  {
    id: 'ease-in-out', name: 'transition-timing-function: ease-in-out', ko: '출발도 멈춤도 부드럽게', cat: 'motion', lv: 2, kind: 'val',
    easy: '천천히 출발해 가운데에서 가장 빠르고, 다시 천천히 멈춰요. 화면 안에서 이쪽에서 저쪽으로 자리를 옮기는 것에 잘 맞아요.',
    pro: 'cubic-bezier(0.42, 0, 0.58, 1) 과 같아요. 앞뒤가 똑같은 곡선이라 시간의 절반에 딱 절반을 가 있고, 거꾸로 돌려도 같은 움직임이에요. 그래서 animation-direction: alternate 로 끝없이 오가는 것에 두루 써요. 버스가 정류장을 떠나 다음 정류장에 서는 움직임을 떠올리면 돼요.',
    tips: ['숨 쉬듯 커졌다 작아지는 단추, 물에 뜬 듯 흔들리는 그림은 이 값에 alternate 와 infinite 를 더하면 돼요.', '0.2초 안팎의 짧은 반응에는 굼떠 보여요. 앞의 느린 구간이 망설이는 것처럼 느껴지거든요.', '먼 거리를 옮길 때는 cubic-bezier(0.83, 0, 0.17, 1) 처럼 가운데가 더 가파른 곡선이 시원해 보여요.'],
    demo: { html: race([0.42, 0, 0.58, 1], 'ease-in-out'), css: RACE_CSS, prop: 'transition-timing-function', hover: true, vals: [['ease-in-out', '눈금이 양 끝은 촘촘하고 가운데는 넓어요'], ['cubic-bezier(0.83, 0, 0.17, 1)', '양 끝은 더 느리고 가운데는 더 빨라요'], ['ease', '출발이 빨라서 처음부터 앞서요']] },
    see: ['transition-timing-function', 'ease-ease', 'ease-in', 'ease-out', 'anim-alternate', 'make-swing'],
    kw: '이즈인아웃 양쪽 부드럽게 왕복 자리 옮기기 천천히 시작 천천히 끝 이징',
  },
  {
    id: 'ease-back', name: 'transition-timing-function: cubic-bezier(0.34, 1.56, 0.64, 1)', ko: '살짝 지나쳤다 돌아오기', cat: 'motion', lv: 3, kind: 'val',
    easy: '닿을 곳을 살짝 지나쳤다가 제자리로 돌아와요. 좋아요 하트를 누르거나 작은 창이 튀어나올 때처럼, 통통 튀는 느낌을 줄 때 써요.',
    pro: '괄호 안은 곡선을 당기는 두 점의 자리예요. 둘째 수가 1 보다 커서 곡선이 도착선 위로 솟고, 10% 쯤 더 갔다가 돌아와요. 첫째와 셋째 수는 시간이라 0 에서 1 까지만 되고, 벗어나면 선언이 통째로 버려져요. 투명도는 1 을 넘을 수 없어서 지나친 만큼 잘려요. 튀는 느낌은 자리나 크기를 바꿀 때 나요.',
    tips: ['너비나 여백에 쓰면 지나친 만큼 옆의 것까지 밀렸다 돌아와요. translate 나 scale 에 써요.', '둘째 수를 1.2 쯤으로 줄이면 티가 거의 안 나고, 2 로 키우면 길이의 4분의 1 을 더 가요.', '끝에서 여러 번 튀는 움직임은 곡선 하나로 못 그려요. linear() 함수에 지나갈 점을 하나씩 적어요.'],
    demo: { html: race([0.34, 1.56, 0.64, 1], '0.34, 1.56, 0.64, 1', 'x="126" y="117" text-anchor="end" style="font-size: 10px"'), css: RACE_CSS, prop: 'transition-timing-function', hover: true, vals: [['cubic-bezier(0.34, 1.56, 0.64, 1)', '도착선을 조금 넘었다가 돌아와요'], ['cubic-bezier(0.34, 2, 0.64, 1)', '더 크게 넘어갔다 와요'], ['cubic-bezier(0.36, 0, 0.66, -0.56)', '뒤로 한 번 물러났다가 튀어 나가요'], ['ease-out', '지나치지 않고 멈춰요']] },
    see: ['fn-cubic-bezier', 'transition-timing-function', 'fn-linear-easing', 'ease-out', 'make-bounce', 'scale'],
    kw: '이즈아웃백 바운스 탄성 스프링 통통 튀는 효과 오버슛 하트 좋아요 쫀득한',
  },

  // ── 되풀이하고 남기기
  {
    id: 'anim-infinite', name: 'animation-iteration-count: infinite', ko: '끝없이 되풀이하기', cat: 'motion', lv: 2, kind: 'val',
    easy: '애니메이션을 멈추지 않고 계속 되풀이해요. 로딩 표시나 반짝이는 별처럼, 언제 끝날지 정해지지 않은 움직임에 써요.',
    pro: '끝나는 때가 없어서 animationend 이벤트는 오지 않고, 한 바퀴마다 animationiteration 이벤트가 와요. 같은 까닭으로 animation-fill-mode: forwards 도 할 일이 없어요. 세우려면 animation-play-state: paused 로 그 자리에 멈춰요. 글 옆에서 저절로 5초 넘게 움직이는 것에는 멈추거나 숨기는 방법을 두라는 것이 웹 접근성 지침(WCAG 2.2.2)이에요.',
    tips: ['한 바퀴마다 툭 튀면 0% 와 100% 의 모습이 다른 거예요. 둘을 같게 맞추거나 alternate 로 오가게 해요.', '다 불러온 뒤에 로딩 그림을 투명하게만 해 두면, 안 보이는 채로 계속 돌아요. display: none 으로 치워요.', '움직임을 줄인 기기에서는 멈춰 있는 모습을 보여 줘요. prefers-reduced-motion 안에서 animation: none 을 주면 돼요.'],
    demo: {
      html: `<div class="space">
  <svg class="globe" viewBox="0 0 60 60">
    <circle cx="30" cy="30" r="30" fill="#7fb2ff"/>
    <path fill="#4f9a62" d="M12 10q14-6 17 2t-8 10t-9 10t-9-6q0-10 9-16ZM34 26q12-5 18 2t-4 14t-12 8t-6-12ZM14 42q8-1 10 5t-4 6t-6-11Z"/>
  </svg>
  <div class="box">
    <svg class="plane" viewBox="0 0 28 28">
      <path fill="#fff" d="M2 9h3l3 4h6L9 2h4l7 11h4q4 0 4 1.5t-4 1.5h-4l-7 11h-4l5-11h-6l-3 4h-3l2-5.5Z"/>
    </svg>
  </div>
</div>`,
      css: `.space { position: relative; width: 236px; height: 150px; border-radius: 12px; background: radial-gradient(circle at 12% 20%, #fff 1.5px, #0000 2px), radial-gradient(circle at 88% 30%, #fff 1.5px, #0000 2px), radial-gradient(circle at 80% 84%, #fff 1.5px, #0000 2px), radial-gradient(circle at 18% 76%, #fff 1.5px, #0000 2px), #16205e; }
.globe { position: absolute; inset: 0; width: 64px; margin: auto; }
.box { position: absolute; inset: 0; width: 112px; height: 112px; margin: auto; border: 2px dashed #7b88d9; border-radius: 50%; animation: d-orbit 2.5s linear forwards; }
.plane { position: absolute; left: 41px; top: -15px; width: 28px; }
@keyframes d-orbit { to { rotate: 360deg; } }`,
      prop: 'animation-iteration-count',
      vals: [['infinite', '쉬지 않고 계속 돌아요'], ['3', '세 바퀴를 돌고 멈춰요'], ['1', '한 바퀴만 돌아요 (초깃값)'], ['0.5', '반 바퀴에서 멈춰요']],
    },
    see: ['animation-iteration-count', 'anim-alternate', 'animation-play-state', 'mq-prefers-reduced-motion', 'make-spinner', 'js:event-animationend'],
    kw: '무한 반복 인피니트 계속 돌기 루프 로딩 스피너 멈추지 않게 끝없이',
  },
  {
    id: 'anim-alternate', name: 'animation-direction: alternate', ko: '갔다가 되돌아오기', cat: 'motion', lv: 2, kind: 'val',
    easy: '갔던 길을 거꾸로 되짚어 돌아와요. 홀수 번째는 앞으로, 짝수 번째는 뒤로 움직여요. 그네나 둥실둥실 뜬 구름을 반쪽 움직임만 적어서 만들 수 있어요.',
    pro: '가는 것과 오는 것을 저마다 한 번으로 세요. animation-duration 이 2초면 갔다 오는 데 4초가 걸리고, 횟수가 1 이면 돌아오지 않아요. 돌아올 때는 빠르기 곡선도 뒤집혀서 같은 자리를 같은 빠르기로 지나요. forwards 와 같이 쓰면 횟수가 짝수일 때 처음 모습, 홀수일 때 끝 모습으로 남아요.',
    tips: ['0% 와 100% 를 똑같이 적고 50% 만 다르게 두었다면, from 과 to 만 남기고 이 값으로 바꿔요. 시간은 절반으로 줄여요.', '양 끝에서 벽에 부딪힌 듯 꺾이면 ease-in-out 을 같이 줘요. 끝에서 살며시 느려졌다 돌아서요.', '색이나 그림자가 은은하게 밝아졌다 어두워지는 것도 이 값으로 만들어요.'],
    demo: {
      html: `<div class="hill">
  <svg viewBox="0 0 240 150">
    <path fill="#8fbf9a" d="M0 150V128L60 132 150 62 186 44 240 78V150Z"/>
    <path fill="#4f7a5a" d="M0 150V138L80 142 168 84 240 120V150Z"/>
    <path fill="none" stroke="#16205e" stroke-width="2" d="M18 92 206 18M18 92V134M206 18V56"/>
    <text x="30" y="30">왕복 케이블카</text>
  </svg>
  <div class="box"></div>
</div>`,
      css: `.hill { position: relative; width: 240px; height: 150px; overflow: hidden; border-radius: 12px; background: #cfe3ff; }
.hill text { font-size: 15px; font-weight: 700; fill: #16205e; }
.box { position: absolute; left: 22px; top: 84px; width: 38px; height: 28px; border: 4px solid #b3400a; border-top-width: 8px; border-radius: 8px; box-sizing: border-box; background: linear-gradient(90deg, #ffe9b0 46%, #b3400a 46% 56%, #ffe9b0 56%); animation: d-ride 2.5s ease-in-out -1s infinite; }
.box::before { content: ''; position: absolute; left: 13px; top: -22px; width: 3px; height: 16px; background: #16205e; }
@keyframes d-ride { from { translate: 0 0; } to { translate: 142px -56px; } }`,
      prop: 'animation-direction',
      vals: [['alternate', '올라갔다가 왔던 길로 내려와요'], ['normal', '다 올라가면 아래로 뚝 끊겨요 (초깃값)'], ['reverse', '내려오기만 되풀이해요'], ['alternate-reverse', '내려오는 것부터 시작해서 오가요']],
    },
    see: ['animation-direction', 'anim-infinite', 'ease-in-out', 'animation-iteration-count', 'make-swing', 'at-keyframes'],
    kw: '왕복 오가기 되돌아오기 얼터네이트 흔들흔들 둥실둥실 그네 숨쉬는 효과 반짝임',
  },
  {
    id: 'anim-forwards', name: 'animation-fill-mode: forwards', ko: '끝난 모습으로 남기', cat: 'motion', lv: 2, kind: 'val', still: 1,
    easy: '애니메이션이 끝난 모습 그대로 남아요. 적지 않으면 끝나자마자 원래 모습으로 돌아가서, 힘껏 찍은 도장이 사라져 버려요.',
    pro: '마지막에 보이던 키프레임의 값을 계속 덧씌워 둬요. 애니메이션의 값은 보통 규칙은 물론 style 속성보다 세서, 끝난 뒤에 그 속성을 바꾸려면 !important 가 있어야 먹어요. 무엇이 남는지는 어디서 끝났느냐에 달렸어요. reverse 로 돌렸으면 0% 의 모습이, 횟수가 0.5 면 가다 만 모습이 남아요.',
    tips: ['원래 규칙에 끝난 모습을 적고 키프레임에는 from 만 두는 방법도 있어요. 이 값 없이도 남고, 나중에 값을 바꾸기도 쉬워요.', '투명해진 채로 남은 것도 자리를 차지하고 눌려요. 사라지는 움직임이면 animationend 때 hidden 을 주거나 지워요.'],
    html: `<div class="page">
  <b>적지 않으면</b>
  <p class="stamp">제주 도착</p>
</div>
<div class="page">
  <b>forwards</b>
  <p class="stamp stay">제주 도착</p>
</div>`,
    code: `.page {
  display: inline-block;
  width: 110px;
  padding: 12px;
  background: cornsilk;
  border: 1px solid tan;
  text-align: center;
}
.stamp {
  padding: 24px 0;
  border: 5px double firebrick;
  border-radius: 50%;
  color: firebrick;
  rotate: -12deg;
  opacity: 0;
  animation: d-stamp 1.2s 0.3s;
}
.stay { animation-fill-mode: forwards; }
@keyframes d-stamp {
  from { scale: 2.5; }
  30%, to {
    opacity: 1;
    scale: 1;
  }
}`,
    see: ['animation-fill-mode', 'animation-iteration-count', 'anim-alternate', 'at-keyframes', 'js:event-animationend', 'animation-delay'],
    kw: '끝나면 돌아감 마지막 모습 유지 멈춘 채로 포워즈 사라짐 원래대로 애니메이션 끝',
  },

  // ── 포인터 모양. 저마다 그 모양이 가장 자주 나오는 자리를 골랐어요
  {
    id: 'cursor-pointer', name: 'cursor: pointer', ko: '손가락 포인터', cat: 'ui', lv: 2, kind: 'val',
    easy: '손가락 모양으로 바꿔서 누를 수 있는 것이라고 알려요. 링크 위에서는 저절로 나와요. 눌러서 펼치는 제목이나 통째로 눌리는 카드처럼, 링크가 아닌 것에 적어요.',
    pro: '모양만 바뀔 뿐 눌리는 기능이 생기지는 않아요. div 에 이 값만 주면 키보드로는 갈 수도 누를 수도 없으니, 진짜 단추나 링크를 먼저 써요. cursor 는 물려받는 속성이라 카드에 주면 안의 글과 그림 위에서도 손가락이 나와요. 단추와 입력 칸은 브라우저가 따로 정해 둔 모양을 지켜요.',
    tips: ['못 누르게 잠근 단추까지 손가락이 나오면 헷갈려요. button:not(:disabled) { cursor: pointer; } 로 적으면 걸러져요.', '체크 상자와 짝지은 label 은 글자를 눌러도 켜져요. label 에도 손가락을 주면 그 사실이 눈에 보여요.'],
    demo: {
      html: `<div class="scene">
  <b>제주 왕복</b>
  <p>6월 3일 · 두 사람</p>
  <button class="box">예약하기</button>
  ${cur('pointer', 'left: 138px; top: 98px')}
</div>`,
      css: `${CUR_CSS}.scene { width: 216px; padding: 12px 18px 20px; box-sizing: border-box; border: 1px solid #c9cfdd; border-radius: 12px; background: #fff; }
b { font-size: 18px; }
p { margin: 0 0 12px; color: #555; }
.box { width: 100%; padding: 11px; border: 0; border-radius: 8px; background: #3451c6; color: #fff; font: inherit; font-weight: 700; }
.box:hover { background: #16205e; }`,
      prop: 'cursor',
      hover: true,
      vals: [['pointer', '손가락. 누를 수 있다고 알려요'], ['default', '화살표. 단추의 원래 모양이에요'], ['not-allowed', '금지 표시. 지금은 못 눌러요']],
    },
    see: ['cursor', 'cursor-not-allowed', 'cursor-help', 'mq-hover', 'hover', 'html:idea-buttons-vs-links'],
    kw: '손가락 손모양 마우스 올리면 클릭 버튼 링크 커서 포인터 안 바뀜 누를 수 있는',
  },
  {
    id: 'cursor-grab', name: 'cursor: grab', ko: '펴진 손과 쥔 손', cat: 'ui', lv: 2, kind: 'val',
    easy: '손을 편 모양으로 바꿔서 붙잡아 끌 수 있다고 알려요. 지도나 옆으로 넘기는 사진 줄에 써요. 누르고 있는 동안에는 쥔 손인 grabbing 으로 바꿔 줘요.',
    pro: '쥔 손으로 저절로 바뀌지는 않아요. :active 에 cursor: grabbing 을 적어야 누르는 동안 바뀌어요. 끌리는 기능도 따로 만들어요. 포인터 이벤트로 움직인 만큼 옮기거나, 그 안을 스크롤해 줘요. HTML 의 draggable 로 끄는 동안에는 브라우저가 정한 포인터가 나와서 이 값이 먹지 않아요.',
    tips: ['끄는 손이 지도 밖으로 나가면 모양이 풀려요. 끄는 동안만 body 에도 grabbing 을 걸어 두면 이어져요.', '끌기가 어려운 사람도 있어요. 앞뒤로 넘기는 단추를 같이 두면 키보드로도 쓸 수 있어요.'],
    demo: {
      html: `<div class="scene box">
  <svg viewBox="0 0 250 146">
    <path fill="#d5ebd2" d="M0 0h250v146H0Z"/>
    <path fill="#a5d3f3" d="M0 112q60-26 120 0t130-8v42H0Z"/>
    <path fill="none" stroke="#fff" stroke-width="9" d="M0 34 250 46M62 0 48 108M196 0 176 108"/>
    <path fill="none" stroke="#16205e" stroke-width="3" stroke-dasharray="3 7" stroke-linecap="round" d="M88 74h68"/>
  </svg>
  ${cur('grab', 'left: 34px; top: 48px')}
  ${cur('grabbing', 'left: 166px; top: 48px')}
  <span class="tag" style="left: 32px; top: 100px">grab</span>
  <span class="tag" style="left: 153px; top: 100px">grabbing</span>
</div>`,
      css: `${CUR_CSS}${TAG_CSS}.scene { width: 250px; height: 146px; border-radius: 12px; overflow: hidden; }
.box:active { cursor: grabbing !important; }`,
      prop: 'cursor',
      hover: true,
      vals: [['grab', '펴진 손. 누르는 동안은 쥔 손이 돼요'], ['grabbing', '쥔 손. 이미 붙잡고 있어요'], ['default', '화살표라 끌 수 있는지 몰라요']],
    },
    see: ['cursor', 'cursor-move', 'active', 'touch-action', 'js:make-drag-sort', 'js:event-pointer', 'cursor-all-scroll'],
    kw: '손바닥 잡기 드래그 끌기 지도 밀기 슬라이더 쥔 손 그랩 그래빙 손 모양',
  },
  {
    id: 'cursor-move', name: 'cursor: move', ko: '자리를 옮기는 화살표', cat: 'ui', lv: 2, kind: 'val',
    easy: '네 방향 화살표로 바꿔서 다른 자리로 옮길 수 있다고 알려요. 편집기의 스티커나 창의 제목 줄처럼, 통째로 집어 다른 데 놓는 것에 써요.',
    pro: 'grab 은 안에 든 것을 밀어 볼 때, move 는 그 물건을 다른 자리에 놓을 때로 나누면 헷갈리지 않아요. 생김새가 비슷한 all-scroll 은 어느 쪽으로든 스크롤할 수 있다는 뜻이에요. 크롬과 사파리, 윈도우의 파이어폭스에서는 둘이 똑같이 보여요. 이름은 move 지만 옮겨 주지는 않아요. 움직이는 일은 포인터 이벤트로 만들어요.',
    tips: ['모서리에 크기를 바꾸는 손잡이가 있으면 거기에는 nwse-resize 를 줘요. 옮기기와 늘리기가 손끝에서 갈려요.', '키보드로도 옮길 수 있게 해 줘요. 고른 채로 화살표 키를 누르면 1px 씩 움직이는 편집기가 많아요.'],
    demo: {
      html: `<div class="scene">
  <i class="was"></i>
  <div class="box"></div>
  ${cur('move', 'left: 142px; top: 40px')}
</div>`,
      css: `${CUR_CSS}.scene { width: 250px; height: 146px; border-radius: 12px; background: #e9edf6; }
.was { position: absolute; left: 18px; top: 50px; width: 116px; height: 74px; border: 2px dashed #8b97bd; border-radius: 4px; }
.box { position: absolute; left: 100px; top: 24px; width: 128px; height: 80px; background: url("${PIC}") center / cover; outline: 3px solid #3451c6; outline-offset: 2px; }`,
      prop: 'cursor',
      hover: true,
      vals: [['move', '이 스티커를 다른 자리로 옮길 수 있어요'], ['grab', '펴진 손. 붙잡아 끌 수 있어요'], ['all-scroll', '어느 쪽으로든 스크롤할 수 있어요'], ['default', '화살표라 붙박이처럼 보여요']],
    },
    see: ['cursor', 'cursor-grab', 'cursor-resize', 'vs-translate-top', 'js:event-pointer', 'html:attr-draggable'],
    kw: '네 방향 화살표 이동 옮기기 드래그 위치 바꾸기 스티커 창 끌기 무브 십자 화살표',
  },
  {
    id: 'cursor-not-allowed', name: 'cursor: not-allowed', ko: '지금은 못 해요', cat: 'ui', lv: 2, kind: 'val',
    easy: '동그라미에 빗금을 그은 금지 표시예요. 매진된 시각이나 빈칸이 남아 있을 때의 보내기 단추처럼, 보이기는 해도 지금은 누를 수 없는 것에 써요.',
    pro: '모양만 바뀌고 누르기는 그대로 돼요. 단추라면 disabled 로, 다른 것이라면 aria-disabled 와 스크립트로 정말 막아요. pointer-events: none 을 같이 주면 포인터가 닿지 않아서 이 모양도 안 나와요. 비슷한 no-drop 은 끌어온 것을 여기에 놓을 수 없다는 뜻이에요.',
    tips: ['왜 못 누르는지를 글로 같이 적어요. 금지 표시만 나오면 고장 난 줄 알아요.', '흐리게 칠하기만 하면 옅은 단추와 구별이 안 돼요. 매진 같은 낱말이 있으면 색을 못 가려도 알 수 있어요.'],
    demo: {
      html: `<div class="scene">
  <p>오전 9시 <b>예약</b></p>
  <p class="box">오전 11시 <b>매진</b></p>
  <p>오후 1시 <b>예약</b></p>
  ${cur('no', 'left: 112px; top: 50px')}
</div>`,
      css: `${CUR_CSS}.scene { width: 226px; }
p { display: flex; justify-content: space-between; margin: 0 0 6px; padding: 9px 14px; border-radius: 8px; background: #fff; border: 1px solid #c9cfdd; font-weight: 600; }
p b { color: #3451c6; }
.box { background: #dfe2ea; color: #5a6070; }
.box b { color: #5a6070; }`,
      prop: 'cursor',
      hover: true,
      vals: [['not-allowed', '금지 표시. 지금은 못 눌러요'], ['no-drop', '끌어온 것을 여기에는 못 놓아요'], ['default', '화살표라 눌러 보고야 알아요']],
    },
    see: ['cursor', 'disabled', 'pointer-events-none', 'cursor-pointer', 'html:attr-disabled', 'html:aria-disabled', 'cursor-wait'],
    kw: '금지 표시 클릭 안 됨 매진 비활성 버튼 누를 수 없음 막힘 빗금 낫얼라우드',
  },
  {
    id: 'cursor-wait', name: 'cursor: wait', ko: '기다리라는 포인터', cat: 'ui', lv: 2, kind: 'val',
    easy: '모래시계나 도는 동그라미로 바꿔서 끝날 때까지 기다리라고 알려요. 결제처럼 다 될 때까지 다른 것을 누르면 안 되는 순간에 써요.',
    pro: 'wait 은 아무것도 못 한다는 뜻이고, progress 는 일하는 중이지만 다른 것은 눌러도 된다는 뜻이에요. 그래서 progress 에는 화살표가 같이 남아 있어요. 둘 다 모양일 뿐이라 누르기가 막히지는 않아요. 두 번 눌리면 안 되는 단추는 disabled 로 잠가요. 마우스가 없는 기기에서는 안 보이니, 화면에도 글이나 도는 그림을 같이 둬요.',
    tips: ['화면 전체에 걸었으면 실패했을 때도 꼭 풀어요. finally 안에서 지우면 빠뜨리지 않아요.', '금방 끝나는 일에 걸면 포인터만 깜빡여요. 1초 넘게 걸릴 때만 바꿔도 충분해요.'],
    demo: {
      html: `<div class="scene box">
  <p class="stop"><b>wait</b>다 될 때까지<br>아무것도 못 해요</p>
  <p><b>progress</b>기다리는 동안<br>다른 일은 돼요</p>
  ${cur('wait', 'left: 38px; top: 10px')}
  ${cur('progress', 'left: 168px; top: 10px')}
</div>`,
      css: `${CUR_CSS}.scene { display: flex; gap: 10px; }
p { width: 120px; margin: 0; padding: 60px 0 12px; border-radius: 12px; background: #dbe1ff; font-size: 12px; text-align: center; }
.stop { background: #cdd1db; }
b { display: block; font-size: 15px; }`,
      prop: 'cursor',
      hover: true,
      vals: [['wait', '다 될 때까지 아무것도 못 해요'], ['progress', '일하는 중이지만 다른 것은 눌러도 돼요'], ['default', '기다리면 되는지 멈춘 건지 몰라요']],
    },
    see: ['cursor', 'cursor-not-allowed', 'make-spinner', 'make-btn-loading', 'html:aria-busy', 'js:promise-finally', 'cursor-progress'],
    kw: '모래시계 로딩 기다리기 처리 중 진행 중 프로그레스 결제 중 바쁨 두 번 누름',
  },
  {
    id: 'cursor-text', name: 'cursor: text', ko: '글자를 고르는 막대', cat: 'ui', lv: 2, kind: 'val',
    easy: '가는 막대로 바꿔서 글자를 고르거나 적을 수 있는 자리라고 알려요. 글과 입력 칸 위에서는 저절로 나와서, 직접 만든 입력 상자의 빈 곳에 주로 써요.',
    pro: '받는 사람을 여럿 담는 칸처럼 큰 상자 안에 작은 입력 칸이 들어 있으면, 상자의 빈 곳에서는 화살표가 나와요. 상자에 이 값을 주고, 누르면 안의 입력 칸에 focus() 를 걸어요. 그러면 상자 전체가 하나의 입력 칸처럼 느껴져요. 세로로 쓴 글에 맞게 막대를 눕힌 vertical-text 도 있어요.',
    tips: ['user-select: none 을 준 글에는 쓰지 말아요. 고를 수 있다고 알려 놓고 안 되면 더 답답해요.', '단추 글자 위에 이 막대가 나오면 all: unset 같은 규칙이 원래 모양을 지운 거예요. cursor 를 다시 적어 줘요.'],
    demo: {
      html: `<div class="scene">
  <small>여행 일기</small>
  <p class="box">오늘은 <mark>제주 바다를${cur('text', 'right: -25px; top: -8px')}</mark> 따라 걸었어요. 바람이 세서 모자를 두 번 놓쳤어요.</p>
</div>`,
      css: `${CUR_CSS}.scene { width: 236px; padding: 12px 16px; box-sizing: border-box; border: 1px solid #c9cfdd; border-radius: 12px; background: #fff; }
small { color: #555; }
.box { margin: 4px 0 0; font-size: 17px; line-height: 1.7; word-break: keep-all; }
mark { position: relative; background: #a9c4ff; color: inherit; }`,
      prop: 'cursor',
      hover: true,
      vals: [['text', '글자를 고르거나 적을 수 있어요'], ['vertical-text', '누운 막대. 세로로 쓴 글에 맞아요'], ['default', '화살표라 그림처럼 느껴져요']],
    },
    see: ['cursor', 'user-select', 'selection', 'caret-color', 'writing-mode', 'html:attr-contenteditable', 'cursor-vertical-text'],
    kw: '세로 막대 글자 선택 드래그 복사 아이빔 입력 커서 텍스트 커서 글 고르기',
  },
  {
    id: 'cursor-crosshair', name: 'cursor: crosshair', ko: '꼭 집는 십자선', cat: 'ui', lv: 2, kind: 'val',
    easy: '가는 십자선으로 바꿔서 한 점을 또렷하게 집게 해요. 사진에서 잘라 낼 자리나 색을 뽑을 점, 그림판의 시작점을 고르는 곳에 써요.',
    pro: '화살표는 비스듬해서 어느 점을 가리키는지 흐릿하지만, 십자선은 두 선이 만나는 곳이 딱 그 점이에요. 요소 안에서 누른 자리는 이벤트의 offsetX 와 offsetY 로 읽어요. 표에서 칸을 고르는 화면에는 두꺼운 더하기 모양인 cell 이 따로 있어요.',
    tips: ['선이 가늘어서 어수선한 사진 위에서는 잘 안 보여요. 고른 자리 바깥을 어둡게 덮으면 훨씬 찾기 쉬워요.', '1px 까지 맞춰야 하는 일이면 옆에 숫자 칸도 같이 둬요. 손이 떨리면 십자선만으로는 어려워요.'],
    demo: {
      html: `<div class="scene box">
  <i class="crop"></i>
  ${cur('cross', 'left: 176px; top: 92px')}
</div>`,
      css: `${CUR_CSS}.scene { width: 236px; height: 146px; overflow: hidden; border-radius: 12px; background: url("${PIC}") center / cover; }
.crop { position: absolute; left: 72px; top: 24px; width: 126px; height: 90px; border: 2px dashed #fff; box-sizing: border-box; box-shadow: 0 0 0 200px #0008; }`,
      prop: 'cursor',
      hover: true,
      vals: [['crosshair', '두 선이 만나는 점을 집어요'], ['cell', '두꺼운 더하기. 표의 칸을 고를 때예요'], ['default', '화살표라 어느 점인지 흐릿해요']],
    },
    see: ['cursor', 'cursor-zoom', 'cursor-resize', 'js:vs-offset-client-scroll', 'js:event-mouse', 'html:input-color', 'cursor-cell'],
    kw: '십자선 십자 커서 사진 자르기 크롭 캡처 색 뽑기 스포이트 정확히 좌표 그림판',
  },
  {
    id: 'cursor-resize', name: 'cursor: ew-resize', ko: '크기 바꾸는 화살표', cat: 'ui', lv: 2, kind: 'val',
    easy: '양쪽 화살표로 바꿔서 끌면 크기가 바뀐다고 알려요. ew 는 좌우, ns 는 위아래예요. 사진의 모서리에는 비스듬한 nwse 와 nesw 를 줘요.',
    pro: '이름은 방위의 영어 머리글자예요. n 은 북, e 는 동, s 는 남, w 는 서라서 ew 는 동과 서, nwse 는 북서와 남동을 이어요. e-resize 처럼 한쪽만 적는 이름도 있지만, 기기에 따라 양쪽 화살표와 똑같이 보여요. 표의 칸 사이나 나란한 두 화면 사이를 끌 때는 가운데에 막대가 낀 col-resize 와 row-resize 를 써요.',
    tips: ['잡는 자리를 보이는 선보다 넓게 둬요. 1px 선에는 포인터를 맞추기 어려워서, 투명한 8px 막대를 겹쳐 놓아요.', '글 적는 칸을 위아래로만 늘리게 할 거라면 resize: vertical 한 줄이면 돼요. 손잡이와 모양이 저절로 생겨요.'],
    demo: {
      html: `<div class="scene">
  <div class="box"></div>
  ${cur('ew', 'left: 174px; top: 30px')}
  ${cur('ew', 'left: 104px; top: 80px; rotate: 90deg')}
  ${cur('ew', 'left: 174px; top: 80px; rotate: 45deg')}
  ${cur('ew', 'left: 34px; top: 80px; rotate: -45deg')}
  <span class="tag" style="left: 218px; top: 43px">ew</span>
  <span class="tag" style="left: 113px; top: 126px">ns</span>
  <span class="tag" style="left: 208px; top: 116px">nwse</span>
  <span class="tag" style="left: 0; top: 116px">nesw</span>
</div>`,
      css: `${CUR_CSS}${TAG_CSS}.scene { width: 252px; height: 146px; }
.box { position: absolute; left: 56px; top: 2px; width: 140px; height: 100px; background: url("${PIC}") center / cover; outline: 2px solid #3451c6; }`,
      prop: 'cursor',
      hover: true,
      vals: [['ew-resize', '좌우로 늘이고 줄여요'], ['ns-resize', '위아래로 늘이고 줄여요'], ['nwse-resize', '왼쪽 위와 오른쪽 아래를 이어요'], ['nesw-resize', '오른쪽 위와 왼쪽 아래를 이어요'], ['col-resize', '가운데에 막대가 낀 좌우. 칸 너비에 써요']],
    },
    see: ['cursor', 'resize', 'cursor-move', 'js:pointer-capture', 'js:resize-observer', 'cursor-crosshair'],
    kw: '크기 조절 리사이즈 양쪽 화살표 좌우 위아래 모서리 늘리기 줄이기 칸 너비 끌기',
  },
  {
    id: 'cursor-zoom', name: 'cursor: zoom-in', ko: '크게 보기 돋보기', cat: 'ui', lv: 2, kind: 'val',
    easy: '더하기가 든 돋보기로 바꿔서 누르면 크게 볼 수 있다고 알려요. 이미 크게 띄운 그림에는 빼기가 든 zoom-out 을 줘요.',
    pro: '모양만 바뀌고 커지지는 않아요. 커지는 일은 대화 상자나 클래스 바꾸기로 따로 만들어요. 브라우저도 큰 그림 파일 하나만 열었을 때 이 모양을 써서 뜻이 잘 통해요. 열고 닫을 때마다 모양이 맞바뀌어야 하니, 커진 그림에 붙는 클래스에 zoom-out 을 함께 적어 둬요.',
    tips: ['img 만으로는 키보드로 누를 수 없어요. 그림을 button 으로 감싸고 그 단추에 이 값을 줘요.', '원본이 작아서 더 커질 것이 없는 그림에는 쓰지 말아요. 눌렀는데 그대로면 고장처럼 보여요.'],
    demo: {
      html: `<div class="scene">
  <div class="box"></div>
  <div class="box near"></div>
  ${cur('in', 'left: 40px; top: 34px')}
  ${cur('out', 'left: 170px; top: 34px')}
  <span class="tag" style="left: 27px; top: 120px">zoom-in</span>
  <span class="tag" style="left: 153px; top: 120px">zoom-out</span>
</div>`,
      css: `${CUR_CSS}${TAG_CSS}.scene { display: flex; gap: 10px; width: 250px; height: 142px; }
.box { width: 120px; height: 112px; border-radius: 10px; background: #bfd7ff url("${PIC}") center / contain no-repeat; }
.near { background-position: 78% 34%; background-size: 420px; }`,
      prop: 'cursor',
      hover: true,
      vals: [['zoom-in', '더하기 돋보기. 누르면 커져요'], ['zoom-out', '빼기 돋보기. 누르면 작아져요'], ['pointer', '누를 수는 있지만 커지는 줄은 몰라요']],
    },
    see: ['cursor', 'make-zoom-photo', 'make-gallery', 'cursor-pointer', 'html:dialog', 'scale'],
    kw: '돋보기 확대 축소 크게 보기 사진 키우기 줌인 줌아웃 이미지 확대 커서',
  },
  {
    id: 'cursor-help', name: 'cursor: help', ko: '물음표가 붙은 화살표', cat: 'ui', lv: 2, kind: 'val',
    easy: '화살표 옆에 물음표를 붙여서 풀이가 있다고 알려요. 줄임말이나 어려운 낱말처럼, 마우스를 올리면 설명이 나오는 곳에 써요.',
    pro: '누르라는 뜻이 아니라 알아보라는 뜻이에요. 눌러서 도움말 쪽으로 가는 링크에는 pointer 가 맞아요. title 이 있는 abbr 에는 브라우저가 점선 밑줄을 그어 주지만 포인터는 그대로라서, 이 값은 직접 적어요. 설명이 마우스로만 나오면 키보드와 터치로는 볼 수 없으니, 초점이 왔을 때도 보이게 하거나 글에 풀어 적어요.',
    tips: ['마우스를 올려 봐야 알 수 있으면 늦어요. 점선 밑줄을 같이 그어 두면 눈으로도 찾아요.', '꼭 알아야 하는 내용은 풍선에 숨기지 말아요. 처음 나올 때 괄호로 풀어 적는 것이 가장 확실해요.'],
    demo: {
      html: `<div class="scene">
  <span class="tip">우리 시각에서 9시간을 빼요</span>
  <p>출발 시각은 <b class="box">UTC</b> 예요.</p>
  ${cur('help', 'left: 126px; top: 80px')}
</div>`,
      css: `${CUR_CSS}.scene { width: 240px; padding-bottom: 42px; text-align: center; }
.tip { display: inline-block; position: relative; padding: 8px 14px; border-radius: 8px; background: #16205e; color: #fff; font-size: 13px; }
.tip::after { content: ''; position: absolute; left: 50%; top: 100%; border: 8px solid #0000; border-top-color: #16205e; }
p { margin: 16px 0 0; font-size: 18px; }
.box { text-decoration: underline 2px dotted #3451c6; text-underline-offset: 5px; }`,
      prop: 'cursor',
      hover: true,
      vals: [['help', '물음표가 붙어요. 풀이가 있다고 알려요'], ['pointer', '손가락. 누르면 어디로 갈 것 같아요'], ['default', '화살표. 풀이가 있는 줄 몰라요']],
    },
    see: ['cursor', 'idea-tooltip', 'html:abbr', 'html:attr-title', 'html:role-tooltip', 'text-decoration-style'],
    kw: '물음표 도움말 설명 툴팁 풀이 용어 줄임말 헬프 마우스 올리면 설명',
  },
  {
    id: 'cursor-none', name: 'cursor: none', ko: '포인터 숨기기', cat: 'ui', lv: 3, kind: 'val',
    easy: '포인터를 아예 안 보이게 해요. 화면을 꽉 채워 영상을 보는 동안이나, 포인터 대신 내가 그린 그림이 따라다니는 게임에 써요.',
    pro: '안 보일 뿐이지 움직이고 눌리는 것은 그대로예요. 오래 숨기면 어디를 누르는지 알 수 없으니, 영상에서는 한동안 멈춰 있을 때만 숨기고 움직이면 바로 돌려줘요. 포인터가 화면 끝에 걸리지 않고 계속 돌아봐야 하는 게임에는 포인터를 붙잡아 두는 requestPointerLock() 이 따로 있어요.',
    tips: ['마지막으로 움직인 지 3초가 지나면 클래스를 붙이고, pointermove 가 오면 떼는 식으로 만들어요.', '멋으로 포인터를 숨기고 동그라미가 따라다니게 하면, 한 박자 늦어서 작은 단추를 누르기 어려워요. 보통 화면에서는 참아요.'],
    demo: {
      html: `<div class="scene box">
  <i class="bar"></i>
  ${cur('arrow', 'left: 102px; top: 44px')}
</div>`,
      css: `${CUR_CSS}.scene { width: 240px; height: 144px; border-radius: 10px; background: radial-gradient(circle at 78% 26%, #fff3c4 13px, #0000 14px), linear-gradient(100deg, #0000 60%, #0b1030 60%) 0 100% / 100% 40% no-repeat, linear-gradient(#16205e, #6b4a8e); }
.bar { position: absolute; inset: auto 14px 12px; height: 5px; border-radius: 9px; background: linear-gradient(90deg, #ff8a7a 38%, #fff5 38%); }
.cur { fill: none; stroke-width: 1.5; stroke-dasharray: 1 3.5; filter: none; }`,
      prop: 'cursor',
      hover: true,
      vals: [['none', '포인터가 사라져서 영상만 보여요'], ['default', '화살표가 장면을 가려요']],
    },
    see: ['cursor', 'cursor-url', 'html:video', 'js:fullscreen', 'js:pointer-lock', 'js:set-timeout'],
    kw: '커서 숨기기 마우스 안 보이게 전체 화면 영상 발표 게임 커스텀 커서 없애기',
  },
  {
    id: 'cursor-url', name: 'cursor: url(…), auto', ko: '내 그림으로 포인터 만들기', cat: 'ui', lv: 3, kind: 'val', w: 320,
    easy: '내가 가진 그림을 포인터로 써요. 그림을 못 쓸 때를 대비해 맨 끝에 auto 같은 낱말을 꼭 적어요. 게임이나 행사 화면처럼 분위기가 중요한 곳에 어울려요.',
    pro: '그림 뒤의 두 수는 누르는 점의 자리예요. 그림의 왼쪽 위에서 오른쪽으로, 아래로 얼마나 떨어졌는지 적고, 안 적으면 0 0 이에요. 이 핀은 뾰족한 끝이 16 31 에 있어요. 크롬과 파이어폭스는 128×128 보다 큰 그림을 쓰지 않아요. 32×32 안쪽이면 어디서나 안전하고, SVG 에는 width 와 height 를 꼭 적어요.',
    tips: ['끝의 낱말이 빠지면 선언이 통째로 버려져요. 그림 대신 보통 화살표가 나온다면 여기부터 살펴봐요.', '누르는 점을 안 적으면 눌린 곳과 그림 끝이 어긋나요. 그림을 바꿀 때마다 두 수도 같이 고쳐요.'],
    html: `<div class="map">
  <b>가고 싶은 곳을 가리켜 보세요</b>
</div>`,
    code: `.map {
  --pin: url("data:image/svg+xml,\\
<svg xmlns='http://www.w3.org/2000/svg' width='32' height='32'>\\
<path fill='crimson' d='M16 31 6 17a11 11 0 1 1 20 0Z'/>\\
<circle fill='white' cx='16' cy='12' r='4'/></svg>");
  height: 190px;
  padding: 10px 14px;
  background:
    var(--pin) 24% 72% no-repeat,
    var(--pin) 66% 44% no-repeat,
    linear-gradient(165deg, honeydew 62%, lightskyblue 62%);
  cursor: var(--pin) 16 31, auto;
}`,
    see: ['cursor', 'fn-url', 'cursor-none', 'cursor-pointer', 'html:svg', 'idea-custom-property'],
    kw: '커스텀 커서 마우스 그림 바꾸기 이미지 커서 포인터 꾸미기 안 나옴 핫스팟 좌표',
  },

  // ── 누르기와 모습
  {
    id: 'pointer-events-none', name: 'pointer-events: none', ko: '누름이 지나가게', cat: 'ui', lv: 2, kind: 'val',
    easy: '마우스와 손가락이 이 요소를 없는 것처럼 지나가서, 뒤에 있는 것이 눌려요. 단추 위에 겹쳐 놓은 눈송이나 장식 그림이 누르기를 막을 때 써요.',
    pro: '보이는 모습은 그대로이고, 마우스와 터치, 펜만 지나가요. :hover 도 걸리지 않고 cursor 도 먹지 않아요. 자식에게도 물려 내려가지만, 자식에 auto 를 주면 그 자식만 다시 받아요. 그래서 알림이 뜨는 투명한 층은 none 으로, 그 안의 알림은 auto 로 둬요.',
    tips: ['멀쩡한 단추가 안 눌리면 투명한 층이 덮고 있는지 봐요. 개발자 도구에서 단추를 찍었을 때 다른 요소가 잡히면 그 층이에요.', 'select 위에 직접 그린 화살표를 올렸다면 화살표에도 이 값을 줘요. 그래야 화살표를 눌러도 목록이 열려요.'],
    demo: {
      html: `<div class="scene">
  <div class="card"><button>표 사기</button></div>
  <div class="box"></div>
  <svg class="path" viewBox="0 0 240 150"><path d="M122 52v48"/><ellipse cx="122" cy="106" rx="15" ry="8"/></svg>
  ${cur('pointer', 'left: 104px; top: 2px; rotate: 180deg')}
</div>`,
      css: `${CUR_CSS}.scene { width: 240px; height: 150px; }
.card, .box { position: absolute; inset: 52px 50px -6px; border-radius: 12px; transform: rotateX(58deg) rotateZ(-40deg); }
.card { display: grid; place-items: center; background: #fff; border: 2px solid #3451c6; }
.box { inset: -2px 20px 8px; background: #a9c4ff99; border: 2px dashed #3451c6; }
.box:hover { background: #ff8a7acc; }
button { padding: 10px 16px; border: 0; border-radius: 8px; background: #3451c6; color: #fff; font: inherit; font-weight: 700; }
button:hover { background: #17803a; }
.path { position: absolute; inset: 0; pointer-events: none; fill: none; stroke: #d6430a; stroke-width: 3; stroke-linecap: round; }
.path path { stroke-dasharray: 2 6; }`,
      prop: 'pointer-events',
      hover: true,
      vals: [['none', '판을 지나 아래 단추가 초록으로 바뀌어요'], ['auto', '판이 가로채서 붉어지고 단추는 그대로예요']],
    },
    see: ['pointer-events', 'cursor-not-allowed', 'html:attr-inert', 'js:element-from-point', 'z-index', 'make-select'],
    kw: '클릭 통과 안 눌림 투명한 층 덮여서 버튼 안 됨 장식 오버레이 마우스 무시 지나가기',
  },
  {
    id: 'user-select-none', name: 'user-select: none', ko: '글자가 안 긁히게', cat: 'ui', lv: 2, kind: 'val',
    easy: '끌거나 두 번 눌러도 글자가 골라지지 않아요. 복사할 때 빠져야 하는 줄 번호나, 여러 번 누르면 파랗게 번지는 이름표에 써요.',
    pro: '진짜 button 안의 글자는 이 값이 없어도 안 골라져요. 필요한 곳은 label, summary, 단추처럼 만든 div 예요. 모두 고르기에서도 빠져서, 코드 옆의 줄 번호에 주면 복사한 글에 번호가 안 섞여요. 입력 칸 안의 글은 이 값이 있어도 고를 수 있어요. 사파리는 27.2 판까지 -webkit-user-select 로만 알아들으니 함께 적어요.',
    tips: ['글을 못 베끼게 막는 데에는 쓰지 말아요. 소스에는 그대로 있고, 낱말을 찾거나 번역하려는 사람만 불편해요.', '번호를 ::before 로 그리는 방법도 있어요. CSS 로 넣은 글자는 원래 골라지지 않아요.'],
    demo: {
      html: `<div class="scene code">
  <span class="box">1</span><mark>const 도시 = '제주'</mark>
  <span class="box">2</span><mark>const 비 = true</mark>
  <span class="box">3</span><mark>if (비) 우산()</mark>
  <small>끌어서 골라 보세요</small>
</div>`,
      css: `${CUR_CSS}.scene { display: grid; grid-template-columns: 34px 1fr; width: 236px; padding: 12px 0; border-radius: 12px; background: #1b2140; color: #eef1ff; font: 15px/2 ui-monospace, Menlo, Consolas, system-ui; }
.box { color: #9aa5e8; text-align: center; }
mark { justify-self: start; padding: 0 6px; background: #3f63e0; color: inherit; }
.scene:hover mark { background: none; }
small { grid-column: 2; padding: 0 6px; color: #c3cbf5; }`,
      prop: 'user-select',
      vals: [['none', '줄 번호만 빼고 골라져요'], ['auto', '줄 번호까지 같이 골라져요 (초깃값)']],
    },
    see: ['user-select', 'selection', 'cursor-text', 'html:summary', 'js:make-copy-button', 'js:event-clipboard'],
    kw: '드래그 방지 글자 선택 막기 복사 안 되게 파랗게 긁힘 두 번 클릭 줄 번호 빼기',
  },
  {
    id: 'appearance-none', name: 'appearance: none', ko: '기기가 입힌 모습 벗기기', cat: 'ui', lv: 3, kind: 'val', since: 2022,
    easy: '체크 상자나 선택 칸에 기기가 입혀 둔 모습을 벗겨요. 크기와 테두리부터 직접 그려야 하니, 입력 칸을 내 모양으로 새로 만들 때 맨 처음에 적어요.',
    pro: '체크 상자와 라디오는 크기까지 0 이 되어 아예 사라져요. width 와 height, border 부터 주고 :checked 의 모습을 그려요. select 는 화살표만 없어지고 테두리와 글은 남아요. range 는 길이 사라지고 손잡이만 남아요. 모습만 벗겨지고 일은 그대로라, 키보드와 화면 낭독기에서는 여전히 체크 상자예요. 사실 초깃값은 none 이고, 브라우저가 입력 칸마다 auto 를 걸어 둔 거예요.',
    tips: ['고대비 화면에서는 배경색이 기기의 색으로 바뀌어요. 켜진 것을 배경색으로만 나타냈다면 켰는지 안 보여요.', '벗기면 초점 테두리와 잠긴 모습도 살펴야 해요. 색만 맞추고 싶다면 accent-color 한 줄이 나아요.'],
    demo: {
      html: `<div class="tools">
  <b>그대로</b><b>벗긴 뒤</b>
  <input type="checkbox" checked aria-label="그대로"><input class="box" type="checkbox" checked aria-label="벗긴 뒤">
  <select aria-label="그대로"><option>제주</option></select><select class="box" aria-label="벗긴 뒤"><option>제주</option></select>
  <input type="range" aria-label="그대로"><input class="box" type="range" aria-label="벗긴 뒤">
  <progress value="0.6" aria-label="그대로"></progress><progress class="box" value="0.6" aria-label="벗긴 뒤"></progress>
</div>`,
      css: `.tools { display: grid; grid-template-columns: 110px 110px; gap: 9px 22px; justify-items: start; align-items: center; min-height: 140px; }
.tools b { color: #3451c6; }
input, select, progress { margin: 0; max-width: 100%; }
input[type='checkbox'] { min-height: 18px; }`,
      prop: 'appearance',
      vals: [['none', '체크 상자는 사라지고 나머지는 뼈대만 남아요'], ['auto', '기기가 입힌 모습이에요']],
    },
    see: ['appearance', 'accent-color', 'idea-custom-checkbox', 'make-select', 'val-unset', 'mq-forced-colors', 'color-swatch'],
    kw: '기본 모양 없애기 체크박스 꾸미기 셀렉트 화살표 제거 아이폰 기본 스타일 초기화 입력 칸',
  },

  // ── 이름 색 148개를 아홉 갈래로. 값은 브라우저로 재서 적었고, 같은 색은 한 칸에 같이 담았어요
  {
    id: 'colors-red', name: '빨강 계열 이름 색', ko: '빨간색 열두 가지', cat: 'fn', lv: 2, kind: 'val', mdn: 'Web/CSS/named-color', w: 400,
    easy: '경고나 지우기 단추, 마감이 가까운 날짜처럼 눈에 띄어야 하는 곳에 쓰는 붉은색 열두 가지예요. 이름을 color 나 background 에 그대로 적으면 그 색이 나와요.',
    pro: 'red 는 빛의 빨강만 끝까지 켠 색이에요. 흰 바탕에 red 로 글자를 쓰면 대비가 4.0:1 이라, 작은 글자의 기준인 4.5:1 에 조금 모자라요. 글자에는 5.0:1 인 crimson 이나 6.7:1 인 firebrick 이 알맞아요. darkred 와 maroon 은 나란히 놓아도 거의 같은 색이에요. indianred 부터 뒤쪽은 밝아서, 흰 글자를 얹으면 작은 글씨가 잘 안 읽혀요.',
    tips: ['빨강만으로 잘못을 알리지 말아요. 빨강과 초록을 가려 보기 어려운 사람도 알 수 있게 글이나 표시를 같이 둬요.', '지우기 단추의 바탕은 red 보다 crimson 이 편해요. 흰 글자가 또렷하고 화면에서 덜 튀어요.'],
    ...colors('red#ff0000 *crimson#dc143c *firebrick#b22222 *darkred#8b0000 *maroon#800000 indianred#cd5c5c orangered#ff4500 tomato#ff6347 lightcoral#f08080 salmon#fa8072 darksalmon#e9967a lightsalmon#ffa07a'),
    see: ['val-color-names', 'colors-pink', 'colors-orange', 'colors-brown', 'fn-contrast-color', 'color'],
    kw: 'red 빨강 빨간색 다홍 주홍 토마토색 연어색 와인색 버건디 크림슨 경고 색 이름 색상표 crimson firebrick darkred maroon indianred orangered tomato lightcoral salmon darksalmon lightsalmon',
  },
  {
    id: 'colors-orange', name: '주황 · 노랑 계열 이름 색', ko: '주황 · 노랑 열다섯 가지', cat: 'fn', lv: 2, kind: 'val', mdn: 'Web/CSS/named-color', w: 440,
    easy: '별점이나 주의 표시, 형광펜 자국처럼 밝고 따뜻한 곳에 쓰는 주황과 노랑 열다섯 가지예요. 모두 밝은 색이라 검은 글자를 얹어야 읽혀요.',
    pro: '흰 바탕에 gold 로 쓴 글자는 대비가 1.4:1, orange 는 2.0:1 이라 거의 안 보여요. 이 갈래에서 가장 어두운 darkgoldenrod 도 3.2:1 이라 큰 글자에만 써요. khaki 는 군복의 카키색이 아니라 밝은 흙빛 노랑이에요. 군복에 가까운 색은 초록 계열의 darkolivegreen 이에요.',
    tips: ['별점은 채운 별을 orange, 빈 별을 lightgray 로 둬요. gold 는 lightgray 와 밝기가 거의 같아서, 흑백으로 찍으면 몇 점인지 안 보여요.', 'lightgoldenrodyellow 는 스무 글자로 이름 색 가운데 가장 길어요. 자주 쓰면 변수에 담아 짧은 이름을 붙여요.'],
    ...colors('orange#ffa500 gold#ffd700 yellow#ffff00 darkorange#ff8c00 goldenrod#daa520 khaki#f0e68c coral#ff7f50 darkgoldenrod#b8860b darkkhaki#bdb76b peachpuff#ffdab9 palegoldenrod#eee8aa lemonchiffon#fffacd moccasin#ffe4b5 lightgoldenrodyellow#fafad2 lightyellow#ffffe0', { min: 136 }),
    see: ['val-color-names', 'colors-red', 'colors-brown', 'fn-contrast-color', 'html:mark', 'background-color'],
    kw: 'orange yellow 주황색 노란색 오렌지 금색 골드 겨자색 살구색 카키 산호색 코랄 별점 주의 색 gold darkorange goldenrod khaki coral darkgoldenrod darkkhaki peachpuff palegoldenrod lemonchiffon moccasin lightgoldenrodyellow lightyellow',
  },
  {
    id: 'colors-green', name: '초록 계열 이름 색', ko: '초록색 스물한 가지', cat: 'fn', lv: 2, kind: 'val', mdn: 'Web/CSS/named-color', w: 520,
    easy: '잘 됐다는 표시나 지도의 숲과 공원에 쓰는 초록색 스물한 가지예요. 누런 올리브색에서 바다에 가까운 옥색까지 걸쳐 있어요.',
    pro: 'CSS 의 green 은 #008000 이에요. 빛의 초록만 끝까지 켠 #00ff00 은 lime 이라고 불러요. chartreuse 와 lawngreen 은 눈으로 가려내기 어려울 만큼 비슷하고, yellowgreen 과 greenyellow 는 낱말 차례만 바뀐 다른 색이에요. 흰 글자를 얹는 단추에는 5.1:1 인 green 이나 7.4:1 인 darkgreen 을 써요. forestgreen 은 4.4:1 이라 아주 조금 모자라요.',
    tips: ['darkseagreen 은 이름과 달리 seagreen 보다 밝아요. dark 가 붙었다고 믿지 말고 눈으로 보고 골라요.', 'lime 은 넓은 바탕에 깔면 눈이 부셔요. 연한 honeydew 를 깔고 darkgreen 으로 글을 쓰면 대비가 7.2:1 이에요.'],
    ...colors('*darkgreen#006400 *green#008000 forestgreen#228b22 limegreen#32cd32 lime#00ff00 lightgreen#90ee90 palegreen#98fb98 *darkolivegreen#556b2f olive#808000 olivedrab#6b8e23 yellowgreen#9acd32 greenyellow#adff2f chartreuse#7fff00 lawngreen#7cfc00 seagreen#2e8b57 mediumseagreen#3cb371 darkseagreen#8fbc8f mediumaquamarine#66cdaa aquamarine#7fffd4 springgreen#00ff7f mediumspringgreen#00fa9a'),
    see: ['val-color-names', 'colors-blue', 'colors-orange', 'colors-white', 'fn-contrast-color', 'val-hex'],
    kw: 'green 초록색 녹색 연두색 올리브색 라임 민트 옥색 풀색 국방색 성공 완료 색상표 darkgreen forestgreen limegreen lime lightgreen palegreen darkolivegreen olive olivedrab yellowgreen greenyellow chartreuse lawngreen seagreen mediumseagreen darkseagreen mediumaquamarine aquamarine springgreen mediumspringgreen',
  },
  {
    id: 'colors-blue', name: '파랑 계열 이름 색', ko: '파란색 스물다섯 가지', cat: 'fn', lv: 2, kind: 'val', mdn: 'Web/CSS/named-color', w: 580,
    easy: '링크와 단추, 하늘과 바다에 쓰는 파란색 스물다섯 가지예요. 남색에서 시작해 하늘색을 지나 청록색으로 이어져요.',
    pro: 'aqua 와 cyan 은 #00ffff 로 똑같은 색이에요. 브라우저가 링크에 입히는 파랑은 blue 가 아니라 그보다 조금 어두운 #0000ee 예요. 흰 글자를 얹는 단추에는 4.9:1 인 royalblue 나 그보다 어두운 색을 골라요. 흔히 쓰는 dodgerblue 는 3.2:1, steelblue 는 4.1:1 이라 작은 글자에는 모자라요.',
    tips: ['navy 와 darkblue, skyblue 와 lightskyblue 는 나란히 놓아도 거의 같아요. 같이 만드는 사람끼리 하나로 정해 둬요.', '마우스를 올렸을 때의 색은 이름에서 찾지 않아도 돼요. color-mix(in oklch, royalblue, black 15%) 처럼 어둡게 섞어요.'],
    ...colors('*navy#000080 *darkblue#00008b *midnightblue#191970 *mediumblue#0000cd *blue#0000ff *royalblue#4169e1 cornflowerblue#6495ed lightsteelblue#b0c4de steelblue#4682b4 cadetblue#5f9ea0 dodgerblue#1e90ff deepskyblue#00bfff lightskyblue#87cefa skyblue#87ceeb lightblue#add8e6 powderblue#b0e0e6 *teal#008080 darkcyan#008b8b lightseagreen#20b2aa darkturquoise#00ced1 mediumturquoise#48d1cc turquoise#40e0d0 aqua|cyan#00ffff paleturquoise#afeeee lightcyan#e0ffff'),
    see: ['val-color-names', 'colors-purple', 'colors-green', 'fn-color-mix', 'val-system-color', 'link'],
    kw: 'blue 파란색 남색 곤색 네이비 하늘색 청록색 터키석 틸 시안 링크 색 바다색 navy darkblue midnightblue mediumblue royalblue cornflowerblue lightsteelblue steelblue cadetblue dodgerblue deepskyblue lightskyblue skyblue lightblue powderblue teal darkcyan lightseagreen darkturquoise mediumturquoise turquoise aqua paleturquoise lightcyan',
  },
  {
    id: 'colors-purple', name: '보라 계열 이름 색', ko: '보라색 열여덟 가지', cat: 'fn', lv: 2, kind: 'val', mdn: 'Web/CSS/named-color', w: 520,
    easy: '밤하늘이나 포도, 라벤더 꽃을 떠올리게 하는 보라색 열여덟 가지예요. 공연 안내나 별자리 이야기처럼 신비로운 화면에 잘 어울려요.',
    pro: 'violet 은 짙은 보라가 아니라 분홍에 가까운 밝은 색이에요. 붉은 보라를 원하면 purple 을, 푸른 보라를 원하면 indigo 나 rebeccapurple 을 골라요. magenta 와 fuchsia 는 똑같은 색이에요. rebeccapurple 은 이름 색 가운데 가장 늦은 2014년에 들어왔어요. 웹 표준에 힘쓴 사람의 딸을 기려 붙인 이름이고, 값은 #639 로 짧게 적어도 같아요.',
    tips: ['처음 가는 링크에는 보라를 피해요. 브라우저가 가 본 링크를 보라(#551a8b)로 칠해서, 벌써 눌러 본 것처럼 보여요.', 'lavender 는 흰색에 가까워서 글자보다 바탕에 맞아요. 그 위에 indigo 로 글을 쓰면 대비가 10.5:1 이에요.'],
    ...colors('*indigo#4b0082 *darkslateblue#483d8b *slateblue#6a5acd mediumslateblue#7b68ee mediumpurple#9370db lavender#e6e6fa *rebeccapurple#663399 *blueviolet#8a2be2 *darkviolet#9400d3 *darkorchid#9932cc mediumorchid#ba55d3 thistle#d8bfd8 *purple#800080 *darkmagenta#8b008b magenta|fuchsia#ff00ff orchid#da70d6 violet#ee82ee plum#dda0dd'),
    see: ['val-color-names', 'colors-pink', 'colors-blue', 'val-hex', 'link', 'fn-oklch'],
    kw: 'purple 보라색 자주색 연보라 라벤더 바이올렛 인디고 마젠타 푸시아 퍼플 포도색 레베카퍼플 indigo darkslateblue slateblue mediumslateblue mediumpurple lavender rebeccapurple blueviolet darkviolet darkorchid mediumorchid thistle darkmagenta magenta orchid violet plum',
  },
  {
    id: 'colors-pink', name: '분홍 계열 이름 색', ko: '분홍색 여덟 가지', cat: 'fn', lv: 2, kind: 'val', mdn: 'Web/CSS/named-color', w: 340,
    easy: '벚꽃빛에서 진한 자홍색까지 분홍색 여덟 가지예요. 좋아요 하트나 봄 나들이 안내처럼 산뜻한 곳에 써요.',
    pro: 'lightpink 는 이름과 달리 pink 보다 조금 진해요. 흰 글자를 얹을 수 있는 분홍은 5.4:1 인 mediumvioletred 하나예요. deeppink 는 3.6:1 이라 굵고 큰 글자에만 흰색을 얹고, 나머지에는 검은 글자를 써요. lavenderblush 와 mistyrose 는 거의 흰색이라 바탕에 깔아요.',
    tips: ['연분홍 바탕에 hotpink 로 쓴 글은 예뻐 보여도 잘 안 읽혀요. 글자만 mediumvioletred 로 바꿔도 분위기는 그대로예요.', 'accent-color: deeppink 한 줄이면 체크 상자와 라디오 단추도 같은 분홍으로 맞출 수 있어요.'],
    ...colors('hotpink#ff69b4 deeppink#ff1493 palevioletred#db7093 *mediumvioletred#c71585 pink#ffc0cb lightpink#ffb6c1 lavenderblush#fff0f5 mistyrose#ffe4e1', { min: 150 }),
    see: ['val-color-names', 'colors-red', 'colors-purple', 'accent-color', 'fn-color-mix', 'fn-contrast-color'],
    kw: 'pink 분홍색 핑크 핫핑크 딥핑크 연분홍 벚꽃색 자홍 하트 좋아요 색 파스텔 hotpink deeppink palevioletred mediumvioletred lightpink lavenderblush mistyrose',
  },
  {
    id: 'colors-brown', name: '갈색 계열 이름 색', ko: '갈색 열다섯 가지', cat: 'fn', lv: 2, kind: 'val', mdn: 'Web/CSS/named-color', w: 400,
    easy: '나무와 흙, 오래된 종이처럼 따뜻하고 차분한 느낌을 내는 갈색 열다섯 가지예요. 어두운 쪽은 글자와 선에, 밝은 쪽은 바탕에 써요.',
    pro: 'brown 은 흙빛보다 벽돌색에 가까워요. 나무껍질 같은 갈색을 원하면 saddlebrown 이나 sienna 를 골라요. 밝은 쪽에는 먹을거리에서 온 이름이 많아요. wheat 은 밀, cornsilk 은 옥수수 수염, blanchedalmond 는 껍질 벗긴 아몬드라는 뜻이에요. 이쪽은 서로 비슷해서 한 화면에는 하나만 쓰는 편이 깔끔해요.',
    tips: ['cornsilk 바탕에 saddlebrown 으로 글을 쓰면 오래된 책처럼 보이면서도 대비가 6.7:1 이라 잘 읽혀요.', 'chocolate 은 이름과 달리 주황에 가까워요. 진한 초콜릿색을 원하면 saddlebrown 을 써요.'],
    ...colors('*brown#a52a2a *sienna#a0522d *saddlebrown#8b4513 chocolate#d2691e rosybrown#bc8f8f peru#cd853f sandybrown#f4a460 burlywood#deb887 tan#d2b48c wheat#f5deb3 navajowhite#ffdead bisque#ffe4c4 blanchedalmond#ffebcd papayawhip#ffefd5 cornsilk#fff8dc'),
    see: ['val-color-names', 'colors-orange', 'colors-red', 'colors-white', 'background-color', 'fn-contrast-color'],
    kw: 'brown 갈색 밤색 고동색 베이지 나무색 흙색 초콜릿색 브라운 황토색 크림색 종이 느낌 sienna saddlebrown chocolate rosybrown peru sandybrown burlywood tan wheat navajowhite bisque blanchedalmond papayawhip cornsilk',
  },
  {
    id: 'colors-gray', name: '회색 계열 이름 색', ko: '검정과 회색 열 가지', cat: 'fn', lv: 2, kind: 'val', mdn: 'Web/CSS/named-color', w: 420,
    easy: '덜 중요한 글, 가는 선, 누를 수 없는 단추에 두루 쓰는 회색 아홉 가지에 검정을 더했어요. 어두운 것부터 차례로 놓아서, 이름과 밝기가 어긋나는 곳이 보여요.',
    pro: 'gray 가 darkgray 보다 더 어두워요. 이름을 가져온 옛 시스템(X11)의 gray 는 밝은 #bebebe 였는데, 웹은 gray 를 #808080 으로 따로 정했어요. darkgray 는 X11 의 값을 그대로 써서 차례가 뒤집혔어요. gray 와 grey 는 어느 쪽으로 적어도 같은 색이에요. slate 가 붙은 셋은 푸른 기가 돌아서 파란 단추 옆에 잘 어울려요.',
    tips: ['흰 바탕의 작은 글에는 5.5:1 인 dimgray 나 그보다 어두운 색을 써요. gray 는 3.9:1 이라 조금 모자라요.', '어두운 화면도 만든다면 회색을 정해 두지 말고 글자색을 묽게 해요. color-mix(in srgb, currentcolor 60%, transparent) 로 돼요.'],
    html: `<ul>
  <li class="black dark">black #000000</li>
  <li class="darkslategray dark">darkslategray · darkslategrey #2f4f4f</li>
  <li class="dimgray dark">dimgray · dimgrey #696969</li>
  <li class="slategray">slategray · slategrey #708090</li>
  <li class="gray">gray · grey #808080</li>
  <li class="lightslategray">lightslategray · lightslategrey #778899</li>
  <li class="darkgray">darkgray · darkgrey #a9a9a9 <b>gray 보다 밝아요</b></li>
  <li class="silver">silver #c0c0c0</li>
  <li class="lightgray">lightgray · lightgrey #d3d3d3</li>
  <li class="gainsboro">gainsboro #dcdcdc</li>
</ul>`,
    code: `ul {
  padding: 0;
  list-style: none;
  font-size: 13px;
}
li {
  padding: 2px 10px;
  color: black;
}
.dark { color: white; }
.black { background: black; }
.darkslategray { background: darkslategray; }
.dimgray { background: dimgray; }
.slategray { background: slategray; }
.gray { background: gray; }
.lightslategray { background: lightslategray; }
.darkgray { background: darkgray; }
.silver { background: silver; }
.lightgray { background: lightgray; }
.gainsboro { background: gainsboro; }`,
    see: ['val-color-names', 'colors-white', 'val-currentcolor', 'fn-color-mix', 'colors-blue', 'val-system-color'],
    kw: 'gray black 회색 검은색 검정 은색 실버 쥐색 그레이 grey 차이 다크그레이가 더 밝음 무채색 darkslategray dimgray slategray lightslategray darkgray silver lightgray gainsboro',
  },
  {
    id: 'colors-white', name: '하양 계열 이름 색', ko: '하얀색 열다섯 가지', cat: 'fn', lv: 2, kind: 'val', mdn: 'Web/CSS/named-color', w: 440,
    easy: '새하얀 화면이 차갑게 느껴질 때 바탕에 깔기 좋은 하얀색 열다섯 가지예요. ivory 와 linen 은 종이처럼 따뜻하고, aliceblue 와 ghostwhite 는 시원해요.',
    pro: '서로 아주 비슷해서, 칸을 나누려면 여기처럼 테두리가 따로 있어야 해요. 흰색과 가장 차이가 나는 antiquewhite 도 대비가 1.2:1 이에요. azure 는 하늘빛이라는 뜻이지만 CSS 에서는 거의 흰색이에요. 어느 색이나 검은 글자가 잘 읽혀요. 종이에 찍을 때는 브라우저가 바탕색을 빼고 찍는 일이 많아요.',
    tips: ['바탕을 whitesmoke 로, 카드를 white 로 두면 그림자 없이도 카드가 살짝 떠 보여요.', '흰 바탕에서 찍은 사진을 올리면 네모난 자리가 드러나요. 사진에 mix-blend-mode: multiply 를 주면 흰 부분이 스며들어요.'],
    ...colors('white#ffffff snow#fffafa ivory#fffff0 floralwhite#fffaf0 ghostwhite#f8f8ff whitesmoke#f5f5f5 seashell#fff5ee linen#faf0e6 oldlace#fdf5e6 antiquewhite#faebd7 beige#f5f5dc azure#f0ffff aliceblue#f0f8ff mintcream#f5fffa honeydew#f0fff0', { more: '\n  border: 1px solid silver;' }),
    see: ['val-color-names', 'colors-gray', 'colors-brown', 'blend-multiply', 'print-color-adjust', 'background-color'],
    kw: 'white 하얀색 흰색 화이트 아이보리 상아색 미색 크림색 베이지 배경색 연한 바탕 종이색 snow ivory floralwhite ghostwhite whitesmoke seashell linen oldlace antiquewhite beige azure aliceblue mintcream honeydew',
  },

  // ── 되돌리는 값 넷. 부모의 것 · CSS 의 처음 값 · 브라우저의 모습이 저마다 갈리는 자리를 골랐어요
  {
    id: 'val-inherit', name: 'color: inherit', ko: '부모 것을 그대로', cat: 'fn', lv: 2, kind: 'val', mdn: 'Web/CSS/inherit',
    easy: '부모가 쓰는 값을 그대로 가져와요. 알림 상자 속 링크가 브라우저의 파란색 대신 둘레의 글자색을 따라가게 할 때 써요.',
    pro: '글자색은 원래 물려받는 속성인데, 링크에는 브라우저가 파란색을 따로 정해 둬서 부모 색이 닿지 않아요. inherit 은 내가 적은 값이라 그 규칙을 이겨요. 테두리나 여백처럼 원래 물려받지 않는 속성에도 쓸 수 있어요. 이때 width: 50% 같은 값은 셈한 길이가 아니라 50% 그대로 넘어와서, 자식은 부모의 절반이 돼요.',
    tips: ['단추와 입력 칸도 브라우저가 글꼴을 따로 정해 둬요. 처음에 font: inherit 을 넣으면 둘레의 글과 맞아요.', '색이 같아진 링크는 밑줄로 알아봐요. 밑줄까지 지우면 누를 수 있는 글인지 알 수 없어요.', '바로 위 부모의 값이 와요. 더 위의 색을 원하는데 다른 색이 오면, 사이에 낀 요소에 color 가 있는지 살펴봐요.'],
    demo: {
      html: `<p class="late">비행기가 40분 늦어요. <a class="box" href="#">자세히</a></p>
<p class="done">예약이 끝났어요. <a class="box" href="#">표 보기</a></p>
<p class="rule">짐은 두 개까지예요. <a class="box" href="#">규정</a></p>`,
      css: `p { width: 250px; margin: 0 0 8px; padding: 9px 14px; box-sizing: border-box; border-left: 6px solid; text-align: left; font-weight: 600; }
.late { color: #a3360a; background: #ffe9dc; }
.done { color: #17603a; background: #dff3e5; }
.rule { margin: 0; color: #5b2a9d; background: #efe4ff; }`,
      prop: 'color',
      vals: [['inherit', '링크마다 제 상자의 글자색을 따라가요'], ['revert', '브라우저가 링크에 입히는 파란색이에요'], ['initial', '어느 상자에 있든 검은색이에요']],
    },
    see: ['val-global', 'idea-inheritance', 'val-unset', 'val-initial', 'val-currentcolor', 'font'],
    kw: '인헤리트 물려받기 상속 부모 색 링크 파란색 없애기 글꼴 안 맞음 단추 폰트',
  },
  {
    id: 'val-initial', name: 'color: initial', ko: '초깃값으로 되돌리기', cat: 'fn', lv: 3, kind: 'val', mdn: 'Web/CSS/initial',
    easy: '부모가 무슨 색이든, CSS 가 그 속성에 정해 둔 맨 처음 값(초깃값)으로 되돌려요. 글자색이라면 검은색이에요. 어두운 칸에 흰 표를 놓을 때 글자가 묻히지 않게 해요.',
    pro: '초깃값은 속성마다 표준에 하나씩 정해져 있고, 무슨 태그인지는 따지지 않아요. 그래서 div 에 display: initial 을 주면 block 이 아니라 inline 이 되고, 제목에 font-weight: initial 을 주면 굵기가 풀려요. 글자색의 초깃값은 화면 설정에 따라 정해지는 색(CanvasText)이에요. color-scheme: dark 인 화면에서 크롬과 사파리는 흰색, 파이어폭스는 검은색을 돌려줘요.',
    tips: ['브라우저가 원래 보여 주던 모습을 원하면 이 값이 아니라 revert 예요. 가장 많이 헷갈리는 짝이에요.', '지우고 싶은데 값의 이름이 안 떠오를 때도 써요. background: initial 은 배경색과 그림을 모두 지워요.'],
    demo: {
      html: `<div class="night">
  <div class="ticket"><b>부산</b><br>밤 11시 40분<br>7번 타는 곳</div>
  <div class="box ticket"><b>부산</b><br>밤 11시 40분<br>7번 타는 곳</div>
  <span>그냥 둔 표</span>
  <span>값을 준 표</span>
</div>`,
      css: `.night { display: grid; grid-template-columns: 1fr 1fr; gap: 8px 10px; width: 250px; padding: 14px; box-sizing: border-box; border-radius: 12px; background: #16205e; color: #d9e2ff; }
.ticket { padding: 10px 12px; border-radius: 8px; background: #fff; text-align: left; }
.ticket b { font-size: 20px; }
.night span { font-size: 13px; }`,
      prop: 'color',
      vals: [['initial', '부모 색을 잊고 검은색으로 돌아가요'], ['inherit', '부모의 옅은 색을 받아서 흰 표에 묻혀요'], ['unset', '글자색은 물려받는 속성이라 inherit 과 같아요']],
    },
    see: ['val-global', 'val-revert', 'val-unset', 'val-inherit', 'val-system-color', 'all'],
    kw: '이니셜 초깃값 초기화 기본값으로 되돌리기 흰 글자 안 보임 검은색 리셋',
  },
  {
    id: 'val-unset', name: 'all: unset', ko: '물려받거나 초깃값으로', cat: 'fn', lv: 3, kind: 'val', mdn: 'Web/CSS/unset',
    easy: '정해 둔 값을 없던 일로 해요. 원래 물려받는 속성은 부모 것을 따르고, 나머지는 초깃값으로 돌아가요. 단추를 둘레의 글과 똑같이 보이게 할 때 써요.',
    pro: 'all 에 쓰면 글꼴과 글자색은 부모를 따르고 테두리와 배경, 여백은 사라져요. 브라우저가 입힌 모습까지 지워서 글자만 남지만, 여전히 단추라 키보드로 옮겨 가고 누를 수 있어요. 다만 옮겨 왔을 때의 테두리(outline)도 함께 지워져요. :focus-visible 에 다시 그려 주지 않으면 어디에 있는지 안 보여요.',
    tips: ['all: unset 은 규칙의 맨 앞에 적어요. 뒤에 적으면 위에서 꾸민 것까지 모두 지워요.', 'cursor 도 부모를 따라요. 파이어폭스에서는 단추 글자 위에 글을 고르는 막대가 나와요. 손가락을 원하면 cursor: pointer 를 다시 적어요.', '사용자 속성(--main 같은 변수)과 direction 은 all 이 건드리지 않아요.'],
    demo: {
      html: `<h3><button>짐은 몇 개까지예요?</button></h3>
<h3><button class="box">표를 바꿀 수 있어요?</button></h3>
<small>위는 그냥 둔 단추, 아래는 값을 준 단추예요.</small>`,
      css: `h3 { display: flex; justify-content: space-between; width: 250px; margin: 0; padding: 11px 4px; box-sizing: border-box; border-bottom: 2px solid #3451c6; color: #3451c6; font-size: 19px; }
h3::after { content: '+'; }
small { display: block; margin-top: 10px; color: #555; }`,
      prop: 'all',
      vals: [['unset', '제목의 글꼴과 크기, 색을 그대로 따라요'], ['initial', '부모도 안 따라요. 글꼴까지 초깃값이에요'], ['revert', '브라우저가 입힌 단추 모습이에요'], ['inherit', '아래 선과 여백까지 부모를 따라 해요']],
    },
    see: ['all', 'val-global', 'val-revert', 'val-initial', 'focus-visible', 'appearance-none'],
    kw: '언셋 모두 지우기 초기화 단추 모양 없애기 버튼 리셋 스타일 제거 글자만',
  },
  {
    id: 'val-revert', name: 'all: revert', ko: '브라우저가 입힌 모습으로', cat: 'fn', lv: 3, kind: 'val', mdn: 'Web/CSS/revert', since: 2020,
    easy: '내가 쓴 규칙을 걷어 내고 브라우저가 원래 보여 주던 모습으로 되돌려요. 초기화 CSS 로 밋밋해진 제목과 목록을 글 안에서만 되살릴 때 써요.',
    pro: '사이트의 CSS 를 없던 일로 하고, 사용자가 브라우저에 정해 둔 설정과 브라우저의 기본 규칙까지 물러나요. 그래서 h2 는 다시 크고 굵어지고 ul 에는 점이 찍혀요. 브라우저가 따로 정해 둔 것이 없는 속성은 unset 과 같아요. 문단의 글자색이 그래요. 검은색으로 돌아가지 않고 부모 색을 따라요.',
    tips: ['글쓰기 도구로 쓴 본문처럼 태그가 제각각인 곳에 좋아요. .post :is(h2, ul, a) { all: revert; } 한 줄이면 되살아나요.', '규칙 전부가 아니라 @layer 로 나눈 층 하나만 걷어 내려면 revert-layer 를 써요.', '브라우저의 기본 모습은 조금씩 달라요. 크기가 똑같아야 하는 곳이면 값을 직접 적어요.'],
    demo: {
      html: `<div class="page">
  <div>
    <small>초기화한 글</small>
    <h2>준비물</h2>
    <ul><li>여권</li><li>충전기</li></ul>
    <a href="#">더 보기</a>
  </div>
  <div>
    <small>값을 준 글</small>
    <h2 class="box">준비물</h2>
    <ul class="box"><li>여권</li><li>충전기</li></ul>
    <a class="box" href="#">더 보기</a>
  </div>
</div>`,
      css: `h2, ul, a { margin: 0; padding: 0; font: inherit; color: inherit; list-style: none; text-decoration: none; }
.page { display: flex; gap: 10px; text-align: left; font-size: 12px; }
.page div { width: 120px; padding: 8px 12px; box-sizing: border-box; border: 1px solid #c9cfdd; border-radius: 8px; background: #fff; }
.page small { display: block; color: #3451c6; font-weight: 600; }`,
      prop: 'all',
      vals: [['revert', '제목은 크게, 목록에는 점, 링크는 파란 밑줄'], ['unset', '초기화한 글처럼 밋밋해요'], ['initial', '부모의 글자 크기도 잊고 초깃값이 돼요']],
    },
    see: ['val-global', 'val-revert-layer', 'val-unset', 'val-initial', 'idea-reset', 'idea-cascade'],
    kw: '리버트 되돌리기 기본 스타일 복구 리셋 취소 목록 점 사라짐 제목 작아짐 본문',
  },
] satisfies CssEntry[]

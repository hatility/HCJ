// CSS 속성 무대: 값을 바꾸면 바로 달라지는 작은 화면. 자주 쓰는 틀을 미리 만들어 둬요.
// 무대는 그림자 DOM 안에 그려서 사이트의 CSS 와 섞이지 않아요.
import type { CssEntry, Demo, Src, StageKind } from '../types'
import { expandCss } from '../lib/fmtcss'

// 빈칸도 %20 으로 바꿔요. 그래야 srcset 처럼 빈칸으로 값을 나누는 곳에도 그대로 넣을 수 있어요
const uri = (svg: string) => 'data:image/svg+xml,' + svg.replace(/</g, '%3C').replace(/>/g, '%3E').replace(/#/g, '%23').replace(/ /g, '%20')
/** 예시에 쓰는 그림 (산과 해, 가로 160 세로 100). 바깥 주소를 쓰지 않으려고 data: 로 둬요 */
export const PIC = uri("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 160 100'><rect width='160' height='100' fill='#bfd7ff'/><circle cx='118' cy='30' r='14' fill='#ffd65a'/><path d='M0 100 48 44 84 78 112 56 160 100Z' fill='#4f7a5a'/><path d='M0 100 30 72 60 100Z' fill='#375a41'/></svg>")
/** 두 번째 그림 (밤, 세로로 긴 100 × 140). 그림을 바꿔 끼우는 예시에 써요 */
export const PIC2 = uri("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 140'><rect width='100' height='140' fill='#1f2a5c'/><circle cx='70' cy='34' r='16' fill='#f4f1d0'/><circle cx='24' cy='22' r='2' fill='#fff'/><circle cx='42' cy='58' r='2' fill='#fff'/><path d='M0 140 34 84 62 118 80 100 100 140Z' fill='#0f1738'/></svg>")
/** 짧은 '삑' 소리 (0.25초). audio 예시에 써요 */
export const BEEP = (() => {
  const rate = 8000, n = 2000, b = new Uint8Array(44 + n), v = new DataView(b.buffer)
  const str = (o: number, s: string) => { for (let i = 0; i < s.length; i++) b[o + i] = s.charCodeAt(i) }
  str(0, 'RIFF'); v.setUint32(4, 36 + n, true); str(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true)
  v.setUint32(24, rate, true); v.setUint32(28, rate, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true); str(36, 'data'); v.setUint32(40, n, true)
  for (let i = 0; i < n; i++) b[44 + i] = 128 + Math.round(60 * Math.sin((i / rate) * 2 * Math.PI * 660) * Math.min(1, (n - i) / 400))
  let bin = ''
  for (const x of b) bin += String.fromCharCode(x)
  return 'data:audio/wav;base64,' + btoa(bin)
})()

export interface Stage { html: string; css: string }
export const STAGES: Record<StageKind, Stage> = {
  // 상자 하나. 테두리 · 배경 · 그림자처럼 상자 자체를 꾸미는 속성에 써요
  box: { html: '<div class="box">상자</div>', css: '.box { display: inline-block; padding: 14px 22px; background: #dbe1ff; color: #16205e; font-weight: 600; }' },
  // 두세 줄짜리 문단. 글자 · 줄 속성에 써요
  text: { html: '<p class="box">웹 페이지의 글자는 CSS 로 크기와 굵기, 색을 정해요. 줄이 바뀌면 줄 사이도 보여요.</p>', css: '.box { margin: 0; width: 230px; text-align: left; word-break: keep-all; }' },
  // 상자 안에 작은 상자 셋. 플렉스 · 그리드처럼 안의 것을 놓는 속성에 써요 (.box 가 바깥 상자)
  row: { html: '<div class="box"><div>하나</div><div>둘</div><div>셋</div></div>', css: '.box { width: 250px; min-height: 100px; background: #eef0ff; outline: 1px dashed #9aa5e8; }\n.box > div { padding: 6px 12px; background: #3451c6; color: #fff; border-radius: 6px; outline: 2px solid #fff; }' },
  // 안쪽 여백이 보이게, 내용에 색을 칠한 상자
  pad: { html: '<div class="box"><span>내용</span></div>', css: '.box { display: inline-block; background: #dbe1ff; }\n.box span { display: inline-block; padding: 2px 10px; background: #3451c6; color: #fff; }' },
  // 바깥 여백이 보이게, 점선 울타리 안에 넣은 상자
  mar: { html: '<div class="wrap"><div class="box">상자</div></div>', css: '.wrap { display: inline-block; outline: 1px dashed #9aa5e8; background: #f4f5ff; }\n.box { padding: 10px 18px; background: #dbe1ff; color: #16205e; font-weight: 600; }' },
  // 그림 한 장 (가로로 긴 그림을 정사각형 칸에 넣어 둠)
  img: { html: `<img class="box" src="${PIC}" alt="">`, css: '.box { display: block; width: 150px; height: 150px; background: #eef0ff; }' },
  // 목록
  list: { html: '<ul class="box"><li>서울</li><li>부산</li><li>제주</li></ul>', css: '.box { margin: 0; padding-left: 28px; text-align: left; }' },
  // 표 (빈 칸 하나 있음)
  table: { html: '<table class="box"><caption>도시별 날씨</caption><tr><th>도시</th><th>기온</th></tr><tr><td>서울</td><td>3도</td></tr><tr><td>제주</td><td></td></tr></table>', css: '.box { border: 1px solid #7b88d9; }\nth, td { border: 1px solid #7b88d9; padding: 4px 12px; }\nth { background: #eef0ff; }' },
  // 내용이 넘치는 작은 상자. overflow · 스크롤 속성에 써요
  scroll: { html: '<div class="box"><p>첫째 줄이에요.</p><p>둘째 줄이에요.</p><p>셋째 줄이에요.</p><p>넷째 줄이에요.</p><p>다섯째 줄이에요.</p><p>여섯째 줄이에요.</p></div>', css: '.box { width: 210px; height: 96px; padding: 8px 12px; background: #eef0ff; text-align: left; }\n.box p { margin: 0 0 6px; }' },
  // 겹쳐 놓은 상자 셋 (.box 가 가운데 '나'). z-index · 섞기 속성에 써요
  stack: { html: '<div class="wrap"><div class="a">가</div><div class="box">나</div><div class="c">다</div></div>', css: '.wrap { position: relative; width: 210px; height: 124px; }\n.wrap > div { position: absolute; width: 96px; height: 72px; display: grid; place-items: center; color: #fff; font-weight: 700; }\n.a { left: 8px; top: 6px; background: #b3400a; }\n.box { left: 56px; top: 26px; background: #3451c6; }\n.c { left: 104px; top: 46px; background: #6c5e00; }' },
  // 제목과 글이 든 카드
  card: { html: '<div class="box"><b>제주</b><p>비가 오고 바람이 불어요.</p></div>', css: '.box { width: 190px; padding: 14px 16px; background: #fff; border: 1px solid #d5d9e0; text-align: left; }\n.box p { margin: 4px 0 0; color: #555; }' },
  // 글자를 적는 칸
  input: { html: '<input class="box" value="글자를 적어 보세요" aria-label="글 적는 칸">', css: '.box { width: 200px; padding: 8px 10px; font: inherit; }' },
}

/** 무대 안 바탕 글꼴. 그림자 DOM 맨 위에 들어가요.
 *  사이트 body 의 줄바꿈 설정(keep-all · anywhere)이 물려 내려오지 않게, 빈 페이지의 처음 값으로 되돌려요 */
/** 무대의 바탕 상자. div 가 아니라서, 예시의 div { … } 가 바탕까지 칠하지 않아요 */
export const STAGE_ROOT = ".stage-root { display: block; font: 14px/1.5 system-ui, -apple-system, 'Apple SD Gothic Neo', 'Noto Sans KR', sans-serif; color: #1b1d22; text-align: center; max-width: 100%; word-break: normal; overflow-wrap: normal; font-feature-settings: normal; }"

export function stageOf(d: Demo): Stage & { target: string; base: string } {
  const preset = d.on ? STAGES[d.on] : d.html ? undefined : STAGES.box
  return { html: d.html ?? preset!.html, css: [preset?.css, d.css].filter(Boolean).join('\n'), target: d.target ?? '.box', base: d.base ?? '' }
}
const decls = (base: string) => base.split(';').map((x) => x.trim()).filter(Boolean)
/** 화면에 보여 줄 규칙 글: '.box {\n  display: flex;\n  gap: 12px;\n}' */
export function demoRule(e: CssEntry, value: string): string {
  const d = e.demo!
  const target = d.target ?? '.box'
  if (d.pseudo) {
    const base = decls(d.base ?? '')
    return expandCss((base.length ? `${target} {\n${base.map((x) => `  ${x};`).join('\n')}\n}\n` : '') + `${target}${d.pseudo} {\n  ${d.prop ?? e.name}: ${value};\n}`)
  }
  return expandCss(`${target} {\n${[...decls(d.base ?? ''), `${d.prop ?? e.name}: ${value}`].map((x) => `  ${x};`).join('\n')}\n}`)
}
/** 작업대로 보낼 코드 한 벌. 무대 CSS 는 짧게 적어 두었으니 여기서 한 줄에 선언 하나로 펼쳐요 */
export function demoSrc(e: CssEntry, value: string): Src {
  const s = stageOf(e.demo!)
  const top = ['body {\n  font-family: system-ui, sans-serif;\n  padding: 24px;\n}', s.css].filter(Boolean).join('\n')
  return { html: s.html, css: expandCss(`${top}\n\n/* 아래 값을 바꿔 보세요 */\n${demoRule(e, value)}`) + '\n' }
}

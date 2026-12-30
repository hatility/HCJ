// HCJ 사전의 자료 틀. 항목(글)을 쓰는 사람은 이 파일과 개발/문서/글쓰기-기준.md 를 같이 봐요.

export type Lang = 'html' | 'css' | 'js'
/** 1 처음 만나는 것 · 2 자주 쓰는 것 · 3 깊이 들어가는 것 */
export type Lv = 1 | 2 | 3
/** 실행 창에 보내는 코드 한 벌. module 이면 JS 를 모듈(type="module")로 돌려요 */
export interface Src { html?: string; css?: string; js?: string; module?: boolean }

/** 세 언어가 같이 쓰는 칸 */
export interface Entry {
  /** 주소에 쓰는 이름. 영문 소문자 · 숫자 · 하이픈만. plan.ts 의 목록에 있는 것만 써요 */
  id: string
  /** 화면에 보이는 코드 이름: '<button>' · 'border-radius' · 'arr.map()' */
  name: string
  /** 우리말 이름. 짧게(열두 자 안쪽), 명사로 끝내요: '단추' · '모서리 둥글기' */
  ko: string
  /** 갈래 id (plan.ts 의 CATS) */
  cat: string
  /** 이 항목이 든 파일('js/array.ts' 의 array). 적지 않아요: npm run light 가 색인에 넣어 줘요 (화면이 그 파일만 받게요) */
  file?: string
  lv: Lv
  /** 입문 설명. 한두 문장, 쉬운 낱말로. 처음 보는 사람이 읽고 뜻을 알 수 있게 (화면에서는 본문과 함께 와서, 목록은 빈 글도 견뎌야 해요) */
  easy: string
  /** 전문 설명. 정확한 동작 · 조건 · 예외. 두세 문장 */
  pro?: string
  /** 주의할 점 · 자주 하는 실수. 한 줄에 한 문장, 셋까지 */
  tips?: string[]
  /** 함께 보기. 같은 언어는 id 만, 다른 언어는 'css:cursor' · 'js:add-event-listener' · 'html:button' */
  see?: string[]
  /** 찾는 말. 이름 · 설명에 없지만 사람들이 찾을 만한 낱말을 띄어쓰기로: '가운데 정렬 중앙' */
  kw?: string
  /** 주요 브라우저가 모두 지원하기 시작한 해. 2020년 뒤에 생긴 것만, 확실할 때만 적어요 */
  since?: number
  /** MDN 문서 경로 ('Web/CSS/gap'). 안 적으면 규칙으로 만들어요 (HTML 요소 · CSS 속성만). 맞는 문서가 없으면 '' 로 적어서 링크를 빼요 */
  mdn?: string
  /** 이제는 쓰지 않기를 권하는 것 (옛 코드에서 보이는 것) */
  old?: boolean
  /** 헷갈리는 짝(kind: 'vs')의 견주는 표. of 는 견주는 이름들, rows 의 한 줄은 [무엇을 견주는지, 첫째는, 둘째는 …] */
  vs?: { of: string[]; rows: string[][] }
  /** 목록 그림을 이 너비(px)의 작은 화면으로 그려요. 화면에 붙는 것(fixed) · 100vh · 너비를 꽉 채우는 것만 적어요. 안 적으면 내용 크기에 맞춰요 */
  w?: number
  /** 목록 그림에서 움직임을 멈춰 둘 자리 (0~1, 기본 0.4) */
  still?: number
}

// ─── HTML ───
/** [속성 이름, 뜻, 값 예] */
export type Attr = [name: string, ko: string, vals?: string]
export interface HtmlEntry extends Entry {
  /** el 요소 · input 입력 칸 종류 · attr 속성 · idea 개념 · char 특수 문자 · role 역할 · why 왜 안 되지 · vs 헷갈리는 짝 · make 만들기 */
  kind: 'el' | 'input' | 'attr' | 'idea' | 'char' | 'role' | 'why' | 'vs' | 'make'
  /** 왜 안 되지?(kind: 'why'): 안 되는 HTML. code 에는 고친 HTML 을 적어요 */
  bad?: string
  /** 왜 안 되지?: 코드를 그려서는 볼 수 없는 것(깨진 글자 · 서버가 받은 값 · 휴대폰 화면)을 흉내 낸 그림 [안 될 때, 고친 뒤] */
  views?: [bad: string, good: string]
  /** 요소가 기본으로 놓이는 꼴. block 줄 전체 · inline 글자처럼 · hidden 화면에 없음 · etc 그 밖(표 칸 · 목록 줄 · 뜨는 창) · svg <svg> 안 · math <math> 안 */
  box?: 'block' | 'inline' | 'hidden' | 'etc' | 'svg' | 'math'
  /** 닫는 태그가 없는 요소 */
  void?: boolean
  /** 고쳐 볼 수 있는 예시 HTML. 열두 줄 안쪽 */
  code: string
  /** 화면에 그릴 때 code 대신 쓰는 HTML (그림 주소를 data: 로 바꿀 때 등) */
  view?: string
  /** 예시에 곁들이는 CSS (없어도 돼요) */
  css?: string
  /** 자주 쓰는 속성 */
  attrs?: Attr[]
  /** 주로 들어가는 곳 (요소 id) */
  parent?: string[]
  /** 안에 주로 넣는 것 (요소 id) */
  child?: string[]
  /** 접근성 역할 (암묵적 ARIA role): 'button' · 'navigation' · '없음' */
  role?: string
  /** 화면에 보이지 않는 요소, 실행 화면에서는 고친 표가 안 나는 왜 안 되지? (미리보기 대신 안내를 보여 줘요) */
  nosee?: boolean
  /** 화면 낭독기가 예시를 읽는 말: '닫기, 단추'. 눈에 보이지 않는 것(aria-* · role)을 그림으로 보여 줄 때 써요 */
  say?: string
}

// ─── CSS ───
/** 속성 무대의 기본 틀. src/data/stage.ts 에 생김새가 있어요 */
export type StageKind = 'box' | 'text' | 'row' | 'pad' | 'mar' | 'img' | 'list' | 'table' | 'scroll' | 'stack' | 'card' | 'input'
export interface Demo {
  /** 미리 만들어 둔 무대. html 을 직접 쓰면 안 적어도 돼요 */
  on?: StageKind
  /** 무대에 올릴 HTML. 값이 들어갈 요소에 class="box" 를 붙여요 */
  html?: string
  /** 무대에 곁들이는 CSS (무대 틀의 CSS 뒤에 붙어요) */
  css?: string
  /** 대상에 미리 주는 선언: 'display: flex; gap: 8px' */
  base?: string
  /** 값이 들어갈 요소의 선택자. 기본 '.box' */
  target?: string
  /** 바꿔 볼 속성 이름. 기본은 항목의 name (단위 · 함수 항목은 꼭 적어요) */
  prop?: string
  /** [값, 그 값의 뜻] 넷 안팎. 첫 값이 목록 그림에 쓰여요 */
  vals: [value: string, ko: string][]
  /** 마우스를 올려야 보이는 무대 (안내 글을 띄워요) */
  hover?: boolean
  /** 값을 대상 요소가 아니라 그 가상 요소에 넣어요 (content 처럼 가상 요소에서만 뜻이 있는 속성) */
  pseudo?: '::before' | '::after' | '::marker' | '::placeholder' | '::first-letter' | '::first-line' | '::selection'
}
export interface SelDemo {
  /** 연습용 HTML (여덟 줄 안쪽) */
  html: string
  /** 처음 적혀 있는 선택자 */
  pick: string
  /** 고른 요소에 줄 선언. 안 적으면 색으로 칠해 보여 줘요. 가상 요소는 꼭 적어요: "content: '★ '" */
  decl?: string
}
export interface CssEntry extends Entry {
  /** prop 속성 · val 속성의 값 하나 · sel 선택자 · unit 단위 · fn 함수와 값 · at @규칙 · idea 개념 · why 왜 안 되지 · vs 헷갈리는 짝 · make 만들기 */
  kind: 'prop' | 'val' | 'sel' | 'unit' | 'fn' | 'at' | 'idea' | 'why' | 'vs' | 'make'
  /** 왜 안 되지?(kind: 'why'): 안 되는 CSS. code 에는 고친 CSS 를 적어요. html 은 둘이 같이 써요 */
  bad?: string
  /** 왜 안 되지?: 코드를 그려서는 볼 수 없는 것(화면 폭에 따라 바뀌는 것 …)을 흉내 낸 그림 [안 될 때, 고친 뒤] */
  views?: [bad: string, good: string]
  /** 속성 무대: 값을 바꾸면 바로 달라져요 (prop 은 꼭, 단위 · 함수도 되도록) */
  demo?: Demo
  /** 선택자 무대: 선택자를 고치면 고른 요소가 칠해져요 (sel 은 꼭) */
  sel?: SelDemo
  /** 고쳐 보는 CSS 예시. demo · sel 이 없으면 꼭 적어요 */
  code?: string
  /** code 와 짝인 HTML */
  html?: string
  /** 전문: 문법 ('<length> | <percentage> | auto') */
  syntax?: string
  /** 전문: 초깃값 */
  init?: string
  /** 전문: 물려받는지 (상속) */
  inh?: boolean
  /** 전문: 적용 대상. 모든 요소면 안 적어요 */
  applies?: string
  /** 전문: 값이 바뀔 때 부드럽게 이어질 수 있는지 */
  anim?: boolean
  /** 단축 속성이 묶는 세부 속성 이름들 */
  parts?: string[]
}

// ─── JS ───
/** JS 항목의 그림에 적는 값: 글 하나, 배열의 칸들, 객체의 이름과 값 */
export type PicVal = string | string[] | Record<string, string>
/** JS 항목의 그림. 예시를 진짜로 돌려서 만들어요 (scripts/pics.mjs → data/js/pics/) */
export interface JsPicData {
  /** 식에 쓴 변수의 이름과 처음 값 */
  as?: string
  of?: PicVal
  do?: string
  to?: PicVal
  /** to 가 돌려준 값이 아니라 바뀐 그 변수예요 (push 처럼 원본을 바꾸는 것) */
  self?: 1
  /** Set 이 들어 있어요: 번호로 꺼낼 수 없으니 칸 밑에 자리 번호를 적지 않아요 */
  set?: 1
  /** 식과 결과 여러 줄. 왜 안 되지?(why)는 [안 되는 줄, 찍힌 것], [고친 줄, 찍힌 것] 두 줄이에요 */
  rows?: [string, string][]
  /** 콘솔에 찍힌 줄: 종류(log · warn · error), 글, 들여 쓴 단계 */
  log?: [string, string, number?][]
  /** 돌린 뒤의 화면 (만들기 · 캔버스). 자바스크립트 없이도 그려지는 HTML 이에요 */
  snap?: string
}
export interface JsEntry extends Entry {
  /** syntax 문법 · method 메서드 · prop 속성 · func 함수 · class 클래스 · api 브라우저 기능 · event 이벤트 · idea 개념 · msg 오류 글 · why 왜 안 되지 · vs 헷갈리는 짝 · make 만들기 */
  kind: 'syntax' | 'method' | 'prop' | 'func' | 'class' | 'api' | 'event' | 'idea' | 'msg' | 'why' | 'vs' | 'make'
  /** 서명: 'arr.map(fn)' · 'str.slice(start, end)' */
  sig?: string
  /** [넣는 값 이름, 뜻] */
  params?: [name: string, ko: string][]
  /** 돌려주는 값: '새 배열' · '찾은 요소 또는 undefined' */
  ret?: string
  /** 원본을 바꾸는지. 배열 · 객체 메서드는 꼭 적어요 */
  mut?: boolean
  /** 프로미스를 돌려주는지 */
  async?: boolean
  /** 돌려 볼 수 있는 예시. console.log 로 결과가 보이게, 열다섯 줄 안쪽 */
  code: string
  /** 화면(DOM) · 브라우저 기능이 필요한 예시면 적어요. 보여 줄 것이 없으면 '' */
  html?: string
  css?: string
  /** 열자마자 돌리지 않아요 (alert 처럼 창이 뜨거나 허락을 묻는 것) */
  manual?: boolean
  /** 여기서는 돌릴 수 없는 예시 (파일이 여러 개 있어야 하거나 서버가 있어야 하는 것). 코드만 보여 줘요 */
  norun?: boolean
  /** 모듈로 돌려야 하는 예시 (맨 바깥에서 await 를 쓰는 것) */
  module?: boolean
  /** 편집기에서 이 낱말에 커서를 두면 이 항목을 보여 줘요. 안 적으면 name 에서 뽑아요 */
  tok?: string[]
  /** 오류 글(kind: 'msg'): 그 오류가 나는 코드. 왜 안 되지?(kind: 'why'): 오류는 없는데 뜻대로 안 되는 코드. code 에는 고친 코드를 적어요 */
  bad?: string
  /** 오류 글: 같은 오류를 브라우저마다 어떻게 말하는지 [크롬 · 엣지, 사파리, 파이어폭스] */
  says?: [chrome: string, safari: string, firefox: string]
  /** 오류 글: 그 글을 알아보는 정규식. 콘솔의 오류를 이 항목으로 잇고, 오류 글을 붙여 넣어 찾을 때 써요. says 셋에 모두 맞아야 해요 */
  err?: string
  /** 정규식 모음(cat: 'find'): [정규식, 글]. 글에서 찾은 곳을 칠해서 보여 줘요. 정규식은 code 에 적은 것과 글자까지 같아야 해요 */
  hit?: [re: string, text: string]
  /** 응답 번호 · 헤더(cat: 'http'): 브라우저와 서버가 차례로 보내는 줄. 둘에서 넷 */
  talk?: [who: '브라우저' | '서버', line: string][]
  /** 만들기: 목록 그림을 찍기 전에 할 일 ('document.querySelector("#open").click()'). 눌러야 보이는 것만 적어요 */
  act?: string
  /** 목록과 항목 화면의 그림. 손으로 적지 않아요 (npm run pics 가 만들어요) */
  pic?: JsPicData
}

export type AnyEntry = HtmlEntry | CssEntry | JsEntry

// ─── 배우기 ───
export interface Step {
  /** 할 일 한 문장: 'h1 태그로 제목을 써 보세요' */
  text: string
  /** 실행 창 안에서 참 · 거짓을 내는 식. $ · $$ · css · text · logs · src · click · type · wait 를 쓸 수 있어요 */
  check: string
  /** 막혔을 때 보여 줄 도움말 */
  hint?: string
}
export interface Lesson {
  /** 'html-01' */
  id: string
  title: string
  /** 이 단계를 마치면 할 수 있는 것 한 줄 */
  goal: string
  /** 설명 문단. `코드` 와 **굵게** 만 쓸 수 있어요. 문단 넷 안쪽 */
  body: string[]
  /** 처음 코드 */
  start: Src
  /** 고칠 수 있는 칸. 첫 번째가 주인공이에요 */
  edit: Lang[]
  steps: Step[]
  /** 정답 (검사 · 정답 보기에 써요). 모든 steps 를 통과해야 해요 */
  answer: Src
  /** 관련 사전 항목: 'html:h1' */
  see?: string[]
}

// ─── 수준 알아보기 ───
export interface Quiz {
  /** 'html-1-01' (언어-단계-번호) */
  id: string
  /** 1 입문 · 2 기초 · 3 중급 · 4 고급 */
  lv: 1 | 2 | 3 | 4
  /** 주제 (plan.ts 의 FAMILIES id) */
  topic: string
  q: string
  code?: string
  /** code 의 언어. 안 적으면 문제의 언어 */
  codeLang?: Lang
  /** 보기 넷. 첫 번째가 정답이에요 (화면에서 섞어요) */
  pick: [string, string, string, string]
  /** 풀이 한두 문장 */
  why: string
  see?: string[]
  /** JS 만: code 를 돌려 찍힌 값이 정답(pick[0])과 같은지 검사해요 */
  run?: boolean
}

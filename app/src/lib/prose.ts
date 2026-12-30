// 설명 글 속의 코드 낱말 찾기. 사전의 글은 th, overflow-x: auto, arr.map(fn) 처럼 코드를 꾸밈없이 적어서,
// 우리말 사이에 끼어 있는 영문 낱말 가운데 코드인 것을 골라 코드 모양으로 보여 줘요.
// 규칙은 어림이에요: 소문자로 시작하면 코드, 대문자 낱말은 JS 에 있는 이름만. 잘못 잡는 낱말은 NAMES · PLAIN 에 적어요

const KO = '가-힣ㄱ-ㅎㅏ-ㅣ'
const STR = `'[^'\\n]{0,60}?'|"[^"\\n]{0,60}?"|\`[^\`\\n]{0,60}?\``
// 괄호 안: 글자열이 아니면 한글이 없어야 해요. th(머리 칸) 의 괄호는 부르기가 아니라 풀이예요
const IN = `(?:${STR}|[^()${KO}'"])*`
const ARGS = `\\((?:${STR}|\\((?:${STR}|\\(${IN}\\)|[^()${KO}'"])*\\)|[^()${KO}'"])*\\)`
/** 중괄호는 세 겹까지: { total: { amount: { value } } } */
const brace = (inside = '') => `\\{(?:${STR}|${inside}[^{}${KO}'"])*\\}`
const BRACE = brace(`${brace(`${brace()}|`)}|`)
const SUB = `\\[(?:${STR}|[^\\]${KO}'"\\s])*\\]`
/** 거듭제곱(2^53)까지 한 수로 봐요 */
const NUM = `-?(?:\\d[\\d.,]*\\d|\\d)(?:e[+-]?\\d+|[a-z%]*)(?:\\^-?\\w+)?`
/** 글 속에서 코드로 볼 단위 (%는 보통 글에도 많아서 빼요) */
const UNIT = `\\d[\\d.]*(?:px|fr|r?em|r?lh|ex|ch|cap|ic|[dsl]?v(?:w|h|i|b|min|max)|cq(?:w|h|i|b|min|max)|deg|g?rad|turn|m?s|dpi|dpcm|dppx|n)(?![\\w])`
const OP = `(?:&&|\\|\\||\\?\\?|\\*\\*|<<|>>>?)=?|[=!]==?|=>|[+*/%&|^-]=|\\+\\+|--|<=|>=`
/** 홀로 선 기호 뒤에 붙는 말: '/ 는 나누기', '% 를 쓰면' */
const JOSA = `(?:은|는|이|가|을|를|로|으로|에|에서|와|과|의|도|만|나|이나|처럼|보다|부터|까지|예요|이에요|뒤|뒤에|뒤의|뒤처럼|앞|앞에|앞의|다음|기호|하나|하나만|같은|뿐|없이|왼쪽이?|오른쪽이?)`
/** 늘어놓은 특수 문자 하나 */
const SIGN = `(?:=>|[.,*+?^$|\\\\/~!@#%&=<>:;_'"\`-]|\\{ ?\\}|\\( ?\\)|\\[ ?\\]|\\((?= ))`
const TERM = `(?:\\(${NUM}(?: (?:${OP}|[+*/%<>-]) ${NUM})*\\)|${NUM})`
const TOKEN = new RegExp([
  // 괄호 안의 영문 풀이는 코드가 아니에요: 맨 위 층(top layer)
  `(?<=[${KO}]\\()[a-z]+(?: [a-z]+)+(?=\\))`,
  // 태그: <a href> · <!doctype html> · <slot name="이름"> · <v 가람> · JSX 의 <>…</>
  `<[/!]?[a-z](?:"[^"\\n]*"|[^<>"${KO}])*>`,
  `<v [${KO}]+>|<>…<\\/>`,
  `<!--|-->`,
  // 주석의 여닫는 기호: /* */ · /* · */ · (/* */, //)
  `\\/\\*\\*? ?\\*\\/|\\/\\*\\*?(?= )|\\*\\/|(?<= )\\/\\/(?=\\))`,
  // 글자 앞에 뜻을 붙인 템플릿: String.raw`…`
  "[A-Za-z_$][\\w$.]*`[^`\\n]*`",
  // 역슬래시로 시작하는 것: \\d · \\u{1F308} · \\p{L} · \\k<이름> · 윈도의 주소 C:\\
  `[A-Z]:\\\\[\\w${KO}\\\\]*`,
  `\\\\(?:[pPuq]\\{[^{}\\n]*\\}|[\\dA-F]{4,6}(?![\\w])|k<[^<>\\s]+>|x[0-9a-fA-F]{2}|u[0-9a-fA-F]{4}|[A-Za-z0-9\\\\'"/])[+*?]?`,
  // 정규식의 묶음: (?=Y) · (?<이름> ) · X(?!Y), 욕심 부리는 기호: .* · .*?
  `(?:(?<![\\w])[A-Z]|\\^)?\\(\\?(?:[a-z]*(?:-[a-z]+)?:|[=!]|<[=!]|<[^<>\\s]+>)(?:[^()${KO}\\n]*|[${KO}]{1,4})\\)[A-Z$]?`,
  // 잇달아 붙은 묶음과 역슬래시가 든 묶음: ('|")(.*?) · (\\d+) · (^|\\s)
  `\\(\\?[a-z-]+\\)|(?:\\([^()\\s${KO}]+\\)){2,}|\\([^()\\s${KO}]+\\)[+*?](?= )|(?<![${KO}])\\([^()\\s${KO}]*\\\\[^()\\s${KO}]*\\)`,
  `\\{\\w*,?\\w*\\}\\?(?= )`,
  `(?<=^|[\\s(])(?:\\.[*+]\\??|[*+?]\\?(?= ))`,
  STR,
  `(?<![\\w&?=])\\w*(?:&#?\\w+;)+\\w*`,
  // 주소: https://example.com/jeju · https:// 로 시작하면 · data-* · aria-*
  `(?:https?|wss?|file|ftp|chrome):\\/\\/[\\w.:/?#%=&-]*`,
  // 주소의 조각: /blog?page=2 · /trips/2 · /favicon.ico · ?v=2
  `(?<=^|[\\s(])\\/[a-z][\\w/.-]*\\?[a-z]\\w*=[^\\s,)]*`,
  `(?<=^|[\\s(])\\/[a-z][\\w-]*(?:[/.][\\w-]+)+\\/?(?![\\w\\\\+*?(\\[])`,
  `(?<![\\w.])\\.{1,2}\\/[\\w./-]*\\w|(?<=^|[\\s(])\\/[a-z][\\w-]*\\/?(?=[ ,)]|$)|(?<![\\w/])\\d{4}\\/[a-z]\\w*|(?<![\\w./<-])[a-z]\\w*\\/(?= [${KO}])`,
  `(?<=^|[\\s(])\\?[a-z]\\w*=[\\w.%-]*\\w(?:&\\w+=[\\w.%-]*\\w)*`,
  `(?<![\\w-])[a-z][a-z-]*-\\*`,
  `[a-z][\\w-]*="[^"\\n]*"`,
  // 주소 뒤에 붙는 것: area=busan&max=10 · ?q=제주 · &body= · jeju.html#:~:text=우산
  `(?:[\\w./-]*\\w)?#:~:(?:text=(?:[^\\s]*[^\\s.,)])?)?`,
  `[a-z]\\w*=[\\w.%-]*(?:&\\w+=[\\w.%-]*)+`,
  `\\?[a-z]\\w*=[${KO}]+|(?<![\\w])(?:이름="[^"\\n]*"|[a-z]\\w*=(?:값|[${KO}]+,[${KO}]+)|=(?=["']))`,
  `(?<![\\w&?/-])[?&]?[a-z][\\w-]*=(?=[ ,)])`,
  `(?<![\\w-])[a-z][\\w-]*=\\/(?=[ ,)]|$)`,
  `[\\w.-]+@[\\w.-]*\\w`,
  // 파일 갈래 전체: image/*
  `(?<![\\w/])(?:[a-z]+|\\*)\\/\\*(?!\\/)`,
  // 숫자로 시작하는 색과 id: #3451c6 · #1
  `#\\d[\\da-fA-F]*(?![\\w])`,
  // 비공개 이름: #이름 · #이름()
  `(?<![\\w.])#이름(?:\\(\\))?`,
  // 속성 선택자의 기호: ^= · $= · *= · ~= · |=
  `(?<=^|[\\s(])[$^*~|]=(?![=\\w])`,
  // 따옴표 없는 값: width=device-width · SameSite=None · --env-file=.env
  `(?<![\\w.?&/-])(?:--)?[A-Za-z][\\w-]*=[\\w.-]*\\w(?![\\w(])`,
  // 특수 문자를 늘어놓은 것: . * + ? ^ $ { } ( ) [ ]
  `(?<![${KO}\\w])${SIGN}(?: ${SIGN}){2,}`,
  // 괄호가 따라오는 말: if (a = 1) · for (const x of list) · @media (scripting)
  `(?<![\\w@-])(?:(?:else )?if|for(?: await)?|while|switch|catch|function|await|@(?:media|supports|scope|container)|to) ${ARGS}`,
  // 괄호로 감싼 식: (x + 1) 을 · ({ city: '제주' }) 로 · -(n + 1) · (a * b) | 0
  `(?<=^|[\\s(])[-!]?${ARGS}(?=;| (?:${JOSA}(?![${KO}])|[-+*/%|&?<>=]))`,
  // 빈 괄호, 바로 부르는 괄호: ( ) · (0, obj.method)()
  `${ARGS}\\([${KO}]{0,4}\\)`,
  `\\(\\) => ${ARGS}`,
  `[A-Za-z_$][\\w$.]*\\(\\(\\) => [${KO} ]{1,10}\\)`,
  `(?<![${KO})])\\( ?\\)`,
  // 괄호나 숫자에 바로 이어지는 메서드: (255).toString() · new Response(스트림).text()
  `${ARGS}(?=\\.[a-z]| in [a-z])|(?<![\\w.])\\d+\\.(?=[a-z]\\w*\\()`,
  `(?<![\\w.])(?:new )?[A-Za-z_$][\\w$.]*\\([${KO}]{1,6}\\)(?=\\.[a-z])`,
  // 정규식: /\\d+/g · /^(서울|부산)/
  `(?<=^|[\\s(])\\/\\^[^/\\s]+\\/[dgimsuyv]*`,
  `(?<=^|[\\s(])\\/(?![\\s/*])(?:\\[[^\\]]*\\]|\\\\.|[^/\\\\\\s${KO}])+\\/[dgimsuyv]*`,
  BRACE,
  // 이름: 값 으로 시작하면 값이 우리말이어도 코드예요: { transfer: [버퍼] }
  `\\{ \\w+: [^{}\\n]*\\}`,
  // 괄호까지가 조건인 것: (min-width: 600px) · (400px <= width < 700px). '두면(color: red)' 처럼 붙여 쓴 괄호는 풀이예요
  `(?<=^|\\s)\\((?:[a-z][\\w-]*: |[\\w.-]+ [<>]=? )[^()${KO}]*\\)`,
  // 대괄호는 안에 우리말이 있어도 코드예요: [키, 값] · [가-힣] · [...결과]. 한 겹 더 든 것까지: [[Prototype]]
  `\\[(?:${STR}|\\[[^\\[\\]\\n]*\\]|[^\\[\\]'"\\n])*\\](?:${ARGS}(?= ))?`,
  // url(#이름) 은 괄호 안이 우리말이어도 코드예요
  `(?<![\\w-])url\\([^()\\s]+\\)`,
  // 크기는 빼기 기호까지: -0.3em
  `(?<![\\w.])(?:(?<=^|[\\s(])-)?(?:\\d[\\d.]*[~/×])?${UNIT}`,
  // 글자 번호(U+4??)는 통째로 보통 글이에요
  `U\\+[\\dA-F?]+(?:-[\\dA-F]+)?`,
  `\\d{4}-[Ww]\\d+`,
  // 밑줄로 끊은 수: 120_000, 거듭제곱: e^x · 2^bits
  `(?<![\\w])\\d+(?:_\\d+)+`,
  `(?<![\\w.])-?(?:e|\\d+)\\^-?\\w+`,
  // 제너레이터: function* · yield* · *items()
  `(?:(?:async )?function|yield)\\*`,
  `(?:async )?\\*(?:\\[[\\w.]+\\]|[a-z]\\w*)\\(\\)`,
  // 중첩의 & 와 바꿀 글의 $&: &:hover · & .on · $<이름>
  `&(?= [.:#][a-z]|[.:#-][a-z])`,
  // 이름 앞에 붙는 기호: +x · !'hotel' · *.note · :--rainy · svg|a · <b · //td · %s
  `(?<=^|[\\s(])(?:[+!](?=['"a-z])|!!값|\\*(?=[.#:][a-z])|:--\\w+|(?:\\*|[a-z]+)?\\|(?:\\*|[a-z]+)(?![\\w|])|<[a-z]+(?= [${KO}])|\\/\\/(?=[a-z])|%[a-z](?!\\w))`,
  `log₂n`,
  `\\$(?:&|<[^<>\\s]+>|\\{(?= [^}]))`,
  `(?<![\\w])(?:get|set|static) 이름\\(값?\\)`,
  // 값 자리를 우리말로 적은 부르기: arr.push(값) · import(주소, { with }) · insertAdjacentHTML('beforeend', 글). 뒤를 한 칸 띄었으면 부르기, 붙였으면 풀이예요: identifier(이름)예요
  `(?<![\\w.:-])(?:new |::?)?(?!(?:auto|none|in|position|Elements|badInput)\\()[A-Za-z][\\w$.-]*\\((?=[^()]*[${KO}])(?:[${KO} ,]|\\.(?=[${KO}])|\\[(?:\\w+|[${KO} ,]+)\\]|${STR}|${BRACE})+\\)(?= )`,
  `(?<![\\w.])[a-z]\\w*\\((?:값|키, 값|파일)\\)(?=,)`,
  `(?<=^|\\s)(?:>>>?|<<) \\d+(?![\\w])`,
  // 쌍점까지가 이름인 것: tel: 로 시작하는 주소 · mailto:, sms: 를
  `(?<![\\w-])[a-z][\\w-]*:(?=,| (?:${JOSA}(?![${KO}])|주소))`,
  `(?<![\\w])(?:\\*?::?-?|--|[.#@&$!]|-)?[A-Za-z_$][\\w$]*(?:-[\\w$]+)*(?:${ARGS}|${SUB}|[.:/#](?=[\\w$*-])|\\.(?=#\\w)|\\?\\.|[\\w$-]|\\*(?![${KO}\\s*]))*(?:-\\*|\\.#?(?:이름|메서드)(?:\\(\\))?)?`,
  `${NUM} (?:${OP}) ${ARGS}`,
  `${TERM}(?: (?:${OP}|[+*/%<>=|^-]) ${TERM})+`,
  `(?:${OP}|\\.\\.\\.|\\?\\.)`,
  `(?:(?<=^|[\\s(])(?:\\/\\/|!!|[+*/%<>=!&|^~?:;$#@_{([\\\\\`-])|(?<=\\s)[)\\]}.])(?=, | ${JOSA}(?![${KO}]))`,
  `(?<=^|, )[&|^~](?= \\([${KO}])`,
].map((p) => `(?:${p})`).join('|'), 'g')
/** 코드 낱말 사이에 이것만 있으면 한 덩어리예요: overflow-x: auto · a = b · margin: 0 auto */
const GLUE = new RegExp(`^(?:: ?| |[+<…]|${NUM}| (?:${OP}|[+*/%<>=?:|^-]) )*$`)
/** 태그 사이에 빈칸 없이 낀 글도 코드예요: <td>3도</td> */
const IN_TAG = /^[^\s<>](?:[^<>\n]{0,40}[^\s<>])?$/
/** 코드 바로 뒤에 이어지는 숫자: opacity: 0 · i < 3 */
const TAIL = new RegExp(`^(?:[+]\\d[\\d.]*[a-z]*(?![\\w${KO}.])|(?:(?:: ?| (?:${OP}|[+*/%<>=|^-]) )${NUM}(?:[ /]${NUM})*)+(?![\\w${KO}])| = 값(?![${KO}]))`)

/** 대문자로 시작하지만 코드인 이름 */
const NAMES = new Set('Map Set Date Error Blob Array Object Promise Text File Response Request Worker Element Event Function Symbol String Number Boolean Document Cache Animation Selection Range Proxy Reflect Headers Intl Math Temporal Duration Instant Highlight Notification Gamepad Infinity Canvas CanvasText ButtonText Field Mark Iterator'.split(' '))
/** 코드처럼 생겼지만 보통 글로 두는 이름 */
const PLAIN = new Set('Base64 ESLint Argon2 bcrypt WebP WebM WebVTT MathML LaTeX JavaScript TypeScript PiP HyperText PascalCase GitHub YouTube OAuth SemVer IPv4 IPv6 JSDoc iPhone iPad iOS macOS vs kB e308 e3'.split(' '))

function isCode(t: string): boolean {
  if (PLAIN.has(t) || /^\d{4}-[Ww]/.test(t) || /^[a-z]+(?: [a-z]+)+$/.test(t)) return false
  if (/^\\|^[A-Z]:\\|\(\?/.test(t)) return true
  if (!/^[A-Z]/.test(t)) return true
  const head = t.split(/[.([]/)[0]
  // UTF-8 · HTTP/2 · H.264 · HTML(HyperText …): 대문자로만 된 줄임말은 보통 글이에요. JSON.parse · MAX_VALUE 는 코드예요
  if (/^[A-Z0-9/:+-]+$/.test(head) && head.length !== t.length) return /^(JSON|URL|CSS|DOM)\.?[.(]/.test(t) && !/\((?:[a-z]+[, ]+)+[a-z]+\)$/i.test(t)
  if (/^[A-Z0-9/:+.-]+$/.test(t)) return false
  return t !== head || NAMES.has(t) || /_|[a-z][A-Z]|[A-Z]{2,}[a-z]|[A-Z][a-z]*\d|^(?:[A-Z][A-Za-z]*-)+[A-Z][a-z]/.test(t)
}

const NB = '\u00a0'
/** 줄을 못 바꾸게 하는 보이지 않는 글자. 크롬은 '격자(그리드)라고' · '‘아니다’예요' 의 닫는 괄호 · 따옴표 뒤에서도 줄을 바꿔서, '라고' 만 다음 줄로 떨어져요 */
const WJ = '\u2060', SHUT = new RegExp(`(?<=[)\\]’”…#.@%<])(?=[${KO}])`, 'g')
/** 짧은 풀이의 여는 괄호 앞과, 단축키의 + 양쪽: '격자⏎(그리드)' · 'Cmd +⏎/' */
const OPEN = new RegExp(`(?<=[${KO}])(?=\\([^()\\s]{1,6}\\))`, 'g'), HUG = new RegExp(`(?<=[${KO}])\\($`), KEYS = /(?<=Ctrl|Cmd|Shift|⌘) \+ (?=\S)/g
/** 우리말이 아닌 글자(영어 · 숫자 · ⌘ · × · …)와 그 뒤의 짧은 우리말 사이 */
const LONE = new RegExp(`(?<=[^\\s${KO}.,!?:;·([{<‘“—–-]) (?=[${KO}]{1,3}(?![${KO}]))`, 'g')
/**
 * 줄이 어색한 데서 끊기지 않게, 빈칸 몇 개를 줄을 바꾸지 않는 빈칸으로 바꿔요.
 *  · 영어 · 숫자 · 기호 뒤의 짧은 우리말이 홀로 다음 줄로 떨어지지 않게: 'CSS 의' · '404 가' · '⌘ 를' · '… 로'
 *  · 닫는 괄호 · 따옴표 · 기호에 붙여 쓴 우리말이 떨어지지 않게: '격자(그리드)라고' · '#이름'
 *  · 짧은 풀이와 단축키는 한 덩어리로: '격자(그리드)' · 'Ctrl + K'
 *  · end 면(글의 맨 끝이면) 마지막 짧은 낱말 하나만 다음 줄에 남지 않게: '… 하나로 합쳐요.' 짧은 글(이름표)은 그대로 둬요
 */
export function tidy(text: string, end = text.length > 24): string {
  const t = text.replace(LONE, NB).replace(SHUT, WJ).replace(OPEN, WJ).replace(KEYS, `${NB}+${NB}`)
  // 앞 낱말이 이미 붙인 덩어리면 아주 짧은 끝말('써요.' · '이에요.')만 더 붙여요 (덩어리가 길어지면 좁은 칸에서 넘쳐요)
  return end ? t.replace(/(?<=(?:^| )[^ \u00a0]+) (?=[^ \u00a0]{1,5}$)| (?=[^ \u00a0]{1,4}$)/, NB) : t
}

/** 괄호 안이 짧은 코드일 때도 여는 괄호를 앞말에 붙여 둬요: '짝수⏎(' + even. text 는 코드 바로 앞까지의 글이에요 (긴 코드는 좁은 칸에서 넘쳐서 그대로 둬요) */
export const hug = (text: string, code = '') => code && code.length < 10 ? text.replace(HUG, `${WJ}(`) : text

/** 첫 문장. 우리말로 끝난 마침표만 문장의 끝이에요 ('... 로 펼쳐요', '? 뒤의 값' 에서 자르지 않게) */
export const sentence = (text: string) => text.split(/(?<=[가-힣)][.?!])\s/)[0]

/** 글을 보통 글과 코드 조각으로 나눠요. 홀수 자리가 코드예요: ['머리 칸은 ', 'th', ' 로 적어요.'] */
export function codeParts(text: string): string[] {
  const out: string[] = ['']
  let at = 0
  const plain = (s: string) => { out[out.length - 1] += s }
  for (const m of text.matchAll(TOKEN)) {
    if (m.index < at) continue
    // 문장 끝의 마침표 · 쌍점은 코드가 아니에요
    let t = /:\/\/$|^\/\^|^\d+\.$|^[a-z][\w-]*:$/.test(m[0]) ? m[0] : m[0].replace(/(?<=[\w)\]$])[.:]+$/, '')
    // 괄호 바로 뒤에 우리말을 붙여 썼으면 부르기가 아니라 풀이예요: NaN(Not a Number)이에요
    if (/^[\w$.-]+\(.*\)$/.test(t) && /[가-힣]/.test(text.charAt(m.index + t.length))) t = t.slice(0, t.indexOf('('))
    if (!isCode(t)) continue
    const gap = text.slice(at, m.index)
    const tail = TAIL.exec(text.slice(m.index + t.length))
    if (tail) t += tail[0]
    // 바로 뒤에 붙은 쌍반점과 제곱도 코드의 것이에요
    t += /^[;²³]?/.exec(text.slice(m.index + t.length))![0]
    const last = out[out.length - 2]
    if (last && out[out.length - 1] === '' && (GLUE.test(gap) || (last.endsWith('>') && t[0] === '<' && IN_TAG.test(gap)))) { out.pop(); out[out.length - 1] += gap + t; out.push('') }
    else { plain(gap); out.push(t, '') }
    at = m.index + t.length
  }
  plain(text.slice(at))
  return out
}

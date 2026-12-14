// 설명 글 속의 코드 낱말 찾기. 사전의 글은 th, overflow-x: auto, arr.map(fn) 처럼 코드를 꾸밈없이 적어서,
// 우리말 사이에 끼어 있는 영문 낱말 가운데 코드인 것을 골라 코드 모양으로 보여 줘요.
// 규칙은 어림이에요: 소문자로 시작하면 코드, 대문자 낱말은 JS 에 있는 이름만. 잘못 잡는 낱말은 NAMES · PLAIN 에 적어요

const KO = '가-힣ㄱ-ㅎㅏ-ㅣ'
const STR = `'[^'\\n]{0,60}?'|"[^"\\n]{0,60}?"`
// 괄호 안: 글자열이 아니면 한글이 없어야 해요. th(머리 칸) 의 괄호는 부르기가 아니라 풀이예요
const IN = `(?:${STR}|[^()${KO}'"])*`
const ARGS = `\\((?:${STR}|\\((?:${STR}|\\(${IN}\\)|[^()${KO}'"])*\\)|[^()${KO}'"])*\\)`
const SUB = `\\[(?:${STR}|[^\\]${KO}'"\\s])*\\]`
const NUM = `-?(?:\\d[\\d.,]*\\d|\\d)[a-z%]*`
/** 글 속에서 코드로 볼 단위 (%는 보통 글에도 많아서 빼요) */
const UNIT = `\\d[\\d.]*(?:px|fr|r?em|r?lh|ex|ch|cap|ic|[dsl]?v(?:w|h|i|b|min|max)|cq(?:w|h|i|b|min|max)|deg|g?rad|turn|m?s|dpi|dpcm|dppx|n)(?![\\w])`
const OP = `[=!]==?|=>|&&|\\|\\||\\?\\?=?|[+*/-]=|\\+\\+|--|\\*\\*|<=|>=`
/** 홀로 선 기호 뒤에 붙는 말: '/ 는 나누기', '% 를 쓰면' */
const JOSA = `(?:은|는|이|가|을|를|로|으로|와|과|의|도|만|나|이나|처럼|보다|부터|까지|예요|이에요|뒤|앞|다음|기호|하나|같은)`
const TERM = `(?:\\(${NUM}(?: (?:${OP}|[+*/%<>-]) ${NUM})*\\)|${NUM})`
const TOKEN = new RegExp([
  // 괄호 안의 영문 풀이는 코드가 아니에요: 맨 위 층(top layer)
  `(?<=[${KO}]\\()[a-z]+(?: [a-z]+)+(?=\\))`,
  `<\\/?[a-z][^<>${KO}]*>`,
  `<!--|-->`,
  STR,
  `&#?\\w+;`,
  `[a-z][\\w-]*="[^"\\n]*"`,
  // 특수 문자를 늘어놓은 것: . * + ? ^ $ { } ( ) [ ]
  `(?:[.*+?^$|\\\\/~!@#%&=<>-]|\\{ ?\\}|\\( ?\\)|\\[ ?\\])(?: (?:[.*+?^$|\\\\/~!@#%&=<>-]|\\{ ?\\}|\\( ?\\)|\\[ ?\\])){2,}`,
  // 정규식: /\\d+/g
  `(?<=^|[\\s(])\\/(?![\\s/*])(?:\\[[^\\]]*\\]|\\\\.|[^/\\\\\\s${KO}])+\\/[dgimsuyv]*`,
  `\\{(?:${STR}|[^{}${KO}'"])*\\}`,
  `\\[(?:${STR}|[^\\[\\]${KO}'"])*\\]`,
  `(?<![\\w.])${UNIT}`,
  `(?<![\\w])(?:::?|--|[.#@&$!]|-)?[A-Za-z_$][\\w$]*(?:-[\\w$]+)*(?:${ARGS}|${SUB}|[.:/](?=[\\w$*-])|\\?\\.|[\\w$-]|\\*(?![${KO}\\s*]))*(?:-\\*)?`,
  `${TERM}(?: (?:${OP}|[+*/%<>-]) ${TERM})+`,
  `(?:${OP}|\\.\\.\\.|\\?\\.)`,
  `(?<=^|[\\s(])[+*/%<>=!&|^~?:;$#@_-](?= ${JOSA}(?![${KO}]))`,
].map((p) => `(?:${p})`).join('|'), 'g')
/** 코드 낱말 사이에 이것만 있으면 한 덩어리예요: overflow-x: auto · a = b · margin: 0 auto */
const GLUE = new RegExp(`^(?:: ?| |${NUM}| (?:${OP}|[+*/%<>=?:-]) )*$`)
/** 코드 바로 뒤에 이어지는 숫자: opacity: 0 · i < 3 */
const TAIL = new RegExp(`^(?:(?:: ?| (?:${OP}|[+*/%<>=-]) )${NUM}(?: ${NUM})*)+(?![\\w${KO}])`)

/** 대문자로 시작하지만 코드인 이름 */
const NAMES = new Set('Map Set Date Error Blob Array Object Promise Node Text File Response Request Worker Element Event Function Symbol String Number Boolean Document Cache Animation Selection Range Proxy Reflect Headers Intl Math Temporal Duration Instant Highlight Notification Gamepad Infinity Canvas CanvasText ButtonText Field Mark Iterator'.split(' '))
/** 코드처럼 생겼지만 보통 글로 두는 이름 */
const PLAIN = new Set('Base64 ESLint Argon2 bcrypt WebP WebM WebVTT MathML LaTeX JavaScript TypeScript PiP HyperText PascalCase GitHub YouTube JSDoc iPhone iPad iOS macOS vs kB e308 e3'.split(' '))

function isCode(t: string): boolean {
  if (PLAIN.has(t) || /^[a-z]+(?: [a-z]+)+$/.test(t)) return false
  if (!/^[A-Z]/.test(t)) return true
  const head = t.split(/[.([]/)[0]
  // UTF-8 · HTTP/2 · H.264 · HTML(HyperText …): 대문자로만 된 줄임말은 보통 글이에요. JSON.parse · MAX_VALUE 는 코드예요
  if (/^[A-Z0-9/:+-]+$/.test(head) && head.length !== t.length) return /^(JSON|URL|CSS|DOM)\.?[.(]/.test(t) && !/\((?:[a-z]+[, ]+)+[a-z]+\)$/i.test(t)
  if (/^[A-Z0-9/:+.-]+$/.test(t)) return false
  return t !== head || NAMES.has(t) || /_|[a-z][A-Z]|[A-Z]{2,}[a-z]|[A-Z][a-z]*\d|^(?:[A-Z][A-Za-z]*-)+[A-Z][a-z]/.test(t)
}

const NB = '\u00a0'
const LONE = new RegExp(`(?<=[A-Za-z0-9)\\]%'"’”]) (?=[${KO}]{1,3}(?![${KO}]))`, 'g')
/**
 * 줄이 어색한 데서 끊기지 않게, 빈칸 몇 개를 줄을 바꾸지 않는 빈칸으로 바꿔요.
 *  · 영어 · 숫자 뒤의 짧은 우리말이 홀로 다음 줄로 떨어지지 않게: 'CSS 의' · '404 가' · 'JS 에서는'
 *  · end 면(글의 맨 끝이면) 마지막 짧은 낱말 하나만 다음 줄에 남지 않게: '… 하나로 합쳐요.' 짧은 글(이름표)은 그대로 둬요
 */
export function tidy(text: string, end = text.length > 24): string {
  const t = text.replace(LONE, NB)
  // 앞 낱말이 이미 붙인 덩어리면 아주 짧은 끝말('써요.' · '이에요.')만 더 붙여요 (덩어리가 길어지면 좁은 칸에서 넘쳐요)
  return end ? t.replace(/(?<=(?:^| )[^ \u00a0]+) (?=[^ \u00a0]{1,5}$)| (?=[^ \u00a0]{1,4}$)/, NB) : t
}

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
    let t = m[0].replace(/(?<=[\w)\]$])[.:/-]+$/, '')
    if (!isCode(t)) continue
    const gap = text.slice(at, m.index)
    const tail = TAIL.exec(text.slice(m.index + t.length))
    if (tail) t += tail[0]
    if (out.length > 1 && out[out.length - 1] === '' && GLUE.test(gap)) { out.pop(); out[out.length - 1] += gap + t; out.push('') }
    else { plain(gap); out.push(t, '') }
    at = m.index + t.length
  }
  plain(text.slice(at))
  return out
}

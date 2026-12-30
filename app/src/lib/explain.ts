// 브라우저의 오류 글을 쉬운 말로 풀어 줘요. 크롬 · 파이어폭스 · 사파리의 글이 조금씩 달라서 여러 꼴을 봐요.
// 이름 바로 뒤에 조사를 붙이지 않아요: ‘n’ 는 · ‘가격’ 는 처럼 틀리기 쉬워서, ‘n’ 값은 처럼 낱말을 하나 끼워요.
const q = (s: string) => `‘${s}’`
type Say = (m: RegExpMatchArray, code: string) => string

const AWAIT = 'await 는 async 함수 안에서만 쓸 수 있어요. 함수 앞에 async 를 붙여요. 함수 밖이면 async 함수를 만들어 그 안에 써요.'
const iter = (name?: string) => `${name ? q(name) : '이'} 값은 하나씩 꺼낼 수 있는 값이 아니에요. for...of, 펼치기(...), [ ] 로 나눠 담기는 배열이나 문자열 같은 것에만 써요.`
const take: Say = (m) => `{ } 로 ${m[1] ? q(m[1]) + ' 속성을' : '속성을'} 꺼내려 했는데, 꺼낼 객체가 없어요(null 이나 undefined). = 의 오른쪽 값이나 함수에 넘긴 값이 비어 있지 않은지 봐 주세요.`
/** null 이나 undefined 에서 꺼내거나(put 이 아니면), 거기에 넣으려 했을 때 */
const empty = (what: string, prop?: string, put = false) =>
  `값이 ${what} 인데 거기${put ? '에' : '서'} ${prop ? q(prop) + ' 속성을' : '무언가를'} ${put ? '넣으려' : '꺼내려'} 했어요. `
  + (what === 'null' ? 'querySelector 가 요소를 못 찾으면 null 을 줘요. 선택자가 맞는지, 요소가 먼저 만들어졌는지 봐 주세요.' : `값이 들어 있는지 먼저 확인${put ? '해요.' : '하거나 ?. 로 건너뛰어요.'}`)

// 이름에는 한글도 쓸 수 있어서 \w 가 아니라 ID_Continue 로 봐요. 위에 있는 규칙이 먼저예요
const RULES: [RegExp, Say][] = [
  [/반복이 너무 오래/, () => 'while 이나 for 의 조건이 언젠가 거짓이 되는지 봐 주세요. 세는 값을 키우는 줄이 빠졌을 수 있어요. 함수가 자기를 다시 부른다면 멈추는 조건이 있는지, 넣은 수가 너무 크지 않은지 봐요.'],
  [/^Script error\.?$/, () => '브라우저가 오류 내용을 감췄어요. HTML 칸에 적은 스크립트라면 코드를 JS 칸으로 옮겨 봐요. 무엇이 틀렸는지 나와요.'],
  [/await is only valid|await is a reserved word|await is not defined|variable: await$/, () => AWAIT],
  [/^(?:ReferenceError: )?([\p{ID_Continue}$]+) is not defined|(?:Can't find variable:|assignment to undeclared variable) ([\p{ID_Continue}$]+)/u, (m) => {
    const name = m[1] || m[2]
    return `${q(name)} 이름을 찾지 못했어요. 철자와 대소문자가 맞는지, 쓰기 전에 만들었는지 봐 주세요.${/[가-힣]/.test(name) ? ' 글자를 쓰려던 것이면 앞뒤를 따옴표로 감싸요.' : ''}`
  }],
  [/(?:Cannot access|can't access lexical declaration) '([^']+)' before initialization|Cannot access uninitialized variable/, (m) => `${m[1] ? q(m[1]) + ' ' : ''}이름을 만드는 줄(let · const · class)보다 먼저 썼어요. 만드는 줄을 위로 올려요.`],
  [/Identifier '([^']+)' has already been declared|redeclaration of (?:formal parameter|\w+) ([\p{ID_Continue}$]+)|Cannot declare an? .+: '([^']+)'/u, (m) => `${q(m[1] || m[2] || m[3])} 이름을 두 번 만들었어요. 둘 가운데 하나의 이름을 바꾸거나, 다시 만드는 줄에서 let 이나 const 를 빼요.`],
  [/Missing initializer in const|missing = in const|const declared variable .* must have an initializer/, () => 'const 로 만들 때는 값을 바로 넣어야 해요. 값을 나중에 넣을 거면 let 으로 만들어요.'],
  [/Assignment to constant variable|invalid assignment to const/, () => 'const 로 만든 이름에는 값을 다시 넣을 수 없어요. 바뀌는 값이면 let 으로 만들어요.'],
  // 사파리는 얼린 객체를 고칠 때도 이 글을 써요
  [/Attempted to assign to readonly property/, () => '바꿀 수 없는 것에 값을 넣으려 했어요. const 로 만든 이름이면 let 으로 만들어요. Object.freeze( ) 로 얼린 객체라면 새 객체로 베껴서 고쳐요.'],
  [/Cannot destructure (?:property '([^']+)')?/, take],
  // 파이어폭스: 'null has no properties' · '손님 is undefined' · '(destructured parameter) is undefined'
  [/^TypeError: (?:(?:null|undefined) has no properties|(?!can't ).+ is (?:null|undefined))$/s, take],
  [/Cannot convert undefined or null to object|can't convert (?:undefined|null) to object|input parameter not be null or undefined|(?:null|undefined) is not an object(?:$| \(evaluating 'Object\.\w+\([^()]*\)'\))/, () => '객체를 넣어야 할 곳에 null 이나 undefined 가 들어갔어요. Object.keys( ) 같은 곳에 넘긴 값이 비어 있지 않은지 봐 주세요.'],
  // 사파리는 코드를 통째로 옮겨 적어요. 그 안의 문자열은 지우고 봐요. 'x of 목록' 은 for...of, '[a, b]' 는 나눠 담기예요
  [/(null|undefined) is not an object \(evaluating '(.+)'\)/s, (m) => {
    const expr = m[2].replace(/(["'`]).*?\1/gs, '""'), each = /^[^.(]+ of (.+)$/s.exec(expr)
    if (each || /^\[.*\]$/s.test(expr)) return iter(each?.[1] ?? m[1])
    const put = /\.([\p{ID_Continue}$]+)\s*=(?![=>])/u.exec(expr), get = /\.([\p{ID_Continue}$]+)$/u.exec(expr)
    return empty(m[1], (put ?? get)?.[1], !!put)
  }],
  [/Cannot (read|set) propert(?:y|ies) of (null|undefined)(?: \(\w+ '(.+)'\))?/, (m) => empty(m[2], m[3], m[1] === 'set')],
  [/can't access property Symbol\.iterator(?: of (.+)|, (.+) is (?:null|undefined))$/s, (m) => iter(m[1] ?? m[2])],
  [/can't access property "?([^",]+?)"?(?:, .* is| of) (null|undefined)$/s, (m) => empty(m[2], m[1])],
  [/^(?:TypeError: )?Promise (?:resolver|constructor)/, () => 'new Promise( ) 안에는 함수를 넣어야 해요. new Promise((resolve) => { … }) 처럼 써요.'],
  [/^(?:TypeError: )?(?:Class extends value|class heritage|The superclass is not)/, () => 'extends 뒤에 온 것이 클래스가 아니에요. 이름의 철자가 맞는지, 그 클래스를 더 위에서 만들었는지 봐 주세요.'],
  [/^(?:TypeError: )?(.+?) is not a function/s, (m) => `${q(m[1])} 부분은 함수가 아니라서 ( ) 로 부를 수 없어요. 이름의 철자와 대소문자를 봐 주세요.`],
  [/^(?:TypeError: )?(.+?) is not iterable/s, (m) => iter(m[1])],
  [/Spread syntax requires/, () => iter()],
  [/^TypeError: .*class constructors? .*new/i, () => '클래스로 새로 만들 때는 앞에 new 를 붙여요. new 이름( ) 처럼요.'],
  [/not of type '(?:Node|Element)'|must be an instance of (?:Node|Element)|Node\.\w+: Argument \d is not an object|not implement interface (?:Node|Element)/, () => '요소를 넣어야 할 곳에 다른 값을 넣었어요. createElement 로 만들거나 querySelector 로 찾은 요소를 넣어요. 글자는 append( ) 나 textContent 로 넣어요.'],
  [/^(?:TypeError: )?(.+?) is not a constructor(?: \(evaluating 'new ([^\s(]+)\()?/s, (m) => `${q(m[2] || m[1])} 부분은 new 로 만들 수 있는 것이 아니에요.`],
  [/Maximum call stack size exceeded|too much recursion/, () => '함수가 자기 자신을 끝없이 불렀어요. 멈추는 조건이 있는지 봐 주세요.'],
  // JSON 과 import 오류는 'Unexpected token' 으로 시작하기도 해서 문법 오류보다 먼저 봐요
  [/end of JSON input|JSON Parse error: Unexpected EOF|JSON\.parse: unexpected end/, () => 'JSON 글이 비었거나 중간에 끊겼어요. 받아 온 글이 비어 있지 않은지, 괄호 { } 와 [ ] 를 모두 닫았는지 봐 주세요.'],
  [/JSON at position|is not valid JSON|JSON\.parse|JSON Parse error/, () => 'JSON 글의 모양이 맞지 않아요. 이름과 문자열은 큰따옴표로 감싸야 하고, 마지막 값 뒤에 쉼표가 있으면 안 돼요.'],
  [/import statement outside a module|import call expects|Unexpected (?:token|keyword) 'export'|import\.meta.* modules?|may only appear .*module/, () => 'import 와 export 는 모듈에서만 쓸 수 있어요. HTML 칸에 <script type="module"> 을 적고 그 안에 써요.'],
  [/Unexpected end of (?:input|script)|missing \} |expected expression, got end of script/, () => '코드가 끝나기 전에 닫아야 할 것이 남았어요. 괄호 ( ) 와 중괄호 { }, 따옴표의 짝을 세어 봐요.'],
  [/missing [)\]] (?:after|in) |Unexpected token '?\)'?|expected '\)'/i, () => '괄호의 짝이 맞지 않아요. 여는 괄호와 닫는 괄호의 수를 세어 봐요.'],
  [/Invalid or unexpected token|unterminated string|literal not terminated|unescaped line break|Unexpected EOF|illegal character|Invalid character|after numeric literal/, () => '따옴표나 /* 주석을 닫지 않았거나, 쓸 수 없는 글자가 있어요. 문자열의 앞뒤 따옴표가 같은 종류인지, “ ” 같은 굽은 따옴표가 아닌지 봐 주세요. 100px 처럼 숫자에 글자가 붙은 값도 따옴표로 감싸요.'],
  // 사파리는 async 밖의 await 를 이름으로 읽어서 그 다음 낱말이 뜻밖이라고만 하고, 크롬은 모듈 안에서 'reserved word' 라고만 해요
  [/Unexpected (?:identifier|token|string|number|keyword|reserved word)(?: '([^']+)')?|unexpected token|^SyntaxError: (?:missing|expected expression)/, (m, code) => code.includes('await ' + (m[1] ?? '')) && (m[1] || /reserved/.test(m[0])) ? AWAIT : '문법이 맞지 않는 곳이 있어요. 그 줄과 바로 윗줄에서 쉼표, 괄호, 따옴표가 빠지지 않았는지 봐 주세요.'],
  [/Failed to fetch|NetworkError|Load failed/, () => '주소에서 받아 오지 못했어요. 주소가 맞는지, 그 사이트가 다른 곳에서 읽는 것을 허락하는지(CORS) 봐 주세요.'],
  [/Illegal return statement|return not in function|Return statements are only valid inside/, () => 'return 은 함수 안에서만 쓸 수 있어요.'],
  [/not a valid selector|selector is empty/, () => '선택자의 문법이 틀렸어요. #id, .class 같은 CSS 선택자를 문자열로 넣었는지 봐 주세요.'],
  // 사파리는 res.json( ) · classList.add( ) · 선택자의 잘못을 모두 이 글로 알려요
  [/The string did not match the expected pattern/, () => '글의 모양이 맞지 않아요. json( ) 으로 읽은 글이 JSON 이 맞는지, 선택자나 class 이름이 비었거나 틀리지 않았는지 봐 주세요.'],
  [/Invalid left-hand side|invalid assignment left-hand side|(?:is not|must be) a reference/, () => '= 의 왼쪽에는 값을 담을 이름이 와야 해요. 견줄 때는 = 가 아니라 === 를 써요.'],
]

/** 파이어폭스는 오류 글 속의 한글을 \uB3C4\uC2DC 처럼 적어요. 읽을 수 있게 되돌려요 */
export const readable = (message: string) => message.replace(/\\u([\dA-F]{4})/g, (_, h: string) => String.fromCharCode(parseInt(h, 16)))

/** 오류 글에 맞는 도움말. 모르는 오류면 undefined. code 는 돌린 코드예요 (사파리의 await 오류를 가려낼 때 봐요) */
export function explain(message: string, code = ''): string | undefined {
  const text = message.slice(0, 6000) // 오류 글은 사람이 얼마든지 길게 지어 던질 수 있어요
  for (const [re, say] of RULES) {
    const m = text.match(re)
    if (m) return say(m, code)
  }
}

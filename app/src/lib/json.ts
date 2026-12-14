// JSON 훑기: 어디가 왜 틀렸는지 쉬운 말로 알려 줘요. 브라우저의 오류 글은 영어이고, 사파리는 자리도 적지 않아서 직접 훑어요.
// 받아들이고 거절하는 판단은 JSON.parse 와 똑같아야 해요 (json.test.ts 가 글 2만 개로 견줘요).
export interface JsonScan {
  /** 처음 틀린 자리와 까닭. 맞는 JSON 이면 null */
  err: { at: number; why: string } | null
  /** 한 { } 안에서 되풀이된 이름. 오류는 아니지만 뒤의 값만 남아요 */
  dups: { at: number; name: string }[]
}

const CLOSE: Record<string, string> = { '{': '}', '[': ']' }
/** 따옴표 없이 적을 수 있는 값 */
const BARE = /^(?:true|false|null|-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?)$/
/** 값 자리에 온 낱말이 틀린 까닭 (앞의 것부터 봐요) */
const NOT_VALUE: [RegExp, string][] = [
  [/^$/, '여기에 값이 없어요.'],
  [/^(?:true|false|null)$/i, 'true, false, null 은 소문자로 적어요.'],
  [/^(?:undefined|none|nan|[+-]?infinity)$/i, 'JSON 에 없는 값이에요. 값이 없으면 null 을 적어요.'],
  [/^-?0\d/, '숫자는 0 으로 시작할 수 없어요. 전화번호 같은 것은 큰따옴표로 감싸요.'],
  [/^[+-]?[\d.]/, '숫자는 12, -3, 0.5 처럼 적어요. 숫자가 아니면 큰따옴표로 감싸요.'],
  [/^/, '문자열은 큰따옴표로 감싸요.'],
]

export function scanJson(text: string): JsonScan {
  const dups: JsonScan['dups'] = []
  /** 아직 닫지 않은 괄호 (안쪽이 뒤). names 는 그 { } 에서 나온 이름이에요 */
  const open: { ch: string; at: number; names: Set<string> }[] = []
  /** 이 자리에 와야 할 것. next 는 값이 끝난 뒤라 쉼표나 닫는 괄호예요 */
  let want: 'value' | 'name' | 'colon' | 'next' = 'value'
  let i = 0, comma = 0, opened = false
  const fail = (why: string, at = i): JsonScan => ({ err: { at, why }, dups })
  /** 큰따옴표로 감싼 글을 지나가요. 틀렸으면 까닭을 돌려줘요 */
  const string = (): JsonScan | null => {
    const from = i++
    for (; text[i] !== '"'; i++) {
      const ch = text[i] ?? '\n'
      if (ch === '\n' || ch === '\r') return fail('여기서 연 큰따옴표를 같은 줄에서 닫지 않았어요. 줄바꿈은 \\n 으로 적어요.', from)
      if (ch < ' ') return fail('탭 같은 글자는 문자열에 그대로 넣을 수 없어요. 탭은 \\t 로 적어요.')
      if (ch !== '\\') continue
      if (/^\\u[\da-fA-F]{4}$/.test(text.slice(i, i + 6))) i += 5
      else if (/^\\["\\/bfnrt]$/.test(text.slice(i, i + 2))) i++
      else return fail(text[i + 1] === 'u' ? '\\u 뒤에는 16진수 네 글자가 와요. \\uac00 처럼 적어요.' : '역슬래시 뒤에는 정해진 글자만 와요(\\n, \\t, \\"). 역슬래시 자체는 \\\\ 로 적어요.')
    }
    i++
    return null
  }

  for (;;) {
    const end = i, first = opened
    opened = false
    while (i < text.length && ' \t\n\r'.includes(text[i])) i++
    const ch = text[i] ?? '', top = open.at(-1), close = top && CLOSE[top.ch]
    // 맞는 글이면 지나가요
    if (want === 'next' && !top && !ch) return { err: null, dups }
    if (close && ch === close && (first || want === 'next')) { open.pop(); i++; want = 'next'; continue }
    if (want === 'next' && top && ch === ',') { comma = i++; want = top.ch === '{' ? 'name' : 'value'; continue }
    if (want === 'colon' && ch === ':') { i++; want = 'value'; continue }
    if (want === 'value' && CLOSE[ch]) { open.push({ ch, at: i++, names: new Set() }); opened = true; want = ch === '{' ? 'name' : 'value'; continue }
    if ((want === 'value' || want === 'name') && ch === '"') {
      const at = i, bad = string()
      if (bad) return bad
      if (want === 'value') { want = 'next'; continue }
      const name = JSON.parse(text.slice(at, i)) as string
      if (top!.names.has(name)) dups.push({ at, name })
      top!.names.add(name)
      want = 'colon'
      continue
    }
    const word = text.slice(i).match(/^[^\s\u200b-\u200d\u2060,:{}[\]"]*/)![0]
    if (want === 'value' && BARE.test(word)) { i += word.length; want = 'next'; continue }

    // 여기부터는 틀린 글이에요. 까닭을 골라요
    if (!ch) return top ? fail(`여기서 연 ${top.ch} 를 닫지 않았어요.`, top.at) : fail('아직 적은 값이 없어요.')
    if (/[\s\u200b-\u200d\u2060]/.test(ch)) return fail('눈에 보이지 않는 글자가 끼어 있어요. 그 자리를 지우고 다시 띄어요.')
    if (/^(?:\/[/*]|#\s)/.test(text.slice(i, i + 2))) return fail('JSON 에는 주석을 쓸 수 없어요.')
    if (/['`‘’“”]/.test(ch)) return fail('이름과 문자열은 곧은 큰따옴표(")로만 감싸요.')
    if (ch === '}' || ch === ']') {
      if (!top) return fail('여는 괄호 없이 닫는 괄호만 있어요.')
      if (ch !== close) return fail(`${top.ch} 로 연 것은 ${close} 로 닫아요.`)
      if (want === 'name' || top.ch === '[') return fail('마지막 값 뒤에는 쉼표를 두지 않아요.', comma)
    }
    if (want === 'name') return fail('이름도 큰따옴표로 감싸서 "이름": 값 꼴로 적어요.')
    if (want === 'colon') return fail('이름 뒤에는 쌍점(:)과 값이 와요.')
    if (want === 'value') return fail(NOT_VALUE.find(([re]) => re.test(word))![1])
    if (!top) return fail('JSON 은 값 하나로 끝나요. 값이 여럿이면 [ ] 로 묶고 사이에 쉼표를 둬요.')
    if (ch === ':') return fail(top.ch === '[' ? '[ ] 안에는 이름을 붙일 수 없어요. 이름이 있으면 { } 로 감싸요.' : '쌍점(:)은 이름 뒤에만 와요. 12:30 같은 값은 큰따옴표로 감싸요.')
    if (i === end && word && text[i - 1] === '"') return fail('문자열이 바로 앞에서 끝났어요. 글 속의 큰따옴표는 \\" 로 적어요.')
    return fail('앞의 값 뒤에 쉼표(,)가 빠졌어요.', end)
  }
}

/** 그 자리가 몇 번째 줄의 몇 번째 글자인지 (1부터 세요) */
export function placeOf(text: string, at: number): string {
  const lines = text.slice(0, at).split('\n')
  return `${lines.length}번째 줄 ${[...lines.at(-1)!].length + 1}번째 글자`
}

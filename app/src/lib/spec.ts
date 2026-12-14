// 선택자 명시도 (a, b, c): a 는 id, b 는 class · 속성 · 가상 클래스, c 는 태그 · 가상 요소.
// :is() · :not() · :has() 는 안에 든 것 가운데 가장 센 것, :where() 와 ::view-transition-group(*) 는 0 이에요.
// :nth-child(… of S) · :host(S) 는 (0, 1, 0) + S, ::slotted(S) 는 (0, 0, 1) + S 를 더해요.
export type Spec = [number, number, number]
const add = (a: Spec, b: Spec): Spec => [a[0] + b[0], a[1] + b[1], a[2] + b[2]]
const cmp = (a: Spec, b: Spec) => a[0] - b[0] || a[1] - b[1] || a[2] - b[2]
const max = (list: Spec[]) => list.reduce((m, s) => (cmp(s, m) > 0 ? s : m), [0, 0, 0] as Spec)
const LEGACY_PE = new Set(['before', 'after', 'first-line', 'first-letter'])
// 주석 · 역슬래시로 적은 글자(\: · \31 ) · 따옴표 글 · 그 밖의 글자 하나
const ATOM = /\/\*[^]*?(?:\*\/|$)|\\(?:[\da-f]{1,6}\s?|[^])|(["'])(?:\\[^]|(?!\1)[^\\])*\1?|[^]/gi
/** 선택자를 조각으로 나눠요. 주석은 버리고, 이름이나 따옴표 속의 : , ( ] 는 앞뒤와 한 덩어리라 기호로 읽히지 않아요 */
const atoms = (sel: string) => (sel.match(ATOM) ?? []).filter((a) => !a.startsWith('/*'))

/** 쉼표를 괄호 밖에서만 나눠요 */
export function splitList(sel: string): string[] {
  const out: string[] = []
  let depth = 0, cur = ''
  for (const ch of atoms(sel)) {
    if (ch === '(' || ch === '[') depth++
    if (ch === ')' || ch === ']') depth--
    if (ch === ',' && depth === 0) { out.push(cur.trim()); cur = ''; continue }
    cur += ch
  }
  if (cur.trim()) out.push(cur.trim())
  return out
}

/** 선택자 하나(쉼표 없는 것)의 명시도 */
export function specOne(sel: string): Spec {
  const at = atoms(sel), n = at.length
  let s: Spec = [0, 0, 0]
  let i = 0
  const readName = () => { let name = ''; while (i < n && /^(?:[\w\-\u00a0-\uffff]$|\\)/.test(at[i])) name += at[i++]; return name }
  /** 괄호 안의 글을 읽고 닫는 괄호 다음으로 가요. 안 닫혔으면 끝에서 닫힌 것으로 봐요 (브라우저도 그래요) */
  const readBlock = (open: string, close: string) => {
    let depth = 1, inner = ''
    for (i++; i < n; i++) {
      if (at[i] === open) depth++
      else if (at[i] === close && !--depth) { i++; break }
      inner += at[i]
    }
    return inner
  }
  while (i < n) {
    const ch = at[i]
    if (ch === '#') { i++; readName(); s = add(s, [1, 0, 0]) }
    else if (ch === '.') { i++; readName(); s = add(s, [0, 1, 0]) }
    else if (ch === '[') { readBlock('[', ']'); s = add(s, [0, 1, 0]) }
    else if (ch === ':') {
      const double = at[i + 1] === ':'
      i += double ? 2 : 1
      const name = readName().toLowerCase()
      const arg = at[i] === '(' ? readBlock('(', ')') : ''
      if (name === 'where' || (name.startsWith('view-transition-') && arg.trim() === '*')) continue
      if (name === 'is' || name === 'not' || name === 'has' || name === 'matches') { s = add(s, specificity(arg)); continue }
      s = add(s, double || LEGACY_PE.has(name) ? [0, 0, 1] : [0, 1, 0])
      // 제 몫에 괄호 안의 선택자까지 더하는 것
      if (name === 'host' || name === 'host-context' || name === 'slotted') s = add(s, specificity(arg))
      if (name === 'nth-child' || name === 'nth-last-child') s = add(s, specificity(arg.match(/\bof\b([^]*)/i)?.[1] ?? ''))
    }
    else if (ch === '*' || ch === '&') i++
    else if (/^[a-zA-Z\u00a0-\uffff\\]/.test(ch)) { readName(); s = add(s, [0, 0, 1]) }
    else i++
  }
  return s
}
/** 선택자 목록이면 가장 센 것 */
export const specificity = (sel: string): Spec => max(splitList(sel).map(specOne))
export const compareSpec = cmp
export const specText = (s: Spec) => `(${s.join(', ')})`

/** 브라우저가 읽을 수 있는 선택자인지. selector() 는 목록을 받지 않아서 쉼표로 나눠 하나씩 봐요 */
export function validSelector(sel: string): boolean {
  const parts = splitList(sel)
  if (!parts.length) return false
  try { return parts.every((p) => CSS.supports(`selector(${p})`)) } catch { return false }
}

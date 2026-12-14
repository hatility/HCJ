// CSS 를 읽기 좋게 펼쳐요: 한 줄에 선언이 여럿이거나 80칸이 넘는 규칙을 '한 줄에 선언 하나'로.
// 사전 무대의 CSS 는 짧게 적어 두고, 사람이 읽는 작업대로 보낼 때만 펼쳐요.
const W = (s: string) => [...s].reduce((n, c) => n + (/[ᄀ-ᇿ　-鿿가-힯＀-￯]/.test(c) ? 1.7 : 1), 0)

type Tok = { t: 'text' | 'comment'; v: string } | { t: '{' | '}' | ';' }
type Item =
  | { type: 'decl'; v: string }
  | { type: 'tail'; v: string }
  | { type: 'comment'; v: string }
  | { type: 'close' }
  | { type: 'rule'; sel: string; children: Item[]; closed: boolean }

function tokenize(s: string): Tok[] {
  const out: Tok[] = []
  let buf = '', q = '', depth = 0
  const flush = () => { if (buf) out.push({ t: 'text', v: buf }); buf = '' }
  for (let i = 0; i < s.length; i++) {
    const c = s[i]
    if (q) { buf += c; if (c === '\\') buf += s[++i] ?? ''; else if (c === q) q = ''; continue }
    if (c === '/' && s[i + 1] === '*') {
      const end = s.indexOf('*/', i + 2)
      const j = end < 0 ? s.length : end + 2
      flush(); out.push({ t: 'comment', v: s.slice(i, j) }); i = j - 1; continue
    }
    if (c === '"' || c === "'") { q = c; buf += c; continue }
    if (c === '(') depth++
    if (c === ')') depth = Math.max(0, depth - 1)
    if (depth === 0 && (c === '{' || c === '}' || c === ';')) { flush(); out.push({ t: c }); continue }
    buf += c
  }
  flush()
  return out
}

function parse(tokens: Tok[], i = 0, top = true): [Item[], number, boolean] {
  const items: Item[] = []
  let buf = ''
  const take = () => { const v = buf.trim(); buf = ''; return v }
  while (i < tokens.length) {
    const tk = tokens[i]
    if (tk.t === 'text') { buf += tk.v; i++ }
    else if (tk.t === 'comment') { if (buf.trim()) buf += tk.v; else items.push({ type: 'comment', v: tk.v }); i++ }
    else if (tk.t === ';') { const v = take(); if (v) items.push({ type: 'decl', v }); i++ }
    else if (tk.t === '{') {
      const sel = take()
      const [children, j, closed] = parse(tokens, i + 1, false)
      items.push({ type: 'rule', sel, children, closed }); i = j
    } else {
      const v = take()
      if (v) items.push({ type: 'decl', v })
      if (top) { items.push({ type: 'close' }); i++; continue }
      return [items, i + 1, true]
    }
  }
  const v = take()
  if (v) items.push({ type: 'tail', v })
  return [items, i, false]
}

const busy = (items: Item[]): boolean =>
  items.filter((x) => x.type === 'decl' || x.type === 'tail').length >= 2 ||
  items.some((x) => x.type === 'rule' && (x.children.filter((c) => c.type !== 'comment').length >= 2 || busy(x.children)))

/** 맨 바깥(괄호 · 따옴표 밖) 쉼표로 나눠요 */
function topSplit(s: string): string[] {
  const out: string[] = []
  let depth = 0, q = '', start = 0
  for (let i = 0; i < s.length; i++) {
    const c = s[i]
    if (q) { if (c === '\\') i++; else if (c === q) q = ''; continue }
    if (c === '"' || c === "'") q = c
    else if (c === '(') depth++
    else if (c === ')') depth = Math.max(0, depth - 1)
    else if (c === ',' && depth === 0) { out.push(s.slice(start, i).trim()); start = i + 1 }
  }
  out.push(s.slice(start).trim())
  return out
}

/** 80칸이 넘는 선언은 값을 다음 줄로 내리고, 맨 바깥 쉼표마다 줄을 바꿔요 (data: 주소처럼 못 나누는 값은 그대로 길어요) */
function decl(v: string, ind: string): string[] {
  const m = v.match(/^(-{0,2}[a-zA-Z][\w-]*)\s*:\s*([^]*)$/)
  if (W(`${ind}${v};`) <= 80 || !m) return [`${ind}${v};`]
  const parts = topSplit(m[2])
  return [`${ind}${m[1]}:`, ...parts.flatMap((x, i) => {
    const out = W(`${ind}  ${x},`) > 80 ? call(x, `${ind}  `) : [`${ind}  ${x}`]
    out[out.length - 1] += i < parts.length - 1 ? ',' : ';'
    return out
  })]
}

/** 그래도 긴 값은 첫 괄호 안을 쉼표마다 나눠요 (MDN 이 shape() 를 적는 꼴). url( 안은 나누면 주소가 깨져서 그대로 둬요 */
function call(x: string, ind: string): string[] {
  const open = x.indexOf('(')
  let depth = 0, q = '', close = -1
  for (let i = Math.max(open, 0); open >= 0 && i < x.length; i++) {
    const c = x[i]
    if (q) { if (c === '\\') i++; else if (c === q) q = ''; continue }
    if (c === '"' || c === "'") q = c
    else if (c === '(') depth++
    else if (c === ')' && --depth === 0) { close = i; break }
  }
  const args = close < 0 || /url\($/i.test(x.slice(0, open + 1)) ? [] : topSplit(x.slice(open + 1, close))
  if (args.length < 2) return [ind + x]
  return [ind + x.slice(0, open + 1), ...args.map((a, i) => `${ind}  ${a}${i < args.length - 1 ? ',' : ''}`), `${ind})${x.slice(close + 1)}`]
}

function print(items: Item[], ind: string): string[] {
  const out: string[] = []
  for (const it of items) {
    if (it.type === 'decl') out.push(...decl(it.v, ind))
    else if (it.type === 'tail' || it.type === 'comment') out.push(ind + it.v)
    else if (it.type === 'close') out.push(`${ind.slice(2)}}`)
    else {
      const kids = it.children
      const one = kids.length === 1 && kids[0].type === 'decl' ? `${ind}${it.sel} { ${kids[0].v}; }` : ''
      if (it.closed && one && W(one) <= 80) out.push(one)
      else if (it.closed && kids.length === 0) out.push(`${ind}${it.sel} {}`)
      else { out.push(`${ind}${it.sel} {`, ...print(kids, ind + '  ')); if (it.closed) out.push(`${ind}}`) }
    }
  }
  return out
}

/** 줄마다 보고, 빽빽한 줄만 펼쳐요. 이미 펼친 줄 · 주석 · 짧은 한 줄 규칙은 그대로 둬요 */
export function expandCss(src: string): string {
  let inComment = false
  return src.split('\n').flatMap((line) => {
    // 여러 줄 주석 안은 손대지 않아요
    if (inComment) { if (line.includes('*/')) inComment = false; return [line] }
    const toks = tokenize(line.trim())
    const last = toks[toks.length - 1]
    if (last?.t === 'comment' && !(last.v.length >= 4 && last.v.endsWith('*/'))) inComment = true
    const [items] = parse(toks)
    const wide = W(line) > 80 && items.some((x) => x.type === 'rule' || x.type === 'decl')
    if (!busy(items) && !wide) return [line]
    return print(items, line.match(/^ */)![0])
  }).join('\n')
}

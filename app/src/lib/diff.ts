// 두 코드의 다른 줄: ‘왜 안 되지?’ 에서 무엇을 고쳤는지 보여 줘요.

/** 그대로인 줄 ' ' · 없앤 줄 '-' · 넣은 줄 '+'. at 은 그 코드(없앤 줄과 그대로인 줄은 안 되는 코드, 넣은 줄은 고친 코드)의 몇 번째 줄인지예요 */
export type Line = [mark: ' ' | '-' | '+', text: string, at: number]

/** 바뀐 줄과, 그 줄을 품은 줄(들여쓰기가 더 얕은 앞줄: '.card {')만 남겨요. 품은 줄이 없으면 바로 앞줄을 둬요 */
export function diff(bad: string, good: string): Line[] {
  const a = bad.split('\n'), b = good.split('\n')
  // same[i][j]: a 의 i 번째 줄부터와 b 의 j 번째 줄부터 견줬을 때, 차례대로 같은 줄이 몇인지
  const same = Array.from({ length: a.length + 1 }, () => new Array<number>(b.length + 1).fill(0))
  for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--) same[i][j] = a[i] === b[j] ? same[i + 1][j + 1] + 1 : Math.max(same[i + 1][j], same[i][j + 1])
  const all: Line[] = []
  for (let i = 0, j = 0; i < a.length || j < b.length;) {
    if (i < a.length && j < b.length && a[i] === b[j]) { all.push([' ', a[i], i++]); j++ }
    else if (i < a.length && (j === b.length || same[i + 1][j] >= same[i][j + 1])) all.push(['-', a[i], i++])
    else all.push(['+', b[j], j++])
  }
  const deep = (i: number) => all[i][1].search(/\S/), keep = new Set<number>()
  all.forEach(([mark, text], i) => {
    if (mark === ' ' || !text.trim()) return
    keep.add(i)
    let at = deep(i), found = at === 0
    for (let k = i - 1; k >= 0 && at > 0; k--) if (all[k][1].trim() && deep(k) < at) { at = deep(k); keep.add(k); found = true }
    if (!found && i) keep.add(i - 1)
  })
  // 자리만 옮긴 줄은 똑같은 두 줄로 보여요. 무엇을 넘어갔는지 알게 사이의 줄도 남겨요
  let head = 0
  all.forEach(([mark, text], i) => {
    if (mark === ' ' || !/\w/.test(text)) return
    if (all[i - 1]?.[0] !== mark) head = deep(i)
    const to = deep(i) > head ? -1 : all.findIndex(([m, x], k) => k > i && m !== ' ' && m !== mark && x === text)
    for (let k = i + 1; k < to; k++) if (/\w/.test(all[k][1]) && deep(k) <= head) keep.add(k)
  })
  return all.filter((_, i) => keep.has(i))
}

const space = (s: string) => s.replace(/\s+/g, ''), bare = (s: string) => space(s.replace(/\/\*[^]*?\*\/|<!--[^]*?-->|(^|\s)\/\/.*/gm, ''))
/** 직접 고친 코드인지. 주석과 빈칸은 보지 않되, 주석이나 빈칸이 틀린 곳이면 그것까지 견줘요 */
export const mended = (now: string, bad: string, code: string) => {
  const as = [bare, space].find((f) => f(bad) !== f(code)) ?? ((s: string) => s.trim())
  return as(now) === as(code)
}

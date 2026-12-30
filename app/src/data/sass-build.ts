// Sass 예시를 진짜 Sass 로 바꾸고, 어느 줄이 어느 줄을 만들었는지 소스맵으로 알아내요. 스크립트(npm run sass)와 시험에서만 써요. 사이트에는 실리지 않아요.
import { SourceMap } from 'node:module'
import { Exception, compileString } from 'sass'
import type { SassItem, SassMade } from './sass'

const uniq = (list: number[]) => [...new Set(list)].sort((a, b) => a - b)
/** 중괄호로 여는 줄마다 그 묶음의 끝 줄 (줄 번호는 1부터) */
function blocks(lines: string[]) {
  const end = new Map<number, number>(), open: number[] = []
  lines.forEach((l, i) => { for (const c of l.replace(/#\{[^}]*\}/g, '').replace(/\/\*.*?\*\/|\/\/.*/g, '')) { if (c === '{') open.push(i + 1); else if (c === '}') end.set(open.pop()!, i + 1) } })
  return end
}

export function build(x: SassItem): SassMade {
  let told: SassMade['err']
  const file = (u: URL) => u.pathname.slice(1)
  try {
    const { css, sourceMap } = compileString(x.scss, {
      sourceMap: true, charset: false, url: new URL('hcj:/main.scss'),
      importer: { canonicalize: (u) => new URL(u, 'hcj:/'), load: (u) => { const f = x.files?.find(([n]) => n === `_${file(u)}.scss`); return f ? { contents: f[1], syntax: 'scss' } : null } },
      logger: { warn: (m, { span }) => { if (!x.id.startsWith('warn-')) throw new Error(`${x.id}: 경고가 나요. ${m}`); told ??= { text: m.split('\n')[0], line: span!.start.line + 1 } } },
    })
    if (told) return { css: '', from: [], made: {}, err: told }
    const map = new SourceMap(sourceMap as never), src = x.scss.split('\n'), out = css.split('\n'), ends = blocks(src)
    // CSS 줄마다 그 줄에 걸린 Sass 줄
    const from = out.map((l, i) => uniq([...l].flatMap((c, at) => {
      const e = c.trim() ? map.findEntry(i, at) as { generatedLine?: number; originalLine?: number; originalSource?: string } : {}
      return e.generatedLine === i && e.originalSource?.endsWith('main.scss') ? [e.originalLine! + 1] : []
    })))
    // 규칙을 연 줄은 그 규칙의 닫는 괄호까지 만들었어요. 믹스인에서 온 선언은 가져다 쓴 줄(@include)도 함께 만들었어요
    const whole = new Map<number, number[]>()
    for (const [a, z] of blocks(out)) {
      for (const s of from[a - 1]) whole.set(s, [...(whole.get(s) ?? []), ...Array.from({ length: z - a + 1 }, (_, k) => a + k)])
      from[z - 1] = [...from[a - 1]]
      for (let c = a + 1; c < z; c++) for (const s of from[a - 1]) if (!/[{}]/.test(out[c - 1]) && from[c - 1].length && !from[c - 1].some((d) => d >= s && d <= (ends.get(s) ?? s))) from[c - 1] = uniq([...from[c - 1], s])
    }
    // 변수를 쓴 줄이 만든 것은 변수를 정한 줄도 함께 만들었어요 (!default 는 앞에 값이 있으면 아무것도 안 하고, CSS 변수의 값은 #{ } 없이는 바뀌지 않아요)
    const kin: [number, number][] = Object.entries(x.also ?? {}).flatMap(([a, list]) => list.map((b): [number, number] => [Number(a), b]))
    src.forEach((l, i) => {
      const name = /^\s*(\$[\w-]+):/.exec(l)?.[1]
      if (name && !l.includes('!default')) src.forEach((u, j) => { if (j !== i && u.split(name).slice(1).some((r) => !/^[\w-]/.test(r)) && !u.trim().startsWith(name + ':') && !/^\s*--[\w-]+:(?!.*#\{)/.test(u)) kin.push([i + 1, j + 1]) })
    })
    const made: Record<string, number[]> = {}
    const lines = (s: number, seen: number[] = []): number[] => {
      if (seen.includes(s)) return []
      const own = [...from.flatMap((f, i) => (f.includes(s) ? [i + 1] : [])), ...(whole.get(s) ?? []), ...kin.filter(([a]) => a === s).flatMap(([, b]) => lines(b, [...seen, s]))]
      // 바로 만든 것이 없는 묶음(@mixin · @each · @if …)은 안에서 나온 것을 모두 만들었어요
      const z = ends.get(s)
      return uniq(own.length || !z ? own : Array.from({ length: z - s }, (_, k) => s + 1 + k).flatMap((k) => lines(k, [...seen, s]))).filter((c) => out[c - 1].trim())
    }
    src.forEach((l, i) => { const list = /^\s*\}?\s*$/.test(l) ? [] : lines(i + 1); if (list.length) made[i + 1] = list })
    kin.forEach(([a, b]) => from.forEach((f, i) => { if (f.includes(b) && !/[{}]/.test(out[i])) from[i] = uniq([...f, a]) }))
    for (const [n, list] of Object.entries(x.only ?? {})) {
      if (list.length) made[n] = list; else delete made[n]
      from.forEach((f, i) => { from[i] = uniq([...f.filter((v) => v !== Number(n)), ...(list.includes(i + 1) && !/[{}]/.test(out[i]) ? [Number(n)] : [])]) })
    }
    return { css, from: from.map((f, i) => (out[i].trim() ? f : [])), made }
  } catch (e) {
    if (!(e instanceof Exception)) throw e
    return { css: '', from: [], made: {}, err: { text: e.sassMessage.split('\n')[0], line: e.span.start.line + 1 } }
  }
}

// 사전 자료를 한데 모아요. 항목 파일은 html/ · css/ · js/ 에 갈래별로 있어요.
// 사이트는 자료를 나눠 받아요. 세 언어의 본문을 한꺼번에 실으면 첫 묶음이 5MB 가 넘거든요.
//  · 가벼운 색인(light.json): 모든 항목의 이름 · 묶음 · 수준. 처음부터 있어서 목록과 제목이 바로 보여요
//  · 찾는 칸(words.json): 모든 항목의 쉬운 설명 · 찾는 말. 세 언어의 본문이 다 오기 전에 찾으면 받아요. 오는 동안은 이름으로 찾고, 오면 다시 찾아요
//  · 본문(html/ · css/ · js/ 의 파일들): 자세한 설명 · 팁 · 예시 코드 · 표. 연 항목이 든 파일만 먼저 load() 로 받아서 같은 객체에 채워 넣고, 나머지는 화면이 그려진 뒤에 받아요
//  · 첫 화면용(seed.json): 첫 화면 · 소개 화면 · 목차의 첫 카드가 그림으로 보여 주는 항목의 본문만
// 본문이 아닌 셋은 npm run light 로 만들어요 (light.test.ts 가 낡은 것을 알려 줘요). 본문까지 한 번에 필요한 시험 · 스크립트는 full.ts 를 써요.
import type { AnyEntry, CssEntry, HtmlEntry, JsEntry, JsPicData, Lang, Lesson, Quiz } from '../types'
import { FAMILIES, LANGS } from './plan'
import LIGHT from './light.json'

type Mods<T> = Record<string, { default: T[] }>

// 본문 칸과 찾는 칸(easy · kw)은 load() 가 채워요. 그 전에는 색인의 칸만 있어요 (본문을 읽는 화면은 useReady 로 기다렸다가 그려요)
export const HTML = LIGHT.html as unknown as HtmlEntry[]
export const CSS = LIGHT.css as unknown as CssEntry[]
export const JS = LIGHT.js as unknown as JsEntry[]
export const ALL: Record<Lang, AnyEntry[]> = { html: HTML, css: CSS, js: JS }

const MAPS = Object.fromEntries(LANGS.map((l) => [l, new Map(ALL[l].map((e) => [e.id, e]))])) as Record<Lang, Map<string, AnyEntry>>
export const byId = (lang: Lang, id: string) => MAPS[lang].get(id)
export const htmlById = (id: string) => MAPS.html.get(id) as HtmlEntry | undefined
export const cssById = (id: string) => MAPS.css.get(id) as CssEntry | undefined
export const jsById = (id: string) => MAPS.js.get(id) as JsEntry | undefined

/** 'css:cursor' 나 'button' 같은 가리킴을 풀어요. 아직 쓰지 않은 항목이면 undefined */
export function resolve(ref: string, from: Lang): { lang: Lang; entry: AnyEntry } | undefined {
  const [a, b] = ref.includes(':') ? (ref.split(':') as [Lang, string]) : [from, ref]
  const entry = MAPS[a]?.get(b)
  return entry && { lang: a, entry }
}
export const entryHref = (lang: Lang, id: string) => `/${lang}/w/${id}`

// ─── 본문 받기 ───
/** 받을 것: 파일 하나의 본문('js/array'), 언어 하나의 본문, 첫 화면용 묶음, 찾는 칸 */
export type Need = Lang | `${Lang}/${string}` | 'seed' | 'words'
/** 그 항목들이 든 파일 */
export const filesOf = (lang: Lang, list: AnyEntry[]) => [...new Set(list.map((e) => `${lang}/${e.file}` as const))]
const done = new Set<Need>(), bad = new Set<Need>(), filled = new WeakSet<object>(), jobs = new Map<Need, Promise<void>>(), subs = new Set<() => void>()
let version = 0
/** 받아 온 본문을 색인의 항목에 채워 넣어요. 같은 객체라서 byId · resolve 로 이미 건네받은 쪽도 그대로 이어져요 */
export function fill(lang: Lang, list: AnyEntry[]) {
  for (const e of list) { const mine = MAPS[lang].get(e.id); if (mine) { Object.assign(mine, e); filled.add(mine) } }
}
const tell = () => { version++; subs.forEach((f) => f()) }
const BODIES = import.meta.glob<{ default: AnyEntry[] }>('./{html,css,js}/*.ts')
/** JS 의 그림 자료도 파일마다 있어요. 항목 이름에 constructor 가 있어서, 객체에서 꺼내 쓰지 않고 적어 둔 것만 하나씩 옮겨요 */
const PICS = import.meta.glob<{ default: Record<string, JsPicData> }>('./js/pics/*.json')
const files = new Map<string, Promise<void>>()
/** 파일 하나를 받아 채워요. 언어째로 받는 중이어도 같은 파일을 두 번 받지 않고, 못 받은 것은 다음에 다시 받아요 */
function grab(file: string): Promise<void> {
  let job = files.get(file)
  if (job) return job
  const [lang, name] = file.split('/') as [Lang, string]
  job = Promise.all([BODIES[`./${file}.ts`](), lang === 'js' ? PICS[`./js/pics/${name}.json`]?.() : undefined]).then(([body, pics]) => {
    fill(lang, body.default)
    for (const [id, pic] of Object.entries(pics?.default ?? {})) { const e = jsById(id); if (e) e.pic = pic }
  })
  files.set(file, job)
  job.catch(() => files.delete(file))
  return job
}
/** 본문을 받아요. 한 번 받은 것은 다시 받지 않고, 못 받았으면 다음에 부를 때 다시 해 봐요 */
export function load(need: Need): Promise<void> {
  let job = jobs.get(need)
  if (job) return job
  if (isReady([need])) return Promise.resolve() // 세 언어의 본문이 다 왔으면 찾는 칸은 이미 있어요
  if (bad.delete(need)) tell() // 다시 받는 동안에는 '받는 중' 으로 보여 줘요
  job = (async () => {
    if (need === 'seed') { const seed = (await import('./seed.json')).default as unknown as Record<Lang, AnyEntry[]>; for (const l of LANGS) fill(l, seed[l]) }
    else if (need === 'words') { const words = (await import('./words.json')).default as Record<Lang, string[][]>; for (const l of LANGS) ALL[l].forEach((e, i) => { [e.easy, e.kw] = words[l][i] }) }
    else if (need.includes('/')) await grab(need)
    else await Promise.all(filesOf(need as Lang, ALL[need as Lang]).map(grab))
    done.add(need); tell()
  })().catch((err) => { jobs.delete(need); bad.add(need); tell(); throw err })
  jobs.set(need, job)
  return job
}
export const loadAll = () => Promise.all(LANGS.map(load)).then(() => undefined)
/** 그 본문들이 다 왔나. 언어째로 왔으면 그 언어의 파일들도 온 것이에요 */
export const isReady = (need: readonly Need[]) => need.every((n) => done.has(n) || (n === 'seed' || n === 'words' ? LANGS.every((l) => done.has(l)) : done.has(n.split('/')[0] as Lang)))
/** 이 항목의 본문이 채워졌나 (그림 카드가 본문 없이 그려지지 않게 봐요) */
export const hasBody = (e: AnyEntry) => filled.has(e)
/** 본문이 올 때마다 알려 줘요 (화면 · 찾기 색인이 다시 봐요) */
export const onData = (f: () => void) => { subs.add(f); return () => void subs.delete(f) }
export const dataVersion = () => version
/** 그 가운데 받다가 실패한 것이 있나 (인터넷이 끊겼을 때) */
export const hasFailed = (need: readonly Need[]) => need.some((n) => bad.has(n))

import EN_ONLY from './mdn-en.json'
const MDN_KO = 'https://developer.mozilla.org/ko/docs/'
const MDN_EN = 'https://developer.mozilla.org/en-US/docs/'
/** 한국어 문서가 없어서 영어 문서로 가는 경로 (HCJ_MDN=1 npx vitest run src/data/mdn 로 다시 만들어요) */
const enOnly = new Set<string>(EN_ONLY as string[])

/** MDN 문서 경로. 항목에 mdn 이 없으면 이름으로 알 수 있는 것(요소 · 입력 종류 · role · aria · CSS 속성과 그 값)만 규칙으로 만들어요 */
export function mdnPath(lang: Lang, e: AnyEntry): string | undefined {
  if (e.mdn != null) return e.mdn || undefined // '' 는 MDN 에 맞는 문서가 없다는 뜻이에요
  if (lang === 'html') {
    const h = e as HtmlEntry
    if (h.kind === 'el') return `Web/${h.box === 'svg' ? 'SVG' : h.box === 'math' ? 'MathML' : 'HTML'}/Element/` + (h.id === 'h1' ? 'Heading_Elements' : h.name.match(/<([\w-]+)/)?.[1] ?? h.id)
    if (h.kind === 'input') return 'Web/HTML/Element/input/' + h.id.replace('input-', '')
    if (h.kind === 'role') return `Web/Accessibility/ARIA/Reference/Roles/${h.id.slice(5)}_role`
    if (h.id.startsWith('aria-')) return 'Web/Accessibility/ARIA/Reference/Attributes/' + h.id
  }
  if (lang === 'css' && (e as CssEntry).kind === 'prop') return 'Web/CSS/' + e.id
  if (lang === 'css' && (e as CssEntry).kind === 'val') return 'Web/CSS/' + e.name.split(':')[0]
}
/** MDN 문서 주소. 한국어 문서가 있으면 한국어로, 없으면 영어로 */
export function mdnUrl(lang: Lang, e: AnyEntry): string | undefined {
  const path = mdnPath(lang, e)
  if (!path) return
  return (enOnly.has(path) ? MDN_EN : MDN_KO) + path
}
export const mdnIsEnglish = (lang: Lang, e: AnyEntry) => { const p = mdnPath(lang, e); return !!p && enOnly.has(p) }

/** 갈래마다 묶은 목록 (목록 화면에서 써요) */
export function grouped<T extends AnyEntry>(lang: Lang, list: T[]): { family: string; cat: string; items: T[] }[] {
  const out: { family: string; cat: string; items: T[] }[] = []
  for (const f of FAMILIES[lang]) for (const c of f.cats) {
    const items = list.filter((e) => e.cat === c)
    if (items.length) out.push({ family: f.id, cat: c, items })
  }
  return out
}

const byFile = <T,>(mods: Mods<T>) => Object.fromEntries(Object.entries(mods).map(([k, m]) => [k.replace(/^.*\/(\w+)\.ts$/, '$1'), m.default])) as Partial<Record<Lang, T[]>>
const lessons = byFile(import.meta.glob<{ default: Lesson[] }>('./learn/*.ts', { eager: true }))
const quiz = byFile(import.meta.glob<{ default: Quiz[] }>('./quiz/*.ts', { eager: true }))
export const LESSONS: Record<Lang, Lesson[]> = { html: lessons.html ?? [], css: lessons.css ?? [], js: lessons.js ?? [] }
export const QUIZ: Record<Lang, Quiz[]> = { html: quiz.html ?? [], css: quiz.css ?? [], js: quiz.js ?? [] }

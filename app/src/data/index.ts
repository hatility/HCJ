// 사전 자료를 한데 모아요. 항목 파일은 html/ · css/ · js/ 에 갈래별로 있고, 여기서 차례를 맞춰 내보내요.
import type { AnyEntry, CssEntry, HtmlEntry, JsEntry, Lang, Lesson, Quiz } from '../types'
import { CAT_OF, FAMILIES, LANGS, PLAN } from './plan'

type Mods<T> = Record<string, { default: T[] }>
const flat = <T,>(mods: Mods<T>) => Object.values(mods).flatMap((m) => m.default)
/** plan.ts 에 적힌 차례대로 줄 세워요 */
function inOrder<T extends { id: string }>(lang: Lang, list: T[]): T[] {
  const pos = new Map<string, number>()
  let n = 0
  for (const f of FAMILIES[lang]) for (const c of f.cats) for (const id of PLAN[lang][c] ?? []) pos.set(id, n++)
  return list.filter((e) => pos.has(e.id)).sort((a, b) => pos.get(a.id)! - pos.get(b.id)!)
}

export const HTML = inOrder('html', flat(import.meta.glob<{ default: HtmlEntry[] }>('./html/*.ts', { eager: true })))
export const CSS = inOrder('css', flat(import.meta.glob<{ default: CssEntry[] }>('./css/*.ts', { eager: true })))
export const JS = inOrder('js', flat(import.meta.glob<{ default: JsEntry[] }>('./js/*.ts', { eager: true })))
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

import EN_ONLY from './mdn-en.json'
const MDN_KO = 'https://developer.mozilla.org/ko/docs/'
const MDN_EN = 'https://developer.mozilla.org/en-US/docs/'
/** 한국어 문서가 없어서 영어 문서로 가는 경로 (HCJ_MDN=1 npx vitest run src/data/mdn 로 다시 만들어요) */
const enOnly = new Set<string>(EN_ONLY as string[])

/** MDN 문서 경로. 항목에 mdn 이 없으면 HTML 요소 · CSS 속성만 규칙으로 만들어요 */
export function mdnPath(lang: Lang, e: AnyEntry): string | undefined {
  if (e.mdn) return e.mdn
  if (lang === 'html') {
    const h = e as HtmlEntry
    if (h.kind === 'el') return 'Web/HTML/Element/' + (h.id === 'h1' ? 'Heading_Elements' : h.id)
    if (h.kind === 'input') return 'Web/HTML/Element/input/' + h.id.replace('input-', '')
  }
  if (lang === 'css' && (e as CssEntry).kind === 'prop') return 'Web/CSS/' + e.id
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
    const items = list.filter((e) => CAT_OF[lang][e.id] === c)
    if (items.length) out.push({ family: f.id, cat: c, items })
  }
  return out
}

const byFile = <T,>(mods: Mods<T>) => Object.fromEntries(Object.entries(mods).map(([k, m]) => [k.replace(/^.*\/(\w+)\.ts$/, '$1'), m.default])) as Partial<Record<Lang, T[]>>
const lessons = byFile(import.meta.glob<{ default: Lesson[] }>('./learn/*.ts', { eager: true }))
const quiz = byFile(import.meta.glob<{ default: Quiz[] }>('./quiz/*.ts', { eager: true }))
export const LESSONS: Record<Lang, Lesson[]> = { html: lessons.html ?? [], css: lessons.css ?? [], js: lessons.js ?? [] }
export const QUIZ: Record<Lang, Quiz[]> = { html: quiz.html ?? [], css: quiz.css ?? [], js: quiz.js ?? [] }

// 사전 자료 전체(세 언어의 본문까지)와, 거기서 가벼운 색인 · 첫 화면용 묶음을 뽑는 법.
// 화면은 이 파일을 부르지 않아요(부르면 본문이 첫 묶음에 다 실려요). 시험과 스크립트(scripts/light.mjs)만 써요.
import type { AnyEntry, JsPicData, Lang } from '../types'
import { FAMILIES, LANGS, PLAN } from './plan'
import { DAILY, FIRST } from './home'

const BODIES = import.meta.glob<{ default: AnyEntry[] }>('./{html,css,js}/*.ts', { eager: true })
const PICS = new Map(Object.values(import.meta.glob<{ default: Record<string, JsPicData> }>('./js/pics/*.json', { eager: true })).flatMap((m) => Object.entries(m.default)))

/** 그 언어의 항목 모두: 든 파일의 이름(file)과 JS 의 그림(pic)을 붙이고, plan.ts 에 적힌 차례대로 줄 세워요 */
function inOrder(lang: Lang): AnyEntry[] {
  const list = Object.entries(BODIES).filter(([path]) => path.startsWith(`./${lang}/`)).flatMap(([path, m]) => m.default.map((e): AnyEntry => ({
    ...e, file: path.slice(lang.length + 3, -3), ...(lang === 'js' && PICS.has(e.id) ? { pic: PICS.get(e.id) } : {}),
  })))
  const pos = new Map<string, number>()
  let n = 0
  for (const f of FAMILIES[lang]) for (const c of f.cats) for (const id of PLAN[lang][c] ?? []) pos.set(id, n++)
  return list.filter((e) => pos.has(e.id)).sort((a, b) => pos.get(a.id)! - pos.get(b.id)!)
}
export const FULL: Record<Lang, AnyEntry[]> = { html: inOrder('html'), css: inOrder('css'), js: inOrder('js') }

/** 항목을 열어야 쓰는 칸. 나머지(이름 · 묶음 · 수준 …)는 목록과 제목에 쓰여서 색인에 남겨요 */
export const BODY = ['pro', 'tips', 'code', 'html', 'css', 'demo', 'sel', 'attrs', 'params', 'view', 'see', 'sig', 'ret', 'syntax', 'init', 'inh', 'anim', 'applies', 'parts', 'parent', 'child', 'role', 'mdn', 'vs', 'w', 'still', 'say', 'bad', 'says', 'act', 'pic', 'views', 'hit', 'talk']
/** 찾을 때 쓰는 칸(쉬운 설명 · 찾는 말). 색인의 절반이 넘어서, 첫 화면이 그려진 다음에 따로 받아요 */
const WORDS = ['easy', 'kw']
/** 첫 화면 · 소개 화면 · 목차의 첫 카드가 그림으로 보여 주는 항목. 이것들의 본문은 작은 묶음(seed.json)으로 따로 받아요 */
export const SEED: Record<Lang, string[]> = { html: [...DAILY.html, ...FIRST.html, 'fieldset'], css: [...DAILY.css, ...FIRST.css], js: [...DAILY.js, ...FIRST.js] }

const lightOf = (e: AnyEntry) => Object.fromEntries(Object.entries(e).filter(([k]) => !BODY.includes(k) && !WORDS.includes(k)))
/** 가벼운 색인: 모든 항목에서 본문 칸과 찾는 칸을 뺀 것 (src/data/light.json) */
export const makeLight = () => Object.fromEntries(LANGS.map((l) => [l, FULL[l].map(lightOf)])) as Record<Lang, object[]>
/** 찾는 칸: 색인과 같은 차례로 [쉬운 설명, 찾는 말] (src/data/words.json) */
export const makeWords = () => Object.fromEntries(LANGS.map((l) => [l, FULL[l].map((e) => [e.easy, e.kw ?? ''])])) as Record<Lang, [string, string][]>
/** 첫 화면용 묶음: SEED 항목만 통째로 (src/data/seed.json) */
export const makeSeed = () => Object.fromEntries(LANGS.map((l) => [l, FULL[l].filter((e) => SEED[l].includes(e.id))])) as Record<Lang, AnyEntry[]>

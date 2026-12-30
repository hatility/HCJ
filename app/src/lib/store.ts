// 내 기록: 보기(입문 · 전문), 밝기, 책갈피, 배우기 진도, 수준 결과, 작업대 코드.
// 모두 이 브라우저의 localStorage 한 칸('hcj')에만 남아요. 서버로 가지 않아요.
import { useSyncExternalStore } from 'react'
import type { Lang, Src } from '../types'

export type Level = 'easy' | 'pro'
export type Theme = 'auto' | 'light' | 'dark'
export interface QuizResult { lv: number; at: number; right: number; total: number; weak: string[]; strong: string[] }
export interface Saved { id: string; name: string; at: number; src: Src }
export interface Prefs {
  v: 1
  /** 보기: 입문은 쉬운 설명 먼저, 전문은 정확한 정보 먼저 */
  level: Level
  theme: Theme
  /** 책갈피 ('html:button') */
  marks: string[]
  /** 방금 본 항목 (새것이 앞) */
  recent: string[]
  /** 끝낸 배우기 단계 id */
  done: string[]
  quiz: Partial<Record<Lang, QuizResult>>
  /** 작업대에 쓰던 코드 */
  play: Src
  /** 작업대에 이름 붙여 둔 것 */
  saved: Saved[]
  /** 작업대: 고치면 바로 돌리기 */
  auto: boolean
  /** 사전 목록에서 수준 2 · 3 까지 펼쳐 볼지 (입문 보기에서만 뜻이 있어요) */
  wide: Partial<Record<Lang, boolean>>
  /** 배우기에서 쓰던 코드 (단계 id 별) */
  drafts: Record<string, Src>
  /** 작업대의 코드를 통째로 바꾸기 전에 쓰던 것들 (새것이 앞). note 는 무엇으로 바꿨는지예요. '되돌리기'에 써요 */
  playBack: { src: Src; note: string; hold?: boolean }[]
  /** 작업대의 코드를 내가 고쳤는지. 열기만 하고 손대지 않은 예시는 되돌리기에 쌓지 않아요 */
  playMine: boolean
  /** 나눔 링크로 받은 코드예요. 사람이 실행을 한 번 누를 때까지 저절로 돌리지 않아요 (새로 고침 · 다른 탭 · 되돌리기에도 남아야 해서 여기에 둬요) */
  playHold: boolean
  /** 작업대에서 열려 있는 칸 */
  tab: Lang
  /** 목차를 보는 모양: 그림 · 표. 안 고르면 입문은 그림, 전문은 표 */
  view: 'grid' | 'list' | null
  /** Sass 화면을 보는 방법: 하나씩 · 한 쪽에 쭉 */
  sass: 'one' | 'all'
}

const KEY = 'hcj'
const DEFAULTS: Prefs = { v: 1, level: 'easy', theme: 'auto', marks: [], recent: [], done: [], quiz: {}, play: {}, saved: [], auto: true, wide: {}, drafts: {}, playBack: [], playMine: true, playHold: false, tab: 'html', view: null, sass: 'one' }

type O = Record<string, unknown>
const isObj = (x: unknown): x is O => !!x && typeof x === 'object' && !Array.isArray(x)
const strs = (x: unknown) => (Array.isArray(x) ? x.filter((s): s is string => typeof s === 'string') : [])
/** 'html:button' 꼴의 가리킴만 */
const refs = (x: unknown) => strs(x).filter((s) => /^(html|css|js):./.test(s))
const oneOf = <T>(x: unknown, ok: readonly T[], d: T): T => (ok.includes(x as T) ? (x as T) : d)
function src(x: unknown): Src | null {
  if (!isObj(x)) return null
  const out: Src = {}
  for (const k of ['html', 'css', 'js'] as const) if (typeof x[k] === 'string') out[k] = x[k] as string
  if (x.module === true) out.module = true
  return out
}
function record<T>(x: unknown, f: (v: unknown) => T | null) {
  const out: Record<string, T> = {}
  if (isObj(x)) for (const [k, v] of Object.entries(x)) { const c = f(v); if (c !== null) out[k] = c }
  return out
}
const quizOf = (v: unknown): QuizResult | null =>
  isObj(v) && typeof v.lv === 'number' ? { lv: v.lv, at: Number(v.at) || 0, right: Number(v.right) || 0, total: Number(v.total) || 0, weak: strs(v.weak), strong: strs(v.strong) } : null
/** 저장된 값을 칸마다 꼴을 보고 받아요. 틀린 칸은 처음 값으로 돌려요 (손으로 고친 값 · 옛 꼴 · 깨진 파일이 화면을 흰 화면으로 만들지 않게) */
export function clean(raw: unknown): Prefs {
  const o = isObj(raw) ? raw : {}
  return {
    v: 1,
    level: oneOf(o.level, ['easy', 'pro'] as const, 'easy'),
    theme: oneOf(o.theme, ['auto', 'light', 'dark'] as const, 'auto'),
    marks: refs(o.marks), recent: refs(o.recent), done: strs(o.done),
    quiz: record(o.quiz, quizOf),
    play: src(o.play) ?? {},
    saved: Array.isArray(o.saved) ? o.saved.flatMap((v) => {
      const s = isObj(v) ? src(v.src) : null
      return s && isObj(v) && typeof v.id === 'string' ? [{ id: v.id, name: typeof v.name === 'string' ? v.name : '이름 없음', at: Number(v.at) || 0, src: s }] : []
    }) : [],
    auto: typeof o.auto === 'boolean' ? o.auto : true,
    wide: record(o.wide, (v) => (typeof v === 'boolean' ? v : null)),
    drafts: record(o.drafts, src),
    // 예전에는 하나만 남겼어요(배열이 아닌 꼴). 그것도 그대로 받아요
    playBack: (Array.isArray(o.playBack) ? o.playBack : [o.playBack]).flatMap((v) => {
      const s = isObj(v) ? src(v.src) : null
      return s && isObj(v) ? [{ src: s, note: typeof v.note === 'string' ? v.note : '다른 곳', ...(v.hold === true ? { hold: true } : {}) }] : []
    }),
    playMine: o.playMine !== false,
    playHold: o.playHold === true,
    tab: oneOf(o.tab, ['html', 'css', 'js'] as const, 'html'),
    view: oneOf(o.view, ['grid', 'list', null] as const, null),
    sass: oneOf(o.sass, ['one', 'all'] as const, 'one'),
  }
}
function load(): Prefs {
  try { return clean(JSON.parse(localStorage.getItem(KEY) || '{}')) } catch { return { ...DEFAULTS } }
}
let state = load()
const subs = new Set<() => void>()
const tell = () => subs.forEach((f) => f())

export const getPrefs = () => state
export const NOT_SAVED = '이 브라우저에 남기지 못했어요. 저장이 막혀 있거나 공간이 꽉 찼어요.'
let warned = false
/** 브라우저에 남겼는지를 돌려줘요 */
export function setPrefs(patch: Partial<Prefs> | ((p: Prefs) => Partial<Prefs>)): boolean {
  state = { ...state, ...(typeof patch === 'function' ? patch(state) : patch) }
  // 저장 공간이 꽉 찼거나 막혀 있어도 화면은 계속 돌아가게 해요
  let ok = true
  try { localStorage.setItem(KEY, JSON.stringify(state)) } catch {
    ok = false
    // 이번 방문 동안만 기억해요. 저장이 안 된다는 것은 한 번 알려요 (bits 가 store 를 불러서, 서로 묶이지 않게 나중에 불러요)
    if (!warned) { warned = true; void import('../ui/bits').then((m) => m.say(NOT_SAVED)) }
  }
  tell()
  return ok
}
/** 고른 칸이 바뀔 때만 다시 그려요. pick 은 칸을 그대로 돌려줘야 해요 (새 배열 · 객체를 만들지 않기) */
export function usePrefs<T>(pick: (p: Prefs) => T): T {
  return useSyncExternalStore((f) => { subs.add(f); return () => void subs.delete(f) }, () => pick(state))
}
// 다른 탭에서 고친 것도 따라가요. 사파리는 뒤로 가기로 되살린 화면(bfcache)에 그 알림을 주지 않아서, 되살아날 때 다시 읽어요.
// 안 그러면 옛 기록을 든 채로 저장해서 그사이의 책갈피 · 진도 · 코드를 덮어요
if (typeof window !== 'undefined') {
  const again = () => { state = load(); tell(); applyTheme() }
  window.addEventListener('storage', (e) => { if (e.key === KEY) again() })
  window.addEventListener('pageshow', (e) => { if (e.persisted) again() })
}

export const refOf = (lang: Lang, id: string) => `${lang}:${id}`
export function toggleMark(ref: string) { return setPrefs((p) => ({ marks: p.marks.includes(ref) ? p.marks.filter((x) => x !== ref) : [ref, ...p.marks] })) }
export function noteRecent(ref: string) { if (state.recent[0] !== ref) setPrefs((p) => ({ recent: [ref, ...p.recent.filter((x) => x !== ref)].slice(0, 24) })) }
export function markDone(id: string, on = true) { setPrefs((p) => ({ done: on ? (p.done.includes(id) ? p.done : [...p.done, id]) : p.done.filter((x) => x !== id) })) }
export function saveDraft(id: string, src: Src | null) { setPrefs((p) => { const drafts = { ...p.drafts }; if (src) drafts[id] = src; else delete drafts[id]; return { drafts } }) }

const SRC = ['html', 'css', 'js'] as const
/** 코드가 같은지 (없는 칸과 빈 칸은 같은 것으로 봐요) */
export const sameSrc = (a: Src, b: Src) => SRC.every((k) => (a[k] ?? '') === (b[k] ?? '')) && !a.module === !b.module
/** 처음 열 칸: 글이 있는 첫 칸 */
const firstTab = (s: Src): Lang => SRC.find((k) => s[k]?.trim()) ?? 'html'
/** 되돌리기에 쌓는 양: 열 개까지, 그리고 저장 공간(5MB쯤)을 다 쓰지 않게 글자 100만 자까지 (맨 앞 하나는 늘 남겨요) */
const keep = (list: Prefs['playBack']) => { let n = 0; return list.slice(0, 10).filter((b, i) => (n += SRC.reduce((sum, k) => sum + (b.src[k]?.length ?? 0), 0)) < 1e6 || !i) }
/**
 * 작업대의 코드를 통째로 바꿔요. 사전 · 배우기 · 시작 틀 · 저장한 것 · 나눔 링크가 모두 이 길로 와요.
 * 내가 쓴 코드는 되돌릴 수 있게 쌓아 두고, 열기만 하고 손대지 않은 예시는 쌓지 않아요 (예시를 여럿 구경해도 내 코드가 맨 앞에 남게)
 */
export function setPlay(src: Src, note: string, tab: Lang = firstTab(src), hold = false) {
  const next: Src = { html: src.html ?? '', css: src.css ?? '', js: src.js ?? '', ...(src.module ? { module: true } : {}) }
  setPrefs((p) => {
    const mine = p.playMine && SRC.some((k) => p.play[k]?.trim()) && !sameSrc(p.play, next)
    const [top, ...rest] = p.playBack
    return { play: next, playMine: false, playHold: hold, tab, playBack: mine ? keep([{ src: p.play, note, ...(p.playHold ? { hold: true } : {}) }, ...p.playBack]) : top ? [{ ...top, note }, ...rest] : [] }
  })
}
/** 앞서 쓰던 코드로 하나 되돌려요. 되돌린 것을 다시 무르는 함수를 돌려줘요 */
export function undoPlay(): () => void {
  const { play, playMine, playHold, playBack, tab } = state
  if (playBack.length) setPrefs({ play: playBack[0].src, playMine: true, playHold: !!playBack[0].hold, playBack: playBack.slice(1), tab: firstTab(playBack[0].src) })
  return () => setPrefs({ play, playMine, playHold, playBack, tab })
}

/** 저장할 수 있는 개수 */
export const MAX_SAVED = 30
/** 안 겹치는 기본 이름: '작업 1', '작업 2' … (가운데 것을 지워도 남은 이름과 겹치지 않아요) */
export function freeName(list: Saved[]): string {
  let n = list.length + 1
  while (list.some((x) => x.name === `작업 ${n}`)) n++
  return `작업 ${n}`
}

/** 밝게 · 어둡게를 html 에 적용해요. 자동이면 기기 설정을 따라가요 */
export function applyTheme() {
  const dark = state.theme === 'dark' || (state.theme === 'auto' && matchMedia('(prefers-color-scheme: dark)').matches)
  document.documentElement.dataset.theme = dark ? 'dark' : 'light'
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#111317' : '#f7f8fa')
}
export function isDark() { return document.documentElement.dataset.theme === 'dark' }
if (typeof window !== 'undefined') matchMedia('(prefers-color-scheme: dark)').addEventListener('change', applyTheme)

/** 내 기록을 파일로 내려받아요 */
export function savePrefsFile() {
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' }))
  a.download = 'hcj-내-기록.json'
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 1000)
}
/** 내 기록 파일을 읽어요. HCJ 에서 내려받은 것이 아니면 null (아무 JSON 이나 받으면 지금 기록이 빈 값으로 덮여요) */
export function readPrefs(text: string): Prefs | null {
  try {
    const raw: unknown = JSON.parse(text)
    return isObj(raw) && raw.v === 1 && Array.isArray(raw.marks) && Array.isArray(raw.saved) ? clean(raw) : null
  } catch { return null }
}
export function resetPrefs() { setPrefs({ ...DEFAULTS }); applyTheme() }

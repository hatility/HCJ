// 지금 주소와 옮겨 다니기. 화면마다 진짜 주소가 있어요(목록은 pages.ts). 그래야 주소를 나눌 때 그 화면의 제목과 그림이 미리 보여요.
// 주소 끝에 #/… 가 있으면 그쪽이 먼저예요:
//  · 옛 주소 /#/css/w/gap 은 진짜 주소로 고쳐 적어요
//  · 나눔 링크 /play#/play/s/<코드> 는 그대로 둬요. # 뒤는 서버로 가지 않아서 쓴 코드가 서버 기록에 남지 않고, 길이에도 걸리지 않아요
import { useSyncExternalStore } from 'react'
import type { Lang, Src } from '../types'
import { parse } from './pages'
import { setPlay } from './store'

export * from './pages'

const old = () => location.hash.startsWith('#/')
const here = () => (old() ? location.hash.slice(1) : location.pathname + location.search)

let current = parse(here())
const subs = new Set<() => void>()
// 보던 자리 기억하기: 기록마다 번호(history.state.n)를 붙이고, 떠날 때의 스크롤 자리를 적어 둬요.
// 브라우저에 맡기면 사파리는 화면을 다시 그리기 전에 되돌려서, 목록으로 돌아올 때 맨 위로 튀어요
const ys = new Map<number, number>()
// 목차는 주소마다 마지막 자리도 적어 둬요: 항목의 '목록으로' 는 뒤로 가기가 아니라 새로 여는 것이라서요
const lists = new Map<string, number>()
let returning = false
/** 이다음에 여는 목차는 보던 자리와 찾던 말 그대로예요 (항목의 '목록으로'). 다른 링크로 열면 맨 위부터 새로 보여 줘요 */
export const keepList = () => { returning = true }
let at = 0, last = 0
/** 방문 기록에 번호와 주소를 적어요. 사파리는 10초에 100번 넘게 부르면 오류를 던져요 */
function write(how: 'pushState' | 'replaceState', path: string) {
  history[how]({ n: last + 1 }, '', path)
  at = ++last
  // 'manual' 은 기록마다 붙는 설정이고, 사파리는 새 기록에 물려주지 않아요. 그래서 새 기록마다 다시 걸어요
  history.scrollRestoration = 'manual'
}
/** 브라우저가 스스로 만든 기록(처음 열기 · 주소 고쳐 쓰기)에 번호를 붙이고, 옛 주소와 번호만 적은 주소(/503)는 진짜 주소로 고쳐 적어요 */
function adopt() {
  // 번호를 못 붙여도 화면은 그대로 따라가요. 이 기록은 돌아와도 맨 위에서 시작할 뿐이에요
  try { write('replaceState', (old() && current.sub !== 's') || current.path !== here() ? current.path : location.href) } catch { /* 사파리의 횟수 제한 */ }
}
const numberOf = () => (history.state as { n?: number } | null)?.n
history.scrollRestoration = 'manual'
{
  const n = numberOf()
  try { for (const [k, y] of JSON.parse(sessionStorage.getItem('hcj-y') ?? '[]') as [number, number][]) ys.set(k, y) } catch { /* 저장이 막힌 브라우저: 맨 위에서 시작해요 */ }
  // 같은 탭에서 주소를 다시 쳐서 열어도 앞의 번호에 이어 붙여요. 1부터 다시 매기면 뒤로 갔을 때 남의 자리로 굴러가요
  last = Math.max(0, ...ys.keys())
  if (typeof n === 'number') { at = n; last = Math.max(last, n); current.y = ys.get(n) } else adopt()
}
/** 떠나는 화면의 자리를 적어 둬요 */
function leave() {
  ys.set(at, window.scrollY)
  if (!current.sub) lists.set(current.path, window.scrollY)
}
function arrive(path: string, y?: number) {
  current = parse(path)
  current.y = y ?? (returning ? lists.get(path) ?? 0 : undefined)
  returning = false
}
const tell = () => subs.forEach((f) => f())
/** 사이트 안의 다른 화면으로 가요 */
export function go(path: string) {
  if (path === current.path) return
  leave()
  // 기록을 못 쌓으면 브라우저가 스스로 옮기게 해요 (아래 moved 가 이어받아요)
  try { write('pushState', path) } catch { location.hash = path; return }
  arrive(path)
  tell()
}
/** 뒤로 가기 기록을 남기지 않고 주소만 바꿔요 */
export const swap = (path: string) => { history.replaceState(history.state, '', path); current = parse(path); tell() }
/** 뒤로 · 앞으로 가기, 또는 사람이 주소의 # 뒤를 고쳤을 때 */
function moved() {
  const n = numberOf(), path = here()
  if (n === at && path === current.path) return
  leave()
  if (typeof n === 'number') { at = n; last = Math.max(last, n); arrive(path, ys.get(n) ?? 0) } else { arrive(path); adopt() }
  tell()
}
window.addEventListener('popstate', moved)
window.addEventListener('hashchange', moved)
// 사이트 안의 링크는 페이지를 새로 받지 않고 화면만 바꿔요. 새 탭으로 열기(⌘ · Ctrl · 가운데 단추)와 글 고르기는 브라우저에 맡겨요
document.addEventListener('click', (e) => {
  const a = (e.target as Element).closest?.('a'), path = a?.getAttribute('href')
  if (!path?.startsWith('/') || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
  e.preventDefault()
  go(path)
})
// 무엇이든 두 번 누르는 사람이 많아요. 첫 누름에 화면이 바뀌면 둘째 누름은 그 자리에 새로 온 링크나 단추에 닿아요. 그런 누름은 버려요. '다음' 을 잇달아 누르는 것(같은 모양)은 받아요
// 휴대폰은 두 번 눌러도 detail 이 1 일 수 있어서, 같은 자리를 0.4초 안에 또 누른 것도 두 번 누른 것으로 봐요 (키보드로 누르면 0 이에요)
let pressed: Element | null = null, kind = '', when = 0, px = 0, py = 0 // 방금 누른 것과 그 모양(class), 그때와 그 자리
document.addEventListener('click', (e) => {
  const el = (e.target as Element).closest?.('a, button') ?? null, now = el ? el.getAttribute('class') ?? '' : '-' // 링크도 단추도 아닌 것(찾기 창의 줄)과 class 없는 링크를 갈라요
  const twice = e.detail > 1 || (e.detail === 1 && e.timeStamp - when < 400 && Math.hypot(e.clientX - px, e.clientY - py) < 24)
  if (twice && el !== pressed && now !== kind) { e.preventDefault(); e.stopImmediatePropagation(); return }
  pressed = el; kind = now; when = e.timeStamp; px = e.clientX; py = e.clientY
}, true)
// 새로고침하면 위의 기억이 사라지니, 떠날 때 지금까지의 자리를 모두 적어 둬요 (크롬은 이때 history 를 고쳐도 무시해요)
window.addEventListener('pagehide', () => { ys.set(at, window.scrollY); try { sessionStorage.setItem('hcj-y', JSON.stringify([...ys])) } catch { /* 저장이 막힌 브라우저 */ } })
/** 적어 둔 자리로 굴려요. 화면이 다 그려져 그만큼 길어질 때까지 잠깐(0.5초쯤) 다시 해 봐요 */
export function restore(y: number) {
  let left = 30
  const step = () => { window.scrollTo(0, y); if (Math.abs(window.scrollY - y) > 2 && left--) requestAnimationFrame(step) }
  step()
}
/** 주소가 바뀔 때마다 불러요. 그만 듣는 함수를 돌려줘요 */
export const onMove = (f: () => void) => { subs.add(f); return () => void subs.delete(f) }
export const useRoute = () => useSyncExternalStore(onMove, () => current)
/** 코드를 작업대로 보내고 작업대를 열어요 */
export function openInPlay(src: Src, note: string, tab?: Lang) { setPlay(src, note, tab); go('/play') }

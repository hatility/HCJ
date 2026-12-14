// HTML 구조 보기: 제목 차례, 구역(랜드마크), 그리고 자주 하는 실수를 찾아요. DOMParser 로 읽어서 스크립트는 돌지 않아요.
export interface Head { level: number; text: string }
export interface Mark { tag: string; label: string; depth: number }
export interface Issue { tone: 'bad' | 'warn' | 'info'; text: string; where?: string }
export interface Outline { heads: Head[]; marks: Mark[]; issues: Issue[] }

const LANDMARK = new Set(['header', 'nav', 'main', 'aside', 'footer', 'section', 'article', 'form', 'search'])
const clip = (s: string, n = 40) => { const t = s.replace(/\s+/g, ' ').trim(); return t.length > n ? t.slice(0, n) + '…' : t }
const where = (el: Element) => { const t = el.tagName.toLowerCase(); return `<${t}${el.id ? ` id="${el.id}"` : ''}${el.getAttribute('class') ? ` class="${el.getAttribute('class')}"` : ''}>` }
const srcOf = (el: Element) => (el.getAttribute('src') ? ` src="${clip(el.getAttribute('src')!, 24)}"` : '')
/** 낭독기가 읽지 않는 것 */
const unread = (el: Element) => el.getAttribute('aria-hidden') === 'true' || el.hasAttribute('hidden') || /^(style|script|desc)$/i.test(el.tagName)
/** 낭독기가 읽을 이름: aria-labelledby, aria-label, 그림의 alt 나 안에 든 글 · 그림의 이름, title 차례로 봐요 */
export const nameOf = (el: Element) => nameIn(el, false).trim()
/** linked: aria-labelledby 를 따라온 길이에요. 그 안에서는 다시 따라가지 않아요 (서로 가리키면 끝나지 않아서) */
function nameIn(el: Element, linked: boolean): string {
  const at = (k: string) => el.getAttribute(k) ?? ''
  const refs = linked ? [] : at('aria-labelledby').split(/\s+/).map((id) => el.ownerDocument.getElementById(id))
  const kids = Array.from(el.childNodes).map((n) => (n.nodeType === 3 ? n.textContent : n.nodeType === 1 && !unread(n as Element) ? nameIn(n as Element, linked) : ''))
  return [refs.map((r) => (r ? nameIn(r, true) : '')).join(' '), at('aria-label'), /^(img|input)$/i.test(el.tagName) ? at('alt') : kids.join(''), at('title')].find((s) => s.trim()) ?? ''
}

export function outline(html: string, doc?: Document): Outline {
  const d = doc ?? new DOMParser().parseFromString(html, 'text/html')
  const heads: Head[] = [], marks: Mark[] = [], issues: Issue[] = []
  // 제목 차례
  let prev = 0
  d.querySelectorAll('h1, h2, h3, h4, h5, h6, [role="heading"]').forEach((h) => {
    const level = Number(h.getAttribute('aria-level') || h.tagName.match(/^H([1-6])$/)?.[1] || 2), name = nameOf(h)
    heads.push({ level, text: clip(name) || '(비었어요)' })
    if (prev && level > prev + 1) issues.push({ tone: 'warn', text: `제목이 h${prev} 다음에 h${level} 로 단계를 건너뛰었어요. h${prev + 1} 을 써요.`, where: where(h) })
    if (!name) issues.push({ tone: 'warn', text: '비어 있는 제목이 있어요.', where: where(h) })
    prev = level
  })
  const h1 = d.querySelectorAll('h1').length
  if (heads.length && !h1) issues.push({ tone: 'info', text: 'h1 이 없어요. 페이지의 주제를 h1 으로 적으면 좋아요.' })
  if (h1 > 1) issues.push({ tone: 'info', text: `h1 이 ${h1}개예요. 한 페이지에 하나만 두는 것이 좋아요.` })
  // 구역
  const walk = (el: Element, depth: number) => {
    for (const c of Array.from(el.children)) {
      const t = c.tagName.toLowerCase()
      if (LANDMARK.has(t)) { marks.push({ tag: t, label: clip(c.getAttribute('aria-label') || c.querySelector('h1,h2,h3,h4,h5,h6')?.textContent || '', 24), depth }); walk(c, depth + 1) }
      else walk(c, depth)
    }
  }
  walk(d.body, 0)
  if (d.querySelectorAll('main').length > 1) issues.push({ tone: 'bad', text: 'main 이 둘 이상 있어요. 보이는 main 은 하나만 둬요.' })
  // 그림
  d.querySelectorAll('img').forEach((img) => { if (!img.hasAttribute('alt')) issues.push({ tone: 'bad', text: '그림에 alt 가 없어요. 그림을 말로 풀어 적거나, 꾸밈이면 alt="" 로 비워요.', where: where(img) + srcOf(img) }) })
  // 입력 칸 이름표
  const labelled = (el: Element) => {
    const label = (el.id && d.querySelector(`label[for="${CSS.escape(el.id)}"]`)) || el.closest('label')
    if (el.getAttribute('aria-label') || el.getAttribute('aria-labelledby') || el.getAttribute('title')) return true
    if (!label) return false
    // 감싼 label 의 이름은 입력 칸(과 select 의 항목)을 뺀 글이에요
    const words = label.cloneNode(true) as Element
    words.querySelectorAll('input, select, textarea, button').forEach((x) => x.remove())
    return nameOf(words) ? true : '빈 이름표'
  }
  d.querySelectorAll('input:not([type="hidden"]):not([type="submit"]):not([type="reset"]):not([type="button"]):not([type="image"]), select, textarea').forEach((el) => {
    const ok = labelled(el)
    if (ok !== true) issues.push({ tone: 'bad', text: ok ? '이름표(label)가 비어 있어요. 무엇을 적는 칸인지 글자를 넣어요.' : '이름표(label)가 없는 입력 칸이 있어요. placeholder 는 이름표를 대신하지 못해요.', where: where(el) })
  })
  // 단추와 링크의 이름
  d.querySelectorAll('button, a[href], input[type="image"]').forEach((el) => {
    if (nameOf(el)) return
    const text = el.tagName === 'INPUT' ? '그림 단추에 alt 가 없거나 비었어요. 누르면 하는 일을 적어요.' : `${el.tagName === 'A' ? '링크' : '단추'}에 읽을 이름이 없어요. 글자나 aria-label 을 넣어요.`
    issues.push({ tone: 'bad', text, where: where(el) + srcOf(el) })
  })
  d.querySelectorAll('a:not([href])').forEach((el) => issues.push({ tone: 'warn', text: 'href 가 없는 a 는 링크로 동작하지 않아요. 누르는 일이면 button 을 써요.', where: where(el) }))
  d.querySelectorAll('div[onclick], span[onclick]').forEach((el) => issues.push({ tone: 'warn', text: 'div 나 span 에 클릭을 걸었어요. 키보드로 누를 수 있게 button 을 써요.', where: where(el) }))
  // id 겹침
  const ids = new Map<string, number>()
  d.querySelectorAll('[id]').forEach((el) => ids.set(el.id, (ids.get(el.id) ?? 0) + 1))
  for (const [id, n] of ids) if (n > 1) issues.push({ tone: 'bad', text: `id="${id}" 가 ${n}번 나와요. id 는 문서에 하나만 있어야 해요.` })
  // 문서 전체를 쓴 경우
  if (/<html[\s>]/i.test(html)) {
    if (!d.documentElement.getAttribute('lang')) issues.push({ tone: 'warn', text: '<html> 에 lang 이 없어요. 한국어 페이지면 lang="ko" 를 적어요.' })
    if (!d.title.trim()) issues.push({ tone: 'warn', text: '<title> 이 없거나 비었어요. 탭에 보일 이름을 적어요.' })
    if (!/<!doctype html>/i.test(html)) issues.push({ tone: 'warn', text: '맨 위에 <!doctype html> 이 없어요.' })
  }
  return { heads, marks, issues }
}

/** 특수 문자를 HTML 표기로 바꿔요 */
export const escapeHtml = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;')
/** HTML 표기를 글자로 바꿔요 */
export function unescapeHtml(s: string): string { const t = document.createElement('textarea'); t.innerHTML = s; return t.value }

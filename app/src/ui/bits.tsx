// 여러 화면이 같이 쓰는 작은 부품: 알림(스낵바), 복사, 수준 표시, 이름 두 줄, 함께 보기.
import { useEffect, useState, useSyncExternalStore, type ReactNode } from 'react'
import { Check, Copy, Star } from 'lucide-react'
import type { AnyEntry, Lang, Lv } from '../types'
import { entryHref, resolve } from '../data'
import { LANG_NAME } from '../data/plan'
import { refOf, toggleMark, usePrefs } from '../lib/store'
import { KO_RUN } from '../lib/highlight'
import { codeParts, tidy } from '../lib/prose'

/** 단축키의 앞 글쇠: 맥 · 아이패드는 ⌘, 그 밖은 Ctrl+ */
export const MOD = /Mac|iP(hone|ad|od)/.test(navigator.platform) ? '⌘' : 'Ctrl+'
export const cx = (...a: (string | false | null | undefined)[]) => a.filter(Boolean).join(' ')

/** 코드 글꼴 안의 한글은 본문 글꼴 칸(.ko)에 넣어요. 고정폭 글꼴은 한글을 글자마다 넓은 칸에 그리고(굵게 쓰면 "인 덱 스"),
 *  빈칸도 넓어서 낱말 사이가 두 칸처럼 벌어져요 */
export function koSpace(text: string): ReactNode {
  if (!/[가-힣ㄱ-ㅎㅏ-ㅣ]/.test(text)) return text
  const out: ReactNode[] = []
  let at = 0
  for (const m of text.matchAll(KO_RUN)) {
    out.push(text.slice(at, m.index), <span key={m.index} className="ko">{m[0]}</span>)
    at = m.index + m[0].length
  }
  out.push(text.slice(at))
  return out
}

// ─── 알림: 방금 한 일을 화면 아래 한 줄로 ───
type Act = [label: string, run: () => void]
let snack: { text: string; act?: Act } | null = null
const snackSubs = new Set<() => void>()
/** act 를 주면 알림 옆에 단추가 붙어요: say('지웠어요.', ['되돌리기', back]) */
export function say(text: string, act?: Act) { snack = { text, act }; snackSubs.forEach((f) => f()) }
export function Snackbar() {
  const s = useSyncExternalStore((f) => { snackSubs.add(f); return () => void snackSubs.delete(f) }, () => snack)
  const [shown, setShown] = useState(false)
  useEffect(() => {
    if (!s) return
    setShown(true)
    // 누를 것이 있으면 더 오래 보여 줘요
    const t = setTimeout(() => setShown(false), s.act ? 8000 : 3200)
    return () => clearTimeout(t)
  }, [s])
  return (
    <div className="snack" data-on={shown || undefined}>
      <span role="status" aria-live="polite">{s && tidy(s.text)}</span>
      {shown && s?.act && <button type="button" onClick={() => { setShown(false); s.act![1]() }}>{s.act[0]}</button>}
    </div>
  )
}

/** 글을 복사하고, 안 되면 알려요. http 로 연 집 안 주소(192.168…)에는 navigator.clipboard 가 없어서 옛 방법으로 복사해요 */
async function copy(text: string): Promise<boolean> {
  try { await navigator.clipboard.writeText(text); return true } catch { /* 옛 방법으로 */ }
  const back = document.activeElement as HTMLElement | null, el = document.createElement('textarea')
  el.value = text
  el.style.cssText = 'position: fixed; opacity: 0'
  document.body.append(el); el.select()
  const ok = document.execCommand('copy')
  el.remove(); back?.focus()
  if (!ok) say('복사하지 못했어요. 글자를 골라서 직접 복사해 주세요.')
  return ok
}
export async function copyText(text: string, done = '복사했어요.') { if (await copy(text)) say(done) }
export function CopyBtn({ text, label = '복사' }: { text: string; label?: string }) {
  const [ok, setOk] = useState(false)
  useEffect(() => { if (!ok) return; const t = setTimeout(() => setOk(false), 1400); return () => clearTimeout(t) }, [ok])
  return (
    <button type="button" className="icon-btn sm" aria-label={label} title={label} onClick={() => void copy(text).then(setOk)}>
      {ok ? <Check size={16} aria-hidden /> : <Copy size={16} aria-hidden />}
    </button>
  )
}

// ─── 수준 ───
export const LV_NAME: Record<Lv, string> = { 1: '기본', 2: '활용', 3: '심화' }
export const LV_HINT: Record<Lv, string> = { 1: '처음 만나는 것', 2: '자주 쓰는 것', 3: '깊이 들어가는 것' }
export function LvBadge({ lv }: { lv: Lv }) {
  return <span className="badge" title={LV_HINT[lv]}>{LV_NAME[lv]}</span>
}
export function Badge({ children, tone, title }: { children: ReactNode; tone?: 'accent' | 'ok' | 'warn' | 'bad'; title?: string }) {
  return <span className="badge" data-tone={tone} title={title}>{children}</span>
}
export const useLevel = () => usePrefs((p) => p.level)

/** 코드 이름과 우리말 이름. 입문은 우리말, 전문은 코드가 먼저예요 (보이는 차례와 낭독기가 읽는 차례를 같게). 크기와 색은 CSS 가 정해요 */
export function Names({ e }: { e: AnyEntry }) {
  const code = <code key="c" className="nm-code">{koSpace(e.name)}</code>, ko = <span key="k" className="nm-ko">{e.ko}</span>
  return <>{useLevel() === 'easy' ? [ko, code] : [code, ko]}</>
}

/** 코드 바로 뒤의 짧은 말(로 · 를 · 이에요)은 코드와 한 줄에 붙여 둬요 */
const stick = (after: string) => after.replace(/^ (?=[가-힣]{1,3}(?![가-힣]))/, '\u00a0')
/** 글 속의 코드 한 조각. 짧은 것은 가운데에서 줄을 바꾸지 않아요 (font-⏎weight) */
const Word = ({ t }: { t: string }) => <code className={t.length < 25 ? 'nb' : undefined}>{koSpace(t)}</code>
/** 가운데에 놓는 짧은 안내 글: 문장마다 한 줄로 끊어요. 가운데 글은 문장 가운데에서 끊기면 어색해요 */
export const Lines = ({ text }: { text: string }) => <>{text.split(/(?<=[가-힣)’”][.?!])\s/).map((s) => <span key={s} className="ln">{tidy(s)}</span>)}</>
/** 사전의 설명 글: 글 속의 코드 낱말을 저절로 코드 모양으로 보여 줘요 (고르는 규칙은 lib/prose.ts) */
export function Prose({ text, end = text.length > 24 }: { text: string; /** 글의 맨 끝인가: 마지막 짧은 낱말을 앞말에 붙여요 */ end?: boolean }) {
  // 보통 글은 줄이 어색한 데서 끊기지 않게 다듬어요 (lib/prose.ts 의 tidy)
  return <>{codeParts(text).map((p, i, all) => (i % 2 ? <Word key={i} t={p} /> : tidy(i ? stick(p) : p, i === all.length - 1 && end)))}</>
}
/** 꾸민 글(배우기 · 알고 있었나요): `코드` 와 **굵게** 를 풀고, 나머지는 설명 글처럼 보여 줘요 */
export function Rich({ text }: { text: string }) {
  return <>{text.split(/(`[^`]+`|\*\*[^*]+\*\*)/).map((part, i, all) => part[0] === '`' ? <Word key={i} t={part.slice(1, -1)} />
    : part.startsWith('**') ? <strong key={i}>{part.slice(2, -2)}</strong> : <Prose key={i} text={i && all[i - 1][0] === '`' ? stick(part) : part} end={i === all.length - 1 && text.length > 24} />)}</>
}

// ─── 함께 보기 ───
/** 항목 링크 목록. from 은 지금 보는 언어예요: 다른 언어 항목에만 언어 이름표를 붙여요 (없으면 모두 붙여요) */
export function SeeAlso({ refs, from }: { refs?: string[]; from?: Lang }) {
  const list = (refs ?? []).flatMap((r) => resolve(r, from ?? 'html') ?? [])
  if (!list.length) return null
  return (
    <ul className="sees">
      {list.map(({ lang, entry }) => (
        <li key={lang + entry.id}>
          <a className="see" href={entryHref(lang, entry.id)}>
            {lang !== from && <span className="see-lang" data-l={lang}>{LANG_NAME[lang]}</span>}
            <Names e={entry} />
          </a>
        </li>
      ))}
    </ul>
  )
}

export function MarkBtn({ lang, id }: { lang: Lang; id: string }) {
  const marks = usePrefs((p) => p.marks)
  const on = marks.includes(refOf(lang, id))
  return (
    <button type="button" className="icon-btn" aria-pressed={on} aria-label={on ? '책갈피에서 빼기' : '책갈피에 담기'} title={on ? '책갈피에서 빼기' : '책갈피에 담기'}
      onClick={() => { toggleMark(refOf(lang, id)); say(on ? '책갈피에서 뺐어요.' : '책갈피에 담았어요.') }}>
      <Star size={18} aria-hidden fill={on ? 'currentColor' : 'none'} />
    </button>
  )
}

/** 빈 화면: 무엇이 없는지 + 어떻게 채우는지 + 갈 곳 하나. page: 이 화면이 쪽 전체일 때 (큰 제목이 돼요) */
export function Empty({ title, children, action, page }: { title: string; children?: ReactNode; action?: ReactNode; page?: boolean }) {
  const Title = page ? 'h1' : 'b'
  return <div className="empty"><Title>{title}</Title>{children && <p>{typeof children === 'string' ? <Lines text={children} /> : children}</p>}{action}</div>
}

/** 화면 폭이 조건에 맞는지 (두 칸 · 한 칸을 가를 때). px 는 app.css 처럼 em 으로 바꿔 물어요 (vite.config.ts 의 pxToRem) */
export function useMedia(px: string) {
  const query = px.replace(/(\d+)px/g, (_, n) => n / 16 + 'em')
  return useSyncExternalStore((f) => { const m = matchMedia(query); m.addEventListener('change', f); return () => m.removeEventListener('change', f) }, () => matchMedia(query).matches)
}

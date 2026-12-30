// 여러 화면이 같이 쓰는 작은 부품: 알림(스낵바), 복사, 수준 표시, 이름 두 줄, 함께 보기.
import { Fragment, useEffect, useState, useSyncExternalStore, type ReactNode } from 'react'
import { Check, Copy, Star, Volume2 } from 'lucide-react'
import type { AnyEntry, Lang, Lv } from '../types'
import { ALL, dataVersion, entryHref, onData, resolve } from '../data'
import { LANGS, LANG_NAME } from '../data/plan'
import { NOT_SAVED, refOf, toggleMark, usePrefs } from '../lib/store'
import { KO_RUN } from '../lib/highlight'
import { codeParts, hug, tidy } from '../lib/prose'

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

/** 긴 코드 이름은 자리가 모자라면 기호 앞뒤에서 줄을 바꿔요: document⏎.querySelector(⏎'#title') · li:last-child⏎:nth-child(odd). 짧은 이름은 빈칸에서만 바꿔요.
 *  그렇게 나눈 조각도 hump 글자가 넘으면 대문자 앞에서도 바꿔요: justify⏎Content (좁은 칸의 이름은 짧아도, 설명 글에서는 한 줄에 안 들어갈 만큼 길 때만). 소문자만 이어진 긴 속성은 낱말 앞에서: virtualkeyboard⏎policy.
 *  우리말 앞의 빈칸에서는 나누지 않아요. 나누면 빈칸이 코드 글꼴로 그려져서 넓어져요 */
export const seams = (code: string, hump = 10) => code.split(/(?<= )(?![가-힣])/).flatMap((w) => w.length < 10 ? w : w.split(/(?<==)|(?<=\w\/)(?=\w)|(?<=[\w)\]])(?=\.[a-zA-Z]|::?[a-z-]+(?:[(:),]|$))|(?<=\()(?=[^)])/)).flatMap((p) => p.length < hump ? p : p.split(/(?<=[a-z])(?=[A-Z]|(?:policy|focus|clonable|serializable|suggestions|remoteplayback|pictureinpicture)$)/))
  .map((p, i) => <Fragment key={i}>{i > 0 && <wbr />}{koSpace(p)}</Fragment>)

/** 항목의 이름. 긴 것은 낱말 덩어리로 두고, 자리가 모자라면 덩어리 사이에서 줄을 바꿔요: padding-top ·⏎padding-right, transition-timing-function:⏎linear.
 *  여닫는 괄호 · … · 두 글자까지의 끝말 · 조사는 앞말과 한 덩어리로 둬요: @page⏎{ size: … }. 덩어리 하나가 칸보다 길 때만 그 안에서 바꿔요 */
export const nameText = (name: string): ReactNode => name.length <= 14 ? koSpace(name)
  : name.split(/(?<![가-힣{]) (?![·/] |[…})\]]|\S{1,2}$|(?:[을를이가은는의에로과와]|으로|부터|까지|보다|이에요|예요)(?: |$))|(?<=[가-힣]) (?![·/] |[가-힣])/).map((w, i) => <Fragment key={i}>{i > 0 && ' '}<span className="chunk">{seams(w)}</span></Fragment>)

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
/** 목록을 보는 모양: 고른 적이 없으면 입문은 그림, 전문은 표 */
export const useView = () => usePrefs((p) => p.view ?? (p.level === 'pro' ? 'list' : 'grid'))

/** 코드 이름과 우리말 이름. 입문은 우리말, 전문은 코드가 먼저예요 (보이는 차례와 낭독기가 읽는 차례를 같게). 크기와 색은 CSS 가 정해요.
 *  만들기의 이름은 '말풍선' 처럼 만드는 것이라, 왜 안 되지? 의 이름은 '그림이 안 나와요' 처럼 눈에 보이는 일이라 늘 먼저예요 */
export function Names({ e }: { e: Pick<AnyEntry, 'name' | 'ko'> & { kind?: string } }) {
  const code = <code key="c" className="nm-code">{nameText(e.name)}</code>, ko = <span key="k" className="nm-ko">{e.ko}</span>
  return <>{useLevel() === 'easy' && e.kind !== 'make' && e.kind !== 'why' ? [ko, code] : [code, ko]}</>
}
/** 화면 낭독기가 읽는 말: 눈에 보이지 않는 것(aria-* · role)을 말풍선으로 보여 줘요 */
export const Say = ({ text }: { text: string }) => <p className="say"><Volume2 size={15} aria-hidden /><span className="sr">화면 낭독기가 읽는 말: </span>{text}</p>

/** 코드 바로 뒤의 짧은 말(로 · 를 · 이에요)은 코드와 한 줄에 붙여 둬요. 긴 코드는 휴대폰의 좁은 칸에서 '처⏎럼' 으로 잘려서, 거기서는 붙이지 않아요 (.st) */
const after = (p: string, code: string, end: boolean): ReactNode => !code || !/^ [가-힣]{1,3}(?![가-힣])/.test(p) ? tidy(p, end)
  : code.length < 10 ? tidy('\u00a0' + p.slice(1), end) : <><span className="st"> </span>{tidy(p.slice(1), end)}</>
/** 글 속의 코드 한 조각. 짧은 것은 가운데에서 줄을 바꾸지 않아요 (font-⏎weight). 15자부터는 휴대폰의 좁은 칸(견주는 표 · 넣는 값)에서만 바꿔요 (app.css 의 .mid) */
const Word = ({ t }: { t: string }) => t.length < 15 ? <code className="nb">{koSpace(t)}</code> : t.length < 25 ? <code className="nb mid">{seams(t)}</code> : <code>{seams(t, 25)}</code>
/** 가운데에 놓는 짧은 안내 글: 문장마다 한 줄로 끊어요. 가운데 글은 문장 가운데에서 끊기면 어색해요 */
export const Lines = ({ text }: { text: string }) => <>{text.split(/(?<=[가-힣)’”][.?!])\s/).map((s) => <span key={s} className="ln">{tidy(s)}</span>)}</>
/** 사전의 설명 글: 글 속의 코드 낱말을 저절로 코드 모양으로 보여 줘요 (고르는 규칙은 lib/prose.ts) */
export function Prose({ text, end = text.length > 24, code = '' }: { text: string; /** 글의 맨 끝인가: 마지막 짧은 낱말을 앞말에 붙여요 */ end?: boolean; /** 이 글 바로 앞의 코드 */ code?: string }) {
  // 보통 글은 줄이 어색한 데서 끊기지 않게 다듬어요 (lib/prose.ts 의 tidy)
  return <>{codeParts(text).map((p, i, all) => (i % 2 ? <Word key={i} t={p} /> : <Fragment key={i}>{after(hug(p, all[i + 1]), i ? all[i - 1] : code, i === all.length - 1 && end)}</Fragment>))}</>
}
/** 꾸민 글(배우기 · 알고 있었나요): `코드` 와 **굵게** 를 풀고, 나머지는 설명 글처럼 보여 줘요 */
export function Rich({ text }: { text: string }) {
  return <>{text.split(/(`[^`]+`|\*\*[^*]+\*\*)/).map((part, i, all) => part[0] === '`' ? <Word key={i} t={part.slice(1, -1)} />
    : part.startsWith('**') ? <strong key={i}>{part.slice(2, -2)}</strong> : <Prose key={i} text={hug(part, all[i + 1]?.[0] === '`' ? all[i + 1].slice(1, -1) : '')} code={i && all[i - 1][0] === '`' ? all[i - 1].slice(1, -1) : ''} end={i === all.length - 1 && text.length > 24} />)}</>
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

/** 항목 끝의 함께 보기. 적어 둔 것 뒤에, 이 항목을 앞의 셋 안에 적은 '왜 안 되지?' 와 헷갈리는 짝을 넷까지 이어요 (본문이 온 뒤에 나와요) */
export function Related({ lang, e }: { lang: Lang; e: AnyEntry }) {
  useSyncExternalStore(onData, dataVersion)
  const full = (l: Lang, see: string[] = []) => see.map((r) => r.includes(':') ? r : refOf(l, r)), mine = full(lang, e.see)
  const back = LANGS.flatMap((l) => ALL[l].filter((x) => x.kind === 'why' || x.kind === 'vs').map((x) => ({ ref: refOf(l, x.id), at: full(l, x.see).slice(0, 3).indexOf(refOf(lang, e.id)) })))
    .filter((x) => x.at >= 0 && !mine.includes(x.ref)).sort((a, b) => a.at - b.at).slice(0, 4).map((x) => x.ref)
  return mine.length + back.length ? <section className="sec"><h3>함께 보기</h3><SeeAlso refs={[...mine, ...back]} from={lang} /></section> : null
}

export function MarkBtn({ lang, id }: { lang: Lang; id: string }) {
  const marks = usePrefs((p) => p.marks)
  const on = marks.includes(refOf(lang, id))
  return (
    <button type="button" className="icon-btn" aria-pressed={on} aria-label={on ? '책갈피에서 빼기' : '책갈피에 담기'} title={on ? '책갈피에서 빼기' : '책갈피에 담기'}
      onClick={() => say(!toggleMark(refOf(lang, id)) ? NOT_SAVED : on ? '책갈피에서 뺐어요.' : '책갈피에 담았어요.')}>
      <Star size={18} aria-hidden fill={on ? 'currentColor' : 'none'} />
    </button>
  )
}

/** 본문을 받는 동안. 금방 오면 아무것도 안 보이게 1초 뒤에야 글이 나타나요 (app.css 의 .boot) */
export const Loading = () => <p className="boot" role="status">사전을 펼치는 중이에요.</p>

/** 빈 화면: 무엇이 없는지 + 어떻게 채우는지 + 갈 곳 하나. page: 이 화면이 쪽 전체일 때 (큰 제목이 돼요) */
export function Empty({ title, children, action, page }: { title: string; children?: ReactNode; action?: ReactNode; page?: boolean }) {
  const Title = page ? 'h1' : 'b'
  return <div className="empty"><Title>{title}</Title>{children && <p>{typeof children === 'string' ? <Lines text={children} /> : children}</p>}{action}</div>
}

/** 본문을 못 받았을 때. 보여 줄 것이 하나도 없으면 화면 전체로, 목록처럼 이름은 보이면(part) 아래쪽 알림으로만 알려요: 목록 한가운데에서도 보이고, 보던 자리가 밀리지 않아요 */
export function Failed({ retry, part, page }: { retry: () => void; part?: boolean; page?: boolean }) {
  // 누르면 단추가 사라지니, 초점을 먼저 본문으로 옮겨 둬요
  const again = <button type="button" className={part ? undefined : 'btn'} onClick={() => { document.getElementById('main')?.focus({ preventScroll: true }); retry() }}>다시 받기</button>
  return part ? <div className="snack" data-on role="alert">그림과 설명 몇 개를 못 받았어요. {again}</div>
    : <div className="flow"><Empty page={page} title="사전을 불러오지 못했어요" action={again}>인터넷이 잠깐 끊겼을 수 있어요. 이어진 뒤에 다시 받아 주세요.</Empty></div>
}

/** 화면 폭이 조건에 맞는지 (두 칸 · 한 칸을 가를 때). px 는 app.css 처럼 em 으로 바꿔 물어요 (vite.config.ts 의 pxToRem) */
export function useMedia(px: string) {
  const query = px.replace(/(\d+)px/g, (_, n) => n / 16 + 'em')
  return useSyncExternalStore((f) => { const m = matchMedia(query); m.addEventListener('change', f); return () => m.removeEventListener('change', f) }, () => matchMedia(query).matches)
}

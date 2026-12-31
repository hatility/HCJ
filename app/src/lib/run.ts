// 코드를 문서 한 장으로 엮어 실행 창(public/run.html)에 보내고, 콘솔 · 오류 · 검사 결과를 받아요.
// 실행 창은 iframe sandbox 로 갇혀 있어서 그 안의 코드는 사이트의 저장 기록을 읽지 못해요.
import { useCallback, useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import type { Src } from '../types'
import { ATTRS, UNGUARD, guard, guardHtml, tagsOnly } from './guard'
import { explain, readable } from './explain'

export interface Line {
  id: number
  kind: 'log' | 'error' | 'table' | 'note'
  lv: 'log' | 'info' | 'warn' | 'error'
  text: string
  /** console.group 으로 들여쓴 깊이 */
  depth: number
  /** 같은 줄이 이어서 찍힌 횟수 */
  count: number
  /** 오류가 난 JS 칸의 줄 */
  line?: number
  /** 오류를 쉬운 말로 푼 것 */
  hint?: string
  cols?: string[]
  rows?: string[][]
}

/** 사전 예시를 그릴 때 곁들이는 바탕 글꼴 */
export const BASE_CSS = "body { font: 15px/1.6 system-ui, -apple-system, 'Apple SD Gothic Neo', 'Noto Sans KR', sans-serif; margin: 12px; color: #1b1d22; }"
/**
 * 사전 예시의 CSS 에 바탕 글꼴을 곁들여요. 코드 뒤에 가장 약한 층(@layer)으로 붙여서
 * ① 사용자가 쓴 규칙이 늘 이기고 ② 맨 앞에 있어야 하는 @import 가 그대로 살아 있어요
 */
export const withBase = (css: string) => `${css}${css && '\n\n'}/* 사전 예시에 곁들인 바탕 글꼴이에요. 지워도 돼요 */\n@layer hcj-base {\n  ${BASE_CSS}\n}\n`

const esc = (s: string, tag: string) => s.replace(new RegExp(`</(${tag})`, 'gi'), '<\\/$1')
/** 실행 창이 사용자 코드의 blob 주소로 바꿔 넣는 자리표 */
export const USER_JS = 'hcj-user-script.js'

/** 문서 전체를 쓴 HTML 인지: 맨 앞(빈 줄 · 주석은 지나침)이 doctype 이나 html 태그일 때만. 스크립트 글자열 속의 '<!doctype html>' 에 속지 않아요 */
const WHOLE = /^\s*(?:<!doctype|<html[\s>])/i
/** head 안이 시작되는 자리: 맨 앞의 doctype · html · head 태그 가운데 적혀 있는 마지막 것의 바로 뒤 */
const TOP = /^\s*(?:<!doctype[^>]*>)?(?:\s*<html(?:\s[^>]*)?>)?(?:\s*<head(?:\s[^>]*)?>)?/i
/** 맨 앞에 적은 head 용 태그들 (앞과 사이의 빈칸 · 주석까지). script 부터는 body 에 둬요: head 에서 돌면 document.body 가 아직 없어요 */
const HEADS = new RegExp(`^(?:(?:\\s|<!(?=--)(?:(?!-->)[^])*-->)*<(?:(title|style)(?=[\\s/>])${ATTRS}>[^]*?</\\1\\s*>|(?:meta|base|link)(?=[\\s/>])${ATTRS}>))*`, 'i')
/**
 * HTML · CSS · JS 세 칸을 문서 한 장으로 엮어요.
 * run 이 false 면 내려받기에 쓰는 깨끗한 문서, true 면 실행 창에서 돌릴 문서(끝나지 않는 코드 막기 포함)예요.
 */
export function buildDoc(src: Src, run = false): string {
  const html = run ? guardHtml(src.html ?? '') : src.html ?? '', css = (src.css ?? '').trim(), js = src.js ?? ''
  // 태그의 자리는 주석 · 스크립트 속을 지운 글에서 찾아요 (길이가 같아서 자리도 같아요). 안 그러면 주석에 적은 <head> 나 </body> 에 끼워 넣어요
  const tags = tagsOnly(html)
  // 돌릴 때는 연습 파일 폴더(/ex/)를 기준 주소로 둬요. 그래서 src="mountain.png" 같은 짧은 이름이 그대로 돼요.
  // 사용자가 <base href> 를 직접 적었으면 그것을 따라요
  const base = run && typeof location !== 'undefined' && !/<base\s[^<>]*href/i.test(tags) ? `<base href="${location.origin}${import.meta.env.BASE_URL}ex/">\n` : ''
  const style = css ? `<style>\n${esc(css, 'style')}\n</style>` : ''
  // 돌릴 때는 사용자 코드를 실행 창이 직접 만든 blob 주소의 스크립트로 넣어요(run.html 이 자리표를 바꿔요).
  // 같은 출처의 스크립트라서 사파리도 오류 내용을 감추지 않고, 오류 줄 번호도 JS 칸 기준 그대로예요
  const script = js.trim()
    ? run ? `<script${src.module ? ' type="module"' : ''} src="${USER_JS}"></script>` : `<script${src.module ? ' type="module"' : ''}>\n${esc(js, 'script')}\n</script>`
    : ''
  // 끝 알림은 모듈로 넣어요. 모듈은 차례대로 맨 나중에 돌아서, 사용자의 모듈 코드까지 돈 뒤에 끝났다고 말해요
  const tail = run ? '<script type="module">__hcj.done()</script>' : ''
  // HTML 칸에 문서 전체를 쓴 경우: head 와 body 끝에 끼워 넣어요.
  // 기준 주소는 맨 앞에 둬요: 실행 창은 제 head 안에 이 글을 이어 쓰니, head 의 <link href="style.css"> 같은 짧은 주소도 연습 폴더에서 받아요
  if (WHOLE.test(tags)) {
    const close = tags.search(/<\/head>|<body[\s>]/i), last = [...tags.matchAll(/<\/body>/gi)].at(-1)?.index ?? -1
    const at = close < 0 ? TOP.exec(tags)![0].length : close, to = last < at ? html.length : last
    return base + html.slice(0, at) + style + html.slice(at, to) + script + tail + html.slice(to)
  }
  // head 용 태그부터 적은 글은 그 부분만 head 로 올려요. 모두 body 에 넣으면 body 안에 head 가 들어가고 제목이 둘이 돼요
  const open = /^\s*<head(?=[\s>])[^>]*>/i.exec(tags)?.[0].length ?? 0, shut = open ? tags.search(/<\/head\s*>|<body[\s>]/i) : -1
  const end = shut < 0 ? open + (HEADS.exec(html.slice(open))?.[0].length ?? 0) : shut, top = tags.slice(open, end)
  const from = end + (/^<\/head\s*>/i.exec(tags.slice(end))?.[0].length ?? 0), rest = tags.slice(from)
  const to = from + rest.search(/(?:<\/body\s*>\s*)?(?:<\/html\s*>\s*)?$/i)
  const head = [
    // 사용자가 적은 것은 다시 넣지 않아요
    /<meta\s+charset\s*=|<meta\s[^>]*http-equiv\s*=\s*["']?content-type/i.test(top) ? '' : '<meta charset="utf-8">\n',
    /<meta\s+name\s*=\s*["']?viewport/i.test(top) ? '' : '<meta name="viewport" content="width=device-width, initial-scale=1">\n',
    /<\/title/i.test(top) ? '' : '<title>HCJ 로 만든 페이지</title>\n',
    base, html.slice(open, end), style,
  ].join('')
  return `<!doctype html>\n<html lang="ko">\n${html.slice(0, open) || '<head>'}\n${head}\n</head>\n${/^\s*<body[\s>]/i.test(rest) ? '' : '<body>\n'}${html.slice(from, to)}\n${script}${tail}\n${html.slice(to) || '</body>\n</html>\n'}`
}

/** 연습 파일(public/ex)의 이름. 사전 밖에서는 이 이름만으로 찾을 수 없어요 */
export const EX = ['beep.ogg', 'beep.wav', 'cities.json', 'count.js', 'jeju-chapters.vtt', 'jeju-data.vtt', 'jeju-en.vtt', 'jeju-ko.vtt', 'jeju.mp4', 'jeju.webm', 'mountain.svg', 'night.svg', 'style.css', 'weather.svg']
const EX_RE = new RegExp(`(["'(]|, )(?:\\./)?(${EX.map((f) => f.replace('.', '\\.')).join('|')})(?=["')? #])`, 'g')
/** 따옴표나 괄호 안의 연습 파일 이름을 이 사이트의 주소로 바꿔요: 내려받은 파일을 열어도 그림이 보이고 fetch 가 돼요 */
export const siteFiles = (doc: string, site: string) => doc.replace(EX_RE, (_, q: string, f: string) => `${q}${site}ex/${f}`)

export interface Runner {
  frame: { n: number; url: string } | null
  ref: React.RefObject<HTMLIFrameElement>
  lines: Line[]
  /** 문서의 높이 (미리보기 크기를 맞출 때) */
  height: number
  /** 실행 화면에 보이는 것이 하나도 없어요 (콘솔만 쓰는 예시) */
  bare: boolean
  /** 돌린 지 0.7초가 넘도록 끝나지 않았어요 ('멈추기' 단추를 보여 줄 때) */
  busy: boolean
  /**
   * 돌려요. auto 는 사람이 누르지 않은 실행(화면을 열 때, 고친 뒤 저절로)이에요.
   * 이 실행이 접히면(다시 돌림 · 멈추기 · 떠나기) 끊기는 신호를 줘요: 할 일 검사처럼 같이 연 창도 닫게요. 돌리지 않았으면 undefined
   */
  run: (src: Src, auto?: boolean) => AbortSignal | undefined
  clear: () => void
  /** 돌리지 않고 화면과 콘솔을 비워요 */
  hold: () => void
  /** 창을 떼요. 사람이 누를 때(멈추기 · 실행 · 다른 화면으로 가기)만 불러요 */
  stop: () => void
  /** 실행 창(iframe)의 onLoad */
  loaded: () => void
}

let seq = 0
const RUN = `${import.meta.env.BASE_URL}run.html`
/** 끝나지 않은 코드가 든 채로 뗀 창이 있어요. 새로 고친 화면은 앞 화면이 그랬는지 알 수 없으니, 처음에는 있다고 봐요 */
let jammed = true
/**
 * 크롬은 멈춘 창을 떼어도 그 프로세스를 10초쯤 살려 두고, 새 창도 거기에 넣어서 같이 멈춰요.
 * 버릴 창을 하나 열었다 바로 떼면 그다음 창은 새 프로세스에서 열려요 (재 보고 찾은 길이에요. scripts/flows.mjs 의 '지킴이가 못 막는…' 흐름이 지켜봐요)
 */
const unjam = () => {
  jammed = false
  const f = document.createElement('iframe')
  f.setAttribute('sandbox', 'allow-scripts')
  f.src = RUN
  document.body.append(f)
  f.remove()
}
const MAX_LINES = 400
/** 실행 창에 보낼 수 있는 주소의 길이. 크롬은 2MB 가 넘는 주소를 열지 않아요 */
const MAX_URL = 2_000_000
const TOO_BIG = '코드가 너무 커서 돌리지 못했어요. 사진이나 소리를 data: 주소로 통째로 넣었다면, 더 작은 파일을 쓰거나 파일 주소를 적어 주세요.'
const FROZEN = '이 코드는 지난번에 끝나지 않아서 멈춰 뒀어요. 고친 다음 실행을 눌러 보세요.'
const offline = () => navigator.onLine === false
const slow = () => offline()
  ? '인터넷이 끊긴 것 같아요. 이어지면 실행을 다시 눌러 주세요. 그만두려면 ‘멈추기’를 눌러요.'
  : '아직 끝나지 않았어요. 통신이 느리거나, 알림 창이 떠 있거나, 오래 걸리는 계산일 수 있어요. ‘멈추기’를 누르면 멈춰요.'
const silent = () => `실행 창을 열지 못했어요. ${offline() ? '인터넷이 끊긴 것 같아요. 이어진 뒤에' : '통신이 잠깐 끊겼을 수 있어요. 조금 뒤에'} 실행을 눌러 주세요.`
/** 안 되면 그냥 지나가요 (저장소를 막아 둔 브라우저 등) */
const quietly = <T,>(f: () => T) => { try { return f() } catch { /* 안 돼도 괜찮아요 */ } }
/** 돌리는 동안 localStorage 에 남기는 표시의 이름 (코드마다 하나). 값은 돌리기 시작한 때예요 */
const markOf = (src: Src) => {
  const text = [src.html, src.css, src.js, src.module].join('\0')
  let h = 0
  for (let i = 0; i < text.length; i++) h = (h * 31 + text.charCodeAt(i)) | 0
  return 'hcj-run:' + (h >>> 0).toString(36)
}
/** 실행 창에 건넬 것. 검사할 때만 쓰는 원래 코드(src)는 그때만 실어요 (같은 코드를 두 번 싣지 않게) */
const pack = (k: string, src: Src, store: object, checks?: string[]) => encodeURIComponent(JSON.stringify({
  k, doc: buildDoc(src, true), js: guard(src.js ?? ''), un: UNGUARD.source, store,
  ...(checks?.length ? { checks, src: { html: src.html ?? '', css: src.css ?? '', js: src.js ?? '' } } : {}),
}))
const LV = ['log', 'info', 'warn', 'error']
/** 사이트 화면에서 Tab 을 마지막으로 누른 때 (Tab 으로 실행 창에 들어간 것은 사람이 한 일이에요) */
let tabbed = -Infinity

export function useRunner(): Runner {
  const [frame, setFrame] = useState<Runner['frame']>(null)
  const [lines, setLines] = useState<Line[]>([])
  const [height, setHeight] = useState(0)
  const [bare, setBare] = useState(false)
  const [busy, setBusy] = useState(false)
  const ref = useRef<HTMLIFrameElement>(null)
  const token = useRef('')
  // 연습용 저장소(localStorage 등)는 다시 돌려도 남아 있게 여기서 들고 있다가 돌릴 때마다 건네요
  const store = useRef<Record<string, Record<string, string>>>({})
  const queue = useRef<Omit<Line, 'id' | 'count'>[]>([])
  const raf = useRef(0)
  const lineId = useRef(0)
  const flip = useRef(false)
  /** 끝났다는 말을 아직 못 들었나: 0 들었어요 · 1 아직이에요 · 2 0.7초가 넘도록 아직이에요 */
  const going = useRef<0 | 1 | 2>(0)
  const dog = useRef(0)
  const mute = useRef(0)
  const mark = useRef('')
  const life = useRef<AbortController>()
  /** 돌린 뒤에 실행 창이 마지막으로 한 말의 확인 번호와 때 */
  const heard = useRef<{ k: unknown; at: number }>({ k: '', at: -Infinity })
  /** 돌린 코드 (오류를 풀 때 봐요) */
  const code = useRef('')
  /** 저절로 돌릴 때 글을 치고 있던 곳 */
  const typing = useRef<Element | null>(null)

  // 콘솔이 한꺼번에 많이 찍혀도 화면은 한 번만 다시 그려요
  const push = useCallback((l: Omit<Line, 'id' | 'count'>) => {
    queue.current.push(l)
    if (raf.current) return
    raf.current = requestAnimationFrame(() => {
      raf.current = 0
      const add = queue.current
      queue.current = []
      setLines((prev) => {
        const out = prev.slice()
        for (const l of add) {
          const last = out[out.length - 1]
          if (last && l.kind !== 'table' && last.kind === l.kind && last.lv === l.lv && last.text === l.text && last.depth === l.depth && last.line === l.line) out[out.length - 1] = { ...last, count: last.count + 1 }
          else out.push({ ...l, id: ++lineId.current, count: 1 })
        }
        return out.length > MAX_LINES ? out.slice(-MAX_LINES) : out
      })
    })
  }, [])

  const note = useCallback((text: string) => push({ kind: 'note', lv: 'warn', depth: 0, text }), [push])
  const unmark = useCallback(() => { if (mark.current) { quietly(() => localStorage.removeItem(mark.current)); mark.current = '' } }, [])
  /** 끝났어요: 시계를 멈추고 표시를 지워요 */
  const rest = useCallback(() => { clearTimeout(dog.current); clearTimeout(mute.current); unmark(); going.current = 0; setBusy(false) }, [unmark])
  /** 이번 실행을 접어요 */
  const quit = useCallback(() => { life.current?.abort(); rest(); token.current = '' }, [rest])
  const stop = useCallback(() => { jammed ||= going.current > 0; quit(); setFrame(null) }, [quit])
  /**
   * 돌리지 않고 까닭만 알려요(까닭이 화면에 따로 있으면 비우기만 해요). 창은 떼지 않고 비워요: 알림 창(alert)이 떠 있는 채로 떼면 크롬이 통째로 죽어요.
   * 그래서 창을 떼는 것은 사람이 누를 때뿐이에요. 알림 창이 떠 있으면 사람은 누를 수 없어요
   */
  const halt = useCallback((why?: string) => { quit(); quietly(() => ref.current?.contentWindow?.location.replace('about:blank')); if (why) note(why); return undefined }, [note, quit])

  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      const d = e.data
      if (!d || typeof d !== 'object' || e.source !== ref.current?.contentWindow) return
      heard.current = { k: d.k, at: performance.now() }
      if (d.k !== token.current) return
      // 안에서 도는 코드가 일부러 꾸민 메시지일 수도 있어요. 모양을 맞춰서 받아야 화면이 깨지지 않아요
      if (d.t === 'log') push({ kind: 'log', lv: LV.includes(d.lv) ? d.lv : 'log', text: String(d.m), depth: Math.min(20, Math.max(0, d.g | 0)) })
      else if (d.t === 'table') { if (Array.isArray(d.cols) && Array.isArray(d.rows)) push({ kind: 'table', lv: 'log', text: '', depth: 0, cols: d.cols.map(String), rows: d.rows.map((r: unknown) => (Array.isArray(r) ? r.map(String) : [])) }) }
      else if (d.t === 'error') { const text = readable(String(d.m)); push({ kind: 'error', lv: 'error', text, depth: 0, line: d.line | 0 || undefined, hint: explain(text, code.current) }) }
      else if (d.t === 'clear') { queue.current = []; setLines([]) }
      else if (d.t === 'nav') push({ kind: 'note', lv: 'info', depth: 0, text: d.back ? `${d.back === '앞으로' ? '앞으로' : '뒤로'} 갈 기록이 없어요. 미리보기에서는 사이트 화면까지 옮기지 않아요.` : d.download ? `내려받기 링크를 눌렀어요: ${d.url}` : `링크를 눌렀어요: ${d.url}${d.blank ? ' (새 탭)' : ''}. 미리보기에서는 다른 페이지로 가지 않아요.` })
      else if (d.t === 'submit') push({ kind: 'note', lv: 'info', depth: 0, text: `폼을 보냈어요 (${String(d.method).toUpperCase()}): ${d.data || '보낼 값이 없어요'}. 미리보기에서는 실제로 보내지 않아요.` })
      // 돌고 도는 참조처럼 글로 못 바꾸는 값은 버려요 (다음에 돌릴 때 주소에 실을 수 없어요)
      else if (d.t === 'store') quietly(() => { if (typeof d.d === 'object' && d.d) store.current[String(d.kind)] = JSON.parse(JSON.stringify(d.d)) })
      // 사람이 누르지 않았는데 실행 창이 초점을 가져갔어요 (파이어폭스는 코드의 focus() 를 그대로 들어줘요). 글을 치던 중이면 치던 곳으로 돌려놔요
      else if (d.t === 'focus') { const el = typing.current; if (el instanceof HTMLElement && el.isConnected && document.activeElement === ref.current && performance.now() - tabbed > 500) el.focus() }
      else if (d.t === 'size') { setHeight(Math.max(0, +d.h || 0)); setBare(!!d.bare) }
      else if (d.t === 'done') rest()
    }
    // 다른 화면으로 가기 직전에(주소는 #/… 든 /… 든) 창을 먼저 떼요. 크롬은 창이 붙은 채로 주소가 바뀌면 방문 기록이 그 창의 프로세스를 붙들어서, 나중에 멈춘 창에서 벗어날 수 없어요(unjam).
    // 주소만 고쳐 적을 때(replace)와 같은 화면의 #제목 으로 갈 때는 그대로 둬요. 이 알림이 없는 브라우저는 그냥 지나가요. 화면이 바뀌면 React 가 떼요
    const leave = (e: Event) => {
      const { navigationType, destination } = e as Event & { navigationType: string; destination: { url: string; sameDocument: boolean } }
      if (navigationType === 'replace' || !destination.sameDocument) return
      const to = new URL(destination.url)
      if (to.pathname !== location.pathname || to.hash.startsWith('#/')) flushSync(stop)
    }
    const nav = (window as { navigation?: EventTarget }).navigation
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Tab') tabbed = performance.now() }
    window.addEventListener('keydown', onKey, true)
    window.addEventListener('message', onMessage)
    window.addEventListener('pagehide', unmark)
    nav?.addEventListener('navigate', leave)
    return () => {
      window.removeEventListener('keydown', onKey, true); window.removeEventListener('message', onMessage); window.removeEventListener('pagehide', unmark); nav?.removeEventListener('navigate', leave)
      cancelAnimationFrame(raf.current); raf.current = 0; stop()
    }
  }, [push, rest, stop, unmark])

  const clear = useCallback(() => { queue.current = []; setLines([]) }, [])
  const hold = useCallback(() => { clear(); halt() }, [clear, halt])
  /** 창이 다 열렸는데 1초 동안 아무 말이 없으면 오류 쪽이 열린 거예요 (끊긴 통신) */
  const loaded = useCallback(() => {
    clearTimeout(mute.current)
    mute.current = window.setTimeout(() => {
      // 앞서 돌리던 문서가 이제야 다 열린 것일 수도 있어요. 그때는 그 문서가 막 한 말이 있어요
      if (!going.current || heard.current.k === token.current || performance.now() - heard.current.at < 1300) return
      halt(silent())
    }, 1000)
  }, [halt])
  const run = useCallback((src: Src, auto = false) => {
    // 앞 실행이 오래 돌고 있으면(긴 계산 등) 그 창은 주소를 옮겨도 끝날 때까지 기다려요. 사람이 눌렀으면 떼고 새로 만들어요.
    // 막 돌기 시작한 창은 떼지 않아요: 실행을 두 번 누른 사이에 알림 창이 열리면, 떼다가 크롬이 죽어요
    const late = going.current > 1
    if (late && !auto) flushSync(stop)
    quit(); clear()
    const key = markOf(src)
    // 사파리는 실행 창이 멈추면 사이트도 멈춰요. 지난번에 끝나지 않은 코드가 저절로 또 돌면, 열 때마다 다시 멈춰요.
    // 방금(3초 안에) 남긴 표시는 다른 탭의 작업대가 같은 코드를 지금 돌리는 것이에요 (두 탭은 서로의 코드를 따라가요)
    const since = auto && quietly(() => localStorage.getItem(key))
    if (since && Date.now() - Number(since) > 3000) return halt(FROZEN)
    token.current = Math.random().toString(36).slice(2) + (++seq).toString(36)
    heard.current = { k: '', at: -Infinity }
    typing.current = auto ? document.activeElement : null
    // 표시는 문서를 엮기 전에 남겨요. 엮다가 멈추는 코드도 다음에 열 때 저절로 돌지 않아요 (그만둘 때는 halt 가 지워요)
    mark.current = key
    quietly(() => localStorage.setItem(key, String(Date.now())))
    let data = pack(token.current, src, store.current)
    // 코드가 연습용 저장소에 넣은 값이 너무 크면 저장소만 비워요. 안 그러면 짧은 코드도 계속 못 돌려요
    if (data.length > MAX_URL && Object.keys(store.current).length) {
      store.current = {}
      data = pack(token.current, src, store.current)
      note('연습용 저장소(localStorage 등)에 넣은 값이 너무 커서 비웠어요.')
    }
    if (data.length > MAX_URL) return halt(TOO_BIG)
    code.current = `${src.html ?? ''}\n${src.js ?? ''}`
    // 물음표 뒤(a · b)를 번갈아 바꿔서 문서를 새로 열어요. 새 문서라 앞서 돌린 코드의 변수가 남지 않아요.
    // 이미 떠 있는 창은 location.replace 로 옮겨요: 뒤로 가기 기록이 쌓이지 않고, 새 화면이 준비될 때까지 앞 화면이 남아 깜빡이지 않아요.
    flip.current = !flip.current
    const url = `${RUN}?${flip.current ? 'a' : 'b'}#${data}`
    const win = ref.current?.contentWindow
    let moved = false
    if (win) try { win.location.replace(url); moved = true } catch { /* 옮기지 못하면 창을 새로 만들어요 */ }
    if (!moved) { if (jammed) unjam(); setFrame({ n: seq, url }) }
    // 오래 도는 창을 떼지 않았으면 이번 실행도 그 뒤에서 기다려요. '멈추기'를 그대로 둬요
    going.current = late && auto ? 2 : 1
    setBusy(late && auto)
    dog.current = window.setTimeout(() => { going.current = 2; setBusy(true); dog.current = window.setTimeout(() => note(slow()), 9300) }, 700)
    // 사파리는 끊긴 통신으로 열지 못한 창의 load 를 알려 주지 않아요. 그래서 따로 받아 봐요 (내 컴퓨터에서 연 사이트는 인터넷이 없어도 열려요)
    if (offline()) void fetch(RUN).catch(loaded)
    return (life.current = new AbortController()).signal
  }, [clear, halt, loaded, note, quit, stop])

  return { frame, ref, lines, height, bare, busy, run, clear, hold, stop, loaded }
}

/**
 * 화면 없이 한 번만 돌려 보고 결과를 받아요 (자가 점검에서 써요).
 * 창(dialog)은 뜨지 않아요: sandbox 에 allow-modals 를 주지 않아서 alert 는 그냥 지나가요.
 */
export function runOnce(src: Src, opts: { checks?: string[]; timeout?: number; signal?: AbortSignal } = {}): Promise<{ lines: Line[]; checks: boolean[] | null; timedOut: boolean }> {
  return new Promise((resolve) => {
    const k = 'once' + Math.random().toString(36).slice(2)
    const lines: Line[] = []
    let checks: boolean[] | null = null, loaded = false, finished = false, n = 0
    const frame = document.createElement('iframe')
    frame.setAttribute('sandbox', 'allow-scripts allow-forms')
    frame.style.cssText = 'position:fixed;left:-10000px;top:0;width:480px;height:360px;border:0'
    frame.tabIndex = -1
    frame.setAttribute('aria-hidden', 'true')
    const end = (timedOut: boolean) => {
      if (finished) return
      finished = true
      clearTimeout(dog)
      window.removeEventListener('message', on)
      frame.remove()
      resolve({ lines, checks, timedOut })
    }
    const on = (e: MessageEvent) => {
      const d = e.data
      if (!d || d.k !== k || e.source !== frame.contentWindow) return
      if (d.t === 'log') lines.push({ id: ++n, kind: 'log', lv: d.lv, text: String(d.m), depth: 0, count: 1 })
      else if (d.t === 'error') lines.push({ id: ++n, kind: 'error', lv: 'error', text: String(d.m), depth: 0, count: 1, line: d.line || undefined })
      else if (d.t === 'checks') { checks = d.r; end(false) }
      else if (d.t === 'load') { loaded = true; if (!opts.checks?.length) setTimeout(() => end(false), 350) }
    }
    window.addEventListener('message', on)
    const dog = window.setTimeout(() => end(!loaded || !!opts.checks?.length), opts.timeout ?? 6000)
    opts.signal?.addEventListener('abort', () => end(true))
    document.body.appendChild(frame)
    void frame.offsetWidth // 자리부터 잡아요. 주소를 먼저 주면 안의 코드가 화면 크기를 0 으로 잴 때가 있어요
    frame.src = `${RUN}#${pack(k, src, {}, opts.checks)}`
  })
}

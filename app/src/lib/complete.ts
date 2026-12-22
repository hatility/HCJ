// 편집기 자동 완성 (VS Code 처럼 쓰는 도중에 고를 것을 띄워요)
//  - HTML: <h1 이나 줄 맨 앞의 h1 을 치고 Enter(또는 Tab) → <h1></h1>, 커서는 가운데.
//          div.card · ul#menu · .note 처럼 점(class) · 샵(id)도 돼요. 속성 이름에도 뜻을 붙여요.
//          ! 를 치고 Enter → 문서의 기본 틀(doctype · head · body).
//  - CSS: 속성을 고르면 'display: ;' 까지 넣고 값 목록을 이어서 띄워요.
//  - 목록마다 사전의 한국어 이름(오른쪽)과 쉬운 설명(옆 칸)을 보여 줘요.
import { snippet, startCompletion, type Completion, type CompletionContext, type CompletionResult, type CompletionSource } from '@codemirror/autocomplete'
import { LanguageSupport, syntaxTree } from '@codemirror/language'
import { autoCloseTags, htmlCompletionSource, htmlLanguage } from '@codemirror/lang-html'
import { cssCompletionSource, cssLanguage } from '@codemirror/lang-css'
import { javascript, javascriptLanguage, scopeCompletionSource } from '@codemirror/lang-javascript'
import { EditorState, Prec, type Extension } from '@codemirror/state'
import { keymap, placeholder, type EditorView } from '@codemirror/view'
import { CSS, HTML, JS } from '../data'
import { inSvg } from './word'

/** 사전의 항목 그대로예요. 쉬운 설명(easy)은 나중에 오기도 해서, 목록을 띄울 때 읽어요 */
interface Info { ko: string; easy: string }

/** '<h1> ~ <h6>' · 'top · right' 처럼 여러 이름을 담은 항목을 이름 하나하나로 나눠 담아요 (처음 것이 이겨요) */
function index<T extends Info>(list: T[], keys: (e: T) => string[]) {
  const map = new Map<string, Info>()
  for (const e of list) for (const k of keys(e)) if (k && !map.has(k)) map.set(k, e)
  return map
}
const parts = (name: string) => name.split(' · ').map((s) => s.trim())

// 지금 쓰는 태그만 권해요. 옛 태그는 빼고, <svg> 안에서는 svg 의 것을 따로 띄워요
const NOW = HTML.filter((e) => !e.old), tagsIn = (e: { name: string }) => [...e.name.matchAll(/<([a-z][a-z0-9-]*)/gi)].map((m) => m[1])
const TAGS = index(NOW.filter((e) => e.kind === 'el' && e.box !== 'svg' && e.box !== 'math'), tagsIn)
const SVGS = index(NOW.filter((e) => e.kind === 'el' && e.box === 'svg'), tagsIn)
for (const n of [2, 3, 4, 5]) if (TAGS.has('h1')) TAGS.set(`h${n}`, TAGS.get('h1')!)
const VOID = new Set('area base br col embed hr img input link meta source track wbr'.split(' '))
const ATTRS = index(NOW.filter((e) => e.kind === 'attr'), (e) => parts(e.name).filter((s) => /^[a-z][a-z-]*$/.test(s)))
const TYPES = index(HTML.filter((e) => e.kind === 'input'), (e) => [/type="([a-z-]+)"/.exec(e.name)?.[1] ?? ''])
// 함수는 'round()' 처럼 괄호째 담아요. 값 낱말 round(stroke-linecap: round)가 round() 함수 뜻을 얻지 않게요
const CSSI = index(CSS.filter((e) => e.kind !== 'vs' && e.kind !== 'make'), (e) => parts(e.name))
// JS 는 이름이 겹치면(배열의 includes 와 문자열의 includes) 뜻이 틀릴 수 있어서, 하나뿐인 이름만 써요
const JSI = (() => {
  const seen = new Map<string, Info | null>()
  for (const e of JS) if (!/^(vs|make|msg)$/.test(e.kind)) for (const p of parts(e.name)) {
    const k = /([A-Za-z_$][\w$]*)\s*(?:\(\))?\s*$/.exec(p)?.[1]
    if (k) seen.set(k, seen.has(k) && seen.get(k)?.ko !== e.ko ? null : e)
  }
  return seen
})()

/** 자주 쓰는 태그는 속성 칸까지 채워 줘요 (Emmet 과 비슷하게) */
const SNIP: Record<string, string> = {
  a: '<a href="${}">${}</a>',
  img: '<img src="${}" alt="${}">',
  input: '<input type="${text}" name="${}">',
  label: '<label for="${}">${}</label>',
  link: '<link rel="stylesheet" href="${}">',
  meta: '<meta name="${}" content="${}">',
  button: '<button type="button">${}</button>',
  form: '<form action="${}">\n\t${}\n</form>',
  ul: '<ul>\n\t<li>${}</li>\n</ul>',
  ol: '<ol>\n\t<li>${}</li>\n</ol>',
  select: '<select name="${}">\n\t<option value="${}">${}</option>\n</select>',
  table: '<table>\n\t<tr>\n\t\t<td>${}</td>\n\t</tr>\n</table>',
  textarea: '<textarea name="${}">${}</textarea>',
  script: '<script>\n\t${}\n</script>',
  style: '<style>\n\t${}\n</style>',
  iframe: '<iframe src="${}" title="${}"></iframe>',
  video: '<video src="${}" controls></video>',
  audio: '<audio src="${}" controls></audio>',
  option: '<option value="${}">${}</option>',
  source: '<source src="${}" type="${}">',
}
/** ! 로 펼치는 문서의 기본 틀. 제목부터 고치고, Tab 을 누르면 body 안으로 가요 */
export const PAGE = `<!doctype html>
<html lang="ko">
<head>
\t<meta charset="utf-8">
\t<meta name="viewport" content="width=device-width, initial-scale=1">
\t<title>\${새 페이지}</title>
</head>
<body>
\t\${}
</body>
</html>`
const COMMON = new Set('a button div h1 h2 img input label li p section span ul'.split(' '))
const esc = (s: string) => s.replace(/[{}]/g, (c) => '\\' + c)

/** 'div.card#top' · '.note' · 'h1' → 스니펫 틀. 모르는 태그면 null */
export function abbrTemplate(word: string): string | null {
  const m = /^([a-z][a-z0-9]*)?((?:[.#][\w-]+)*)$/.exec(word)
  if (!m || (!m[1] && !m[2])) return null
  const tag = m[1] ?? 'div'
  if (!TAGS.has(tag)) return null
  if (!m[2]) return SNIP[tag] ?? (VOID.has(tag) ? `<${tag}>` : `<${tag}>\${}</${tag}>`)
  const cls = [...m[2].matchAll(/\.([\w-]+)/g)].map((x) => x[1])
  const id = /#([\w-]+)/.exec(m[2])?.[1]
  const attrs = (id ? ` id="${esc(id)}"` : '') + (cls.length ? ` class="${esc(cls.join(' '))}"` : '')
  return VOID.has(tag) ? `<${tag}${attrs}>` : `<${tag}${attrs}>\${}</${tag}>`
}

/** 스니펫을 넣는 고르기 하나. shift 는 앞에 이미 친 '<' 까지 바꿀 때 1 */
function tagOption(label: string, tpl: string, info: Info | undefined, shift: number): Completion {
  const run = snippet(tpl)
  return {
    label, detail: info?.ko, info: info?.easy, type: 'type', boost: COMMON.has(label) ? 2 : 0,
    apply: (view, c, from, to) => run(view, c, from - shift, to),
  }
}

const withInfo = (o: Completion, info: Info | undefined): Completion => (info ? { ...o, detail: info.ko, info: info.easy } : o)

/** 커서 앞이 줄에 홀로 있는 '!' 이면 그 자리 (태그 · 스타일 · 스크립트 안은 빼요) */
function bang(state: EditorState, pos: number): number | null {
  const line = state.doc.lineAt(pos)
  const at = syntaxTree(state).resolveInner(pos, -1).name
  return pos === line.to && line.text.trim() === '!' && (at === 'Text' || at === 'Document') ? pos - 1 : null
}
/** 목록이 뜨기 전에 빨리 쳐도 펼쳐지게 Enter · Tab 을 직접 받아요 */
const expandBang = (view: EditorView) => {
  const { main } = view.state.selection
  const from = main.empty ? bang(view.state, main.head) : null
  if (from === null || view.state.readOnly) return false
  snippet(PAGE)(view, null, from, main.head)
  return true
}

/**
 * 여는 태그를 치면 닫는 태그가 저절로 들어가요. 그런데 배우는 사람은 닫는 태그도 손으로 쳐요.
 * 그때 커서 바로 뒤에 짝이 없는 같은 닫는 태그가 남으면 그것을 지워요 (</p></p> 가 되지 않게). 짝이 있는 것은 그대로 둬요
 */
export const skipCloseTag = EditorState.transactionFilter.of((tr) => {
  if (!tr.docChanged || !tr.isUserEvent('input')) return tr
  const at = tr.newSelection.main.head
  const typed = /<\/([a-z][\w-]*)>$/i.exec(tr.newDoc.sliceString(Math.max(0, at - 40), at))
  if (!typed || tr.newDoc.sliceString(at, at + typed[0].length).toLowerCase() !== typed[0].toLowerCase()) return tr
  let extra = false
  syntaxTree(tr.state).iterate({ from: at, enter: (n) => { if (n.name === 'MismatchedCloseTag' && tr.newDoc.sliceString(n.from, n.to).toLowerCase() === typed[0].toLowerCase()) extra = true } })
  return extra ? [tr, { changes: { from: at, to: at + typed[0].length }, sequential: true }] : tr
})

const htmlSmart: CompletionSource = async (ctx: CompletionContext) => {
  // ⓪ 줄에 홀로 있는 '!' : 문서의 기본 틀
  const page = bang(ctx.state, ctx.pos)
  if (page !== null) return { from: page, options: [{ label: '!', detail: 'HTML 기본 틀', info: 'doctype · head · body 를 한 번에 써 줘요.', type: 'type', apply: (view, _c, from, to) => snippet(PAGE)(view, null, from, to) }] }
  // ① '<' 다음: 태그 이름 → <태그></태그>
  const open = ctx.matchBefore(/<[a-zA-Z][\w-]*$|<$/)
  if (open) {
    return {
      from: open.from + 1,
      options: inSvg(ctx.state, ctx.pos) ? [...SVGS].map(([tag, info]) => tagOption(tag, `<${tag} ${'${}'}></${tag}>`, info, 1)) : [...TAGS].map(([tag, info]) => tagOption(tag, abbrTemplate(tag)!, info, 1)),
      validFor: /^[\w-]*$/,
    }
  }
  // ② 줄 맨 앞의 글자(태그 바깥): h1 · div.card · .note → 태그로 펼치기
  const line = ctx.state.doc.lineAt(ctx.pos)
  const word = /^\s*([a-z][a-z0-9]*(?:[.#][\w-]+)*|[.#][\w-]+(?:[.#][\w-]+)*)$/.exec(ctx.state.sliceDoc(line.from, ctx.pos))?.[1]
  const at = syntaxTree(ctx.state).resolveInner(ctx.pos, -1).name
  if (word && (at === 'Text' || at === 'Document')) {
    const from = ctx.pos - word.length
    if (/[.#]/.test(word)) {
      const tpl = abbrTemplate(word)
      return tpl ? { from, options: [tagOption(word, tpl, TAGS.get(/^[a-z0-9]+/.exec(word)?.[0] ?? 'div'), 0)] } : null
    }
    const options = [...TAGS].filter(([tag]) => tag.startsWith(word)).map(([tag, info]) => tagOption(tag, abbrTemplate(tag)!, info, 0))
    return options.length ? { from, options, validFor: /^[a-z][a-z0-9]*$/ } : null
  }
  // ③ 나머지(속성 이름 · 값, 닫는 태그)는 CodeMirror 기본 목록에 뜻만 더해요
  const r = await htmlCompletionSource(ctx)
  if (!r) return r
  return { ...r, options: r.options.map((o) => withInfo(o, o.type === 'property' ? ATTRS.get(o.label) : o.type === 'constant' ? TYPES.get(o.label) : TAGS.get(o.label.replace(/^\//, '')))) }
}

const cssSmart: CompletionSource = async (ctx) => {
  const r = await cssCompletionSource(ctx)
  if (!r) return r
  // 값을 고르는 중이면 그 값의 뜻을 붙여요: 'justify-content: ' 다음의 space-between → 양 끝에 붙이기
  const prop = /([\w-]+)\s*:[^;{}]*$/.exec(ctx.state.sliceDoc(Math.max(0, r.from - 200), r.from))?.[1]
  return {
    ...r,
    options: r.options.map((o) => {
      const out = withInfo(o, (o.type === 'property' ? undefined : CSSI.get(`${prop}: ${o.label}`)) ?? CSSI.get(o.label) ?? CSSI.get(':' + o.label) ?? CSSI.get('::' + o.label) ?? (o.type === 'function' ? CSSI.get(o.label + '()') : undefined))
      if (o.type !== 'property') return out
      // 속성은 'display: ;' 로 넣고 값 목록을 이어서 띄워요. 뒤에 이미 ':' 가 있으면 이름만 바꿔요
      return {
        ...out,
        apply: (view, c, from, to) => {
          if (/^\s*:/.test(view.state.sliceDoc(to, to + 40))) {
            view.dispatch({ changes: { from, to, insert: c.label }, selection: { anchor: from + c.label.length } })
            return
          }
          snippet(`${c.label}: \${};`)(view, c, from, to)
          setTimeout(() => startCompletion(view), 0)
        },
      }
    }),
  }
}

const jsScope = scopeCompletionSource(globalThis)
const jsSmart: CompletionSource = async (ctx) => {
  const r = (await jsScope(ctx)) as CompletionResult | null
  if (!r) return r
  return { ...r, options: r.options.map((o) => withInfo(o, JSI.get(o.label) ?? undefined)) }
}

/** 언어마다 편집기에 넣을 것 (색칠 + 자동 완성) */
export const LANG_SUPPORT: Record<'html' | 'css' | 'js', () => Extension> = {
  // html() 과 같은 짜임인데, 자동 완성만 위의 것으로 바꿨어요. <style> · <script> 안에서도 CSS · JS 목록이 떠요
  html: () => new LanguageSupport(htmlLanguage, [
    htmlLanguage.data.of({ autocomplete: htmlSmart }), autoCloseTags, skipCloseTag,
    Prec.highest(keymap.of([{ key: 'Enter', run: expandBang }, { key: 'Tab', run: expandBang }])),
    placeholder('! 를 치고 Enter 를 누르면 HTML 기본 틀이 써져요'),
    cssLanguage.data.of({ autocomplete: cssSmart }),
    javascript().support, javascriptLanguage.data.of({ autocomplete: jsSmart }),
  ]),
  css: () => new LanguageSupport(cssLanguage, cssLanguage.data.of({ autocomplete: cssSmart })),
  js: () => [javascript(), javascriptLanguage.data.of({ autocomplete: jsSmart })],
}

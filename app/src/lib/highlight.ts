// 코드에 색 입히기. 편집기(CodeMirror)와 같은 문법 분석기를 써서, 보기만 하는 코드도 똑같은 색으로 보여요.
// 편집기 꾸러미(@codemirror)는 부르지 않아요. 그림 속 코드의 색 때문에 편집기 묶음까지 처음부터 받게 되거든요.
// 그래서 문법 분석기(@lezer)만 쓰고, HTML 안의 CSS · JS 를 겹쳐 읽는 규칙은 @codemirror/lang-html 의 것을 그대로 옮겼어요.
import { classHighlighter, highlightTree } from '@lezer/highlight'
import { configureNesting, parser as html } from '@lezer/html'
import { parser as css } from '@lezer/css'
import { parser as js } from '@lezer/javascript'
import type { Lang } from '../types'

const EVENTS = 'beforeunload copy cut dragstart dragover dragleave dragenter dragend drag paste focus blur change click load mousedown mouseenter mouseleave mouseup keydown keyup resize scroll unload'.split(' ').map((n) => 'on' + n)
type Attrs = Record<string, string>
const nested = configureNesting([
  { tag: 'script', attrs: (a: Attrs) => a.type === 'text/typescript' || a.lang === 'ts', parser: js.configure({ dialect: 'ts' }) },
  { tag: 'script', attrs: (a: Attrs) => a.type === 'text/babel' || a.type === 'text/jsx', parser: js.configure({ dialect: 'jsx' }) },
  { tag: 'script', attrs: (a: Attrs) => a.type === 'text/typescript-jsx', parser: js.configure({ dialect: 'jsx ts' }) },
  { tag: 'script', attrs: (a: Attrs) => /^(importmap|speculationrules|application\/(.+\+)?json)$/i.test(a.type), parser: js.configure({ top: 'SingleExpression' }) },
  { tag: 'script', attrs: (a: Attrs) => !a.type || /^(?:text|application)\/(?:x-)?(?:java|ecma)script$|^module$|^$/i.test(a.type), parser: js },
  { tag: 'style', attrs: (a: Attrs) => (!a.lang || a.lang === 'css') && (!a.type || /^(text\/)?(x-)?(stylesheet|css)$/i.test(a.type)), parser: css },
], [{ name: 'style', parser: css.configure({ top: 'Styles' }) }, ...EVENTS.map((name) => ({ name, parser: js }))])

export const PARSERS = { html: html.configure({ wrap: nested }), css, js }
export interface Tok { text: string; cls?: string }

/** 한글 낱말들과 그 사이 · 앞뒤의 빈칸 한 칸. 고정폭 글꼴은 한글 글자와 빈칸(0.6em)을 넓게 그려서,
 *  이 조각은 본문 글꼴로 그려요(ui/bits 의 koSpace → .ko, 편집기의 .cm-ko). 줄 앞 들여쓰기는 건드리지 않아요 */
export const KO_RUN = /(?:(?<=\S) )?[가-힣ㄱ-ㅎㅏ-ㅣ]+(?: [가-힣ㄱ-ㅎㅏ-ㅣ]+)*(?: (?=\S))?/g
const cache = new Map<string, Tok[]>()

/** 코드를 색칠할 조각으로 나눠요. cls 는 'tok-keyword' 같은 클래스 이름 (app.css 에 색이 있어요) */
export function tokens(code: string, lang: Lang): Tok[] {
  const key = lang + '\n' + code
  const hit = cache.get(key)
  if (hit) return hit
  let out: Tok[] = [], pos = 0
  try {
    highlightTree(PARSERS[lang].parse(code), classHighlighter, (from, to, cls) => {
      if (from > pos) out.push({ text: code.slice(pos, from) })
      out.push({ text: code.slice(from, to), cls })
      pos = to
    })
  } catch { out = []; pos = 0 }
  if (pos < code.length) out.push({ text: code.slice(pos) })
  if (cache.size > 800) cache.clear()
  cache.set(key, out)
  return out
}

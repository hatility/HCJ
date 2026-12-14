// 코드에 색 입히기. 편집기(CodeMirror)와 같은 문법 분석기를 써서, 보기만 하는 코드도 똑같은 색으로 보여요.
import { classHighlighter, highlightTree } from '@lezer/highlight'
import { htmlLanguage } from '@codemirror/lang-html'
import { cssLanguage } from '@codemirror/lang-css'
import { javascriptLanguage } from '@codemirror/lang-javascript'
import type { Lang } from '../types'

export const PARSERS = { html: htmlLanguage.parser, css: cssLanguage.parser, js: javascriptLanguage.parser }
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

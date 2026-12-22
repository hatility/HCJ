// 커서가 놓인 낱말로 항목 찾기 검사 (편집기 문법 분석기의 마디 이름이 바뀌면 여기서 걸려요)
import { describe, expect, it } from 'vitest'
import { EditorState } from '@codemirror/state'
import { syntaxTreeAvailable } from '@codemirror/language'
import { html } from '@codemirror/lang-html'
import { css } from '@codemirror/lang-css'
import { javascript } from '@codemirror/lang-javascript'
import type { Lang } from '../types'
import { wordAt } from './word'

const EXT = { html: html(), css: css(), js: javascript() }
/** 코드에서 | 로 표시한 곳에 커서를 두고 찾아요 */
function at(lang: Lang, code: string) {
  const pos = code.indexOf('|')
  const make = () => EditorState.create({ doc: code.replace('|', ''), extensions: [EXT[lang]], selection: { anchor: pos } })
  // 분석기는 한 번에 20ms 만 일해요. 컴퓨터가 바빠서 못 끝냈으면 다시 만들어요
  let state = make()
  while (!syntaxTreeAvailable(state, state.doc.length)) state = make()
  return wordAt(state, lang)?.entries.map((e) => e.id) ?? []
}

describe('커서가 놓인 낱말', () => {
  it('HTML: 태그 · 속성 · 입력 종류', () => {
    expect(at('html', '<but|ton type="button">담기</button>')).toEqual(['button'])
    expect(at('html', '<p cla|ss="note">글</p>')).toEqual(['attr-class'])
    expect(at('html', '<p class="no|te">글</p>')).toEqual(['attr-class'])
    expect(at('html', '<input type="da|te">')).toEqual(['input-date'])
    expect(at('html', '<h3|>제목</h3>')).toEqual(['h1'])
    expect(at('html', '<p>그냥 |글자</p>')).toEqual([])
  })
  it('HTML 안의 style · script 는 그 언어로 봐요', () => {
    expect(at('html', '<style>p { pad|ding: 4px }</style>')).toEqual(['padding'])
    expect(at('html', '<script>le|t a = 1</script>')).toEqual(['let'])
  })
  it('CSS: 속성 · 선택자 · 함수 · 단위 · @규칙', () => {
    expect(at('css', '.a { border-rad|ius: 4px }')).toEqual(['border-radius'])
    expect(at('css', '.a { border-top-col|or: red }')).toEqual(['border-sides']) // 사전에 없는 긴 이름은 짧은 이름으로
    expect(at('css', '.no|te { color: red }')).toEqual(['sel-class'])
    expect(at('css', 'li:nth-ch|ild(2) { color: red }')).toEqual(['nth-child'])
    expect(at('css', 'p::bef|ore { content: "" }')).toEqual(['before'])
    expect(at('css', 'p { font-size: cla|mp(1rem, 2vw, 3rem) }')).toEqual(['fn-clamp'])
    expect(at('css', 'p { font-size: 2re|m }')).toEqual(['unit-rem'])
    expect(at('css', 'p { width: re|m(50px, 30px) }')).toEqual(['fn-mod'])
    expect(at('css', '@med|ia (min-width: 400px) { p { color: red } }')).toEqual(['at-media'])
    expect(at('css', '.a { justify-content: cen|ter }')).toEqual(['justify-center']) // 값마다 항목이 있으면 그 값으로
    expect(at('css', '.a { justify-content: e|nd }')).toEqual(['justify-content'])
    // 괄호 없는 값 낱말은 같은 이름의 함수(scroll() · repeat() · linear() · round())로 가지 않아요
    expect(at('css', '.a { overflow: scr|oll }')).toEqual(['overflow-scroll'])
    expect(at('css', '.a { background-repeat: rep|eat }')).toEqual(['background-repeat'])
    expect(at('css', '.a { transition-timing-function: lin|ear }')).toEqual(['ease-linear'])
    expect(at('css', '.a { grid-template-columns: rep|eat(3, 1fr) }')).toEqual(['fn-repeat'])
  })
  it('JS: 키워드 · 메서드 · 이름', () => {
    expect(at('js', 'le|t a = 1')).toEqual(['let'])
    expect(at('js', 'const b = a.ma|p((x) => x)')).toEqual(['array-map', 'iterator-map'])
    expect(at('js', "document.querySel|ector('#a')")).toEqual(['query-selector'])
    expect(at('js', "setTime|out(() => {}, 10)")).toEqual(['set-timeout'])
    expect(at('js', 'const 내이름| = 1')).toEqual([])
    expect(at('js', 'const ok = tr|ue')).toEqual(['boolean'])
    expect(at('js', "'use st|rict'")).toEqual(['strict-mode'])
    // 이벤트 이름은 문자열이나 같은 이름의 메서드가 아니라 이벤트 항목으로
    expect(at('js', "a.addEventListener('cli|ck', f)")).toEqual(['event-click'])
    expect(at('js', "$('#a').removeEventListener('mouse|move', f)")).toEqual(['event-mouse'])
    expect(at('js', "audio.addEventListener('pl|ay', f)")[0]).toBe('event-media')
    expect(at('js', "a.addEventListener('before|toggle', f)")[0]).toBe('event-beforetoggle')
    expect(at('js', "document.addEventListener('DOMContent|Loaded', f)")[0]).toBe('event-dom-content-loaded')
    expect(at('js', "const name = 'cli|ck'")).toEqual(['string-literal'])
    expect(at('js', "a.addEventListener('여행|시작', f)")).toEqual(['string-literal'])
  })
  it('이름이 같은 낱말은 쓰인 문장을 보고 골라요', () => {
    expect(at('js', "import x fr|om 'y'")).toEqual(['import'])
    expect(at('js', "export { x } fr|om 'y'")).toEqual(['export-from'])
    expect(at('js', 'export defa|ult x')).toEqual(['export-default'])
    expect(at('js', 'switch (x) { defa|ult: y() }')[0]).toBe('switch')
    expect(at('js', 'Array.fr|om(x)')[0]).toBe('array-from')
    // 이름이 같으면 먼저 배우는 것부터
    expect(at('js', 'asy|nc function f() {}')[0]).toBe('async-function')
  })
  it('${ } 가 든 글도, 단위와 이름이 같은 값도 알아봐요', () => {
    expect(at('js', 'const a = `안|녕 ${name} 님`')).toEqual(['template-literal'])
    expect(at('js', `const a = \`${'아주 긴 글 '.repeat(20)}|\``)).toEqual(['template-literal'])
    expect(at('css', 'p { font-family: |x }')).toEqual(['font-family'])
  })
})

// 코드 편집기 (CodeMirror 6). 색칠, 괄호 짝, 자동 완성(lib/complete.ts), 문법 밑줄, 커서 낱말의 사전 찾기를 해요.
// 자동 완성 목록이 떠 있으면 Enter · Tab 으로 골라요. 아니면 Tab 은 들여쓰기예요. Esc 를 누른 다음 Tab 을 누르면 다음 칸으로 넘어가요.
import { useEffect, useLayoutEffect, useRef } from 'react'
import { Annotation, Compartment, EditorState, Prec } from '@codemirror/state'
import { Decoration, EditorView, MatchDecorator, ViewPlugin, drawSelection, highlightActiveLine, highlightActiveLineGutter, keymap, lineNumbers, type DecorationSet, type ViewUpdate } from '@codemirror/view'
import { defaultKeymap, history, historyKeymap, indentWithTab } from '@codemirror/commands'
import { bracketMatching, indentOnInput, indentUnit, syntaxHighlighting, syntaxTree } from '@codemirror/language'
import { acceptCompletion, autocompletion, closeBrackets, closeBracketsKeymap, completionKeymap } from '@codemirror/autocomplete'
import { linter, type Diagnostic } from '@codemirror/lint'
import { classHighlighter } from '@lezer/highlight'
import type { Lang } from '../types'
import { wordAt, type Word } from '../lib/word'
import { KO_RUN } from '../lib/highlight'
import { LANG_SUPPORT } from '../lib/complete'
import { cx } from './bits'

// 편집기에서 Tab 은 들여쓰기라, 키보드로 들어온 사람은 나가는 법을 알아야 해요. Tab 으로 들어왔을 때만 보여 줘요 (app.css 의 .code[data-tab])
let tabbed = false
window.addEventListener('keydown', (e) => { tabbed = e.key === 'Tab' }, true)
window.addEventListener('pointerdown', () => { tabbed = false }, true)

/** 바깥(부모)에서 값을 바꾼 거래 표시 */
const external = Annotation.define<boolean>()

export interface CodeProps {
  value: string
  onChange?: (value: string) => void
  lang: Lang
  /** 화면 낭독기가 읽는 이름: 'HTML 편집기' */
  label: string
  readOnly?: boolean
  /** ⌘/Ctrl + Enter */
  onRun?: () => void
  /** 커서가 놓인 낱말이 바뀔 때 (사전 항목을 찾아서 알려 줘요) */
  onWord?: (word: Word | null) => void
  /** 줄 번호 (기본 켬) */
  gutter?: boolean
  /** 문법 밑줄 (기본 켬). JSON 은 JS 문법으로 읽으면 틀린 글이라 꺼요 */
  lint?: boolean
  className?: string
  /** 그 줄로 가기 (오류를 눌렀을 때). n 이 바뀔 때마다 다시 가요 */
  jump?: { line: number; n: number } | null
}

// 색은 모두 app.css 의 변수를 따라요. 그래서 밝게 · 어둡게와 '늘 어두운 칸'(.term)에 저절로 맞아요
const theme = EditorView.theme({
  '&': { backgroundColor: 'var(--code-bg)', color: 'var(--ink)', fontSize: 'var(--fs-sm)', height: '100%' },
  '&.cm-focused': { outline: 'none' },
  '.cm-scroller': { fontFamily: 'var(--mono)', lineHeight: '1.65', overflow: 'auto' },
  '.cm-content': { padding: '10px 0', caretColor: 'var(--ink)', wordBreak: 'keep-all' }, // 편집기의 처음 값(break-word)은 한글 낱말을 반으로 갈라요
  '.cm-line': { padding: '0 14px 0 6px' },
  // 줄 번호 칸은 편집기 안에서 위에 붙어요. 바탕을 칠해야 아래 글이 비치지 않아요
  '.cm-gutters': { backgroundColor: 'var(--code-bg)', color: 'var(--ink-3)', border: 'none', paddingLeft: '4px' },
  '.cm-lineNumbers .cm-gutterElement': { minWidth: '28px', padding: '0 6px 0 4px', fontVariantNumeric: 'tabular-nums' },
  '.cm-placeholder': { color: 'var(--ink-3)', wordBreak: 'keep-all', overflowWrap: 'break-word' },
  // 지금 줄과 괄호 짝은 쓰고 있을 때만 칠해요. 보기만 하는 편집기에 칠해 두면 첫 줄이 중요한 줄로 보여요
  '.cm-activeLine, .cm-activeLineGutter': { backgroundColor: 'transparent' },
  '&.cm-focused .cm-activeLine': { backgroundColor: 'color-mix(in srgb, var(--ink) 5%, transparent)' },
  '&.cm-focused .cm-activeLineGutter': { color: 'var(--ink)' },
  '.cm-cursor': { borderLeftColor: 'var(--ink)', borderLeftWidth: '2px' },
  '.cm-selectionBackground, &.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground': { backgroundColor: 'color-mix(in srgb, var(--a) 28%, transparent)' },
  '.cm-matchingBracket, .cm-nonmatchingBracket': { backgroundColor: 'transparent', outline: 'none' },
  '&.cm-focused .cm-matchingBracket': { backgroundColor: 'color-mix(in srgb, var(--a) 22%, transparent)' },
  '.cm-tooltip': { backgroundColor: 'var(--surface)', color: 'var(--ink)', border: '1px solid var(--line)', borderRadius: '10px', boxShadow: 'var(--shadow)', overflow: 'hidden' },
  '.cm-tooltip-autocomplete > ul': { fontFamily: 'var(--mono)', fontSize: 'var(--fs-sm)', maxHeight: '16em', minWidth: '240px', padding: '4px' },
  '.cm-tooltip-autocomplete > ul > li': { display: 'flex', alignItems: 'baseline', gap: '12px', padding: '5px 10px', borderRadius: '6px', lineHeight: '1.5' },
  '.cm-tooltip-autocomplete > ul > li[aria-selected]': { backgroundColor: 'var(--surface-3)', color: 'var(--ink)' },
  '.cm-completionMatchedText': { textDecoration: 'none', fontWeight: '700', color: 'var(--a)' },
  '.cm-completionDetail': { marginLeft: 'auto', fontFamily: 'var(--font)', fontStyle: 'normal', fontSize: 'var(--fs-xs)', color: 'var(--ink-3)' },
  '.cm-tooltip.cm-completionInfo': { maxWidth: '300px', padding: '10px 14px', fontFamily: 'var(--font)', fontSize: 'var(--fs-sm)', lineHeight: '1.6', color: 'var(--ink-2)' },
  '.cm-diagnostic': { fontFamily: 'var(--font)', fontSize: 'var(--fs-sm)', padding: '6px 10px' },
  '.cm-diagnostic-error': { borderLeftColor: 'var(--bad)' },
  '.cm-ko': { fontFamily: 'var(--font)' },
})

/** 한글 조각은 본문 글꼴로 그려요. 고정폭 글꼴이 한글 글자 사이와 낱말 사이를 넓게 벌리지 않게 해요(보기 칸 koSpace 와 같은 규칙) */
const koMatch = new MatchDecorator({ regexp: new RegExp(KO_RUN.source, 'g'), decoration: Decoration.mark({ class: 'cm-ko' }) })
const koSpaces = ViewPlugin.fromClass(class {
  deco: DecorationSet
  constructor(view: EditorView) { this.deco = koMatch.createDeco(view) }
  update(u: ViewUpdate) { this.deco = koMatch.updateDeco(u, this.deco) }
}, { decorations: (v) => v.deco })

/** 문법이 틀린 곳에 밑줄을 그어요 (분석기가 '모르겠다'고 한 자리) */
const syntaxLint = linter((view) => {
  const out: Diagnostic[] = []
  const end = view.state.doc.length
  // 비어 있으면 밑줄을 긋지 않아요 (아직 쓰기 전이에요)
  if (!view.state.doc.toString().trim()) return out
  syntaxTree(view.state).iterate({
    enter(n) {
      if (!n.type.isError || out.length >= 4) return
      const from = Math.min(n.from, Math.max(0, end - 1))
      out.push({ from, to: Math.min(end, Math.max(n.to, from + 1)), severity: 'error', message: '여기 문법이 맞지 않아요. 괄호나 따옴표, 닫는 태그가 빠졌는지 봐 주세요.' })
    },
  })
  return out
}, { delay: 900 })


export function Code(p: CodeProps) {
  const host = useRef<HTMLDivElement>(null)
  const view = useRef<EditorView | null>(null)
  const live = useRef(p)
  live.current = p
  const readOnly = useRef(new Compartment())

  useEffect(() => {
    let timer = 0
    const v = new EditorView({
      parent: host.current!,
      state: EditorState.create({
        doc: live.current.value,
        extensions: [
          Prec.highest(keymap.of([{ key: 'Mod-Enter', run: () => { live.current.onRun?.(); return !!live.current.onRun } }])),
          p.gutter === false ? [] : [lineNumbers(), highlightActiveLineGutter()],
          history(), drawSelection(), indentOnInput(), bracketMatching(), closeBrackets(), autocompletion({ icons: false }), highlightActiveLine(),
          indentUnit.of('  '), EditorState.tabSize.of(2), EditorView.lineWrapping,
          syntaxHighlighting(classHighlighter), LANG_SUPPORT[p.lang](), p.lint === false ? [] : syntaxLint, koSpaces,
          keymap.of([...closeBracketsKeymap, ...defaultKeymap, ...historyKeymap, ...completionKeymap, { key: 'Tab', run: acceptCompletion }, indentWithTab]),
          readOnly.current.of([EditorState.readOnly.of(!!live.current.readOnly), EditorView.editable.of(!live.current.readOnly)]),
          // tabindex: 읽기만 하는 편집기도 키보드로 들어가 굴려 볼 수 있게
          EditorView.contentAttributes.of({ tabindex: '0', 'aria-label': p.label, 'aria-description': '자동 완성 목록이 뜨면 Enter 나 Tab 으로 골라요. Tab 은 들여쓰기예요. Esc 를 누른 다음 Tab 을 누르면 다음 칸으로 넘어가요.' }),
          EditorView.updateListener.of((u) => {
            // 부모가 넣어 준 값(external)은 되돌려 보내지 않아요: 같은 코드가 한 번 더 돌거나, 고친 적 없는데 고친 것으로 보지 않게
            if (u.docChanged && !u.transactions.some((tr) => tr.annotation(external))) live.current.onChange?.(u.state.doc.toString())
            if (live.current.onWord && (u.selectionSet || u.docChanged || u.focusChanged)) {
              clearTimeout(timer)
              timer = window.setTimeout(() => live.current.onWord?.(u.view.hasFocus ? wordAt(u.view.state, live.current.lang) : null), 140)
            }
          }),
          theme,
        ],
      }),
    })
    view.current = v
    return () => { clearTimeout(timer); v.destroy(); view.current = null }
    // 언어 · 줄 번호 · 밑줄은 처음 정한 대로 써요 (바꾸려면 key 를 바꿔 다시 만들어요)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [p.lang, p.gutter, p.label])

  // 바깥에서 값이 바뀌면 따라가요. 그리기와 같은 순간에 견줘서, 빠르게 치는 글자를 덮어쓰지 않아요
  useLayoutEffect(() => {
    const v = view.current
    if (v && p.value !== v.state.doc.toString()) v.dispatch({ changes: { from: 0, to: v.state.doc.length, insert: p.value }, annotations: external.of(true) })
  }, [p.value])
  useEffect(() => {
    view.current?.dispatch({ effects: readOnly.current.reconfigure([EditorState.readOnly.of(!!p.readOnly), EditorView.editable.of(!p.readOnly)]) })
  }, [p.readOnly])
  useEffect(() => {
    const v = view.current
    if (!v || !p.jump) return
    const line = v.state.doc.line(Math.min(Math.max(1, p.jump.line), v.state.doc.lines))
    v.dispatch({ selection: { anchor: line.from, head: line.to }, scrollIntoView: true })
    v.focus()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [p.jump?.n])

  return <div ref={host} className={cx('code', p.className)} data-code={p.lang} onFocus={() => host.current?.toggleAttribute('data-tab', tabbed)} />
}

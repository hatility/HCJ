// 편집기에서 커서가 놓인 낱말이 무엇인지 알아내서 사전 항목을 찾아요.
// 문법 분석기(lezer)의 마디 이름으로 가려요: HTML 의 TagName · AttributeName, CSS 의 PropertyName · PseudoClassName, JS 의 VariableName 과 키워드 등.
import { syntaxTree } from '@codemirror/language'
import type { EditorState } from '@codemirror/state'
import type { SyntaxNode } from '@lezer/common'
import type { AnyEntry, CssEntry, Lang } from '../types'
import { byId } from '../data'
import { eventEntries, lookup } from './search'

/** 숨겨 둔 것: 지금은 쓰지 않는 옛 태그에 커서를 두면 작업대 아래 줄이 옛이야기를 해요 */
export const OLD_TAGS: Record<string, string> = {
  blink: '2013년에 사라진 옛 태그예요. 깜빡임은 CSS 의 animation 으로 만들어요.',
  marquee: '글이 흘러가던 옛 태그예요. 지금은 CSS 의 animation 을 써요.',
  center: '가운데로 모으던 옛 태그예요. 지금은 CSS 의 text-align 을 써요.',
  font: '글자 색과 크기를 정하던 옛 태그예요. 지금은 CSS 의 color 와 font-size 를 써요.',
}

export interface Word { lang: Lang; text: string; entries: AnyEntry[]; /** 사전에는 없는 옛 태그에 붙이는 한마디 (eggs.ts) */ old?: string }

/** HTML 안의 <style> · <script> 에 있으면 그 언어로 봐요 */
function langAt(node: SyntaxNode, base: Lang): Lang {
  for (let n: SyntaxNode | null = node; n; n = n.parent) {
    if (n.name === 'StyleSheet' || n.name === 'Styles') return 'css'
    if (n.name === 'Script') return 'js'
  }
  return base
}
const CSS_PREFIX = ['', 'at-', 'fn-', 'unit-', 'mq-', 'val-']
const CSS_NODE: Record<string, string[]> = {
  ClassName: ['sel-class'], IdName: ['sel-id'], TagName: ['sel-type'], UniversalSelector: ['sel-universal'], AttributeSelector: ['sel-attr', 'sel-attr-value'], AttributeName: ['sel-attr', 'sel-attr-value'],
  NestingSelector: ['nesting'], ColorLiteral: ['val-hex'], Important: ['idea-important'], Comment: ['idea-comment'], VariableName: ['idea-custom-property', 'fn-var'],
}
const CSS_OP: Record<string, string> = { '>': 'sel-child', '+': 'sel-next', '~': 'sel-sibling' }
const JS_NODE: Record<string, string> = { LineComment: 'comment', BlockComment: 'comment', TemplateString: 'template-literal', String: 'string-literal', RegExp: 'regex-literal' }

export function wordAt(state: EditorState, base: Lang): Word | null {
  const pos = state.selection.main.head, tree = syntaxTree(state)
  let node = tree.resolveInner(pos, -1)
  if (node.from === node.to || node.firstChild) { const right = tree.resolveInner(pos, 1); if (!right.firstChild) node = right }
  // 따옴표 안의 글자 조각처럼 이름 없는 잎이면 한 칸 위를 봐요
  if (node.firstChild && node.name !== 'AttributeValue') return null
  const lang = langAt(node, base), name = node.name
  const text = state.sliceDoc(node.from, node.to)
  if (!text.trim() || text.length > 80) return null
  const pick = (list: (AnyEntry | undefined)[]): Word | null => { const entries = list.filter((e): e is AnyEntry => !!e); return entries.length ? { lang, text, entries: [...new Set(entries)] } : null }
  const read = (n: SyntaxNode | null | undefined) => (n ? state.sliceDoc(n.from, n.to) : '')

  if (lang === 'html') {
    if (name === 'TagName') return pick(lookup('html', text)) ?? (OLD_TAGS[text.toLowerCase()] ? { lang, text, entries: [], old: OLD_TAGS[text.toLowerCase()] } : null)
    if (name === 'AttributeName') return pick(lookup('html', '@' + text))
    if (name === 'AttributeValue' || name === 'UnquotedAttributeValue') {
      const attr = node.parent, aname = read(attr?.getChild('AttributeName')).toLowerCase(), tag = read(attr?.parent?.getChild('TagName')).toLowerCase()
      if (aname === 'type' && tag === 'input') { const hit = lookup('html', 'type=' + text.replace(/["']/g, '')); if (hit.length) return pick(hit) }
      return pick(lookup('html', '@' + aname))
    }
    if (name === 'Comment') return pick([byId('html', 'comment')])
    if (name === 'DoctypeDecl') return pick([byId('html', 'doctype')])
    if (name === 'EntityReference' || name === 'CharacterReference') return pick([byId('html', 'idea-entity')])
    return null
  }

  if (lang === 'css') {
    const byPrefix = (t: string) => CSS_PREFIX.map((p) => byId('css', p + t.toLowerCase()))
    if (name === 'PropertyName') return pick(lookup('css', text))
    if (name === 'PseudoClassName') { const two = node.prevSibling?.name === '::'; return pick([...lookup('css', (two ? '::' : ':') + text), ...lookup('css', (two ? ':' : '::') + text)]) }
    if (name === 'ChildOp' || name === 'SiblingOp') return pick([byId('css', CSS_OP[text.trim()] ?? 'sel-child')])
    if (CSS_NODE[name]) return pick(CSS_NODE[name].map((id) => byId('css', id)))
    if (text[0] === '@') return pick([...lookup('css', text), ...byPrefix(text.slice(1))])
    if (name === 'Callee' || name === 'Unit' || name === 'FeatureName') return pick([...lookup('css', text).filter((e) => (e as CssEntry).kind !== 'prop' || name === 'FeatureName'), ...byPrefix(text)])
    if (name === 'ValueName') {
      // 'display: flex' 의 flex 는 값이에요. 값 항목(inherit · auto 등)이 있으면 그것을, 없으면 그 줄의 속성을 보여 줘요
      // 괄호 없는 낱말이라 함수 항목(fn-)은 빼요: overflow: scroll 이 scroll() 함수로, background-repeat: repeat 이 repeat() 로 가지 않게
      const plain = (e: AnyEntry | undefined) => !!e && (e as CssEntry).kind !== 'prop' && !e.id.startsWith('fn-')
      const asValue = [...lookup('css', text).filter(plain), ...byPrefix(text).filter(plain)]
      if (asValue.some(Boolean)) return pick(asValue)
      for (let n: SyntaxNode | null = node; n; n = n.parent) if (n.name === 'Declaration') return pick(lookup('css', read(n.getChild('PropertyName'))))
    }
    return null
  }

  // 'use strict' 는 문자열이지만 엄격 모드 항목으로
  if (name === 'String' && /^['"]use strict['"]$/.test(text)) return pick([byId('js', 'strict-mode')])
  // addEventListener('click', …) 의 이름은 문자열이 아니라 그 이벤트로 이어요
  if (name === 'String' && node.prevSibling?.name === '(' && /\b(add|remove)EventListener$/.test(read(node.parent?.parent?.firstChild))) { const hit = pick(eventEntries(text.slice(1, -1))); if (hit) return hit }
  if (JS_NODE[name]) return pick([byId('js', JS_NODE[name])])
  if (/^(VariableName|PropertyName|VariableDefinition|PropertyDefinition|Label)$/.test(name) || /^[a-z]+$/.test(name) || /Op$/.test(name) || ['Arrow', 'Spread', 'Equals', '?.', 'BooleanLiteral', 'null'].includes(name)) return pick(lookup('js', text))
  return null
}

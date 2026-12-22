// 편집기에서 커서가 놓인 낱말이 무엇인지 알아내서 사전 항목을 찾아요.
// 문법 분석기(lezer)의 마디 이름으로 가려요: HTML 의 TagName · AttributeName, CSS 의 PropertyName · PseudoClassName, JS 의 VariableName 과 키워드 등.
import { syntaxTree } from '@codemirror/language'
import type { EditorState } from '@codemirror/state'
import type { SyntaxNode } from '@lezer/common'
import type { AnyEntry, CssEntry, HtmlEntry, Lang } from '../types'
import { HTML, byId } from '../data'
import { cssKin, eventEntries, lookup } from './search'

export interface Word { lang: Lang; text: string; entries: AnyEntry[] }

/** 커서가 <svg> 안인지. svg 의 <a> · <title> 은 HTML 의 것과 하는 일이 달라요 */
export function inSvg(state: EditorState, pos: number): boolean {
  for (let n: SyntaxNode | null = syntaxTree(state).resolveInner(pos, -1); n; n = n.parent) {
    const tag = n.name === 'Element' && n.getChild('OpenTag')?.getChild('TagName')
    if (tag && state.sliceDoc(tag.from, tag.to).toLowerCase() === 'svg') return true
  }
  return false
}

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
  if (node.firstChild && node.name !== 'AttributeValue' && node.name !== 'TemplateString') return null
  const lang = langAt(node, base), name = node.name
  const text = state.sliceDoc(node.from, node.to)
  if (!text.trim() || (text.length > 80 && name !== 'TemplateString')) return null
  const pick = (list: (AnyEntry | undefined)[]): Word | null => { const entries = list.filter((e): e is AnyEntry => !!e); return entries.length ? { lang, text, entries: [...new Set(entries)] } : null }
  const read = (n: SyntaxNode | null | undefined) => (n ? state.sliceDoc(n.from, n.to) : '')

  if (lang === 'html') {
    if (name === 'TagName') { const hit = lookup('html', text), svg = hit.filter((e) => (e as HtmlEntry).box === 'svg'); return pick(svg.length && inSvg(state, pos) ? svg : hit) }
    if (name === 'AttributeName') return pick(lookup('html', '@' + text))
    if (name === 'AttributeValue' || name === 'UnquotedAttributeValue') {
      const attr = node.parent, aname = read(attr?.getChild('AttributeName')).toLowerCase(), tag = read(attr?.parent?.getChild('TagName')).toLowerCase()
      // 값까지 사전에 있으면 그 값으로: <input type="date"> · role="tab" · autocomplete="email"
      return pick([...(aname !== 'type' || tag === 'input' ? lookup('html', `${aname}=${text.replace(/["']/g, '')}`) : []), ...lookup('html', '@' + aname)].slice(0, 1))
    }
    if (name === 'Comment') return pick([byId('html', 'comment')])
    if (name === 'DoctypeDecl') return pick([byId('html', 'doctype')])
    if (name === 'EntityReference' || name === 'CharacterReference') return pick([[...lookup('html', text), ...HTML.filter((e) => e.kind === 'char' && e.attrs?.some(([way]) => way.includes(text))), byId('html', 'idea-entity')][0]])
    return null
  }

  if (lang === 'css') {
    const byPrefix = (t: string) => CSS_PREFIX.map((p) => byId('css', p + t.toLowerCase()))
    if (name === 'PropertyName') return pick(lookup('css', text)) ?? pick(lookup('css', cssKin(text)))
    if (name === 'PseudoClassName') { const two = node.prevSibling?.name === '::'; return pick([...lookup('css', (two ? '::' : ':') + text), ...lookup('css', (two ? ':' : '::') + text)]) }
    if (name === 'ChildOp' || name === 'SiblingOp') return pick([byId('css', CSS_OP[text.trim()] ?? 'sel-child')])
    if (CSS_NODE[name]) return pick(CSS_NODE[name].map((id) => byId('css', id)))
    if (text[0] === '@') return pick([...lookup('css', text), ...byPrefix(text.slice(1))])
    // 2rem 의 rem 은 단위, rem(7, 3) 의 rem 은 함수예요
    if (name === 'Callee' || name === 'Unit' || name === 'FeatureName') return pick([...lookup('css', text), ...byPrefix(text)].filter((e) => !!e && (name === 'FeatureName' || (e as CssEntry).kind !== 'prop' && ((e as CssEntry).kind === 'unit') === (name === 'Unit'))))
    if (name === 'ValueName') {
      // 'display: flex' 의 flex 는 값이에요. 값 항목(inherit · auto 등)이 있으면 그것을, 없으면 그 줄의 속성을 보여 줘요
      // 괄호 없는 낱말이라 함수(fn-)와 단위 항목은 빼요: overflow: scroll 이 scroll() 함수로, background-repeat: repeat 이 repeat() 로 가지 않게
      const plain = (e: AnyEntry | undefined) => !!e && !/^(prop|unit)$/.test((e as CssEntry).kind) && !e.id.startsWith('fn-')
      const asValue = [...lookup('css', text), byId('css', 'val-' + text.toLowerCase())].filter(plain)
      let prop = ''
      for (let n: SyntaxNode | null = node; n; n = n.parent) if (n.name === 'Declaration') { prop = read(n.getChild('PropertyName')); break }
      return pick(lookup('css', `${prop}: ${text}`)) ?? pick(asValue) ?? pick(lookup('css', prop))
    }
    return null
  }

  // 'use strict' 는 문자열이지만 엄격 모드 항목으로
  if (name === 'String' && /^['"]use strict['"]$/.test(text)) return pick([byId('js', 'strict-mode')])
  // addEventListener('click', …) 의 이름은 문자열이 아니라 그 이벤트로 이어요
  if (name === 'String' && node.prevSibling?.name === '(' && /\b(add|remove)EventListener$/.test(read(node.parent?.parent?.firstChild))) { const hit = pick(eventEntries(text.slice(1, -1))); if (hit) return hit }
  if (JS_NODE[name]) return pick([byId('js', JS_NODE[name])])
  // import x from · export default 처럼 다른 뜻으로도 쓰는 낱말은 그 문장으로 봐요 (from → Array.from(), default → switch 가 아니에요)
  const at = node.parent?.name
  if (name === 'from' || (name === 'default' && at === 'ExportDeclaration')) return pick([byId('js', name === 'default' ? 'export-default' : at === 'ExportDeclaration' ? 'export-from' : 'import')])
  if (/^(VariableName|PropertyName|VariableDefinition|PropertyDefinition|Label)$/.test(name) || /^[a-z]+$/.test(name) || /Op$/.test(name) || ['Arrow', 'Spread', 'Equals', '?.', 'BooleanLiteral', 'null'].includes(name)) return pick(lookup('js', text))
  return null
}

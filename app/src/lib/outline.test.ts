// 구조 보기: 단추와 링크의 읽을 이름. 여기에는 브라우저가 없어서 nameOf 가 쓰는 만큼만 흉내 낸 요소로 봐요 (진짜 화면은 scripts/flows.mjs 가 봐요)
import { describe, expect, it } from 'vitest'
import { nameOf } from './outline'

const ids = new Map<string, Element>()
const h = (tagName: string, at: Record<string, string> = {}, ...kids: (Element | string)[]): Element => {
  const el = {
    nodeType: 1, tagName, getAttribute: (k: string) => at[k] ?? null, hasAttribute: (k: string) => k in at,
    childNodes: kids.map((k) => (typeof k === 'string' ? { nodeType: 3, textContent: k } : k)),
    ownerDocument: { getElementById: (id: string) => ids.get(id) ?? null },
  } as unknown as Element
  if (at.id) ids.set(at.id, el)
  return el
}

describe('읽을 이름', () => {
  it('글자 · aria-label · title', () => {
    expect(nameOf(h('BUTTON', {}, ' 저장 '))).toBe('저장')
    expect(nameOf(h('BUTTON', { 'aria-label': '닫기' }, '×'))).toBe('닫기')
    expect(nameOf(h('BUTTON', { title: '닫기' }))).toBe('닫기')
    expect(nameOf(h('BUTTON', {}, '\n  '))).toBe('')
    // 낱말 사이의 빈칸은 안쪽 요소에 있어도 남아요
    expect(nameOf(h('H2', {}, h('B', {}, '제주 '), '여행'))).toBe('제주 여행')
  })
  it('aria-labelledby 는 가리킨 글을 차례로 이어요', () => {
    h('H2', { id: 'trip' }, '제주 여행'); h('SPAN', { id: 'more' }, '더 보기')
    expect(nameOf(h('A', { 'aria-labelledby': 'more trip', 'aria-label': '다른 이름' }))).toBe('더 보기 제주 여행')
    // 없는 id 만 가리키면 다음 것으로
    expect(nameOf(h('A', { 'aria-labelledby': 'nope' }))).toBe('')
    expect(nameOf(h('A', { 'aria-labelledby': 'nope' }, '글'))).toBe('글')
    // 자기 자신이나 서로를 가리켜도 끝나요
    expect(nameOf(h('BUTTON', { id: 'me', 'aria-labelledby': 'me trip', 'aria-label': '지우기' }))).toBe('지우기 제주 여행')
    h('B', { id: 'b1', 'aria-labelledby': 'b2' }, '하나'); h('B', { id: 'b2', 'aria-labelledby': 'b1' }, '둘')
    expect(nameOf(h('A', { 'aria-labelledby': 'b1' }))).toBe('하나')
    // 이름표로 가리킨 것은 숨겨 두어도 읽혀요
    h('SPAN', { id: 'hid', hidden: '' }, '숨은 이름')
    expect(nameOf(h('A', { 'aria-labelledby': 'hid' }))).toBe('숨은 이름')
  })
  it('안에 든 svg 와 img', () => {
    expect(nameOf(h('BUTTON', {}, h('svg', { 'aria-label': '닫기' })))).toBe('닫기')
    expect(nameOf(h('BUTTON', {}, h('svg', {}, h('title', {}, '닫기'), h('path'))))).toBe('닫기')
    expect(nameOf(h('A', {}, h('SPAN', {}, h('IMG', { alt: '산' }))))).toBe('산')
    expect(nameOf(h('A', {}, h('IMG', { alt: '' })))).toBe('')
    expect(nameOf(h('A', {}, h('svg', {}, h('path'))))).toBe('')
  })
  it('낭독기가 읽지 않는 글은 이름이 아니에요', () => {
    expect(nameOf(h('BUTTON', {}, h('SPAN', { 'aria-hidden': 'true' }, '×')))).toBe('')
    expect(nameOf(h('BUTTON', {}, h('SPAN', { hidden: '' }, '닫기')))).toBe('')
    expect(nameOf(h('BUTTON', {}, h('svg', {}, h('style', {}, '.a { fill: red }'), h('desc', {}, '그림 도구로 만듦'))))).toBe('')
  })
  it('그림 단추(input type=image)는 alt', () => {
    expect(nameOf(h('INPUT', { type: 'image', alt: '보내기' }))).toBe('보내기')
    expect(nameOf(h('INPUT', { type: 'image' }))).toBe('')
  })
})

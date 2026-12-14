import { describe, expect, it } from 'vitest'
import { compareSpec, specificity, splitList } from './spec'

describe('명시도', () => {
  const cases: [string, [number, number, number]][] = [
    ['*', [0, 0, 0]], ['li', [0, 0, 1]], ['ul li', [0, 0, 2]], ['ul ol + li', [0, 0, 3]],
    ['.note', [0, 1, 0]], ['p.note', [0, 1, 1]], ['#main', [1, 0, 0]], ['#main .card > h2', [1, 1, 1]],
    ['a:hover', [0, 1, 1]], ['input[type="text"]', [0, 1, 1]], ['li::before', [0, 0, 2]], ['p:first-letter', [0, 0, 2]],
    [':not(#a, .b)', [1, 0, 0]], [':is(p, .x)', [0, 1, 0]], [':where(#a .b)', [0, 0, 0]], ['.a:where(#b)', [0, 1, 0]],
    [':has(> img)', [0, 0, 1]], ['li:nth-child(2n of .x)', [0, 2, 1]], ['li:nth-child(2)', [0, 1, 1]], ['& .a', [0, 1, 0]],
    // 역슬래시로 적은 글자는 이름의 일부예요
    ['.md\\:grid', [0, 1, 0]], ['.w-1\\/2.p-0\\.5', [0, 2, 0]], ['.grid-cols-\\[1fr\\,2fr\\]', [0, 1, 0]], ['#\\31 23 p', [1, 0, 1]], ['.a\\(b', [0, 1, 0]],
    // 괄호 안의 선택자를 더하는 것
    [':host', [0, 1, 0]], [':host(.on)', [0, 2, 0]], [':host-context(.dark) p', [0, 2, 1]], ['::slotted(.card)', [0, 1, 1]], ['::slotted(*)', [0, 0, 1]], ['::part(label)', [0, 0, 1]],
    ['::view-transition-group(*)', [0, 0, 0]], ['::view-transition-group(card)', [0, 0, 1]],
    // 주석은 없는 셈 쳐요. 따옴표 안의 주석 모양은 글자예요
    ['/* #a .b */ p', [0, 0, 1]], ['p/* , */.note', [0, 1, 1]], ['a[href="/*"] b', [0, 1, 2]],
    // 따옴표 안의 괄호 · 쉼표 · 따옴표
    ['[data-x="a]b"]', [0, 1, 0]], ["[data-x='a\\']b'] i", [0, 1, 1]], [':is([data-x=")"], p) b', [0, 1, 1]], ['[a="x,y"]', [0, 1, 0]],
    // 닫지 않은 괄호는 브라우저처럼 끝에서 닫힌 것으로 봐요
    [':is(p', [0, 0, 1]], ['li:nth-child(odd of .of, #b)', [1, 1, 1]], ['li:NTH-CHILD(2n OF .a)', [0, 2, 1]],
  ]
  for (const [sel, want] of cases) it(sel, () => expect(specificity(sel)).toEqual(want))
  it('목록은 가장 센 것', () => expect(specificity('p, #a, .b')).toEqual([1, 0, 0]))
  it('견주기', () => { expect(compareSpec([0, 1, 0], [0, 0, 9]) > 0).toBe(true); expect(compareSpec([1, 0, 0], [0, 9, 9]) > 0).toBe(true) })
  it('괄호 안의 쉼표는 나누지 않아요', () => expect(splitList(':is(a, b), c')).toEqual([':is(a, b)', 'c']))
  it('역슬래시 · 따옴표 · 주석 속의 쉼표도 나누지 않아요', () => expect(splitList('.a\\,b, [x="1,2"], /* , */ p')).toEqual(['.a\\,b', '[x="1,2"]', 'p']))
})

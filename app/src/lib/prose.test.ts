import { expect, it } from 'vitest'
import { ALL } from '../data'
import { LANGS } from '../data/plan'
import { codeParts, sentence, tidy } from './prose'

/** 코드로 고른 조각만 */
const codes = (t: string) => codeParts(t).filter((_, i) => i % 2)

it('설명 글에서 코드 낱말을 골라요', () => {
  const t: [string, string[]][] = [
    ['가로줄은 tr, 머리 칸은 th 로 적어요.', ['tr', 'th']],
    ['overflow-x: auto 인 상자로 감싸요.', ['overflow-x: auto']],
    ['margin: 0 auto 를 줘요.', ['margin: 0 auto']],
    ['1fr 은 minmax(auto, 1fr) 이라서', ['1fr', 'minmax(auto, 1fr)']],
    ['filter(…)[0] 보다 find 가 나아요.', ['filter(…)[0]', 'find']],
    ['짝수인지는 n % 2 === 0 으로 봐요.', ['n % 2 === 0']],
    ['(-2) ** 2 처럼 괄호로 감싸요.', ['(-2) ** 2']],
    ['/ 는 나누기, % 는 나머지예요.', ['/', '%']],
    ['draggable="true" 를 붙여요.', ['draggable="true"']],
    ["split(',') 로 '서울' 을 떼요.", ["split(',')", "'서울'"]],
    ['<label> 과 .card h2 와 :has(> img)', ['<label>', '.card h2', ':has(> img)']],
    ['TypeError 나 Math.max(...temps) 가', ['TypeError', 'Math.max(...temps)']],
    ['!important 와 &nbsp; 와 ...args', ['!important', '&nbsp;', '...args']],
    // 코드가 아닌 것: 줄임말 · 이름 · 풀이 · 우리말이 든 괄호
    ['CSS 와 HTML(HyperText Markup Language)은 UTF-8 로 저장해요.', []],
    ['맨 위 층(top layer)에 떠요.', []],
    ['Tab 과 Enter 를 눌러요. WebP 도 돼요.', []],
    ['th(머리 칸)를 써요.', ['th']],
    ['50% 를 주면 5 / 2 처럼', ['5 / 2']],
  ]
  for (const [text, want] of t) expect(codes(text), text).toEqual(want)
})
it('줄이 어색한 데서 끊기지 않게 빈칸을 붙여요', () => {
  const nb = (s: string) => tidy(s).replace(/\u00a0/g, '⍽')
  expect(nb('주소를 한 글자 틀렸더니 404 가 나왔어요.')).toBe('주소를 한 글자 틀렸더니 404⍽가 나왔어요.')
  expect(nb('지금은 CSS 의 animation 을 써요. 그래서 JS 에서는 안 해도 돼요.')).toBe('지금은 CSS⍽의 animation⍽을 써요. 그래서 JS⍽에서는 안 해도⍽돼요.')
  // 긴 우리말 낱말 앞은 그대로 끊을 수 있어요. 짧은 글(이름표)은 건드리지 않아요
  expect(nb('HTML 사전에는 그런 항목이 하나도 없다고 알려 드려요.')).toBe('HTML 사전에는 그런 항목이 하나도 없다고 알려⍽드려요.')
  expect(nb('작업대에서 열기')).toBe('작업대에서 열기')
  expect(tidy('두 칸을 하나로 합쳐요.', false)).toBe('두 칸을 하나로 합쳐요.')
  // 코드 낱말 뒤의 짧은 끝 토막도 글의 끝이면 붙여요
  expect(tidy(' 을 안 적어도 이 칸이 돼요.', true)).toBe(' 을 안 적어도 이 칸이\u00a0돼요.')
  expect(tidy('\u00a0을 써요.', true)).toBe('\u00a0을\u00a0써요.')
})
it('글은 한 글자도 달라지지 않고, 첫 문장은 우리말로 끝나요', () => {
  for (const l of LANGS) for (const e of ALL[l]) {
    for (const t of [e.easy, e.pro ?? '', ...(e.tips ?? [])]) expect(codeParts(t).join('')).toBe(t)
    expect(sentence(e.easy), e.id).toMatch(/[가-힣)][.?!]$/)
  }
})

// JSON 훑기: 받아들이고 거절하는 판단이 JSON.parse 와 늘 같은지, 자리와 까닭이 맞는지
import { describe, expect, it } from 'vitest'
import { placeOf, scanJson } from './json'

const parses = (s: string) => { try { JSON.parse(s); return true } catch { return false } }
const GOOD = [
  '{}', '[]', ' \t\r\n{ } \n', '0', '-0', '12', '-3.5', '1e3', '1E+3', '0.5e-7', '"글"', 'true', 'false', 'null', '""', '[[],{}]', '{"":0}',
  '{"city":"제주","temp":18,"pack":["우산","충전기"],"rain":false,"memo":null}', '{\n  "a": [1, 2, { "b": "c" }],\n  "d": {}\n}',
  '"\\" \\\\ \\/ \\b \\f \\n \\r \\t \\u00e9 \\uD83D\\uDE00"', '"\u2028 \u2029 \u007f \ud83d 😀"', '{"a":1,"a":2}', '{"__proto__":1,"constructor":2}', '1'.repeat(400), '-1.50E-02',
]
const BAD = [
  '', ' \n', '{', '}', '[', ']', '{"a"', '{"a":', '{"a":1', '{"a":1,', '[1', '[1,', '"글', '"글\\', '"글\\"', '[1}', '{"a":1]', '{]', '[}',
  '{"a":1,}', '[1,]', '[,1]', '[1,,2]', '{,}', '{"a":1,,"b":2}', '{"a":}', '{"a":,"b":1}', '{"a"::1}', '{"a" 1}', '{"a","b"}', '{"a"=1}', '{:1}', '[:]', '["a":1]', '{{}}', '{[]:1}', '{"a":1:2}',
  "{'a':1}", "['a']", '{a:1}', '{1:2}', '[“a”]', '[`a`]', '[a]', '{"a":1 "b":2}', '[1 2]', '["말 "속의" 말"]', '1 2', '{} {}', '{};', 'x', 'const a = {}',
  '01', '-01', '+1', '.5', '-.5', '1.', '1.e3', '1e', '1e+', '-', '0x1F', '1_000', '12px', '1.2.3', 'NaN', 'Infinity', '-Infinity', 'undefined', 'True', 'NULL', 'truefalse', 'nul', 'null1',
  '"\n"', '"\t"', '"\r"', '"\u0000"', '"\u001f"', '"\\x"', '"\\\'"', '"\\u12"', '"\\u12G4"', '"\\u"', '"\\U0041"', '"C:\\새 폴더"',
  '// 주석\n{}', '{} // 주석', '{/* 주석 */}', '[1 /* 주석 */]', '# 주석', '\ufeff{}', '{}\ufeff', '[1,\u00a02]', '\u3000[]', '[\u200b1]', '1\u00a0', '[1\u2028]', '\v1', '\f1',
]

describe('JSON 훑기', () => {
  it('맞고 틀린 판단이 JSON.parse 와 같아요', () => {
    for (const s of GOOD) { expect(parses(s), s).toBe(true); expect(scanJson(s).err, s).toBeNull() }
    for (const s of BAD) { expect(parses(s), s).toBe(false); expect(scanJson(s).err, JSON.stringify(s)).not.toBeNull() }
  })
  it('아무렇게나 망가뜨린 글 2만 개에서도 같아요', () => {
    // 씨앗을 정해 둔 난수라 돌릴 때마다 같은 글이에요
    let seed = 20261211
    const rnd = (n: number) => { seed = (Math.imul(seed, 1103515245) + 12345) >>> 0; return (seed >>> 8) % n }
    const bits = [...'{}[]:,"\\\'/*-+.eE019 \n\t\r\u00a0\ufeffatfnu가', '"a"', '"a":', 'true', 'null', '\\u00e9', '\\U00E9', '\\n', '1e5', '[]', '{}']
    let good = 0
    for (let k = 0; k < 20_000; k++) {
      let s = GOOD[rnd(GOOD.length)].slice(0, 80)
      for (let e = rnd(3); e >= 0; e--) { const at = rnd(s.length + 1); s = s.slice(0, at) + (rnd(3) ? bits[rnd(bits.length)] : '') + s.slice(at + rnd(3)) }
      const ok = parses(s), { err } = scanJson(s)
      if (ok) good++
      expect(err === null, JSON.stringify(s)).toBe(ok)
      if (err) expect(err.at >= 0 && err.at <= s.length && err.why.length > 5, JSON.stringify(s)).toBe(true)
    }
    // 한쪽으로만 쏠리면 견주는 뜻이 없어요
    expect(good).toBeGreaterThan(2000)
    expect(good).toBeLessThan(18_000)
  })
  it('아주 깊어도 멈추지 않아요', () => { expect(scanJson('['.repeat(1e5) + ']'.repeat(1e5)).err).toBeNull(); expect(scanJson('['.repeat(1e5)).err).not.toBeNull() })

  // [글, 틀린 자리에 있는 글자들, 까닭에 들어갈 말]
  const cases: [string, string, string][] = [
    ['{"to":"12-22",}', ',}', '마지막 값 뒤에는 쉼표'],
    ['[1, 2, ]', ', ]', '마지막 값 뒤에는 쉼표'],
    ["{'a': 1}", "'a'", '큰따옴표'],
    ['{"a": “제주”}', '“제주', '큰따옴표'],
    ['{city: "제주"}', 'city', '이름도 큰따옴표'],
    // 쉼표가 빠진 자리는 다음 줄이 아니라 앞의 값 바로 뒤예요
    ['{\n  "a": 1\n  "b": 2\n}', '\n  "b"', '쉼표(,)가 빠졌'],
    ['["그는 "안녕" 했다"]', '안녕', '\\"'],
    ['{"a" "b"}', '"b"', '쌍점'],
    ['{"a": }', '}', '값이 없어요'],
    ['[1,,2]', ',2', '값이 없어요'],
    ['{"a": [1, 2}', '}', '] 로 닫아요'],
    ['{"a": {"b": 1}', '{"a"', '닫지 않았어요'],
    ['{"a": "제주,\n "b": 1}', '"제주', '닫지 않았어요'],
    ['["C:\\새"]', '\\새', '역슬래시'],
    ['["\\u12"]', '\\u12', '네 글자'],
    ['["a\tb"]', '\tb', '\\t'],
    ['[010]', '010', '0 으로 시작'],
    ['[.5]', '.5', '0.5'],
    ['[True]', 'True', '소문자'],
    ['[undefined]', 'undefined', 'null'],
    ['[제주]', '제주', '큰따옴표'],
    ['{"a": 1} // 메모', '// 메모', '주석'],
    ['{}\n{}', '{}', '값 하나'],
    ['["a": 1]', ': 1', '{ }'],
    ['{\u00a0"a": 1}', '\u00a0"a"', '보이지 않는'],
    [']', ']', '여는 괄호'],
  ]
  for (const [text, at, why] of cases) it(`${JSON.stringify(text)} 은 ${JSON.stringify(at)} 자리예요`, () => {
    const { err } = scanJson(text)
    expect(text.slice(err!.at), err!.why).toSatisfy((rest: string) => rest.startsWith(at))
    expect(err!.why).toContain(why)
  })

  it('같은 { } 안에서 겹친 이름만 알려요', () => {
    expect(scanJson('{"a":1,"b":{"a":2},"c":[{"a":3},{"a":4}]}').dups).toEqual([])
    expect(scanJson('{"a":1,"b":2,"a":3,"a":4}')).toEqual({ err: null, dups: [{ at: 13, name: 'a' }, { at: 19, name: 'a' }] })
    // 적은 꼴이 달라도 풀면 같은 이름이에요
    expect(scanJson('{"가":1,"\\uac00":2}').dups).toEqual([{ at: 7, name: '가' }])
    expect(scanJson('{"__proto__":1}').dups).toEqual([])
  })
  it('줄과 글자를 1부터 세요', () => {
    expect(placeOf('{"a":1}', 0)).toBe('1번째 줄 1번째 글자')
    expect(placeOf('{\n  "a": x\n}', 9)).toBe('2번째 줄 8번째 글자')
    expect(placeOf('["😀", x]', 7)).toBe('1번째 줄 7번째 글자') // 이모지도 한 글자
  })
})

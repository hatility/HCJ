import { expect, it } from 'vitest'
import { diff, mended } from './diff'

it('바뀐 줄과 그 줄을 품은 줄만 남겨요', () => {
  expect(diff('.a {\n  color: red;\n}\n.b {\n  margin: auto;\n}', '.a {\n  color: red;\n}\n.b {\n  width: 200px;\n  margin: auto;\n}')).toEqual([[' ', '.b {', 3], ['+', '  width: 200px;', 4]])
  expect(diff('const n = [10, 9];\nn.sort();\nconsole.log(n);', 'const n = [10, 9];\nn.sort((a, b) => a - b);\nconsole.log(n);')).toEqual([['-', 'n.sort();', 1], ['+', 'n.sort((a, b) => a - b);', 1]])
})
it('자리를 옮긴 줄은 무엇을 넘어갔는지까지 보여요', () => {
  expect(diff('x\na\nb', 'a\nb\nx')).toEqual([['-', 'x', 0], [' ', 'a', 1], [' ', 'b', 2], ['+', 'x', 2]])
  expect(diff('.a:hover {\n  color: red;\n}\n.a {\n  color: blue;\n}', '.a {\n  color: blue;\n}\n.a:hover {\n  color: red;\n}').map((l) => l[0] + l[1]))
    .toEqual(['-.a:hover {', '-  color: red;', '-}', ' .a {', '+.a:hover {', '+  color: red;', '+}'])
})
it('같은 코드면 비어 있어요', () => { expect(diff('a\nb', 'a\nb')).toEqual([]) })
it('빈칸이 달라도 고친 코드로 보되, 빈칸이 틀린 곳이면 그대로 견줘요', () => {
  expect(mended('margin:0 auto;\nwidth: 200px;', 'margin: 0 auto;', 'margin: 0 auto;\n  width: 200px;')).toBe(true)
  expect(mended('margin: 0 auto;', 'margin: 0 auto;', 'margin: 0 auto;\n  width: 200px;')).toBe(false)
  expect(mended('calc(100%-20px)', 'calc(100%-20px)', 'calc(100% - 20px)')).toBe(false)
  expect(mended('calc(100% - 20px)\n', 'calc(100%-20px)', 'calc(100% - 20px)')).toBe(true)
  // 고친 코드에만 붙은 설명은 안 적어도 돼요. 주소의 // 는 주석이 아니에요
  expect(mended('n.sort(by);', 'n.sort();', 'n.sort(by); // 수로 견줘요')).toBe(true)
  expect(mended("go('http://a')", "go('http://a')", "go('http://b')")).toBe(false)
  expect(mended('/*띠*/ p { }', '// 띠\np { }', '/* 띠 */\np { }')).toBe(true)
  expect(mended('// 띠\np { }', '// 띠\np { }', '/* 띠 */\np { }')).toBe(false)
})

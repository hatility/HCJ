// Sass 화면: 나온 CSS 가 지금 예시를 진짜 Sass 로 바꾼 것인지, 켜지는 줄과 가리키는 곳이 맞는지 봐요
import { expect, it } from 'vitest'
import { build } from './sass-build'
import { SASS_ALL, findSass, madeOf } from './sass'
import MADE from './sass-css.json'
import { cssById } from './index'

it('나온 CSS 가 지금 예시로 만든 것이에요 (아니면 npm run sass)', () => {
  expect(MADE, 'Sass 예시가 바뀌었어요. npm run sass 를 돌려 주세요').toEqual(JSON.parse(JSON.stringify(Object.fromEntries(SASS_ALL.map((x) => [x.id, build(x)])))))
})
it('예시마다 칸이 다 차 있고, 처음 켠 줄이 무엇인가를 만들어요', () => {
  const bad: string[] = []
  for (const x of SASS_ALL) {
    const m = madeOf(x.id), no = (why: string) => bad.push(`${x.id}: ${why}`)
    if (!cssById(x.to)) no(`to 의 '${x.to}' 항목이 없어요`)
    if (/^(err|warn)-/.test(x.id) !== !!m.err) no('오류와 경고의 예시는 id 가 err- · warn- 으로 시작해야 해요')
    if (!!x.fix !== !!m.err || (x.fix && build({ ...x, id: 'fix', scss: x.fix }).err)) no('고친 코드가 없거나, 고쳐도 오류가 나요')
    if (!x.steps.length || x.steps.some(([n]) => !x.scss.split('\n')[n - 1]?.trim())) no('차례 설명이 빈 줄을 가리켜요')
    if (!x.steps.some(([n]) => n === x.on)) no(`처음 켜는 ${x.on}번째 줄의 설명이 없어요`)
    if (m.err ? m.err.line !== x.on : !m.made[x.on]?.length) no(`처음 켠 ${x.on}번째 줄이 맞지 않아요`)
    if (!m.err && !(x.html && x.base)) no('결과 화면이 없어요')
    if (x.scss.split('\n').some((l) => l.length > 44)) no('44자가 넘는 줄이 있어요')
    for (const s of [x.line, x.now, ...x.steps.map(([, t]) => t)]) if (!/요\.$/.test(s)) no(`'~요.' 로 끝나야 해요: ${s}`)
  }
  expect(bad).toEqual([])
  expect(new Set(SASS_ALL.map((x) => x.id)).size).toBe(SASS_ALL.length)
})
it('어느 줄이 무엇을 만들었는지 알아요', () => {
  expect(madeOf('mixin').made[7]).toEqual([1, 2, 3, 4, 5]) // .sun { @include … } 한 줄이 규칙 하나를
  expect(madeOf('mixin').from[1]).toEqual([2, 7]) // 그 안의 선언은 믹스인의 줄과 가져다 쓴 줄이 함께
  expect(madeOf('variable').made[1]).toEqual([2, 6])
  expect(madeOf('default').made[2]).toBeUndefined() // 이미 값이 있어서 아무것도 안 했어요
  expect(madeOf('raw-property').made[1]).toEqual([3]) // --bad 에는 $sky 가 글자로 남아요
  expect(madeOf('comment').made[1]).toBeUndefined()
})
it('찾기: Sass 에서만 쓰는 말은 맨 위, 흔한 말은 사전 뒤에 나와요', () => {
  const top = (q: string) => findSass(q).top[0]?.id
  expect(['@mixin', '믹스인', 'darken', 'sass 변수', 'scss 반복문', '@each', 'Undefined variable.', 'sass'].map(top)).toEqual(['mixin', 'mixin', 'raw-darken', 'variable', 'each', 'each', 'err-scope', 'variable'])
  for (const q of ['변수', '함수', '색', 'undefined', 'extends', 'includes', '@media', 'Map', '&', 'expected', '']) expect(findSass(q).top, q).toEqual([])
  expect(findSass('변수').rest.length).toBeGreaterThan(0)
})

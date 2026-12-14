// 정규식 일꾼: 일꾼이 쓰는 self 를 흉내 내서, 주고받는 말을 그대로 봐요
import { expect, it, vi } from 'vitest'

const post = vi.fn()
const worker: { postMessage: typeof post; onmessage?: (e: unknown) => void } = { postMessage: post }
vi.stubGlobal('self', worker)
await import('./regex.worker')
const first = post.mock.calls.map(([m]) => m)
const run = (pat: string, flags: string, text: string) => { post.mockClear(); worker.onmessage!({ data: { pat, flags, text } }); expect(post).toHaveBeenCalledTimes(1); return post.mock.calls[0][0] }
/** 찾은 것을 [자리, 글] 로 */
const found = (pat: string, flags: string, text: string) => run(pat, flags, text).all.map((m: { i: number; g: string[] }) => [m.i, m.g[0]])

it('다 받아지면 준비됐다고 먼저 알려요', () => expect(first).toEqual(['ready']))
it('g 가 있으면 모두, 없으면 첫 번째만 찾아요', () => {
  expect(found('\\d+', 'g', '서울 3 부산 12 제주 15')).toEqual([[3, '3'], [8, '12'], [14, '15']])
  expect(found('\\d+', '', '서울 3 부산 12 제주 15')).toEqual([[3, '3']])
  expect(found('\\d+', 'i', '눈')).toEqual([])
  // y 는 g 없이도 쓸 수 있어요: 맨 앞에서만 찾아요
  expect(found('\\d', 'y', '12')).toEqual([[0, '1']])
  expect(found('\\d', 'y', 'a1')).toEqual([])
  expect(found('\\d', 'gy', '12a3')).toEqual([[0, '1'], [1, '2']])
})
it('길이 0 인 것도 세요', () => {
  expect(found('a*', 'g', 'baab')).toEqual([[0, ''], [1, 'aa'], [3, ''], [4, '']])
  expect(found('^', 'gm', '비\n눈')).toEqual([[0, ''], [2, '']])
  expect(found('\\b', 'g', 'ab c')).toEqual([[0, ''], [2, ''], [3, ''], [4, '']])
})
it('묶음과, 짝이 없는 묶음', () => expect(run('(a)|(b)', 'g', 'ab').all).toEqual([{ i: 0, g: ['a', 'a', undefined] }, { i: 1, g: ['b', undefined, 'b'] }]))
it('200개에서 멈추고, 더 있으면 알려요', () => {
  expect(run('\\d', 'g', '1'.repeat(200))).toMatchObject({ ok: true, more: false, all: { length: 200 } })
  expect(run('\\d', 'g', '1'.repeat(201))).toMatchObject({ ok: true, more: true, all: { length: 200 } })
})
it('문법이 틀리면 까닭을 돌려줘요', () => expect(run('(', 'g', 'a')).toMatchObject({ ok: false, msg: expect.stringContaining('(') }))

// 가벼운 색인과 첫 화면용 묶음이 지금 자료로 만든 것인지 봐요. 항목을 고쳤는데 다시 만들지 않으면 화면의 이름 · 설명이 옛것으로 남아요.
import { expect, it } from 'vitest'
import { readFileSync } from 'node:fs'
import { BODY, FULL, SEED, makeLight, makeSeed, makeWords } from './full'
import { ALL, hasBody } from './index'
import { LANGS } from './plan'

const read = (name: string) => JSON.parse(readFileSync(new URL(name, import.meta.url), 'utf8'))

it('가벼운 색인이 지금 자료로 만든 것이에요 (아니면 npm run light)', () => {
  expect(read('./light.json'), '항목이 바뀌었어요. npm run light 를 돌려 주세요').toEqual(JSON.parse(JSON.stringify(makeLight())))
  expect(read('./words.json'), '항목이 바뀌었어요. npm run light 를 돌려 주세요').toEqual(makeWords())
})
it('첫 화면용 묶음이 지금 자료로 만든 것이에요 (아니면 npm run light)', () => {
  expect(read('./seed.json'), '항목이 바뀌었어요. npm run light 를 돌려 주세요').toEqual(JSON.parse(JSON.stringify(makeSeed())))
})
it('색인에는 본문 칸이 없고, 본문을 채우면 모든 항목이 온전해요', () => {
  const light = read('./light.json')
  for (const l of LANGS) {
    expect(light[l].flatMap((e: object) => Object.keys(e).filter((k) => BODY.includes(k)))).toEqual([])
    expect(light[l].map((e: { id: string }) => e.id)).toEqual(FULL[l].map((e) => e.id))
    // 시험 환경은 본문을 미리 채워 둬요 (test-setup.ts)
    expect(ALL[l].filter((e) => !hasBody(e)).map((e) => e.id)).toEqual([])
    expect(SEED[l].filter((id) => !FULL[l].some((e) => e.id === id)), '첫 화면용 항목이 사전에 없어요').toEqual([])
  }
})

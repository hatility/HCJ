// JS 그림 자료(data/js/pics.json)가 지금 예시로 만든 것인지 봐요. 예시를 고치면 npm run pics 로 다시 만들어요 (개발 서버가 켜져 있어야 해요)
import { expect, it } from 'vitest'
import PICS from '../data/js/pics.json'
import { JS } from '../data'
import { DAILY } from '../data/home'
import { sumOf } from '../../scripts/sum.mjs'
import { picOf } from './JsPic'

it('그림이 지금 예시로 만든 것이에요', () => {
  expect(PICS[''], '예시가 바뀌었어요. npm run pics 를 돌려 주세요').toBe(sumOf(JS))
})
it('그림마다 항목이 있고, 물려받은 이름(constructor)을 그림으로 여기지 않아요', () => {
  const ids = new Set(JS.map((e) => e.id))
  expect(Object.keys(PICS).filter((id) => id && !ids.has(id))).toEqual([])
  for (const e of JS) { const p = picOf(e.id); if (p) expect(p.rows ?? p.do, e.id).toBeTruthy() }
})
it('오늘의 낱말에 나오는 JS 는 모두 결과가 보여요', () => {
  expect(DAILY.js.filter((id) => !(picOf(id)?.to || picOf(id)?.rows))).toEqual([])
})

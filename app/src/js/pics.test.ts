// JS 그림 자료(data/js/pics/)가 지금 예시로 만든 것인지 봐요. 예시를 고치면 npm run pics 로 다시 만들어요 (개발 서버가 켜져 있어야 해요)
import { expect, it } from 'vitest'
import { JS } from '../data'
import { DAILY } from '../data/home'
import { sumOf } from '../../scripts/sum.mjs'

const FILES = import.meta.glob<{ default: Record<string, unknown> }>('../data/js/pics/*.json', { eager: true })
const PICS = new Map(Object.entries(FILES).map(([path, m]) => [path.replace(/.*\/|\.json$/g, ''), m.default]))

it('그림이 지금 예시로 만든 것이에요', () => {
  const old = [...Map.groupBy(JS, (e) => e.file!)].filter(([file, list]) => PICS.get(file)?.[''] !== sumOf(list)).map(([file]) => file)
  expect(old, '예시가 바뀌었어요. npm run pics 를 돌려 주세요').toEqual([])
})
it('그림마다 그 파일에 항목이 있고, 물려받은 이름(constructor)을 그림으로 여기지 않아요', () => {
  const at = new Map(JS.map((e) => [e.id, e.file]))
  expect([...PICS].flatMap(([file, pics]) => Object.keys(pics).filter((id) => id && at.get(id) !== file).map((id) => `${file}.json 의 ${id}`))).toEqual([])
  for (const e of JS) if (e.pic) expect(e.pic.rows ?? e.pic.do ?? e.pic.snap, e.id).toBeTruthy()
})
it('그림에 만든 곳(개발 서버)의 주소가 남지 않아요', () => {
  expect([...PICS].filter(([, pics]) => /\/\/localhost\b/.test(JSON.stringify(pics))).map(([file]) => file)).toEqual([])
})
it('오늘의 낱말에 나오는 JS 는 모두 결과가 보여요', () => {
  expect(DAILY.js.filter((id) => { const p = JS.find((e) => e.id === id)?.pic; return !(p?.to || p?.rows) })).toEqual([])
})

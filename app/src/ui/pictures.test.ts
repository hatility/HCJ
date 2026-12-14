// 그림과 자료의 이름이 어긋나지 않는지 봐요: 묶음 그림은 하나도 빠지지 않고, 도판의 핀은 모두 있는 항목을 가리켜요.
import { describe, expect, test } from 'vitest'
import { resolve } from '../data'
import { FAMILIES } from '../data/plan'
import type { Lang } from '../types'
import { ART } from './Picto'
import { PINS } from './Plate'

describe('그림', () => {
  test.each(['html', 'css', 'js'] as Lang[])('%s: 묶음마다 그림이 하나씩 있다', (l) => {
    expect(Object.keys(ART[l]).sort()).toEqual(FAMILIES[l].map((f) => f.id).sort())
  })
  test('도판의 핀은 모두 있는 항목이다', () => {
    expect(PINS.map((p) => p[4]).filter((ref) => !resolve(ref, 'html'))).toEqual([])
  })
})

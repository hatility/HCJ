import { describe, expect, it } from 'vitest'
import { contrast, over, readSrgb, toHex, toHsl, toOklch, toRgb, WHITE } from './color'

describe('색 바꾸기', () => {
  const red = { r: 255, g: 0, b: 0, a: 1 }
  it('여러 꼴로', () => {
    expect(toHex(red)).toBe('#ff0000')
    expect(toRgb(red)).toBe('rgb(255 0 0)')
    expect(toHsl(red)).toBe('hsl(0 100% 50%)')
    expect(toOklch(red)).toBe('oklch(62.8% 0.258 29.2)')
    expect(toOklch({ r: 255, g: 255, b: 255, a: 1 })).toBe('oklch(100.0% 0.000 0)')
    expect(toHex({ r: 0, g: 0, b: 0, a: 0.5 })).toBe('#00000080')
  })
  it('대비', () => {
    expect(contrast({ r: 0, g: 0, b: 0, a: 1 }, { r: 255, g: 255, b: 255, a: 1 })).toBeCloseTo(21, 1)
    expect(contrast({ r: 118, g: 118, b: 118, a: 1 }, { r: 255, g: 255, b: 255, a: 1 })).toBeCloseTo(4.54, 1)
    expect(contrast({ r: 255, g: 255, b: 255, a: 1 }, { r: 255, g: 255, b: 255, a: 1 })).toBe(1)
  })
  // 왼쪽은 크롬 · 사파리 · 파이어폭스의 getComputedStyle 이 실제로 돌려준 글이에요
  it('브라우저가 계산한 색을 읽어요', () => {
    const cases: [string, [number, number, number, number]][] = [
      ['color(srgb 1 0.388235 0.278431)', [255, 99, 71, 1]], // tomato
      ['color(srgb 0.251832 0.694249 0.717064 / 0.5)', [64, 177, 183, 0.5]], // oklch(70% 0.1 200 / 50%)
      ['color(srgb 1 0.388235 0.278431 / 0.01)', [255, 99, 71, 0.01]], // 아주 옅어도 색이 그대로예요
      ['color(srgb 1.09307 -0.226742 -0.150135)', [255, 0, 0, 1]], // color(display-p3 1 0 0): sRGB 밖은 끝 값으로
      ['color(srgb 0.748338 0.341621 -1.10893e-4)', [191, 87, 0, 1]],
      ['color(srgb none 0.4 none / none)', [0, 102, 0, 0]], // 없는 칸은 0
    ]
    for (const [v, [r, g, b, a]] of cases) expect(readSrgb(v), v).toEqual({ r, g, b, a })
    // 섞지 못하면(없는 변수 같은 것) 부모의 글자색이 이 꼴로 와요. 내가 넣은 색이 아니에요
    for (const v of ['rgb(21, 24, 29)', '', 'oklch(0.7 0.1 200)']) expect(readSrgb(v), v).toBeNull()
  })
  it('비치는 색은 바탕에 섞어서 재요', () => {
    const black = { r: 0, g: 0, b: 0, a: 1 }, veil = { ...black, a: 0.5 }
    expect(over(veil, WHITE)).toEqual({ r: 127.5, g: 127.5, b: 127.5, a: 1 })
    // 바탕이 비치면 흰 바탕에 먼저 섞어요: 검정 10% 바탕은 #e6e6e6 쯤이에요
    expect(contrast(black, { ...black, a: 0.1 })).toBeCloseTo(contrast(black, { r: 229.5, g: 229.5, b: 229.5, a: 1 }), 5)
    expect(contrast(black, { ...black, a: 0 })).toBeCloseTo(21, 1)
    // 글자도 비치면, 섞은 그 바탕에 다시 섞어요
    const base = over(veil, WHITE)
    expect(contrast(veil, veil)).toBeCloseTo(contrast(over(veil, base), base), 5)
    expect(contrast({ ...black, a: 0 }, veil)).toBe(1)
  })
})

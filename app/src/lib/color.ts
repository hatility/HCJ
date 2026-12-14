// 색 바꾸기와 대비. 브라우저가 읽을 수 있는 색이면 무엇이든(이름, #, rgb, hsl, oklch …) 받아요.
export interface RGB { r: number; g: number; b: number; a: number }

/** 브라우저에게 색을 읽혀서 sRGB 로 받아요. 못 읽으면 null */
export function parseColor(text: string): RGB | null {
  const t = text.replace(/^[^:]*:|;\s*$/g, '').trim() // 'color: #fff;' 를 통째로 붙여 넣어도 돼요
  if (!t || !CSS.supports('color', t)) return null
  // 같은 색끼리 섞으면 oklch 든 light-dark 든 브라우저가 color(srgb …) 한 꼴로 계산해 줘요. inherit 처럼 색이 아닌 말은 섞이지 않아서 걸러져요.
  // 캔버스에 칠해서 픽셀을 읽는 길은 옅은 색이 뭉개져요 (알파가 1% 면 99 가 85 로). forced-color-adjust 는 고대비 모드가 색을 바꿔치지 않게 해요
  const el = document.createElement('i')
  el.style.cssText = `forced-color-adjust: none; color: color-mix(in srgb, ${t}, ${t})`
  document.body.append(el)
  const v = getComputedStyle(el).color
  el.remove()
  return readSrgb(v)
}
/** 계산된 값 ‘color(srgb 1 0.39 0.28 / 0.5)’ 를 읽어요. sRGB 밖의 색은 끝 값으로 눌러요. 다른 꼴이면 null */
export function readSrgb(v: string): RGB | null {
  const m = v.match(/^color\(srgb (\S+) (\S+) (\S+)(?: \/ (\S+))?\)$/)
  if (!m) return null
  // 없는 칸(none)은 0 이에요
  const [r, g, b, a] = m.slice(1).map((x = '1') => Math.min(1, Math.max(0, parseFloat(x) || 0)))
  return { r: Math.round(r * 255), g: Math.round(g * 255), b: Math.round(b * 255), a }
}
const hex2 = (n: number) => Math.round(n).toString(16).padStart(2, '0')
export const toHex = ({ r, g, b, a }: RGB) => `#${hex2(r)}${hex2(g)}${hex2(b)}${a < 1 ? hex2(a * 255) : ''}`
export const toRgb = ({ r, g, b, a }: RGB) => (a < 1 ? `rgb(${r} ${g} ${b} / ${+a.toFixed(2)})` : `rgb(${r} ${g} ${b})`)
export function toHsl({ r, g, b, a }: RGB): string {
  const R = r / 255, G = g / 255, B = b / 255
  const max = Math.max(R, G, B), min = Math.min(R, G, B), l = (max + min) / 2
  let h = 0, s = 0
  if (max !== min) {
    const d = max - min
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min)
    h = max === R ? (G - B) / d + (G < B ? 6 : 0) : max === G ? (B - R) / d + 2 : (R - G) / d + 4
    h *= 60
  }
  const body = `${Math.round(h)} ${Math.round(s * 100)}% ${Math.round(l * 100)}%`
  return a < 1 ? `hsl(${body} / ${+a.toFixed(2)})` : `hsl(${body})`
}
const lin = (c: number) => { c /= 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4 }
export function toOklch({ r, g, b, a }: RGB): string {
  const [R, G, B] = [lin(r), lin(g), lin(b)]
  const l = Math.cbrt(0.4122214708 * R + 0.5363325363 * G + 0.0514459929 * B)
  const m = Math.cbrt(0.2119034982 * R + 0.6806995451 * G + 0.1073969566 * B)
  const s = Math.cbrt(0.0883024619 * R + 0.2817188376 * G + 0.6299787005 * B)
  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s
  const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s
  const Bb = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s
  const C = Math.hypot(A, Bb)
  let H = (Math.atan2(Bb, A) * 180) / Math.PI
  if (H < 0) H += 360
  const body = `${(L * 100).toFixed(1)}% ${C.toFixed(3)} ${C < 0.0005 ? 0 : H.toFixed(1)}`
  return a < 1 ? `oklch(${body} / ${+a.toFixed(2)})` : `oklch(${body})`
}
export const WHITE: RGB = { r: 255, g: 255, b: 255, a: 1 }
/** 비치는 색 c 를 바탕 b 위에 놓았을 때 보이는 색 */
export function over(c: RGB, b: RGB): RGB {
  const mix = (x: number, y: number) => x * c.a + y * (1 - c.a)
  return { r: mix(c.r, b.r), g: mix(c.g, b.g), b: mix(c.b, b.b), a: 1 }
}
/** WCAG 2 의 밝기 차이 (1 ~ 21). 바탕이 비치면 흰 바탕에 먼저 섞고, 글자도 비치면 그 바탕에 섞은 색으로 견줘요 */
export function contrast(fg: RGB, bg: RGB): number {
  const Y = (c: RGB) => 0.2126 * lin(c.r) + 0.7152 * lin(c.g) + 0.0722 * lin(c.b)
  const base = over(bg, WHITE)
  const [a, b] = [Y(over(fg, base)), Y(base)]
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)
}

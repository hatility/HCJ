// 링크 미리보기(OG) 그림 찍기: npm run og [-- 주소에 든 글자…] — 개발 서버(5185)가 켜져 있어야 해요.
//  주소마다 src/og 의 그림(1200 × 630)을 그려 public/og/ 에 둬요. 글자를 적으면 그 글자가 든 주소만, --new 면 아직 없는 그림만 찍어요.
//  카카오톡은 webp 를 못 읽는 판이 있어서 PNG 로 둬요. 대신 색을 256개로 줄여 담아 한 장이 15KB 안팎이에요
import { chromium } from 'playwright-core'
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'
import { crc32, deflateSync, inflateSync } from 'node:zlib'

const OUT = fileURLToPath(new URL('../public/', import.meta.url))
const BASE = process.env.BASE || 'http://localhost:5185/'
const words = process.argv.slice(2).filter((a) => a !== '--new'), NEW = process.argv.includes('--new')

/** PNG 를 풀어 [폭, 높이, 점마다 0xRRGGBB] 로. 크롬이 주는 꼴(8비트 RGB · RGBA, 줄 건너뛰기 없음)만 다뤄요 */
function decode(png) {
  const w = png.readUInt32BE(16), h = png.readUInt32BE(20), n = png[25] === 6 ? 4 : 3, idat = []
  for (let i = 8; i < png.length;) { const len = png.readUInt32BE(i); if (png.toString('latin1', i + 4, i + 8) === 'IDAT') idat.push(png.subarray(i + 8, i + 8 + len)); i += len + 12 }
  const raw = inflateSync(Buffer.concat(idat)), row = w * n, a = new Uint8Array(row * h), px = new Uint32Array(w * h)
  for (let y = 0; y < h; y++) {
    const f = raw[y * (row + 1)]
    for (let x = 0; x < row; x++) {
      const at = y * row + x, l = x < n ? 0 : a[at - n], u = y ? a[at - row] : 0, c = x < n || !y ? 0 : a[at - row - n]
      let add = 0
      if (f === 1) add = l
      else if (f === 2) add = u
      else if (f === 3) add = (l + u) >> 1
      else if (f === 4) { const p = l + u - c, pl = Math.abs(p - l), pu = Math.abs(p - u), pc = Math.abs(p - c); add = pl <= pu && pl <= pc ? l : pu <= pc ? u : c }
      a[at] = raw[y * (row + 1) + 1 + x] + add
    }
  }
  for (let i = 0, j = 0; i < px.length; i++, j += n) px[i] = (a[j] << 16) | (a[j + 1] << 8) | a[j + 2]
  return [w, h, px]
}
const chunk = (type, data) => { const b = Buffer.alloc(data.length + 12); b.writeUInt32BE(data.length); b.write(type, 4, 'latin1'); data.copy(b, 8); b.writeUInt32BE(crc32(b.subarray(4, data.length + 8)), data.length + 8); return b }
/** 색을 256개로 줄인 PNG. 고르는 차례는 (남은 어긋남 × 점의 수)가 큰 색부터예요 */
function small(png) {
  const [w, h, px] = decode(png), count = new Map()
  for (const c of px) count.set(c, (count.get(c) ?? 0) + 1)
  const all = [...count.keys()], n = all.map((c) => count.get(c)), far = new Float64Array(all.length).fill(1e9), near = new Uint8Array(all.length), pal = []
  while (pal.length < 256) {
    let pick = -1, most = 0
    for (let i = 0; i < all.length; i++) if (far[i] * n[i] > most) { most = far[i] * n[i]; pick = i }
    if (pick < 0) break
    const c = all[pick], r = c >> 16, g = (c >> 8) & 255, b = c & 255
    for (let i = 0; i < all.length; i++) { const d = ((all[i] >> 16) - r) ** 2 + (((all[i] >> 8) & 255) - g) ** 2 + ((all[i] & 255) - b) ** 2; if (d < far[i]) { far[i] = d; near[i] = pal.length } }
    pal.push(c)
  }
  const at = new Map(all.map((c, i) => [c, near[i]])), raw = Buffer.alloc((w + 1) * h)
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) raw[y * (w + 1) + 1 + x] = at.get(px[y * w + x])
  const head = Buffer.alloc(13)
  head.writeUInt32BE(w); head.writeUInt32BE(h, 4); head[8] = 8; head[9] = 3
  return Buffer.concat([png.subarray(0, 8), chunk('IHDR', head), chunk('PLTE', Buffer.from(pal.flatMap((c) => [c >> 16, (c >> 8) & 255, c & 255]))), chunk('IDAT', deflateSync(raw, { level: 9 })), chunk('IEND', Buffer.alloc(0))])
}
/** 점이 그대로면 옛 파일을 둬요. Node 판이 바뀌면 같은 그림도 압축한 바이트가 달라져서, 그대로인 그림 수천 장이 바뀐 파일로 잡혀요 */
const dots = (png) => { const i = png.indexOf('IDAT'); return Buffer.concat([png.subarray(0, i - 4), inflateSync(png.subarray(i + 4, -16))]) }
const save = (file, png) => { let old; try { old = dots(readFileSync(file)) } catch { /* 없거나 깨졌으면 새로 써요 */ } if (!old?.equals(dots(png))) writeFileSync(file, png) }

// 도구로 띄운 크롬은 스크롤 막대를 숨겨요. 막대를 꾸미는 항목(::-webkit-scrollbar)이 빈 상자로 찍히지 않게 켜 둬요
const show = { ignoreDefaultArgs: ['--hide-scrollbars'] }
const browser = await chromium.launch({ channel: 'chrome', ...show }).catch(() => chromium.launch(show))
const open = async () => {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, colorScheme: 'light', locale: 'ko-KR' })
  page.on('pageerror', (e) => console.log('오류', e.message))
  await page.goto(BASE + 'src/og/index.html'); await page.waitForFunction(() => window.pages)
  return page
}
const first = await open(), all = await first.evaluate(() => window.pages)
if (!all.length) { console.error('그릴 화면 목록이 비었어요. 그림은 그대로 뒀어요'); process.exit(1) }
const todo = all.filter(([path, file]) => (!words.length || words.some((x) => path.includes(x))) && (!NEW || !existsSync(join(OUT, file))))
console.log(`그릴 그림 ${todo.length}장 (모두 ${all.length}장)`)
let bytes = 0, done = 0
const queue = [...todo]
await Promise.all([first, ...await Promise.all(Array.from({ length: Math.min(3, todo.length - 1) }, open))].map(async (page) => {
  for (let x; (x = queue.shift());) {
    const [path, file] = x
    const note = await page.evaluate((p) => window.show(p), path)
    if (note) console.log(`눈으로 보기 ${path}: ${note}`)
    const png = small(await page.screenshot())
    mkdirSync(dirname(join(OUT, file)), { recursive: true })
    save(join(OUT, file), png)
    bytes += png.length
    if (++done % 200 === 0) console.log(`${done}장`)
  }
}))
// 집 화면에 담을 때의 그림(180 × 180). 모서리는 기기가 둥글려요
if (!words.length) {
  await first.setViewportSize({ width: 180, height: 180 })
  await first.setContent('<style>body { margin: 0; background: #15181d }</style><img src="/favicon.svg" width="180" height="180">'); await first.waitForTimeout(300)
  save(join(OUT, 'apple-touch-icon.png'), small(await first.screenshot()))
  // 이름이 바뀌거나 없어진 화면의 그림은 지워요
  const keep = new Set(all.map(([, file]) => file.slice(1)))
  for (const f of readdirSync(join(OUT, 'og'), { recursive: true })) if (f.endsWith('.png') && !keep.has(join('og', f))) { rmSync(join(OUT, 'og', f)); console.log('지움', f) }
}
await browser.close()
console.log(`✓ ${done}장, ${(bytes / 1048576).toFixed(1)}MB (한 장 ${Math.round(bytes / done / 1024)}KB)`)

// MDN 링크 확인: HCJ_MDN=1 npx vitest run src/data/mdn
// 항목마다 한국어 MDN 문서가 열리는지 보고, 없으면 영어 문서가 있는지 봐요.
// 한국어가 없고 영어만 있는 경로는 mdn-en.json 에 적어서 화면이 영어 문서로 잇게 해요. 둘 다 없으면 주소가 틀린 것이라 알려 줘요.
// 경로에 자리표(#formmethod)가 있으면 그 자리표가 문서에 있는지도 봐요. 없으면 문서 맨 위로 떨어져서, 자리표가 있는 쪽으로 이어요.
// 바깥 사이트에 묻는 검사라서 평소 npm test 에서는 돌지 않아요.
import { describe, expect, it } from 'vitest'
import { writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import type { Lang } from '../types'
import { ALL, mdnPath } from './index'
import { LANGS } from './plan'

const ON = process.env.HCJ_MDN === '1'
/** 응답 번호. 문서는 열리는데 자리표가 없으면 -1 이에요 */
async function status(url: string): Promise<number> {
  const anchor = url.split('#')[1]
  for (let i = 0; i < 3; i++) {
    await new Promise((r) => setTimeout(r, 250)) // 한꺼번에 몰아 묻지 않게 요청마다 조금 쉬어요
    try {
      const res = await fetch(url, { method: anchor ? 'GET' : 'HEAD', redirect: 'follow', signal: AbortSignal.timeout(15_000), headers: { 'user-agent': 'link-check' } })
      if (res.status === 429) { await new Promise((r) => setTimeout(r, 2000 * (i + 1))); continue }
      if (res.ok && anchor && !(await res.text()).includes(`id="${anchor}"`)) return -1
      return res.status
    } catch { await new Promise((r) => setTimeout(r, 1000)) }
  }
  return 0
}

describe.skipIf(!ON)('MDN 링크', () => {
  it('한국어 문서가 없는 경로를 찾아 mdn-en.json 에 적어요', async () => {
    const paths = new Map<string, string[]>()
    for (const lang of LANGS) for (const e of ALL[lang]) { const p = mdnPath(lang as Lang, e); if (p) paths.set(p, [...(paths.get(p) ?? []), `${lang}:${e.id}`]) }
    const list = [...paths.keys()]
    const enOnly: string[] = [], broken: string[] = []
    let i = 0
    await Promise.all(Array.from({ length: 6 }, async () => {
      while (i < list.length) {
        const p = list[i++]
        const ko = await status('https://developer.mozilla.org/ko/docs/' + p)
        if (ko === 200) continue
        const en = await status('https://developer.mozilla.org/en-US/docs/' + p)
        if (en === 200) enOnly.push(p)
        else broken.push(`${p} (ko ${ko}, en ${en}) — ${paths.get(p)!.join(', ')}`)
      }
    }))
    enOnly.sort()
    writeFileSync(fileURLToPath(new URL('./mdn-en.json', import.meta.url)), JSON.stringify(enOnly, null, 2) + '\n')
    console.info(`MDN 경로 ${list.length}개 · 영어로만 있는 것 ${enOnly.length}개 · 틀린 것 ${broken.length}개`)
    for (const b of broken) console.info('  ✗ ' + b)
    expect(broken, broken.join('\n')).toEqual([])
  }, 900_000)
})

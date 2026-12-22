// 가벼운 색인과 찾는 칸, 첫 화면용 묶음을 만들어요: npm run light
// 항목의 이름 · 쉬운 설명 · 찾는 말 · 묶음 · 본문 밖의 칸을 고쳤으면 다시 돌려요 (src/data/light.test.ts 가 낡은 색인을 알려 줘요).
//  src/data/light.json  모든 항목의 가벼운 칸. 사이트가 처음에 받는 것이에요
//  src/data/words.json  모든 항목의 쉬운 설명 · 찾는 말. 첫 화면 다음에 받아요
//  src/data/seed.json   첫 화면 · 소개 화면이 그림으로 보여 주는 항목의 본문
import { createServer } from 'vite'
import { save } from './sum.mjs'

const vite = await createServer({ configFile: false, logLevel: 'error', appType: 'custom', server: { middlewareMode: true, hmr: false, ws: false }, optimizeDeps: { noDiscovery: true } })
const { makeLight, makeWords, makeSeed } = await vite.ssrLoadModule('/src/data/full.ts')
const light = makeLight(), words = makeWords(), seed = makeSeed()
// 항목마다 한 줄: 바뀐 곳이 눈에 보이게요
const lines = (o) => '{\n' + Object.entries(o).map(([l, list]) => `"${l}": [\n${list.map((e) => JSON.stringify(e)).join(',\n')}\n]`).join(',\n') + '\n}\n'
save(new URL('../src/data/light.json', import.meta.url), lines(light))
save(new URL('../src/data/words.json', import.meta.url), lines(words))
save(new URL('../src/data/seed.json', import.meta.url), lines(seed))
const kb = (o) => Math.round(JSON.stringify(o).length / 1024)
console.log(`가벼운 색인 ${Object.values(light).flat().length}개 ${kb(light)}KB · 찾는 칸 ${kb(words)}KB · 첫 화면용 ${Object.values(seed).flat().length}개 ${kb(seed)}KB`)
await vite.close()

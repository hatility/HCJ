// Sass 화면의 예시를 진짜 Sass 로 바꿔 src/data/sass-css.json 에 둬요: npm run sass (src/data/sass.ts 의 scss 를 고쳤으면 돌려요)
import { createServer } from 'vite'
import { save } from './sum.mjs'

const vite = await createServer({ configFile: false, logLevel: 'error', appType: 'custom', server: { middlewareMode: true, hmr: false, ws: false }, optimizeDeps: { noDiscovery: true } })
const { SASS_ALL } = await vite.ssrLoadModule('/src/data/sass.ts'), { build } = await vite.ssrLoadModule('/src/data/sass-build.ts')
const made = SASS_ALL.map((x) => [x.id, build(x)])
save(new URL('../src/data/sass-css.json', import.meta.url), '{\n' + made.map(([id, m]) => `${JSON.stringify(id)}: ${JSON.stringify(m)}`).join(',\n') + '\n}\n')
console.log(`Sass 예시 ${made.length}개`)
if (process.argv.includes('--show')) for (const x of SASS_ALL) {
  const m = made.find(([id]) => id === x.id)[1], css = m.css.split('\n')
  console.log(`\n── ${x.id} (${x.on})`, m.err ? `오류 ${m.err.line}줄: ${m.err.text}` : '')
  x.scss.split('\n').forEach((l, i) => console.log(String(i + 1).padStart(2), l.padEnd(44), '→', (m.made[i + 1] ?? []).join(' ')))
  css.forEach((l, i) => console.log('   ', String(i + 1).padStart(2), l.padEnd(40), '←', (m.from[i] ?? []).join(' ')))
}
await vite.close()

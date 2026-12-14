import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import { createServer, type Plugin } from 'vite'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'

// 화면 아래에 보여 줄 버전은 package.json 에서 가져와요 (한 곳만 고치면 되게)
const { version } = JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf8'))

// 사이트 CSS 는 읽기 쉬운 px 로 적고, 빌드할 때 rem(화면 폭 조건은 em)으로 바꿔요.
// 그래야 브라우저의 글꼴 크기 설정을 키운 사람에게 글자만이 아니라 화면이 통째로 같이 커져요. 4px 이하(선 · 그림자)는 그대로예요
const REM = 16
const pxToRem = {
  postcssPlugin: 'px-to-rem',
  Declaration(d: { value: string }) {
    const v = d.value.replace(/(?<![\w.-])(-?[\d.]+)px\b/g, (all, n) => (Math.abs(n) > 4 ? +n / REM + 'rem' : all))
    if (v !== d.value) d.value = v
  },
  AtRule: { media(r: { params: string }) { r.params = r.params.replace(/([\d.]+)px/g, (_, n) => +n / REM + 'em') } },
}

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`)
/**
 * 주소마다 HTML 한 장을 만들어요(1,500장쯤). 내용은 모두 index.html 과 같고 이름표만 그 화면 것이에요.
 * 카카오톡 · 디스코드 · 검색 로봇은 스크립트를 돌리지 않아서, HTML 에 적혀 있어야 그 화면의 제목과 그림을 보여 줘요.
 * 그림 주소의 앞부분(https://…)은 nginx 가 접속한 주소로 채워요 (deploy/nginx.conf)
 */
const pages = (): Plugin => {
  let out = ''
  return {
    name: 'pages',
    apply: 'build',
    configResolved(c) { out = resolve(c.root, c.build.outDir) },
    async closeBundle() {
      const vite = await createServer({ configFile: false, logLevel: 'error', appType: 'custom', server: { middlewareMode: true, hmr: false, ws: false }, optimizeDeps: { noDiscovery: true } })
      const { PAGES, fileOf, metaOf, ogOf, parse, tabTitle } = (await vite.ssrLoadModule('/src/lib/pages.ts')) as typeof import('./src/lib/pages')
      await vite.close()
      const html = readFileSync(resolve(out, 'index.html'), 'utf8')
      for (const path of PAGES) {
        const r = parse(path), { title, desc } = metaOf(r), file = resolve(out, fileOf(path) + '.html')
        const tags = [
          `<title>${esc(tabTitle(r))}</title>`,
          `<meta name="description" content="${esc(desc)}" />`,
          ...(r.page === 'mine' || r.page === 'check' ? ['<meta name="robots" content="noindex" />'] : []),
          ...Object.entries({ type: 'website', site_name: 'HCJ', locale: 'ko_KR', title, description: desc, url: path, image: `${ogOf(path)}?v=${version}`, 'image:width': '1200', 'image:height': '630' })
            .map(([k, v]) => `<meta property="og:${k}" content="${esc(v)}" />`),
          '<meta name="twitter:card" content="summary_large_image" />',
        ].join('\n    ')
        mkdirSync(dirname(file), { recursive: true })
        writeFileSync(file, html.replace(/<!-- meta -->[^]*<!-- \/meta -->/, () => tags))
      }
    },
  }
}

export default defineConfig({
  plugins: [react(), pages()],
  css: { postcss: { plugins: [pxToRem] } },
  // 실행 창은 출처가 없는 갇힌 창이라, 연습 파일(/ex/)을 fetch 로 읽으려면 CORS 를 열어 둬야 해요
  server: { port: 5185, cors: true },
  preview: { port: 5186 },
  define: { __APP_VERSION__: JSON.stringify(version) },
  // 검사가 찍는 안내(몇 개 썼는지 등)를 늘 보여 줘요
  test: { silent: false },
  build: {
    // 사전 글(세 언어)과 코드 편집기가 한 번에 실려서 첫 묶음이 커요. 경고 기준만 맞춰요
    chunkSizeWarningLimit: 3600,
    rollupOptions: { output: { manualChunks: (id) => (/node_modules\/(@codemirror|@lezer|style-mod|w3c-keyname|crelt)/.test(id) ? 'editor' : /node_modules\/(react|react-dom|scheduler)\//.test(id) ? 'react' : undefined) } },
  },
})

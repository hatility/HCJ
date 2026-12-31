// 배포 묶음 만들기: npm run release → ../release/v<버전>/ (= 'HCJ (HYBS)/배포/v<버전>/')
// 묶음에는 빌드된 web/ 과 nginx 설정, 이미지 하나짜리 Dockerfile · docker-compose 가 들어가요.
// 서버에서는 그 폴더에서 docker compose up -d --build 만 하면 돼요.
import { execSync } from 'node:child_process'
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'

const { version } = JSON.parse(readFileSync('package.json', 'utf8'))
const out = `../release/v${version}`
if (existsSync(out) && !process.argv.includes('--force')) {
  console.error(`${out} 가 이미 있어요. 다시 만들려면 npm run release -- --force`)
  process.exit(1)
}
const m = readFileSync('CHANGELOG.md', 'utf8').match(new RegExp(`^## \\[${version.replace(/\./g, '\\.')}\\][^\\n]*\\n([\\s\\S]*?)(?=^## \\[|$(?![\\s\\S]))`, 'm'))
if (!m?.[1].trim()) { console.error(`CHANGELOG.md 에 [${version}] 이 없거나 비었어요. 바뀐 것을 적고 다시 돌려 주세요`); process.exit(1) }
execSync('npm test && npm run build && npm run vnu', { stdio: 'inherit' })
rmSync(out, { recursive: true, force: true })
mkdirSync(out, { recursive: true })
cpSync('dist', `${out}/web`, { recursive: true })
cpSync('deploy/nginx.conf', `${out}/nginx.conf`)
writeFileSync(`${out}/Dockerfile`, `FROM nginx:1.27-alpine\nCOPY nginx.conf /etc/nginx/conf.d/default.conf\nCOPY web /usr/share/nginx/html\nEXPOSE 80\nHEALTHCHECK --interval=30s --timeout=3s CMD wget -qO- http://127.0.0.1/ >/dev/null || exit 1\n`)
writeFileSync(`${out}/docker-compose.yml`, `# HCJ v${version}: docker compose up -d --build → http://서버주소:8085\nname: hcj\nservices:\n  web:\n    build: .\n    image: hcj:${version}\n    ports:\n      - "\${PORT:-8085}:80"\n    restart: unless-stopped\n`)
writeFileSync(`${out}/CHANGES.md`, `# HCJ v${version}\n\n${m[1].trim()}\n`)
console.log(`✓ ${out} 를 만들었어요`)

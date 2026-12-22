// 시험에서는 본문을 처음부터 다 채워 둬요. 시험은 ALL · byId 의 본문 칸(pro · tips · code …)을 바로 읽거든요 (vite.config.ts 의 test.setupFiles)
import { LANGS } from './plan'
import { fill } from './index'
import { FULL } from './full'

for (const lang of LANGS) fill(lang, FULL[lang])

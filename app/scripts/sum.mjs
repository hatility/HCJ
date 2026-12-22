import { renameSync, writeFileSync } from 'node:fs'

/** 만든 자료 쓰기. 다 쓴 뒤에 이름을 바꿔서, 그 사이에 읽는 쪽이 반쯤 쓴 파일을 보지 않아요 */
export const save = (url, text) => { const tmp = new URL(`${url}.${process.pid}`); writeFileSync(tmp, text); renameSync(tmp, url) }
/** 예시 코드 전체의 짧은 도장: 그림 자료(src/data/js/pics/)가 지금 예시로 만든 것인지 알아봐요 */
export const sumOf = (entries) => { let h = 5381; for (const e of entries) for (const c of [e.id, e.code, e.html, e.css, e.bad, e.act, e.w].join('\n')) h = (h * 33 + c.codePointAt(0)) >>> 0; return h.toString(36) }

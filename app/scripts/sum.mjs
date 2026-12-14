/** 예시 코드 전체의 짧은 도장: 그림 자료(pics.json)가 지금 예시로 만든 것인지 알아봐요 */
export const sumOf = (entries) => { let h = 5381; for (const e of entries) for (const c of `${e.id}${e.code}`) h = (h * 33 + c.codePointAt(0)) >>> 0; return h.toString(36) }

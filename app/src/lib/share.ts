// 작업대의 코드를 주소에 담아 나눠요. 서버에 올리지 않고 주소 글자 안에 코드가 통째로 들어가요.
// 'z…' 는 눌러 담은 것(deflate), 'j…' 는 그대로 담은 것이에요.
import type { Src } from '../types'

const toB64 = (bytes: Uint8Array) => { let bin = ''; for (const b of bytes) bin += String.fromCharCode(b); return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '') }
const fromB64 = (s: string) => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0))
/** max 를 넘으면 읽다가 멈춰요 (아주 작은 링크가 엄청 크게 풀리는 것을 막아요) */
async function pipe(bytes: Uint8Array, stream: CompressionStream | DecompressionStream, max = Infinity): Promise<Uint8Array> {
  const reader = new Blob([bytes as BlobPart]).stream().pipeThrough(stream).getReader()
  const parts: Uint8Array[] = []
  let n = 0
  for (;;) {
    const { done, value } = await reader.read()
    if (done) break
    n += value.length
    if (n > max) { void reader.cancel(); throw new Error('too big') }
    parts.push(value)
  }
  const out = new Uint8Array(n)
  let at = 0
  for (const p of parts) { out.set(p, at); at += p.length }
  return out
}
/** 링크로 받는 코드의 한도: 글자 20만 자, 풀어서 1MB */
const MAX_LINK = 200_000, MAX_SRC = 1_000_000

export async function encodeSrc(src: Src): Promise<string> {
  const bytes = new TextEncoder().encode(JSON.stringify({ h: src.html ?? '', c: src.css ?? '', j: src.js ?? '', ...(src.module ? { m: 1 } : {}) }))
  try { if ('CompressionStream' in window) return 'z' + toB64(await pipe(bytes, new CompressionStream('deflate-raw'))) } catch { /* 누르기를 못 하면 그대로 담아요 */ }
  return 'j' + toB64(bytes)
}
/** 주소에 담긴 코드를 풀어요. 꼴이 맞지 않으면 null */
export async function decodeSrc(text: string): Promise<Src | null> {
  try {
    if (text.length > MAX_LINK) return null
    const body = fromB64(text.slice(1))
    const bytes = text[0] === 'z' ? await pipe(body, new DecompressionStream('deflate-raw'), MAX_SRC) : body
    const o = JSON.parse(new TextDecoder().decode(bytes))
    if (!o || typeof o !== 'object') return null
    return { html: String(o.h ?? ''), css: String(o.c ?? ''), js: String(o.j ?? ''), ...(o.m ? { module: true } : {}) }
  } catch { return null }
}

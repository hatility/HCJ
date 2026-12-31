// 끝나지 않는 코드 막기: JS 의 반복문 몸통과 함수 몸통 맨 앞에 __hcj.lp() 를 끼워요.
// 실행 창(run.html)의 lp() 가 같은 흐름이 1.5초 넘게 돌면 오류를 던져 멈춰요.
// 줄 수는 그대로라서 오류가 난 줄 번호가 어긋나지 않아요.
import { parser } from '@lezer/javascript'

const LOOPS = new Set(['ForStatement', 'WhileStatement', 'DoStatement'])
/** 몸통이 맨 끝에 있는 함수들. Property 는 { 이름() { … } } 꼴의 메서드예요 */
const FUNCS = new Set(['FunctionDeclaration', 'FunctionExpression', 'MethodDeclaration', 'Property', 'ArrowFunction'])
const CALL = '__hcj.lp();'
/**
 * 끼운 글을 도로 빼는 식. 실행 창이 함수의 원문(fn.toString)이나 오류 글에 인용된 코드를 보여 줄 때 써요.
 * 그래서 끼우는 글은 저마다 사용자의 코드와 헷갈리지 않는 꼴이에요 (한쪽을 고치면 다른 쪽도 고쳐요)
 */
export const UNGUARD = /\{;__hcj\.lp\(\);|;?__hcj\.lp\(\);|\(__hcj\.lp\(\),\(|\)\/\*__hcj\*\/\)|\/\*__hcj\*\/\}/g

export function guard(code: string): string {
  try {
    const ins: [at: number, text: string][] = []
    let broken = false
    parser.parse(code).iterate({
      enter(ref) {
        if (ref.type.isError) { broken = true; return false }
        const name = ref.name, loop = LOOPS.has(name)
        if (!loop && !FUNCS.has(name)) return
        // do { 몸통 } while (조건) 은 do 다음이, 나머지는 마지막 자식이 몸통이에요
        let body = name === 'DoStatement' ? ref.node.firstChild?.nextSibling : ref.node.lastChild
        while (body && /Comment$/.test(body.name)) body = body.nextSibling
        if (!body) return
        if (body.name === 'Block') {
          let at = body.from + 1, semi = ''
          // 'use strict' 같은 지시문은 함수의 맨 앞에 있어야 해서 그 뒤에 끼워요
          if (!loop) for (let s = body.firstChild?.nextSibling; s; s = s.nextSibling) {
            if (/Comment$/.test(s.name)) continue
            if (s.name !== 'ExpressionStatement' || s.firstChild?.name !== 'String') break
            at = s.to; semi = ';'
          }
          ins.push([at, semi + CALL])
        } else if (loop) ins.push([body.from, '{;' + CALL], [body.to, '/*__hcj*/}'])
        else if (name === 'ArrowFunction') ins.push([body.from, '(__hcj.lp(),('], [body.to, ')/*__hcj*/)'])
      },
    })
    // 문법이 틀린 코드는 건드리지 않아요. 브라우저가 내는 오류를 그대로 보여 줘요
    if (broken) return code
    // 자리가 같으면 나중에 찾은 것(안쪽)을 먼저 닫아요
    let out = '', at = 0
    for (const [i, text] of ins.reverse().sort((a, b) => a[0] - b[0])) { out += code.slice(at, i) + text; at = i }
    return out + code.slice(at)
  } catch { return code }
}

/** 태그 이름 뒤부터 > 앞까지. 브라우저처럼 = 바로 뒤의 따옴표만 값을 감싸요: lang=ko"> 처럼 하나를 빠뜨려도 태그의 끝을 맞게 찾아요 */
export const ATTRS = /(?:=\s*(?:"[^"]*(?:"|$)|'[^']*(?:'|$))|=(?!\s*["'])|[^=>])*/.source
/**
 * HTML 에서 한 덩어리로 볼 것: 주석, 글자만 담는 태그와 그 속, 태그 하나. 주석 · textarea · 속성 값에 글로 적은 태그에 속지 않게 해요.
 * 닫히지 않은 태그는 글 끝까지 한 덩어리예요: <a<a<a… 가 길게 이어져도 글 길이의 제곱만큼 헤매지 않아요
 */
const CHUNK = new RegExp(`<!--(?:-?>|[^]*?(?:--!?>|$))|<(script|style|textarea|title|noscript|iframe|xmp)(?=[\\s/>])(${ATTRS})>([^]*?)(?=</\\1[\\s/>]|$)|</?[a-z]${ATTRS}(?:>|$)`, 'gi')
/** JS 가 아닌 script (application/json 같은 자료) */
const DATA = /(?:^|\s)type\s*=\s*["']?(?!["'\s]|module\b|(?:text|application)\/(?:x-)?(?:java|ecma)script\b)/i

/** HTML 칸에 적은 <script> 속에도 지킴이를 끼워요 */
export const guardHtml = (html: string) => html.replace(CHUNK, (all: string, tag?: string, attrs?: string, body?: string) =>
  body && /^script$/i.test(tag!) && !DATA.test(attrs!) ? all.slice(0, -body.length) + guard(body) : all)

/** 태그의 자리를 찾을 때 볼 글: 주석, 글자만 담는 태그의 속, 속성 값에 글로 적은 < 와 > 를 같은 길이의 빈칸으로 지운 것 */
export const tagsOnly = (html: string) => html.replace(CHUNK, (all: string, tag?: string) => (tag || all[1] === '!' ? ' '.repeat(all.length) : `<${all.slice(1, -1).replace(/[<>]/g, ' ')}>`))

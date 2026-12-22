// 코드 편집기(CodeMirror)는 묶음이 커서 처음부터 싣지 않아요. 편집기가 화면에 나올 때 따로 받고, 오는 동안에는 같은 코드를 글로 보여 줘요.
import { type ComponentType, useEffect, useRef, useState } from 'react'
import type { CodeProps } from './Code'
import { cx } from './bits'

let Editor: ComponentType<CodeProps> | null = null
const get = () => import('./Code').then((m) => { Editor = m.Code })
/** 편집기를 미리 받아 둬요 (첫 화면이 그려진 뒤 한가할 때) */
export const warmEditor = () => { void get().catch(() => { /* 다음에 쓸 때 다시 받아요 */ }) }

export function Code(p: CodeProps) {
  const [at, set] = useState<'wait' | 'on' | 'off'>(Editor ? 'on' : 'wait')
  const box = useRef<HTMLTextAreaElement>(null), { jump } = p
  useEffect(() => { let live = true; if (Editor) set('on'); else get().then(() => live && set('on'), () => live && set('off')); return () => { live = false } }, [])
  // 글 상자에서도 오류의 '몇 번째 줄' 을 누르면 그 줄로 가요
  useEffect(() => { const el = box.current; if (el && jump) { const at = el.value.split('\n').slice(0, jump.line - 1).join('\n').length + (jump.line > 1 ? 1 : 0); el.focus(); el.setSelectionRange(at, at) } }, [jump])
  if (at === 'on' && Editor) return <Editor {...p} />
  if (at === 'wait') return <div className={cx('code', 'code-wait', p.className)} aria-busy="true"><pre>{p.value}</pre></div>
  // 묶음을 못 받으면(끊긴 인터넷 · 새 판이 올라간 뒤) 글 상자로 대신해요. 코드를 보고 고쳐서 실행할 수 있고, 다음 화면에서 다시 받아 봐요
  return <div className={cx('code', 'code-wait', p.className)}><textarea ref={box} value={p.value} readOnly={p.readOnly || !p.onChange} onChange={(e) => p.onChange?.(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) { e.preventDefault(); p.onRun?.() } }} aria-label={p.label} rows={p.value.split('\n').length + 1} spellCheck={false} /></div>
}

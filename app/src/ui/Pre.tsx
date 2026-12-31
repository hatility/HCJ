// 보기만 하는 코드. 편집기와 같은 색으로 칠해요.
import { Fragment, useMemo } from 'react'
import type { Lang } from '../types'
import { tokens, type Tok } from '../lib/highlight'
import { CopyBtn, cx, koSpace } from './bits'

/** 줄을 바꿔야 하면 점 앞이나 여는 괄호 뒤에서 바꿔요: document⏎.querySelector(⏎'#title') */
export const paint = (toks: Tok[]) => toks.map((t, i) => <Fragment key={i}>{t.text === '.' && <wbr />}{t.cls ? <span className={t.cls}>{koSpace(t.text)}</span> : koSpace(t.text)}{t.text === '(' && toks[i + 1]?.text !== ')' && <wbr />}</Fragment>)

export function Pre({ code, lang, className, copy, label }: { code: string; lang: Lang; className?: string; copy?: boolean; label?: string }) {
  const toks = useMemo(() => tokens(code, lang), [code, lang])
  return (
    <div className={cx('pre-wrap', className)}>
      {/* 넘치면 옆으로 미는 칸이라 키보드로도 밀 수 있게 초점을 받아요 */}
      <pre className="pre" role="group" tabIndex={0} aria-label={label ?? '코드'}><code>{paint(toks)}</code></pre>
      {copy && <CopyBtn text={code} label="코드 복사" />}
    </div>
  )
}
/** 한 줄짜리 코드 조각 */
export function Inline({ code, lang }: { code: string; lang: Lang }) {
  const toks = useMemo(() => tokens(code, lang), [code, lang])
  return <code className="inline">{paint(toks)}</code>
}

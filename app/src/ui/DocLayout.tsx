// 항목 화면의 틀: 왼쪽 목록(따로 굴러가요) + 본문(페이지와 함께 굴러가요). 태블릿 · 휴대폰에서는 본문만 보여 줘요.
import type { ReactNode } from 'react'
import type { AnyEntry } from '../types'
import { hasBody } from '../data'
import { Loading, useMedia } from './bits'

export function DocLayout({ e, index, main, label }: {
  /** 연 항목. 본문이 올 때까지 목록만 보여 줘요 (Sass 는 기다릴 본문이 없어요) */
  e?: AnyEntry
  index: ReactNode
  main: ReactNode
  /** 목차의 이름 (화면 낭독기) */
  label: string
}) {
  const narrow = useMedia('(max-width: 1023px)')
  // 본문은 늘 같은 자리(둘째)에 둬요. 태블릿을 돌리거나 인쇄해서 폭이 바뀌어도 본문을 새로 그리지 않아서, 고치던 예시가 남아요
  return (
    <div className="doc">
      {!narrow && <nav className="index" aria-label={label} aria-description="위아래 화살표로 줄을 옮겨 다녀요">{index}</nav>}
      <div className="doc-main" id="doc" tabIndex={-1}>{!e || hasBody(e) ? main : <Loading />}</div>
    </div>
  )
}

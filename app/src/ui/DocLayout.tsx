// 항목 화면의 틀: 왼쪽 목록(따로 굴러가요) + 본문(페이지와 함께 굴러가요). 태블릿 · 휴대폰에서는 본문만 보여 줘요.
import { useEffect, type ReactNode } from 'react'
import { useMedia } from './bits'

export function DocLayout({ index, main, open, label }: {
  index: ReactNode
  main: ReactNode
  /** 연 항목의 id */
  open: string
  /** 목차의 이름 (화면 낭독기) */
  label: string
}) {
  const narrow = useMedia('(max-width: 1023px)')
  // 다른 항목을 열 때만 본문 맨 위부터 보여 줘요 (고치는 도중에는 그대로).
  // { } 로 감싸요: 요즘 크롬의 scrollTo 는 프로미스를 돌려줘서, 그대로 돌려주면 리액트가 뒷정리 함수로 알고 불러요
  useEffect(() => { window.scrollTo({ top: 0 }) }, [open])
  // 본문은 늘 같은 자리(둘째)에 둬요. 태블릿을 돌리거나 인쇄해서 폭이 바뀌어도 본문을 새로 그리지 않아서, 고치던 예시가 남아요
  return (
    <div className="doc">
      {!narrow && <nav className="index" aria-label={label} aria-description="위아래 화살표로 줄을 옮겨 다녀요">{index}</nav>}
      <div className="doc-main" id="doc" tabIndex={-1}>{main}</div>
    </div>
  )
}

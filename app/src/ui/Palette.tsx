// 찾기 창 (⌘K): 세 언어를 한꺼번에 찾아요. 위아래 화살표로 고르고 Enter 로 열어요.
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { CornerDownLeft, Search, X } from 'lucide-react'
import type { AnyEntry, Lang } from '../types'
import { dataVersion, entryHref, load, resolve } from '../data'
import { LANG_NAME } from '../data/plan'
import { findSass, sassHref } from '../data/sass'
import { search } from '../lib/search'
import { usePrefs } from '../lib/store'
import { go } from '../lib/route'
import { ACTS, again, blink, boxes, bug, comic, gravity, matrix, naked, petals, plane, rain, rainbow, roll, snow, torch } from '../eggs'
import { cx, Lines, nameText, say } from './bits'

/** stay: 골라도 창을 닫지 않아요 */
interface Item { lang?: Lang; entry?: AnyEntry; href: string; title: string; sub: string; run?: () => void; near?: string; stay?: boolean }
const keyOf = (it?: Item) => (it ? it.href + it.title : '')
const QUICK: Item[] = [
  { href: '/html/learn', title: 'HTML 처음 배우기', sub: '열다섯 단계로 페이지의 뼈대를 세워요' },
  { href: '/js/level', title: 'JS 수준 알아보기', sub: '몇 문제로 내가 어디쯤인지 알아봐요' },
  { href: '/play', title: '작업대', sub: 'HTML · CSS · JS 를 직접 써서 돌려 봐요' },
]

/** 숨겨 둔 것: 꼭 이 말로 찾을 때만 맨 아래에 나와요 (eggs.ts). '비밀' 이라고 적으면 모두 나와요 */
const ALL_EGGS = /^(비밀|이스터 ?에그|easter ?eggs?|secret)$/i
const EGGS: [RegExp, Item][] = [
  [/^(눈|snow)$/i, { href: '', run: snow, title: '눈', sub: '눈으로 배우는 사전이라서요' }],
  [/^(비|rain)$/i, { href: '', run: rain, title: '비', sub: '눈과 같은 코드인데 빠르게만 내려요' }],
  [/^(꽃잎|벚꽃|petals?)$/i, { href: '', run: petals, title: '꽃잎', sub: '눈과 같은 코드인데 글자와 색만 달라요' }],
  [/^(비행기|여행|plane)$/i, { href: '', run: plane, title: '비행기', sub: '제주까지 날려 보내요' }],
  [/^(버그|벌레|bug)$/i, { href: '', run: bug, title: '버그', sub: '화면을 기어가는 벌레를 눌러서 잡아요' }],
  [/^(재귀|recursion)$/i, { href: '', run: again, stay: true, title: '재귀', sub: '혹시 ‘재귀’ 를 찾으셨나요?' }],
  [/^css ?(끄기|벗기|off)$/i, { href: '', run: naked, title: 'CSS 끄기', sub: '뼈대(HTML)만 남겨 봐요' }],
  [/^(상자|상자 ?보기|x-?ray)$/i, { href: '', run: boxes, title: '상자 보기', sub: '화면의 모든 것은 상자예요. 테두리를 그려 봐요' }],
  [/^(중력|gravity)$/i, { href: '', run: gravity, title: '중력', sub: '화면의 조각들이 아래로 떨어져요' }],
  [/^(한 ?바퀴|(do a )?barrel ?roll)$/i, { href: '', run: roll, title: '한 바퀴', sub: '화면이 통째로 돌아요' }],
  [/^(무지개|rainbow)$/i, { href: '', run: rainbow, title: '무지개', sub: '색이 한 바퀴 돌아요' }],
  [/^(손전등|flashlight|torch)$/i, { href: '', run: torch, title: '손전등', sub: '어두운 화면에서 마우스 둘레만 보여요' }],
  [/^(코드 ?비|매트릭스|matrix)$/i, { href: '', run: matrix, title: '코드 비', sub: '0 과 1 이 내려요' }],
  [/^comic ?sans$/i, { href: '', run: comic, title: 'Comic Sans', sub: '글꼴 하나로 사이트가 달라져요' }],
  [/^<?blink>?$/i, { href: '', run: blink, title: '<blink>', sub: '2013년에 사라진 태그예요. 딱 한 번만 깜빡여 볼게요' }],
  [/^42$/, { href: '', run: () => say('답은 42 예요. 질문이 무엇이었는지는 아직 아무도 몰라요.'), title: '42', sub: '삶과 우주와 모든 것의 답' }],
  [/^sudo( .*)?$/i, { href: '', run: () => say('권한은 필요 없어요. 가입도 없는 사전이라 처음부터 다 열려 있어요.'), title: 'sudo', sub: '관리자 권한으로 찾기' }],
  [/^hello,? ?world!?$/i, { href: '/js/w/console-log', title: 'Hello, World!', sub: '모든 코딩의 첫 줄이에요. console.log 로 찍어 봐요' }],
]

export function Palette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [q, setQ] = useState('')
  const [on, setOn] = useState('') // 고른 줄. 번호로 기억하면, 글이 더 와서 목록이 바뀔 때 다른 항목으로 옮겨 가요
  const input = useRef<HTMLInputElement>(null)
  const list = useRef<HTMLUListElement>(null)
  const back = useRef<Element | null>(null)
  const seen = usePrefs((p) => p.recent)

  const ver = dataVersion()
  const items: Item[] = useMemo(() => {
    if (!q.trim()) {
      const recent = seen.map((ref) => resolve(ref, 'html')).filter(Boolean).slice(0, 6)
      return [...recent.map((h) => ({ lang: h!.lang, entry: h!.entry, href: entryHref(h!.lang, h!.entry.id), title: h!.entry.name, sub: h!.entry.ko })), ...QUICK]
    }
    const dict: Item[] = search(q, { limit: 40 }).map((h) => ({ lang: h.lang, entry: h.entry, href: entryHref(h.lang, h.entry.id), title: h.entry.name, sub: h.entry.ko, near: h.near }))
    // Sass 는 사전 항목이 아니라 따로 찾아요. 사전에서 비슷한 말로만 찾았으면 Sass 를 먼저 보여 줘요
    const { top, rest } = findSass(q), sass = (list: typeof top): Item[] => list.map((x) => ({ lang: 'css', href: sassHref(x.id), title: x.name, sub: `${x.ko} · Sass` }))
    const found = [...sass(top), ...(dict[0]?.near ? [...sass(rest), ...dict] : [...dict, ...sass(rest)])]
    // '비밀' 이라고 적으면 숨겨 둔 것이 먼저 모두 나와요. 그 밖에는 꼭 맞는 것 하나만 맨 아래에 나와요
    if (ALL_EGGS.test(q.trim())) return [...EGGS.map(([, it]) => it), { href: '/css/w/letter-spacing', title: '제목 눌러 보기', sub: `항목의 제목을 누르면 그 뜻대로 움직여요. ${ACTS.length}개가 숨어 있어요` }, ...found]
    return [...found, ...EGGS.flatMap(([re, it]) => (re.test(q.trim()) ? it : []))]
    // ver: 창을 열어 둔 채 본문이 더 오면 자세한 설명 속의 말까지 다시 찾아요
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q, seen, ver])
  const at = Math.max(0, items.findIndex((it) => keyOf(it) === on)), setAt = (i: number) => setOn(keyOf(items[i]))

  // 열 때 있던 초점을 먼저 적어 두고 찾기 칸으로 옮겨요 (autoFocus 는 이보다 먼저 옮겨서, 닫을 때 돌아갈 곳을 잃어요). 초점이 오갈 때 보던 자리는 그대로 둬요
  useLayoutEffect(() => {
    if (!open) return
    back.current = document.activeElement
    input.current?.focus({ preventScroll: true })
    setQ(''); setOn('')
    // 찾는 말이 오면 색인을 미리 만들어 둬요. 느린 휴대폰에서는 0.5초쯤 걸려서, 첫 글자를 칠 때 만들면 그 글자가 늦게 보여요
    void load('words').catch(() => { /* 이름으로는 찾을 수 있어요 */ }).then(() => setTimeout(() => search('a'), 100))
    return () => { (back.current as HTMLElement | null)?.focus?.({ preventScroll: true }) }
  }, [open])
  useEffect(() => { list.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' }) }, [at])
  if (!open) return null

  const pick = (it: Item) => { if (!it.stay) onClose(); if (it.run) it.run(); else go(it.href) }
  const onKey = (e: React.KeyboardEvent) => {
    if (e.nativeEvent.isComposing || e.keyCode === 229) return // 한글을 조합하는 중의 Enter · 방향키는 글자를 끝내는 키예요
    if (e.key === 'ArrowDown') { e.preventDefault(); setAt(Math.min(items.length - 1, at + 1)) }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setAt(Math.max(0, at - 1)) }
    else if (e.key === 'Enter' && items[at]) { e.preventDefault(); pick(items[at]) }
    else if (e.key === 'Escape') { e.preventDefault(); onClose() }
    else if (e.key === 'Tab') e.preventDefault()
  }
  // 창 안을 눌러도 초점은 찾기 칸에 남아요. 밖으로 나가면 Esc 와 방향키가 안 먹어요
  return (
    <div className="pal-back" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose() }}>
      <div className="pal" role="dialog" aria-modal="true" aria-label="사전에서 찾기" onKeyDown={onKey} onMouseDown={(e) => { if (e.target !== input.current) e.preventDefault() }}>
        <div className="pal-in">
          <Search size={18} aria-hidden />
          <input ref={input} value={q} onChange={(e) => { setQ(e.target.value); setOn('') }} placeholder="낱말, 하고 싶은 일, 오류 글" aria-label="찾을 말"
            role="combobox" aria-expanded={!!items.length} aria-controls={items.length ? 'pal-list' : undefined} aria-activedescendant={items[at] ? `pal-${at}` : undefined} autoComplete="off" spellCheck={false} />
          <button type="button" className="icon-btn sm" onClick={onClose} aria-label="닫기"><X size={18} aria-hidden /></button>
        </div>
        {/* 화면 낭독기에는 이 칸이 알려요. 처음부터 있어야 글이 바뀔 때 읽어요 */}
        <p className="sr" role="status">{!q.trim() ? '' : !items.length ? '찾는 것이 없어요' : items[0].near ? `비슷한 말로 찾았어요: ${items[0].near}` : ''}</p>
        {!items.length && <p className="pal-none"><Lines text="찾는 것이 없어요. ‘가운데’, ‘둥글게’, ‘저장’처럼 하고 싶은 일로 찾아보세요." /></p>}
        <ul ref={list} id="pal-list" className="pal-list" role="listbox" aria-label={q ? '찾은 것' : '바로 가기'} hidden={!items.length}>
          {!q.trim() && <li className="pal-h" role="presentation">{seen.length ? '최근에 본 것과 바로 가기' : '바로 가기'}</li>}
          {!!q.trim() && items[0]?.near && <li className="pal-h" role="presentation">비슷한 말로 찾았어요: {items[0].near}</li>}
          {items.map((it, i) => (
            <li key={it.href + i} id={`pal-${i}`} role="option" aria-selected={i === at} className={cx('pal-item', i === at && 'on')}
              onMouseMove={() => setAt(i)} onClick={() => pick(it)}>
              {it.lang ? <span className="see-lang" data-l={it.lang}>{LANG_NAME[it.lang]}</span> : <span className="see-lang pal-go">{it.run ? '비밀' : '이동'}</span>}
              <span className="pal-nm"><code>{nameText(it.title)}</code><span>{it.sub}</span></span>
              {i === at && <CornerDownLeft size={14} aria-hidden className="pal-enter" />}
            </li>
          ))}
        </ul>
        <p className="pal-foot"><span><kbd>↑</kbd><kbd>↓</kbd> 고르기</span><span><kbd>Enter</kbd> 열기</span><span><kbd>Esc</kbd> 닫기</span></p>
      </div>
    </div>
  )
}

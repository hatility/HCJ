import { expect, test } from 'vitest'
import { clean, freeName, getPrefs, readPrefs, setPlay, setPrefs, undoPlay } from './store'

test('깨진 · 옛 꼴의 저장 값은 칸마다 처음 값으로 돌려요 (흰 화면 막기)', () => {
  const p = clean({
    done: null, marks: 'x', recent: [1, 'html:a', 'button', 'html:', 'x:y'],
    quiz: { html: null, css: { lv: 2, weak: 'x' } },
    play: null, saved: [{ id: 'a', src: { html: 1, css: 'b' } }, 3],
    drafts: { a: 'x', b: { js: 'c' } }, playBack: { src: null },
    level: 'zz', theme: 'dark', view: 'grid', auto: 'yes', wide: { html: true, css: 'x' },
  })
  expect(p.done).toEqual([])
  expect(p.marks).toEqual([])
  expect(p.recent).toEqual(['html:a'])
  expect(p.quiz).toEqual({ css: { lv: 2, at: 0, right: 0, total: 0, weak: [], strong: [] } })
  expect(p.play).toEqual({})
  expect(p.saved).toEqual([{ id: 'a', name: '이름 없음', at: 0, src: { css: 'b' } }])
  expect(p.drafts).toEqual({ b: { js: 'c' } })
  expect(p.playBack).toEqual([])
  expect(clean({ playBack: { src: { js: 'a' }, note: '예전 꼴' } }).playBack).toEqual([{ src: { js: 'a' }, note: '예전 꼴' }])
  expect(p.level).toBe('easy')
  expect(p.theme).toBe('dark')
  expect(p.view).toBe('grid')
  expect(p.auto).toBe(true)
  expect(p.wide).toEqual({ html: true })
  expect(clean(null).marks).toEqual([])
  expect(clean([1, 2]).level).toBe('easy')
})

test('내가 쓴 코드는 예시를 여럿 열어 봐도 되돌릴 수 있어요', () => {
  const play = () => getPrefs().play.html
  setPrefs({ play: { html: '내 코드' }, playMine: true, playBack: [] })
  setPlay({ html: '예시 1' }, '예시 1')
  setPlay({ css: 'a {}' }, '예시 2') // 손대지 않은 예시 1 은 쌓지 않고, 안내의 이름만 바꿔요
  expect(getPrefs().playBack).toEqual([{ src: { html: '내 코드' }, note: '예시 2' }])
  expect(getPrefs().tab).toBe('css')
  setPrefs({ play: { html: '고친 예시' }, playMine: true })
  setPlay({ html: '예시 3' }, '예시 3')
  expect(getPrefs().playBack.map((b) => b.src.html)).toEqual(['고친 예시', '내 코드'])
  undoPlay(); expect(play()).toBe('고친 예시')
  const redo = undoPlay(); expect(play()).toBe('내 코드')
  redo(); expect(play()).toBe('고친 예시')
  undoPlay()
  // 되돌린 코드도 내 코드라서, 그대로 다른 예시를 열어도 남아요
  setPlay({ html: '예시 4' }, '예시 4')
  expect(getPrefs().playBack[0].src.html).toBe('내 코드')
  // 빈 작업대는 쌓지 않아요
  setPrefs({ play: { html: ' ' }, playMine: true, playBack: [] })
  setPlay({ html: '예시 5' }, '예시 5')
  expect(getPrefs().playBack).toEqual([])
})

test('나눔 링크로 받은 코드라는 표시는 그 코드를 따라다녀요', () => {
  const held = () => getPrefs().playHold
  setPrefs({ play: { html: '내 코드' }, playMine: true, playBack: [] })
  setPlay({ html: '받은 코드' }, '나눔 링크', undefined, true); expect(held()).toBe(true)
  expect(clean(JSON.parse(JSON.stringify(getPrefs()))).playHold).toBe(true)
  const redo = undoPlay(); expect(held()).toBe(false)
  redo(); expect(held()).toBe(true)
  setPlay({ html: '예시' }, '예시'); expect(held()).toBe(false)
  // 실행을 누르지 않고 고친 받은 코드는, 다른 것을 연 뒤 되돌려도 저절로 돌지 않아요
  setPlay({ html: '받은 코드 A' }, '나눔 링크', undefined, true)
  setPrefs({ play: { html: '받은 코드 A 를 고침' }, playMine: true })
  setPlay({ html: '받은 코드 B' }, '나눔 링크', undefined, true)
  expect(clean(JSON.parse(JSON.stringify(getPrefs()))).playBack[0].hold).toBe(true)
  undoPlay(); expect(getPrefs().play.html).toBe('받은 코드 A 를 고침'); expect(held()).toBe(true)
})

test('되돌리기는 열 개, 글자 100만 자까지만 쌓아요', () => {
  setPrefs({ play: {}, playBack: [] })
  for (let i = 0; i < 14; i++) { setPrefs({ play: { html: '코드 ' + i }, playMine: true }); setPlay({ html: '예시' }, '예시') }
  expect(getPrefs().playBack.length).toBe(10)
  setPrefs({ play: { html: 'x'.repeat(2e6) }, playMine: true })
  setPlay({ html: '예시' }, '예시')
  expect(getPrefs().playBack.length).toBe(1)
})

test('저장할 때의 기본 이름은 남은 것과 겹치지 않아요', () => {
  const of = (...names: string[]) => names.map((name) => ({ id: name, name, at: 0, src: {} }))
  expect(freeName([])).toBe('작업 1')
  expect(freeName(of('작업 3', '작업 2'))).toBe('작업 4') // 작업 1 을 지운 뒤
  expect(freeName(of('여행'))).toBe('작업 2')
})

test('내 기록 파일이 아니면 받지 않아요 (지금 기록이 빈 값으로 덮이지 않게)', () => {
  for (const bad of ['', '{', '[]', 'null', '{"name":"my-app","version":"1.0.0"}', '{"v":1,"recent":["button"]}', '{"v":2,"marks":[],"saved":[]}']) expect(readPrefs(bad), bad).toBeNull()
  expect(readPrefs(JSON.stringify({ ...getPrefs(), marks: ['css:gap'] }))?.marks).toEqual(['css:gap'])
})

// 작업대: HTML · CSS · JS 를 직접 써서 돌려 보는 곳.
//  - 고치면 잠시 뒤 저절로 돌아가요 (끌 수 있어요). ⌘/Ctrl + Enter 로 바로 돌려요
//  - 커서를 둔 낱말이 사전에서 무엇인지 아래 줄에 알려 줘요
//  - 화면 너비(전체 · 태블릿 · 휴대폰), 저장 · 불러오기, 나눔 링크, 파일로 내려받기, 시작 틀
import { useEffect, useRef, useState } from 'react'
import { BookOpen, Download, FilePlus2, FolderOpen, Link2, Monitor, Play as PlayIcon, Save, Smartphone, Square, Tablet, Trash2, Undo2, X } from 'lucide-react'
import type { Lang, Src } from './types'
import { entryHref } from './data'
import { LANG_NAME } from './data/plan'
import { TEMPLATES } from './data/samples'
import type { Route } from './lib/route'
import { swap } from './lib/route'
import { buildDoc, siteFiles, useRunner } from './lib/run'
import { decodeSrc, encodeSrc } from './lib/share'
import type { Word } from './lib/word'
import { MAX_SAVED, NOT_SAVED, freeName, getPrefs, sameSrc, setPlay, setPrefs, undoPlay, usePrefs, type Saved } from './lib/store'
import { Code } from './ui/CodeLazy'
import { Console, RunFrame } from './ui/Run'
import { tidy } from './lib/prose'
import { Lines, MOD, copyText, cx, koSpace, say, useMedia } from './ui/bits'

const WIDTHS = [['full', '전체', Monitor], ['768', '태블릿', Tablet], ['375', '휴대폰', Smartphone]] as const

export function Play({ r }: { r: Route }) {
  const saved = usePrefs((p) => p.play)
  const back = usePrefs((p) => p.playBack[0])
  const auto = usePrefs((p) => p.auto)
  const list = usePrefs((p) => p.saved)
  /** 나눔 링크로 받은 코드는 누가 쓴 것인지 몰라서, 실행을 한 번 누를 때까지 저절로 돌리지 않아요 */
  const held = usePrefs((p) => p.playHold)
  const [src, setSrc] = useState<Src>(saved)
  const tab = usePrefs((p) => p.tab)
  const setTab = (tab: Lang) => setPrefs({ tab })
  const [word, setWord] = useState<Word | null>(null)
  const [width, setWidth] = useState<(typeof WIDTHS)[number][0]>('full')
  const [menu, setMenu] = useState<'' | 'new' | 'open' | 'save'>('')
  const [name, setName] = useState('')
  const [jump, setJump] = useState<{ line: number; n: number } | null>(null)
  const narrow = useMedia('(max-width: 899px)')
  const run = useRunner()
  const t = useRef(0)
  const saveT = useRef(0)
  /** 아직 저장하지 않은 코드 (0.4초씩 묶어 저장해요). 화면을 떠나거나 탭을 닫을 때, 코드를 통째로 바꿀 때는 바로 저장해요 */
  const pending = useRef<Src | null>(null)
  const flush = () => { clearTimeout(saveT.current); if (pending.current) { setPrefs({ play: pending.current, playMine: true }); pending.current = null } }

  // 기다리던 자동 실행은 버려요 (안 그러면 방금 바꾼 코드 뒤에 옛 코드가 한 번 더 돌아요). self 는 사람이 실행을 누르지 않은 때예요
  const go = (s: Src, self = false) => {
    clearTimeout(t.current)
    if (getPrefs().playHold) { if (self) return run.hold(); setPrefs({ playHold: false }) }
    run.run(s, self)
  }
  useEffect(() => {
    go(src, true)
    window.addEventListener('pagehide', flush)
    return () => { clearTimeout(t.current); flush(); window.removeEventListener('pagehide', flush) }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps
  // 사전 · 배우기 · 나눔 링크 · 다른 탭에서 코드가 바뀌면 따라가요. 이 탭에서 치는 중(저장 전)이면 덮어쓰지 않아요
  useEffect(() => {
    if (pending.current || saved === src || sameSrc(saved, src)) return
    setSrc(saved)
    go(saved, true)
  }, [saved]) // eslint-disable-line react-hooks/exhaustive-deps
  // 나눔 링크로 열었을 때
  useEffect(() => {
    if (r.sub !== 's' || !r.arg) return
    let dead = false
    void decodeSrc(r.arg).then((got) => {
      if (dead) return
      swap('/play')
      flush()
      const now = getPrefs().play
      if (!got || sameSrc(now, got)) {
        if (!run.ref.current) go(now, true) // 주소가 바뀌면서 실행 창이 닫혔으면(useRunner 의 leave) 쓰던 코드를 다시 돌려요
        return say(got ? '나눔 링크의 코드가 지금 작업대의 코드와 같아요.' : '링크에 담긴 코드를 읽지 못했어요. 주소가 잘리지 않았는지 봐 주세요.')
      }
      setPlay(got, '나눔 링크', undefined, true)
      say('나눔 링크의 코드를 열었어요. 실행을 눌러야 돌아가요.')
    })
    return () => { dead = true }
  }, [r.sub, r.arg]) // eslint-disable-line react-hooks/exhaustive-deps

  const change = (l: Lang, v: string) => {
    const next = { ...src, [l]: v }
    setSrc(next)
    pending.current = next
    clearTimeout(saveT.current)
    saveT.current = window.setTimeout(flush, 400)
    if (auto) { clearTimeout(t.current); t.current = window.setTimeout(() => go(next, true), l === 'js' ? 900 : 450) }
  }
  /** 코드를 통째로 바꿔요. 편집기와 실행은 위의 saved 를 보고 따라와요 */
  const load = (s: Src, note: string) => { flush(); setPlay(s, note); setMenu('') }
  const share = async () => {
    const code = await encodeSrc(src)
    const url = `${location.origin}/play#/play/s/${code}` // 코드는 # 뒤에: 서버로 보내지 않아요 (lib/route.ts)
    if (url.length > 8000) return say('코드가 너무 길어서 링크에 담을 수 없어요. 파일로 내려받아 나눠 주세요.')
    void copyText(url, '나눔 링크를 복사했어요. 받은 사람이 열면 이 코드가 작업대에 열려요.')
  }
  const download = () => {
    const doc = buildDoc(src), out = siteFiles(doc, new URL(import.meta.env.BASE_URL, location.origin).href)
    // 파일은 늘 UTF-8 이에요. 맨 앞에 그 표시(BOM)를 하나 둬서, 옛 글자표(euc-kr)를 적은 코드도 한글이 깨지지 않아요
    const blob = new Blob([out.replace(/^\uFEFF?/, '\uFEFF')], { type: 'text/html' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = 'hcj-작업대.html'
    a.click()
    setTimeout(() => URL.revokeObjectURL(a.href), 1000)
    say(`HTML 파일로 내려받았어요. 두 번 누르면 브라우저에서 열려요.${out === doc ? '' : ' 연습 그림과 자료는 이 사이트에서 불러와요.'}`)
  }
  const newName = freeName(list)
  const saveAs = () => {
    const n = name.trim() || newName
    const same = list.some((x) => x.name === n)
    if (!same && list.length >= MAX_SAVED) return say(`${MAX_SAVED}개까지 저장할 수 있어요. 불러오기에서 안 쓰는 것을 지우고 다시 저장해 주세요.`)
    if (same && !confirm(`같은 이름(‘${n}’)이 이미 있어요. 지금 코드로 바꿀까요?`)) return
    const before = getPrefs().saved
    const ok = setPrefs((p) => ({ saved: [{ id: Math.random().toString(36).slice(2), name: n, at: Date.now(), src: { ...src } }, ...p.saved.filter((x) => x.name !== n)] }))
    if (!ok) setPrefs({ saved: before }) // 못 남긴 것을 들고 있으면 그 뒤의 저장까지 모두 공간이 모자라 실패해요
    setMenu(''); setName(''); say(ok ? `‘${n}’ 저장했어요.` : NOT_SAVED)
  }
  const remove = (x: Saved) => {
    const at = list.indexOf(x)
    setPrefs((p) => ({ saved: p.saved.filter((y) => y.id !== x.id) }))
    say(`‘${x.name}’ 지웠어요.`, ['되돌리기', () => setPrefs((p) => ({ saved: [...p.saved.slice(0, at), x, ...p.saved.slice(at)] }))])
  }
  const errors = run.lines.filter((l) => l.kind === 'error').length
  const has = (l: Lang) => !!src[l]?.trim()

  const editors = (
    <div className="play-ed">
      <div className="try-bar">
        <div className="try-tabs" role="tablist" aria-label="코드 칸">
          {(['html', 'css', 'js'] as Lang[]).map((l) => <button key={l} type="button" role="tab" id={`tab-${l}`} aria-controls={`code-${l}`} aria-selected={tab === l} data-of={l} onClick={() => setTab(l)}><i aria-hidden />{LANG_NAME[l]}{has(l) && <small className="filled" role="img" aria-label="코드 있음">●</small>}</button>)}
        </div>
      </div>
      {(['html', 'css', 'js'] as Lang[]).map((l) => (
        <div key={l} hidden={tab !== l} role="tabpanel" id={`code-${l}`} aria-labelledby={`tab-${l}`} className={cx('play-code', l === 'js' && 'term')}>
          <Code lang={l} value={src[l] ?? ''} onChange={(v) => change(l, v)} label={`${LANG_NAME[l]} 편집기`} onRun={() => go(src)} onWord={setWord} jump={l === 'js' ? jump : null} />
        </div>
      ))}
      <WordBar word={word} />
    </div>
  )
  const output = (
    <div className="play-out">
      <div className="try-bar">
        <span className="cap"><i aria-hidden />실행 화면</span>
        <span className="sp" />
        <div className="seg sm" role="group" aria-label="화면 너비">
          {WIDTHS.map(([w, n, Icon]) => <button key={w} type="button" aria-pressed={width === w} onClick={() => setWidth(w)} title={n}><Icon size={15} aria-hidden /><span className="sr">{n}</span></button>)}
        </div>
      </div>
      <div className="play-frame">
        <div className="play-device" style={width === 'full' ? undefined : { width: Number(width) }}>
          <RunFrame r={run} title="작업대 실행 화면" />
          {held && (
            <div className="play-empty">
              <b>나눔 링크로 받은 코드예요</b>
              <p><Lines text="코드를 먼저 살펴보세요. 실행을 누르면 여기에 화면이 그려져요." /></p>
              <button type="button" className="btn sm tonal" onClick={() => go(src)}>실행해 보기</button>
            </div>
          )}
          {!held && !has('html') && !has('css') && !has('js') && (
            <div className="play-empty">
              <b>여기에 화면이 그려져요</b>
              <p><span className="ln">HTML 칸에 <code>&lt;h1&gt;안녕&lt;/h1&gt;</code>{'\u00a0'}처럼 써 보세요.</span><span className="ln">어디서 시작할지 모르겠으면 ‘새로’ 에서 시작 틀을 골라요.</span></p>
              <button type="button" className="btn sm tonal" onClick={() => load(TEMPLATES[1].src, `시작 틀 ‘${TEMPLATES[1].name}’`)}>여행 카드로 시작</button>
            </div>
          )}
        </div>
      </div>
      <div className="play-con term">
        <span className="cap"><i aria-hidden />콘솔 {errors > 0 && <span className="badge" data-tone="bad">오류 {errors}</span>}<span className="sp" />{run.lines.length > 0 && <button type="button" className="btn sm text" onClick={run.clear}>비우기</button>}</span>
        <Console lines={run.lines} onJump={(line) => { setTab('js'); setJump({ line, n: Date.now() }) }} />
      </div>
    </div>
  )
  return (
    <div className="play">
      <div className="play-bar">
        <h1>작업대</h1>
        <div className="play-menus">
          <MenuBtn icon={<FilePlus2 size={16} aria-hidden />} label="새로" open={menu === 'new'} onToggle={() => setMenu(menu === 'new' ? '' : 'new')}>
            {TEMPLATES.map((x) => <button key={x.name} type="button" className="menu-item" onClick={() => load(x.src, `시작 틀 ‘${x.name}’`)}><b>{x.name}</b><span>{x.line}</span></button>)}
          </MenuBtn>
          <MenuBtn icon={<Save size={16} aria-hidden />} label="저장" open={menu === 'save'} onToggle={() => setMenu(menu === 'save' ? '' : 'save')}>
            <form className="menu-form" onSubmit={(e) => { e.preventDefault(); saveAs() }}>
              <label><span>이름</span><input className="input" value={name} onChange={(e) => setName(e.target.value)} placeholder={newName} autoFocus /></label>
              <button className="btn sm">저장</button>
              <p className="muted">이 브라우저에만 저장돼요.</p>
            </form>
          </MenuBtn>
          <MenuBtn icon={<FolderOpen size={16} aria-hidden />} label="불러오기" open={menu === 'open'} onToggle={() => setMenu(menu === 'open' ? '' : 'open')}>
            {list.length ? list.map((x) => (
              <div key={x.id} className="menu-row">
                <button type="button" className="menu-item" onClick={() => load(x.src, `저장한 ‘${x.name}’`)}><b>{x.name}</b><span>{new Date(x.at).toLocaleString('ko-KR', { dateStyle: 'short', timeStyle: 'short' })}</span></button>
                <button type="button" className="icon-btn sm" aria-label={`${x.name} 지우기`} onClick={() => remove(x)}><Trash2 size={15} aria-hidden /></button>
              </div>
            )) : <p className="menu-empty">저장한 것이 없어요. ‘저장’ 을 누르면 지금 코드를 이름 붙여 남겨요.</p>}
          </MenuBtn>
          <button type="button" className="btn sm line" onClick={() => void share()}><Link2 size={15} aria-hidden />링크</button>
          <button type="button" className="btn sm line" onClick={download}><Download size={15} aria-hidden />내려받기</button>
        </div>
        <div className="play-run">
          <label className="switch"><input type="checkbox" checked={auto} onChange={(e) => setPrefs({ auto: e.target.checked })} /><span>고치면 바로 실행</span></label>
          {run.busy && <button type="button" className="btn sm line" onClick={run.stop}><Square size={12} aria-hidden />멈추기</button>}
          <button type="button" className="btn" onClick={() => go(src)} title={`${MOD}Enter`}><PlayIcon size={16} aria-hidden />실행</button>
        </div>
      </div>
      {back && (
        <div className="play-back" role="status">
          <span>{back.note}의 코드로 바꿨어요. 쓰던 코드는 되돌릴 수 있어요.</span>
          <button type="button" className="btn sm text" onClick={() => { flush(); say('쓰던 코드로 돌아왔어요.', ['취소', undoPlay()]) }}><Undo2 size={14} aria-hidden />되돌리기</button>
          <button type="button" className="icon-btn sm" aria-label="닫기" onClick={() => setPrefs({ playBack: [] })}><X size={15} aria-hidden /></button>
        </div>
      )}
      <div className={cx('play-body', narrow && 'narrow')}>{editors}{output}</div>
    </div>
  )
}

function MenuBtn({ icon, label, open, onToggle, children }: { icon: React.ReactNode; label: string; open: boolean; onToggle: () => void; children: React.ReactNode }) {
  const box = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!open) return
    // 알림의 '되돌리기'는 메뉴에서 방금 지운 것을 되돌리는 단추라, 눌러도 메뉴를 닫지 않아요
    const off = (e: MouseEvent) => { if (!box.current?.contains(e.target as Node) && !(e.target as Element).closest('.snack')) onToggle() }
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') onToggle() }
    document.addEventListener('mousedown', off); document.addEventListener('keydown', esc)
    return () => { document.removeEventListener('mousedown', off); document.removeEventListener('keydown', esc) }
  }, [open, onToggle])
  // 메뉴 안에 있던 초점은 메뉴가 닫히면 갈 곳이 없어요. 메뉴를 연 단추로 돌려줘요
  useEffect(() => { if (open) return () => { if (document.activeElement === document.body) box.current?.querySelector('button')?.focus() } }, [open])
  return (
    // Enter 를 누르고 있으면 저장하고 돌아온 단추가 또 눌려서 저장이 쌓여요
    <div className="menu" ref={box} onKeyDown={(e) => { if (e.repeat && e.key === 'Enter') e.preventDefault() }}>
      <button type="button" className="btn sm line" aria-expanded={open} aria-haspopup="true" onClick={onToggle}>{icon}{label}</button>
      {open && <div className="menu-pop">{children}</div>}
    </div>
  )
}

/** 커서를 둔 낱말이 사전에서 무엇인지 한 줄로 */
function WordBar({ word }: { word: Word | null }) {
  const e = word?.entries[0]
  return (
    <div className="wordbar" aria-live="polite">
      {e ? (
        <>
          <BookOpen size={15} aria-hidden />
          <span className="see-lang" data-l={word!.lang}>{LANG_NAME[word!.lang]}</span>
          <code>{koSpace(e.name)}</code>
          <span className="wb-ko">{e.ko}</span>
          <span className="wb-easy">{e.easy}</span>
          <a className="btn sm text" href={entryHref(word!.lang, e.id)}>사전에서 보기</a>
        </>
      ) : <span className="muted">{tidy('코드의 낱말에 커서를 두면 사전에서 무엇인지 여기에 알려 줘요.')}</span>}
    </div>
  )
}

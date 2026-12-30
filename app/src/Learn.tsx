// 배우기: 언어마다 처음부터 차근차근. 단계마다 할 일이 있고, 맞으면 체크가 켜져요.
import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Check, ChevronRight, Eye, Lightbulb, RotateCcw } from 'lucide-react'
import type { Lang, Lesson, Src } from './types'
import { LESSONS } from './data'
import { LANG_NAME } from './data/plan'
import { go } from './lib/route'
import { getPrefs, markDone, saveDraft, usePrefs } from './lib/store'
import { cheer } from './eggs'
import { Empty, Prose, Rich, SeeAlso, cx, say, useMedia } from './ui/bits'
import { Try } from './ui/Try'
import { Pre } from './ui/Pre'

export function Learn({ lang, n }: { lang: Lang; n: string }) {
  const lessons = LESSONS[lang]
  const i = Number(n) - 1
  if (n && lessons[i]) return <LessonView key={lessons[i].id} lang={lang} lesson={lessons[i]} i={i} total={lessons.length} />
  return <LessonList lang={lang} />
}

function LessonList({ lang }: { lang: Lang }) {
  const lessons = LESSONS[lang]
  const done = usePrefs((p) => p.done)
  const drafts = usePrefs((p) => p.drafts)
  const doneN = lessons.filter((l) => done.includes(l.id)).length
  const next = lessons.findIndex((l) => !done.includes(l.id))
  if (!lessons.length) return <div className="flow"><Empty title="배우기 단계를 준비하고 있어요">그동안 사전에서 항목을 열고 예시를 고쳐 보세요.</Empty></div>
  return (
    <div className="flow learn-list">
      <div className="learn-hero">
        <div>
          <h2>{LANG_NAME[lang]} 처음 배우기</h2>
          <p>한 단계에 5분쯤 걸려요. 설명을 읽고 편집기에서 직접 고치면 할&nbsp;일마다 체크가&nbsp;켜져요.</p>
          <div className="bar" role="progressbar" aria-valuemin={0} aria-valuemax={lessons.length} aria-valuenow={doneN} aria-label="끝낸 단계"><i style={{ width: `${(doneN / lessons.length) * 100}%` }} /></div>
          <p className="muted">{doneN === lessons.length ? `${lessons.length}단계를 모두 끝냈어요.` : `${lessons.length}단계 가운데 ${doneN}단계를 끝냈어요.`}</p>
        </div>
        <a className="btn" href={`/${lang}/learn/${next < 0 ? 1 : next + 1}`}>{doneN === 0 ? '첫 단계 시작' : next < 0 ? '1단계 다시 보기' : `${next + 1}단계 이어서`}<ArrowRight size={16} aria-hidden /></a>
      </div>
      <ol className="lessons">
        {lessons.map((l, k) => {
          const isDone = done.includes(l.id)
          return (
            <li key={l.id}>
              <a className={cx('lesson', isDone && 'done')} href={`/${lang}/learn/${k + 1}`}>
                <span className="lesson-n" aria-hidden>{isDone ? <Check size={16} /> : k + 1}</span>
                <span className="lesson-t"><b>{l.title}</b><span><Prose text={l.goal} /></span></span>
                {!isDone && drafts[l.id] && <small className="mini">하던 중</small>}
                <ChevronRight size={18} aria-hidden className="muted" />
              </a>
            </li>
          )
        })}
      </ol>
      <p className="note">다 끝냈다면 <a className="link" href={`/${lang}/level`}>수준 알아보기</a>로 어디까지 왔는지 확인해&nbsp;보세요.</p>
    </div>
  )
}

function LessonView({ lang, lesson, i, total }: { lang: Lang; lesson: Lesson; i: number; total: number }) {
  const done = usePrefs((p) => p.done.includes(lesson.id))
  const [res, setRes] = useState<boolean[] | null>(null)
  const [hint, setHint] = useState(false)
  const [answer, setAnswer] = useState(false)
  const [start, setStart] = useState<Src>(() => getPrefs().drafts[lesson.id] ?? lesson.start)
  const narrow = useMedia('(max-width: 1023px)')
  const saveT = useRef(0)
  const allOk = !!res && res.length === lesson.steps.length && res.every(Boolean)
  // 코드를 한 번이라도 고친 뒤에 틀릴 때만 도움말을 펼쳐요 (쓰던 코드로 다시 열었으면 이미 해 본 것으로 봐요)
  const tried = useRef(!!getPrefs().drafts[lesson.id])

  useEffect(() => {
    if (!res) return
    // '다음 단계' 단추는 왼쪽 글의 맨 아래라 안 보일 때가 많아요. 그래서 알림에도 붙여요
    if (allOk && !done) {
      markDone(lesson.id)
      // 숨겨 둔 것: 마지막 남은 단계까지 끝내면 그 언어의 기호가 내려요
      const all = LESSONS[lang].every((l) => getPrefs().done.includes(l.id))
      if (all) cheer(lang)
      say(all ? `${LANG_NAME[lang]} 배우기를 모두 끝냈어요.` : `${i + 1}단계를 끝냈어요.`, !all && i + 1 < total ? ['다음 단계', () => go(`/${lang}/learn/${i + 2}`)] : ['수준 알아보기', () => go(`/${lang}/level`)])
    }
    if (res.some((x) => !x) && tried.current) setHint(true)
  }, [res]) // eslint-disable-line react-hooks/exhaustive-deps
  // 쓰던 코드는 0.5초씩 묶어 저장해요. 다른 화면으로 가거나 탭을 닫을 때는 기다리지 않고 바로 저장해요
  const pendingDraft = useRef<{ id: string; src: Src } | null>(null)
  useEffect(() => {
    const flush = () => { clearTimeout(saveT.current); const d = pendingDraft.current; pendingDraft.current = null; if (d) saveDraft(d.id, d.src) }
    window.addEventListener('pagehide', flush)
    return () => { flush(); window.removeEventListener('pagehide', flush) }
  }, [])

  /** 편집기의 코드를 통째로 바꿔요 (null 이면 처음 코드). 쓰던 코드가 있으면 알림에서 되돌릴 수 있어요 */
  const now = useRef<Src | null>(getPrefs().drafts[lesson.id] ?? null)
  const put = (next: Src | null) => {
    clearTimeout(saveT.current); pendingDraft.current = null
    saveDraft(lesson.id, next)
    now.current = next; tried.current = !!next
    setStart({ ...(next ?? lesson.start) }); setRes(null); setHint(false); setAnswer(false)
  }
  const replace = (next: Src | null, text: string) => { const old = now.current; put(next); say(text, old ? ['되돌리기', () => put(old)] : undefined) }
  const fixed = useMemo<Src>(() => ({ ...start, ...Object.fromEntries((['html', 'css', 'js'] as Lang[]).filter((l) => !lesson.edit.includes(l)).map((l) => [l, lesson.start[l] ?? ''])) }), [start, lesson])

  const text = (
    <div className="lesson-text">
      <div className="lt-top">
        <a className="icon-btn" href={`/${lang}/learn`} aria-label="단계 목록으로"><ArrowLeft size={18} aria-hidden /></a>
        <span className="muted">{i + 1} / {total} 단계</span>
        {done && <span className="badge" data-tone="ok"><Check size={13} aria-hidden />끝냄</span>}
      </div>
      <h2>{lesson.title}</h2>
      <p className="lt-goal"><Prose text={lesson.goal} /></p>
      <div className="rich">{lesson.body.map((b, k) => <p key={k}><Rich text={b} /></p>)}</div>
      <h3 className="lt-h">할 일</h3>
      <ol className="steps">
        {lesson.steps.map((s, k) => {
          // 아직 손대지 않았으면 '아직이에요'(주황 테두리)를 보이지 않아요. 처음부터 틀린 것처럼 보이지 않게요
          const ok = res?.[k] === false && !tried.current ? undefined : res?.[k]
          return (
            <li key={k} className={cx('step', ok === true && 'ok', ok === false && 'no')}>
              <span className="step-mark" aria-hidden>{ok ? <Check size={14} /> : k + 1}</span>
              <span><Rich text={s.text} />{!ok && hint && s.hint && <small className="step-hint"><Lightbulb size={13} aria-hidden /><span><Prose text={s.hint} /></span></small>}</span>
              <span className="sr">{ok ? '맞았어요' : ok === false ? '아직이에요' : ''}</span>
            </li>
          )
        })}
      </ol>
      {allOk ? (
        <div className="lt-done" role="status">
          <b>잘했어요. 이 단계를 끝냈어요.</b>
          <div className="acts">
            {i + 1 < total ? <a className="btn" href={`/${lang}/learn/${i + 2}`}>다음 단계<ArrowRight size={16} aria-hidden /></a> : <a className="btn" href={`/${lang}/level`}>수준 알아보기<ArrowRight size={16} aria-hidden /></a>}
            <button type="button" className="btn sm text" onClick={() => replace(null, '처음 코드로 되돌렸어요. 다시 해 보세요.')}><RotateCcw size={14} aria-hidden />다시 해 보기</button>
          </div>
        </div>
      ) : (
        <div className="acts">
          <button type="button" className="btn sm line" onClick={() => setHint((h) => !h)} aria-pressed={hint}><Lightbulb size={14} aria-hidden />도움말</button>
          <button type="button" className="btn sm line" onClick={() => setAnswer((a) => !a)} aria-pressed={answer}><Eye size={14} aria-hidden />정답 보기</button>
          <button type="button" className="btn sm text" onClick={() => replace(null, '처음 코드로 되돌렸어요.')}><RotateCcw size={14} aria-hidden />처음부터</button>
        </div>
      )}
      {answer && !allOk && (
        <div className="lt-answer">
          {lesson.edit.map((l) => <Pre key={l} lang={l} code={lesson.answer[l] ?? ''} copy label={`${LANG_NAME[l]} 정답`} />)}
          <button type="button" className="btn sm tonal" onClick={() => replace({ ...lesson.start, ...lesson.answer }, '정답을 편집기에 넣었어요.')}>정답을 편집기에 넣기</button>
        </div>
      )}
      {lesson.see?.length ? <><h3 className="lt-h">사전에서 더 보기</h3><SeeAlso refs={lesson.see} from={lang} /></> : null}
      <div className="lt-nav">
        {i > 0 ? <a className="btn sm text" href={`/${lang}/learn/${i}`}><ArrowLeft size={14} aria-hidden />이전</a> : <span />}
        {i + 1 < total && <a className="btn sm text" href={`/${lang}/learn/${i + 2}`}>건너뛰기<ArrowRight size={14} aria-hidden /></a>}
      </div>
    </div>
  )
  const work = (
    <div className="lesson-work">
      <Try edit={lesson.edit} start={fixed} checks={lesson.steps.map((s) => s.check)} console={lang === 'js' || lesson.edit.includes('js')}
        onChecks={(r) => { if (r) setRes(r) }}
        onSrc={(s) => { tried.current = true; now.current = s; pendingDraft.current = { id: lesson.id, src: s }; clearTimeout(saveT.current); saveT.current = window.setTimeout(() => { pendingDraft.current = null; saveDraft(lesson.id, s) }, 500) }}
        fill playNote={`${LANG_NAME[lang]} 배우기 ${i + 1}단계`} height={narrow ? 200 : 'fit'} frameTitle={`${lesson.title} 실행 화면`} />
    </div>
  )
  return <div className="lesson-page">{text}{work}</div>
}

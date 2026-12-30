// 수준 알아보기: 1단계(입문)부터 세 문제씩. 둘 이상 맞히면 다음 단계로 올라가요.
// 처음인 사람은 일찍 끝나고, 잘 아는 사람은 4단계(고급)까지 가요. 끝나면 수준 · 주제별 강약 · 다음에 볼 것을 알려 줘요.
import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowRight, Check, RotateCcw, X } from 'lucide-react'
import type { Lang, Quiz } from './types'
import { LESSONS, QUIZ, resolve } from './data'
import { FAMILIES, LANG_NAME } from './data/plan'
import { setPrefs, usePrefs, type QuizResult } from './lib/store'
import { Empty, Prose, SeeAlso, cx, say, seams } from './ui/bits'
import { Pre } from './ui/Pre'
import { cheer } from './eggs'

export const LEVEL_NAME: Record<number, string> = { 0: '처음', 1: '입문', 2: '기초', 3: '중급', 4: '고급' }
const LEVEL_LINE: Record<number, string> = {
  0: '아직 처음이에요. 배우기 첫 단계부터 차근차근 가면 금방 따라와요.',
  1: '이름과 하는 일을 알아봐요. 이제 혼자 작은 것을 만들어 볼 차례예요.',
  2: '혼자 간단한 것을 만들 수 있어요. 자주 쓰는 것의 세부를 익히면 일에도 쓸 수 있어요.',
  3: '일로 쓰기에 충분해요. 동작 원리를 알면 막히는 문제를 스스로 풀 수 있어요.',
  4: '동작 원리까지 알고 있어요. 이 사전은 확인할 때 꺼내 보면 돼요.',
}
const PER = 3, PASS = 2

const shuffle = <T,>(a: T[]) => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]] } return b }
interface Asked { q: Quiz; order: number[]; chose: number | null }
interface Run { lv: number; asked: Asked[]; at: number; result: QuizResult | null }
/** 풀던 것. 풀이의 '함께 보기' 로 항목에 다녀와도 이어서 풀게 화면 밖에 둬요 (새로 고침하면 처음부터예요) */
const going: Partial<Record<Lang, Run>> = {}

export function Level({ lang }: { lang: Lang }) {
  const pool = QUIZ[lang]
  const saved = usePrefs((p) => p.quiz[lang])
  const [run, set] = useState<Run | null>(going[lang] ?? null)
  const setRun = (r: Run | null) => { if (r) going[lang] = r; else delete going[lang]; set(r) }
  // 문제가 바뀌면 눌렀던 단추가 사라져요. 초점을 새 제목으로 옮겨야 키보드와 화면 낭독기가 이어져요
  const at = run ? (run.result ? 'end' : run.at) : 'intro'
  const seen = useRef(at)
  useEffect(() => { if (seen.current !== at) document.querySelector<HTMLElement>('#main h2')?.focus(); seen.current = at }, [at])
  if (!pool.length) return <div className="flow"><Empty title="문제를 준비하고 있어요">그동안 배우기 단계를 해 보세요.</Empty></div>

  const draw = (lv: number, skip: Quiz[] = []) => shuffle(pool.filter((q) => q.lv === lv && !skip.includes(q))).slice(0, PER).map((q) => ({ q, order: shuffle([0, 1, 2, 3]), chose: null }))
  const start = () => setRun({ lv: 1, asked: draw(1), at: 0, result: null })

  if (!run) return <LevelIntro lang={lang} saved={saved} onStart={start} />
  if (run.result) return <LevelResult lang={lang} r={run.result} asked={run.asked} onAgain={start} />

  const cur = run.asked[run.at]
  const answered = cur.chose !== null
  const right = answered && cur.order[cur.chose!] === 0
  const choose = (k: number) => { if (answered) return; const asked = run.asked.slice(); asked[run.at] = { ...cur, chose: k }; setRun({ ...run, asked }) }
  const next = () => {
    const inLevel = run.asked.filter((a) => a.q.lv === run.lv)
    const lastOfLevel = run.at === run.asked.length - 1
    if (!lastOfLevel) return setRun({ ...run, at: run.at + 1 })
    const ok = inLevel.filter((a) => a.order[a.chose!] === 0).length
    const passed = ok >= Math.min(PASS, inLevel.length)
    const more = passed && run.lv < 4 ? draw(run.lv + 1) : []
    if (more.length) return setRun({ lv: run.lv + 1, asked: [...run.asked, ...more], at: run.at + 1, result: null })
    const lv = passed ? run.lv : run.lv - 1
    const result = summarize(lv, run.asked)
    setPrefs((p) => ({ quiz: { ...p.quiz, [lang]: result } }))
    setRun({ ...run, result })
  }
  const q = cur.q
  const topic = FAMILIES[lang].find((f) => f.id === q.topic)?.ko
  return (
    <div className="flow quiz">
      <div className="quiz-top">
        <span className="badge" data-tone="accent">{run.lv}단계 · {LEVEL_NAME[run.lv]}</span>
        <span className="muted">{topic}</span>
        <span className="sp" />
        <span className="muted tnum">{run.at + 1}번째 문제</span>
        <button type="button" className="btn sm text" onClick={() => setRun(null)}>그만하기</button>
      </div>
      <div className="lv-steps" aria-hidden>{[1, 2, 3, 4].map((n) => <i key={n} className={cx(n < run.lv && 'past', n === run.lv && 'now')} />)}</div>
      <h2 className="quiz-q" tabIndex={-1}><Prose text={q.q} /></h2>
      {q.code && <Pre lang={q.codeLang ?? lang} code={q.code} label="문제 코드" />}
      <div className="picks" role="group" aria-label="답 고르기">
        {cur.order.map((o, k) => {
          const isRight = o === 0, picked = cur.chose === k
          return (
            <button key={k} type="button" disabled={answered && !picked && !isRight}
              className={cx('pick', answered && isRight && 'right', answered && picked && !isRight && 'wrong')} onClick={() => choose(k)}>
              <span className="pick-k" aria-hidden>{answered && isRight ? <Check size={14} /> : answered && picked ? <X size={14} /> : 'ABCD'[k]}</span>
              <span className="pick-t">{looksLikeCode(q.pick[o]) ? <code>{seams(q.pick[o], 25)}</code> : q.pick[o]}</span>
              {answered && (picked || isRight) && <span className="sr">{picked && '내가 고른 답'}{picked && isRight && ', '}{isRight && '맞는 답'}</span>}
            </button>
          )
        })}
      </div>
      {answered && (
        <div className={cx('why', right ? 'ok' : 'no')} role="status">
          <b>{right ? '맞았어요.' : '아쉬워요.'}</b>
          <p>{!right && <span className="sr">맞는 답은 {q.pick[0]} 예요. </span>}<Prose text={q.why} /></p>
          <SeeAlso refs={q.see} from={lang} />
          <div className="acts"><button type="button" className="btn" onClick={next} autoFocus>다음<ArrowRight size={16} aria-hidden /></button></div>
        </div>
      )}
    </div>
  )
}
const looksLikeCode = (s: string) => /^[<.#:@\[\]{}()=;'"`$\w-]+$/.test(s) && /[<>(){}\[\].:;=#'"`$-]/.test(s) && !/[가-힣]/.test(s)

function summarize(lv: number, asked: Asked[]): QuizResult {
  const byTopic = new Map<string, [number, number]>()
  for (const a of asked) { const t = byTopic.get(a.q.topic) ?? [0, 0]; t[1]++; if (a.order[a.chose!] === 0) t[0]++; byTopic.set(a.q.topic, t) }
  const weak = [...byTopic].filter(([, [ok, n]]) => ok < n).map(([t]) => t)
  const strong = [...byTopic].filter(([, [ok, n]]) => ok === n).map(([t]) => t)
  return { lv: Math.max(0, lv), at: Date.now(), right: asked.filter((a) => a.order[a.chose!] === 0).length, total: asked.length, weak, strong }
}

function LevelIntro({ lang, saved, onStart }: { lang: Lang; saved?: QuizResult; onStart: () => void }) {
  return (
    <div className="flow level-intro">
      <div className="learn-hero">
        <div>
          <h2 tabIndex={-1}>{LANG_NAME[lang]}, 나는 어디쯤일까요</h2>
          <p>1단계(입문)부터 세 문제씩 풀어요. 둘 이상 맞히면 다음 단계로 올라가요. 처음이면 금방 끝나고, 잘 알면 4단계&#8288;(고급)&#8288;까지 가요. 길어도 5분이면 돼요.</p>
          <p className="muted">결과는 이 브라우저에만 남아요. 몇 번이든 다시 해도 돼요.</p>
        </div>
        <button type="button" className="btn" onClick={onStart}>{saved ? '다시 알아보기' : '시작'}<ArrowRight size={16} aria-hidden /></button>
      </div>
      <ol className="lv-ladder">
        {[1, 2, 3, 4].map((n) => (
          <li key={n} className={cx(saved && saved.lv >= n && 'got')}>
            <b>{n}단계 · {LEVEL_NAME[n]}</b><span>{LEVEL_LINE[n].split('.')[0]}.</span>
          </li>
        ))}
      </ol>
      {saved && <p className="note">지난번 결과: <b>{LEVEL_NAME[saved.lv]}</b> ({new Date(saved.at).toLocaleDateString('ko-KR')}, {saved.total}문제 가운데 {saved.right}문제 맞힘)</p>}
    </div>
  )
}

function LevelResult({ lang, r, asked, onAgain }: { lang: Lang; r: QuizResult; asked: Asked[]; onAgain: () => void }) {
  const topics = FAMILIES[lang]
  const done = usePrefs((p) => p.done)
  // 숨겨 둔 것: 한 문제도 틀리지 않으면 그 언어의 기호가 내려요
  useEffect(() => { if (r.total > 0 && r.right === r.total) { cheer(lang); say('한 문제도 틀리지 않았어요.') } }, [lang, r])
  const lessons = LESSONS[lang]
  const nextLesson = lessons.findIndex((l) => !done.includes(l.id))
  // 틀린 문제의 '함께 보기'를 모아서 다음에 볼 항목으로
  const recs = useMemo(() => {
    const out: string[] = []
    for (const a of asked) if (a.order[a.chose!] !== 0) for (const s of a.q.see ?? []) if (!out.includes(s) && resolve(s, lang)) out.push(s)
    return out.slice(0, 8)
  }, [asked, lang])
  return (
    <div className="flow level-result">
      <div className="lv-card" data-lv={r.lv}>
        <p className="muted">{LANG_NAME[lang]} 수준</p>
        <h2 tabIndex={-1}>{LEVEL_NAME[r.lv]}</h2>
        <p>{LEVEL_LINE[r.lv]}</p>
        <div className="lv-steps big" aria-hidden>{[1, 2, 3, 4].map((n) => <i key={n} className={cx(n <= r.lv && 'past')} />)}</div>
        <p className="muted tnum">{r.total}문제 가운데 {r.right}문제를 맞혔어요.</p>
      </div>
      <div className="lv-cols">
        <section>
          <h3>주제별로 보면</h3>
          <ul className="topics">
            {topics.filter((t) => r.weak.includes(t.id) || r.strong.includes(t.id)).map((t) => (
              <li key={t.id}><span>{t.ko}</span>{r.strong.includes(t.id) ? <span className="badge" data-tone="ok">잘 알아요</span> : <span className="badge" data-tone="warn">더 보면 좋아요</span>}</li>
            ))}
          </ul>
        </section>
        <section>
          <h3>다음에 하면 좋은 것</h3>
          {r.lv <= 1 && lessons.length > 0 && <a className="btn tonal" href={`/${lang}/learn/${nextLesson < 0 ? 1 : nextLesson + 1}`}>배우기 {nextLesson < 0 ? '다시 보기' : `${nextLesson + 1}단계`}<ArrowRight size={16} aria-hidden /></a>}
          {recs.length > 0 ? <><p className="muted">틀린 문제와 이어진 항목이에요.</p><SeeAlso refs={recs} from={lang} /></> : <p className="muted">틀린 문제가 없어요. 작업대에서 직접 만들어 보세요.</p>}
        </section>
      </div>
      <div className="acts">
        <button type="button" className="btn line" onClick={onAgain}><RotateCcw size={16} aria-hidden />다시 하기</button>
        <a className="btn text" href={`/${lang}`}>사전으로</a>
      </div>
    </div>
  )
}

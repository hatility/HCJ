// 내 기록: 진도 · 수준, 책갈피, 최근에 본 것, 작업대에 저장한 것, 파일로 옮기기
import { useRef } from 'react'
import { Download, RotateCcw, Upload } from 'lucide-react'
import { LESSONS } from './data'
import { LANGS, LANG_NAME } from './data/plan'
import { openInPlay } from './lib/route'
import { applyTheme, readPrefs, resetPrefs, savePrefsFile, setPrefs, usePrefs } from './lib/store'
import { LEVEL_NAME } from './Level'
import { SeeAlso, say } from './ui/bits'

export function Mine() {
  const marks = usePrefs((p) => p.marks)
  const recent = usePrefs((p) => p.recent)
  const done = usePrefs((p) => p.done)
  const quiz = usePrefs((p) => p.quiz)
  const saved = usePrefs((p) => p.saved)
  const file = useRef<HTMLInputElement>(null)
  const put = (text: string) => {
    const got = readPrefs(text)
    if (!got) return say('내 기록 파일이 아니에요. HCJ 에서 내려받은 파일을 넣어 주세요.')
    if (!confirm('지금 기록을 이 파일의 기록으로 모두 바꿀까요? 지금 기록은 되돌릴 수 없어요.')) return
    setPrefs(got); applyTheme(); say('내 기록을 넣었어요.')
  }
  return (
    <div className="flow mine">
      <h1 className="page-h">내 기록</h1>
      <p className="muted">모두 이 브라우저에만 남아요. 다른 기기로 옮기려면 파일로 내려받아 넣어요.</p>
      <div className="portal">
        {LANGS.map((l) => {
          const ls = LESSONS[l], n = ls.filter((x) => done.includes(x.id)).length, q = quiz[l]
          return (
            <section key={l} data-l={l}>
              <h2>{LANG_NAME[l]}<small>{ls.length ? `${n} / ${ls.length}단계` : '준비 중'}</small></h2>
              <div className="bar" aria-hidden><i style={{ width: ls.length ? `${(n / ls.length) * 100}%` : 0 }} /></div>
              <p>수준 {q ? <b>{LEVEL_NAME[q.lv]}</b> : '아직 안 했어요'}{q && <small className="muted"> · {new Date(q.at).toLocaleDateString('ko-KR')}</small>}</p>
              <nav aria-label={`${LANG_NAME[l]} 이어서 하기`}><a href={`/${l}/learn`}>배우기</a><a href={`/${l}/level`}>수준 알아보기</a></nav>
            </section>
          )
        })}
      </div>
      <section className="sec"><h2 className="wiki-h">책갈피</h2>
        {marks.length ? <SeeAlso refs={marks} /> : <p className="muted">항목을 열고 별 단추를 누르면 여기에 모여요.</p>}
      </section>
      <section className="sec"><h2 className="wiki-h">최근에 본 것</h2>
        {recent.length ? <SeeAlso refs={recent} /> : <p className="muted">아직 본 항목이 없어요.</p>}
      </section>
      <section className="sec"><h2 className="wiki-h">작업대에 저장한 것</h2>
        {saved.length ? <ul className="saved">{saved.map((x) => <li key={x.id}><b>{x.name}</b><span className="muted">{new Date(x.at).toLocaleString('ko-KR', { dateStyle: 'short', timeStyle: 'short' })}</span><button type="button" className="btn sm text" onClick={() => openInPlay(x.src, `저장한 ‘${x.name}’`)}>열기</button></li>)}</ul>
          : <p className="muted">작업대에서 ‘저장’ 을 누르면 여기에 모여요.</p>}
      </section>
      <section className="sec"><h2 className="wiki-h">기록 옮기기</h2>
        <div className="acts">
          <button type="button" className="btn line" onClick={() => { savePrefsFile(); say('내 기록을 파일로 내려받았어요.') }}><Download size={16} aria-hidden />파일로 내려받기</button>
          <button type="button" className="btn line" onClick={() => file.current?.click()}><Upload size={16} aria-hidden />파일 넣기</button>
          <input ref={file} type="file" accept="application/json,.json" hidden onChange={(e) => {
            const f = e.target.files?.[0]; if (!f) return
            void f.text().then(put)
            e.target.value = ''
          }} />
          <button type="button" className="btn text danger" onClick={() => { if (confirm('책갈피, 배우기 진도, 수준 결과, 작업대 코드를 모두 지울까요? 되돌릴 수 없어요.')) { resetPrefs(); say('내 기록을 모두 지웠어요.') } }}><RotateCcw size={16} aria-hidden />모두 지우기</button>
        </div>
      </section>
    </div>
  )
}

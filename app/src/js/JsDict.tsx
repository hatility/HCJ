// JS 사전: JS 는 '돌려 봐야' 이해되니 실행을 앞에 둬요.
//  - 목록: 서명(arr.map(fn))처럼 코드 모양으로, 원본을 바꾸는지 · 비동기인지 표시
//  - 항목: 처음 값 → 식 → 결과 그림, 서명 · 넣는 값 · 돌려주는 값을 한 상자에, 그 아래 돌려 보는 편집기와 콘솔
import { useEffect, useMemo } from 'react'
import type { JsEntry, Src } from '../types'
import { jsById } from '../data'
import { noteRecent, refOf } from '../lib/store'
import { Contents, DetailHead, DictHead, DictRows, More, Tips, useDict } from '../ui/dict'
import { Badge, Prose, SeeAlso } from '../ui/bits'
import { DocLayout } from '../ui/DocLayout'
import { Try } from '../ui/Try'
import { Inline, Pre } from '../ui/Pre'
import { JsPic, picOf } from './JsPic'

const KIND_NAME = { syntax: '문법', method: '메서드', prop: '속성', func: '함수', class: '클래스', api: '브라우저 기능', event: '이벤트', idea: '개념' } as const

export function JsDict({ id }: { id: string }) {
  const d = useDict<JsEntry>('js')
  const entry = id ? jsById(id) : undefined
  useEffect(() => { if (entry) noteRecent(refOf('js', entry.id)) }, [entry])
  if (!entry) return (
    <Contents d={d} lang="js" placeholder="메서드나 하고 싶은 일로 찾기"
      cols={[['돌려주는 값', (e) => e.ret && <Prose text={e.ret} />]]} />
  )
  return <DocLayout label="JS 목차" open={entry.id} index={<><DictHead d={d} lang="js" placeholder="메서드나 하고 싶은 일로 찾기" /><DictRows d={d} lang="js" current={id} /></>} main={<JsDetail key={entry.id} e={entry} />} />
}

function JsDetail({ e }: { e: JsEntry }) {
  const hasPage = !!e.html?.trim()
  const pic = picOf(e.id)
  const start = useMemo<Src>(() => ({ html: e.html ?? '', css: e.css ?? '', js: e.code, ...(e.module ? { module: true } : {}) }), [e])
  return (
    <article className="detail" tabIndex={-1} aria-labelledby="dh">
      <DetailHead lang="js" e={e} badges={<>
        <Badge tone="accent">{KIND_NAME[e.kind]}</Badge>
        {e.mut === true && <Badge tone="warn" title="부른 배열 · 객체 자체가 바뀌어요">원본을 바꿔요</Badge>}
        {e.mut === false && <Badge tone="ok" title="원본은 그대로 두고 새 값을 돌려줘요">원본은 그대로</Badge>}
        {e.async && <Badge title="결과를 바로 주지 않고 프로미스로 줘요. await 로 기다려요">프로미스를 돌려줘요</Badge>}
      </>} />
      <p className="lead"><Prose text={e.easy} /></p>
      {pic && (pic.to !== undefined || pic.rows) && <JsPic p={pic} big />}
      {(e.sig || e.params?.length || e.ret) && (
        <div className="sig">
          {e.sig && <div className="sig-line"><Inline code={e.sig} lang="js" /></div>}
          {(e.params?.length || e.ret) && (
            <dl className="sig-parts">
              {e.params?.map(([n, ko]) => <div key={n}><dt><code>{n}</code></dt><dd><Prose text={ko} /></dd></div>)}
              {e.ret && <div className="ret"><dt>돌려주는 값</dt><dd><Prose text={e.ret} /></dd></div>}
            </dl>
          )}
        </div>
      )}
      <More pro={e.pro} />
      <section className="sec">
        <h3>돌려 보기 <small>{e.norun ? '여기서는 돌릴 수 없는 예시라 코드만 보여 줘요' : e.manual ? '실행을 누르면 돌아가요' : '고치면 다시 돌아가요'}</small></h3>
        {e.norun ? <Pre lang="js" code={e.code} copy />
          : <Try edit={['js']} start={start} console preview={hasPage} runOnOpen={!e.manual} auto={!e.manual} playNote={`JS 사전의 ${e.name} 예시`} frameTitle={`${e.name} 예시 실행 화면`} />}
      </section>
      <Tips tips={e.tips} />
      {e.see?.length ? <section className="sec"><h3>함께 보기</h3><SeeAlso refs={e.see} from="js" /></section> : null}
    </article>
  )
}

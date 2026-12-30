// JS 사전: JS 는 '돌려 봐야' 이해되니 실행을 앞에 둬요.
//  - 목록: 서명(arr.map(fn))처럼 코드 모양으로, 원본을 바꾸는지 · 비동기인지 표시
//  - 항목: 처음 값 → 식 → 결과 그림, 서명 · 넣는 값 · 돌려주는 값을 한 상자에, 그 아래 돌려 보는 편집기와 콘솔
import { useEffect, useMemo } from 'react'
import type { JsEntry, Lang, Src } from '../types'
import { jsById } from '../data'
import { noteRecent, refOf } from '../lib/store'
import { Contents, DetailHead, DictHead, DictRows, More, Tips, VsTable, useDict } from '../ui/dict'
import { Badge, Prose, Related, seams } from '../ui/bits'
import { DocLayout } from '../ui/DocLayout'
import { Try } from '../ui/Try'
import { Inline, Pre } from '../ui/Pre'
import { Why, useSwap } from '../ui/Why'
import { Hit, JsPic, Talk } from './JsPic'

const KIND_NAME: Partial<Record<JsEntry['kind'], string>> = { syntax: '문법', method: '메서드', prop: '속성', func: '함수', class: '클래스', api: '브라우저 기능', event: '이벤트', idea: '개념', msg: '오류 글', why: '왜 안 되지?', vs: '헷갈리는 짝' }
const JS_ONLY: Lang[] = ['js'], ALL_CODE: Lang[] = ['js', 'html', 'css']

export function JsDict({ id }: { id: string }) {
  const d = useDict<JsEntry>('js')
  const entry = id ? jsById(id) : undefined
  useEffect(() => { if (entry) noteRecent(refOf('js', entry.id)) }, [entry])
  if (!entry) return (
    <Contents d={d} lang="js" placeholder="메서드나 하고 싶은 일로 찾기"
      cols={[['돌려주는 값', (e) => e.ret && <Prose text={e.ret} />]]} />
  )
  return <DocLayout e={entry} label="JS 목차" index={<><DictHead d={d} lang="js" placeholder="메서드나 하고 싶은 일로 찾기" /><DictRows d={d} lang="js" current={id} /></>} main={<JsDetail key={entry.id} e={entry} />} />
}

function JsDetail({ e }: { e: JsEntry }) {
  const hasPage = !!e.html?.trim(), pic = e.kind === 'vs' || e.kind === 'why' ? undefined : e.pic, broken = e.kind === 'why' ? '안 되는 코드' : '틀린 코드'
  // 오류 글과 왜 안 되지? 는 틀린 코드부터 돌려서 무슨 일이 나는지 봐요. 단추로 고친 코드와 바꿔 봐요
  const { wrong, swap, onEdit } = useSwap(e, broken)
  const start = useMemo<Src>(() => ({ html: e.html ?? '', css: e.css ?? '', js: wrong ? e.bad! : e.code, ...(e.module ? { module: true } : {}) }), [e, wrong])
  return (
    <article className="detail" tabIndex={-1} aria-labelledby="dh">
      <DetailHead lang="js" e={e} badges={<>
        {KIND_NAME[e.kind] && <Badge tone="accent">{KIND_NAME[e.kind]}</Badge>}
        {e.mut === true && <Badge tone="warn" title="부른 배열 · 객체 자체가 바뀌어요">원본을 바꿔요</Badge>}
        {e.mut === false && <Badge tone="ok" title="원본은 그대로 두고 새 값을 돌려줘요">원본은 그대로</Badge>}
        {e.async && <Badge title="결과를 바로 주지 않고 프로미스로 줘요. await 로 기다려요">프로미스를 돌려줘요</Badge>}
      </>} />
      <p className="lead"><Prose text={e.easy} /></p>
      <VsTable e={e} />
      {e.kind === 'why' && <Why lang="js" e={e} />}
      {e.says && <dl className="says term">{e.says.map((s, i) => <div key={i}><dt>{['크롬 · 엣지', '사파리', '파이어폭스'][i]}</dt><dd>{s}</dd></div>)}</dl>}
      {e.hit && <Hit hit={e.hit} big />}
      {e.talk && <Talk talk={e.talk} big />}
      {pic && (pic.to !== undefined || pic.rows) && <JsPic p={pic} big />}
      {(e.sig || e.params?.length || e.ret) && (
        <div className="sig">
          {e.sig && <div className="sig-line"><Inline code={e.sig} lang="js" /></div>}
          {(e.params?.length || e.ret) && (
            <dl className="sig-parts">
              {e.params?.map(([n, ko]) => <div key={n}><dt><code>{seams(n)}</code></dt><dd><Prose text={ko} /></dd></div>)}
              {e.ret && <div className="ret"><dt>돌려주는 값</dt><dd><Prose text={e.ret} /></dd></div>}
            </dl>
          )}
        </div>
      )}
      <More pro={e.pro} />
      <section className="sec">
        <h3>돌려 보기 <small>{e.norun ? '여기서는 돌릴 수 없는 예시라 코드만 보여 줘요' : e.bad ? `${broken}와 고친 코드를 견줘 보세요` : e.manual ? '실행을 누르면 돌아가요' : '고치면 다시 돌아가요'}</small></h3>
        {swap}
        {e.norun ? <Pre lang="js" code={wrong ? e.bad! : e.code} copy />
          : <Try edit={e.kind === 'make' && hasPage ? ALL_CODE : JS_ONLY} start={start} onEdit={onEdit} console={e.kind !== 'make' || !hasPage || /console\./.test(e.code)} preview={hasPage} runOnOpen={!e.manual} auto={!e.manual} playNote={`JS 사전의 ${e.name} 예시`} frameTitle={`${e.name} 예시 실행 화면`} />}
      </section>
      <Tips tips={e.tips} />
      <Related lang="js" e={e} />
    </article>
  )
}

// HTML 사전: HTML 은 '무엇이 어디에 들어가는지'가 핵심이라 구조를 먼저 보여 줘요.
//  - 목록: 태그 모양(<p>)으로, 줄 전체를 차지하는지(블록) 글자처럼 놓이는지(인라인) 표시
//  - 페이지 지도: 웹 페이지 뼈대 그림에서 구역을 눌러 태그를 찾아요 (처음 배우는 사람용)
//  - 항목: 고쳐 보는 미리보기, 어디에 넣나요 · 안에 무엇을 넣나요, 자주 쓰는 속성
import { useEffect, useMemo } from 'react'
import type { HtmlEntry, Lang, Src } from '../types'
import { entryHref, htmlById } from '../data'
import { withBase } from '../lib/run'
import { noteRecent, refOf } from '../lib/store'
import { Contents, DetailHead, DictHead, DictRows, More, Tips, VsTable, useDict } from '../ui/dict'
import { Badge, Prose, Say, Related, cx, koSpace, useLevel } from '../ui/bits'
import { DocLayout } from '../ui/DocLayout'
import { Try } from '../ui/Try'
import { Why, useSwap } from '../ui/Why'

export const BOX_NAME = { block: '블록', inline: '인라인', hidden: '화면에 없음', etc: '정해진 자리', svg: 'SVG 안', math: '수식 안' } as const
const BOX_HINT = { block: '줄 하나를 통째로 차지해요', inline: '글자처럼 줄 안에 놓여요', hidden: '화면에 그려지지 않아요', etc: '표의 칸, 목록의 줄, 떠 있는 창처럼 정해진 자리에 놓여요', svg: '<svg> 안에서만 써요', math: '<math> 안에서만 써요' } as const
/** 이름표 · 속성 표의 [제목, 첫 칸]. 적지 않은 종류는 '자주 쓰는 속성' 이에요 */
const KIND_NAME: Partial<Record<HtmlEntry['kind'], string>> = { attr: '속성', input: 'input 의 type', char: '특수 문자', role: '역할', why: '왜 안 되지?', vs: '헷갈리는 짝' }
const ATTR_HEAD: Partial<Record<HtmlEntry['kind'], [string, string]>> = { attr: ['쓸 수 있는 값', '값'], char: ['글자마다', '적는 법'], role: ['같이 쓰는 속성', '속성'] }
const ALL_CODE: Lang[] = ['html', 'css'], HTML_ONLY: Lang[] = ['html']

export function HtmlDict({ id }: { id: string }) {
  const d = useDict<HtmlEntry>('html')
  const entry = id ? htmlById(id) : undefined
  useEffect(() => { if (entry) noteRecent(refOf('html', entry.id)) }, [entry])
  if (!entry) return (
    <Contents d={d} lang="html" placeholder="태그나 하고 싶은 일로 찾기"
      cols={[['놓이는 꼴', (e) => e.box && BOX_NAME[e.box]]]}
      above={d.family === 'frame' && <PageMap />} />
  )
  return <DocLayout e={entry} label="HTML 목차" index={<><DictHead d={d} lang="html" placeholder="태그나 하고 싶은 일로 찾기" /><DictRows d={d} lang="html" current={id} /></>} main={<HtmlDetail key={entry.id} e={entry} />} />
}

/** 고쳐 본 코드의 그림 이름을 미리보기용 그림으로 바꿔요 (code 와 view 를 견줘서 짝을 찾아요) */
export function viewMap(e: HtmlEntry): (html: string) => string {
  if (!e.view) return (h) => h
  const attrs = (s: string) => [...s.matchAll(/\b(src|poster|srcset|data|href)="([^"]*)"/g)].map((m) => m[2])
  const a = attrs(e.code), b = attrs(e.view)
  const pairs = a.length === b.length ? a.map((x, i) => [x, b[i]] as const).filter(([x, y]) => x !== y) : []
  return (h) => pairs.reduce((out, [x, y]) => out.split(`"${x}"`).join(`"${y}"`), h)
}

function HtmlDetail({ e }: { e: HtmlEntry }) {
  const level = useLevel()
  // 왜 안 되지? 는 안 되는 코드부터 보여 줘요. 단추로 고친 코드와 바꿔 봐요
  const { wrong, swap, onEdit } = useSwap(e)
  const start = useMemo<Src>(() => ({ html: wrong ? e.bad! : e.code, css: e.css ?? '' }), [e, wrong])
  const fix = useMemo(() => viewMap(e), [e])
  const prep = useMemo(() => (s: Src): Src => ({ html: fix(s.html ?? ''), css: withBase(s.css ?? '') }), [fix])
  const attrs = e.attrs ?? []
  // 속성 항목의 표는 값의 목록이거나, 그 속성과 같이 쓰는 속성들이에요. 제 이름이 들어 있으면 뒤의 것이에요
  const self = e.kind === 'attr' && attrs.some(([n]) => e.name.split(' · ').some((x) => x.split('=')[0] === n.split(' · ')[0]))
  const [attrTitle, attrCol] = self ? ATTR_HEAD.role! : ATTR_HEAD[e.kind] ?? ['자주 쓰는 속성', '속성']
  return (
    <article className="detail" tabIndex={-1} aria-labelledby="dh">
      <DetailHead lang="html" e={e} badges={<>
        {e.box && <Badge tone="accent" title={BOX_HINT[e.box]}>{BOX_NAME[e.box]}</Badge>}
        {e.void && <Badge title="여는 태그만 쓰고 닫는 태그를 쓰지 않아요">닫는 태그 없음</Badge>}
        {KIND_NAME[e.kind] && <Badge>{KIND_NAME[e.kind]}</Badge>}
        {e.role && <Badge title="화면 낭독기가 알려 주는 이 요소의 역할 (ARIA role)">역할 {e.role}</Badge>}
      </>} />
      <p className="lead"><Prose text={e.easy} /></p>
      <VsTable e={e} />
      {e.bad && <Why lang="html" e={e} />}
      <More pro={e.pro} />

      <section className="sec">
        <h3>직접 고쳐 보기 <small>고치면 아래 화면이 바로 바뀌어요</small></h3>
        {e.nosee && <p className="note">{e.bad ? '이 실행 화면에서는 두 코드가 똑같이 보여요. 달라지는 모습은 맨 위의 그림으로 봐 주세요.' : <>{e.kind === 'attr' ? '이 속성은' : '이 요소는'} 화면에 따로 보이지 않아요. 코드가 어디에 들어가는지 보고, 필요하면 작업대에서 문서 전체로 써&nbsp;보세요.</>}</p>}
        {swap}
        <Try edit={e.kind === 'make' ? ALL_CODE : HTML_ONLY} start={start} prep={prep} onEdit={onEdit} playNote={`HTML 사전의 ${e.name} 예시`} frameTitle={`${e.name} 예시 실행 화면`} />
        {e.say && <div className="heard"><Say text={e.say} /><small>화면 낭독기는 이렇게 읽어요. 낭독기마다 말은 조금씩&nbsp;달라요.</small></div>}
      </section>

      {(e.parent?.length || e.child?.length) ? (
        <section className="sec">
          <h3>어디에 넣나요</h3>
          <Nest e={e} />
        </section>
      ) : null}

      {attrs.length > 0 && (
        <section className="sec">
          <h3>{attrTitle}</h3>
          <div className="tbl-wrap"><table className="tbl stack">
            <thead><tr><th>{attrCol}</th><th>뜻</th>{attrs.some((a) => a[2]) && <th>{e.kind === 'char' ? '번호' : '값 예'}</th>}</tr></thead>
            <tbody>{attrs.map(([n, ko, v]) => <tr key={n}><td><code>{n}</code></td><td><Prose text={ko} /></td>{attrs.some((a) => a[2]) && <td className="vals">{v}</td>}</tr>)}</tbody>
          </table></div>
        </section>
      )}
      <Tips tips={e.tips} />
      {level === 'pro' && (e.box || e.role) && (
        <section className="sec"><h3>한눈에</h3>
          <dl className="facts">
            {e.box && <div><dt>놓이는 꼴</dt><dd>{BOX_NAME[e.box]} <small className="muted">{BOX_HINT[e.box]}</small></dd></div>}
            {e.kind === 'el' && <div><dt>닫는 태그</dt><dd>{e.void ? '없어요 (void 요소)' : '있어요'}</dd></div>}
            {e.role && <div><dt>암묵적 역할 (ARIA&nbsp;role)</dt><dd><code>{e.role}</code></dd></div>}
          </dl>
        </section>
      )}
      <Related lang="html" e={e} />
    </article>
  )
}

/** 어디에 넣나요 · 안에 무엇을 넣나요: 부모 → 나 → 자식을 겹친 상자로 보여 줘요 */
function Nest({ e }: { e: HtmlEntry }) {
  const tag = (id: string) => { const x = htmlById(id); return x ? <a key={id} href={entryHref('html', id)} className="nest-tag"><code>{koSpace(x.name)}</code></a> : <span key={id} className="nest-tag"><code>{`<${id}>`}</code></span> }
  return (
    <div className="nest">
      {e.parent?.length ? <div className="nest-row"><span className="nest-k">이 안에 넣어요</span><div className="nest-tags">{e.parent.map(tag)}</div></div> : null}
      <div className="nest-box">
        <code className="nest-me">{e.name}</code>
        {e.child?.length ? <div className="nest-row in"><span className="nest-k">안에 주로 넣는 것</span><div className="nest-tags">{e.child.map(tag)}</div></div> : e.box !== 'svg' && <p className="nest-none">{e.void ? '닫는 태그가 없어서 안에 아무것도 넣지 않아요.' : '안에는 주로 글자를 넣어요.'}</p>}
      </div>
    </div>
  )
}

/** 페이지 지도: 웹 페이지의 뼈대 그림. 구역을 누르면 그 태그가 열려요 */
function PageMap() {
  // 구역은 상자로 두고, 이름표만 링크예요 (구역 안에 구역이 있어서 링크끼리 겹치지 않게)
  const t = (id: string, label?: string, cls?: string, children?: React.ReactNode) => {
    const e = htmlById(id)
    return (
      <div className={cx('pm', cls, !e && 'off')}>
        {e ? <a className="pm-tag" href={entryHref('html', id)} title={e.ko} aria-label={`${label ?? e.name} ${e.ko}`}>{label ?? `<${id}>`}</a> : <span className="pm-tag">{label ?? `<${id}>`}</span>}
        {children}
      </div>
    )
  }
  return (
    <div className="pagemap">
      <p className="pm-help">웹 페이지는 대개 이렇게 생겼어요. 궁금한 곳을 눌러 보세요.</p>
      <div className="pm-page">
        {t('header', '<header>', 'pm-header', <div className="pm-in">{t('h1', '<h1>', 'pm-sm')}{t('nav', '<nav>', 'pm-sm', <div className="pm-in">{t('a', '<a>', 'pm-xs')}{t('a', '<a>', 'pm-xs')}</div>)}</div>)}
        <div className="pm-mid">
          {t('main', '<main>', 'pm-main', (
            <div className="pm-in col">
              {t('article', '<article>', 'pm-sm', (
                <div className="pm-in col">
                  {t('h1', '<h2>', 'pm-xs')}
                  {t('p', '<p>', 'pm-xs', <div className="pm-in">{t('strong', '<strong>', 'pm-xxs')}{t('a', '<a>', 'pm-xxs')}</div>)}
                  {t('img', '<img>', 'pm-xs pm-img')}
                  {t('ul', '<ul>', 'pm-xs', <div className="pm-in col">{t('li', '<li>', 'pm-xxs')}{t('li', '<li>', 'pm-xxs')}</div>)}
                </div>
              ))}
              {t('form', '<form>', 'pm-sm', <div className="pm-in">{t('label', '<label>', 'pm-xxs')}{t('input', '<input>', 'pm-xxs')}{t('button', '<button>', 'pm-xxs')}</div>)}
              {t('table', '<table>', 'pm-sm', <div className="pm-in">{t('th', '<th>', 'pm-xxs')}{t('td', '<td>', 'pm-xxs')}</div>)}
            </div>
          ))}
          {t('aside', '<aside>', 'pm-aside')}
        </div>
        {t('footer', '<footer>', 'pm-footer', <div className="pm-in">{t('address', '<address>', 'pm-xs')}{t('small', '<small>', 'pm-xs')}</div>)}
      </div>
      <p className="pm-help">회색인 곳은 아직 사전에 없는 태그예요.</p>
    </div>
  )
}

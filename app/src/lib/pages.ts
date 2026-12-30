// 주소 → 화면 → 그 화면의 이름 · 설명 · 그림. 브라우저 탭 이름과 링크 미리보기(OG)가 같이 써요.
// 브라우저 없이도 도는 파일이에요: 빌드할 때 vite.config.ts 가 불러서 주소마다 HTML 한 장을 만들어요.
//  /                     홈
//  /html · /css · /js    그 언어의 목차          /html/w/button      항목 열기
//  /html?f=form          묶음 하나만             /html?f=all         모든 항목
//  /html/learn           배우기 (목록)           /html/learn/3       세 번째 단계
//  /html/level           수준 알아보기           /html/tools/…       도구
//  /css/sass             Sass (CSS 에만)         /css/sass/mixin     그 가운데 하나
//  /play                 작업대                  /play/s/<코드>      나눔 링크로 열기 (주소에는 # 뒤에 적어요. route.ts 를 봐요)
//  /mine                 내 기록                 /about              이 사이트에 대해
//  /check                자가 점검 (모든 예시를 돌려 봐요)
//  /503                  응답 번호만 적으면 그 번호의 항목으로 가요 (숨겨 둔 것)
import type { Lang } from '../types'
import { ALL, LESSONS, byId, entryHref } from '../data'
import { FAMILIES, LANGS, LANG_NAME, LANG_ROLE, TOOLS } from '../data/plan'
import { SASS_ALL, sassById, sassHref } from '../data/sass'

export type Page = 'home' | Lang | 'play' | 'mine' | 'about' | 'check'
export type Sub = '' | 'w' | 'learn' | 'level' | 'tools' | 'sass' | 's'
export interface Route {
  page: Page; sub: Sub; arg: string; q: URLSearchParams
  /** '/css/w/gap' · '/html?f=form' */
  path: string
  /** 뒤로 · 앞으로 가기로 왔을 때 되돌릴 스크롤 자리 (새로 온 화면이면 없어요) */
  y?: number
  /** 없는 주소예요 (모르는 화면 이름) */
  bad: boolean
}

const SCREENS = ['html', 'css', 'js', 'play', 'mine', 'about', 'check']
const SUBS = ['w', 'learn', 'level', 'tools', 'sass', 's']
const safe = (s: string) => { try { return decodeURIComponent(s) } catch { return s } }
export const isLang = (p: string): p is Lang => p === 'html' || p === 'css' || p === 'js'

export function parse(path: string): Route {
  // 응답 번호만 적으면 그 번호의 항목이에요: /503 → /js/w/http-503. /404 와 /418 에는 숨겨 둔 화면이 따로 있어요 (App.tsx 의 Lost)
  const n = /^\/(?!404|418)(\d{3})$/.exec(path)?.[1]
  if (n && byId('js', `http-${n}`)) return parse(entryHref('js', `http-${n}`))
  const [at, query = ''] = path.split('?')
  const [, a = '', b = '', c = ''] = at.split('/')
  const page = (SCREENS.includes(a) ? a : 'home') as Page
  const sub = (SUBS.includes(b) ? b : '') as Sub
  return { page, sub, arg: safe(c), q: new URLSearchParams(query), path, bad: (!!a && page !== a) || (!!b && sub !== b) }
}

export const familyOf = (lang: Lang, id: string | null) => FAMILIES[lang].find((f) => f.id === id)
const lessonOf = (r: Route) => (isLang(r.page) && r.sub === 'learn' ? LESSONS[r.page][Number(r.arg) - 1] : undefined)
/**
 * 주소가 가리키는 것이 없어요. 이름이 바뀐 항목이나 잘못 적힌 주소면 다른 화면을 말없이 보여 주지 않아요.
 * 서버(deploy/nginx.conf)는 화면마다 있는 파일로 답해서, 목록(PAGES)에 없는 주소에는 404 를 줘요. 화면도 같은 규칙을 따라요.
 * 둘만 달라요: 나눔 링크의 코드(/play/s/…)와, 항목 이름을 지운 주소(/css/w)예요. 뒤의 것은 목록을 보여 주고 서버도 목록 주소로 보내요
 */
export const lost = (r: Route) => r.bad || !(PATHS.has(r.path.split('?')[0].replace(/(.)\/$/, '$1')) || (r.page === 'play' && r.sub === 's' && !!r.arg) || (isLang(r.page) && r.sub === 'w' && !r.arg))

const WHAT: Record<Lang, string> = { html: '태그와 속성', css: '속성과 선택자', js: '문법과 메서드' }
/** 그 화면의 이름과 한두 줄 설명 */
export function metaOf(r: Route): { title: string; desc: string } {
  if (lost(r)) return { title: '없는 주소', desc: '주소가 잘못 적혔거나 이름이 바뀐 것일 수 있어요.' }
  if (!isLang(r.page)) {
    return {
      home: { title: 'HCJ · 눈으로 배우는 HTML · CSS · JS 사전', desc: '글보다 그림을 먼저 보여 주는 사전이에요. 눈으로 보고, 눌러 보고, 고쳐 보세요. 가입 없이 바로 써요.' },
      play: { title: '작업대', desc: 'HTML · CSS · JS 를 직접 써서 바로 돌려 봐요. 이름을 붙여 저장하고, 링크로 나눌 수 있어요.' },
      mine: { title: '내 기록', desc: '책갈피, 배우기 진도, 작업대 코드예요. 이 브라우저에만 남아요.' },
      about: { title: '이 사이트에 대해', desc: '글보다 눈으로 배우는 사람을 위해 만들었어요. 먼저 보고, 눌러 보고, 고쳐 봐요.' },
      check: { title: '자가 점검', desc: '사전의 예시를 모두 돌려 보고, 틀린 것이 있으면 알려 줘요.' },
    }[r.page]
  }
  const l = r.page, L = LANG_NAME[l], f = familyOf(l, r.q.get('f')), lesson = lessonOf(r)
  if (r.sub === 'w' && r.arg) { const e = byId(l, r.arg)!; return { title: `${e.name} ${e.ko} · ${L} 사전`, desc: e.easy } }
  if (lesson) return { title: `${lesson.title} · ${L} 배우기 ${r.arg}단계`, desc: lesson.goal }
  if (r.sub === 'learn') return { title: `${L} 처음 배우기`, desc: `${LESSONS[l].length}단계예요. 한 단계에 5분쯤 걸려요. 설명을 읽고 편집기에서 직접 고치면 할 일마다 체크가 켜져요.` }
  if (r.sub === 'level') return { title: `${L} 수준 알아보기`, desc: '몇 문제를 풀면 내가 어디쯤인지, 무엇을 더 보면 좋을지 알려 줘요.' }
  if (r.sub === 'tools') { const [, name, line] = TOOLS[l].find(([id]) => id === r.arg) ?? TOOLS[l][0]; return { title: `${name} · ${L} 도구`, desc: line } }
  if (r.sub === 'sass') {
    const x = sassById(r.arg)
    return x ? { title: `${x.ko} ${x.name} · Sass`, desc: x.line } : { title: 'Sass · CSS', desc: `CSS 를 대신 적어 주는 말이에요. ${SASS_ALL.length}개를 한 쪽에 하나씩, 만들어진 CSS 와 나란히 봐요.` }
  }
  if (f) {
    const list = ALL[l].filter((e) => f.cats.includes(e.cat))
    return { title: `${f.ko} · ${L} 사전`, desc: `${[...list].sort((a, b) => a.lv - b.lv).slice(0, 4).map((e) => e.ko).join(', ')} 같은 ${list.length}개를 그림으로 찾아봐요.` }
  }
  return { title: `${L} 사전`, desc: `${WHAT[l]} ${ALL[l].length}개를 그림으로 찾아봐요. 눌러 보고 고쳐 보면서 ${LANG_ROLE[l]} 배워요.` }
}
/** 브라우저 탭에 보일 이름 */
export const tabTitle = (r: Route) => metaOf(r).title + (r.page === 'home' && !lost(r) ? '' : ' · HCJ')

/** 주소마다 파일 하나: '/css/w/gap' → 'css/w/gap', '/html?f=form' → 'html-form' (deploy/nginx.conf 의 $fam 과 같은 규칙이에요) */
export const fileOf = (path: string) => path.slice(1).replace('?f=', '-') || 'index'
/** 미리보기 그림을 같이 쓰는 화면: 모두 보기는 목차의 것, 도구 첫 화면은 첫 도구의 것, 나눌 일이 없는 화면은 첫 화면의 것 */
export function ogOf(path: string): string {
  const r = parse(path)
  return r.page === 'mine' || r.page === 'check' ? ogOf('/')
    : isLang(r.page) && r.q.get('f') === 'all' ? ogOf(`/${r.page}`)
    : isLang(r.page) && r.sub === 'tools' && !r.arg ? ogOf(`/${r.page}/tools/${TOOLS[r.page][0][0]}`)
    : `/og/${fileOf(path)}.png`
}
/** 사이트의 모든 주소 */
export const PAGES: string[] = ['/', '/play', '/mine', '/about', '/check', ...LANGS.flatMap((l) => [
  `/${l}`, `/${l}?f=all`, ...FAMILIES[l].map((f) => `/${l}?f=${f.id}`),
  `/${l}/learn`, ...LESSONS[l].map((_, i) => `/${l}/learn/${i + 1}`), `/${l}/level`,
  `/${l}/tools`, ...TOOLS[l].map(([id]) => `/${l}/tools/${id}`),
  ...(l === 'css' ? ['/css/sass', ...SASS_ALL.map((x) => sassHref(x.id))] : []),
  ...ALL[l].map((e) => entryHref(l, e.id)),
])]
const PATHS = new Set(PAGES.map((p) => p.split('?')[0]))
/** 검색 로봇에 알릴 주소 (사이트 지도). 내 기록 · 자가 점검은 찾을 것이 없고, 모두 보기는 목차와 같은 내용이라 빼요 */
export const SITEMAP: string[] = PAGES.filter((p) => !/^\/(mine|check)$/.test(p) && !p.endsWith('?f=all'))

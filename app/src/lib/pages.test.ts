// 사이트의 모든 주소: 저마다 제 화면 · 제목 · 설명 · 미리보기 그림이 있는지
import { describe, expect, it } from 'vitest'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { PAGES, SITEMAP, fileOf, lost, metaOf, ogOf, parse, tabTitle } from './pages'

const twice = (list: string[]) => list.filter((x, i) => list.indexOf(x) !== i)
/** 다른 주소와 같은 화면을 보여 주는 주소 (모두 보기 · 도구 첫 화면) */
const same = (p: string) => /\?f=all$|\/tools$/.test(p)

describe('주소', () => {
  it('모든 주소가 제 화면을 열어요', () => {
    expect(PAGES.filter((p) => lost(parse(p)) || parse(p).path !== p)).toEqual([])
    expect(PAGES.filter((p) => p !== '/' && !/^\/[a-z0-9/-]+(\?f=[a-z]+)?$/.test(p)), '주소에 쓰기 나쁜 글자').toEqual([])
  })
  it('파일 이름과 탭 제목이 겹치지 않아요', () => {
    expect(twice(PAGES.map(fileOf))).toEqual([])
    expect(twice(PAGES.filter((p) => !same(p)).map((p) => tabTitle(parse(p))))).toEqual([])
  })
  it('설명이 있고 빠진 값이 없어요 (항목은 undefined 를 설명할 때가 있어서 빼요)', () => {
    expect(PAGES.filter((p) => { const { title, desc } = metaOf(parse(p)); return desc.length < 12 || (!p.includes('/w/') && /undefined/.test(title + desc)) })).toEqual([])
  })
  it('미리보기 그림이 모두 있고, 남는 그림이 없어요 (없으면 npm run og)', () => {
    const want = new Set(PAGES.map(ogOf))
    expect([...want].filter((f) => !existsSync('public' + f))).toEqual([])
    const have = (readdirSync('public/og', { recursive: true }) as string[]).filter((f) => f.endsWith('.png')).map((f) => '/og/' + f)
    expect(have.filter((f) => !want.has(f))).toEqual([])
  })
  it('사이트 지도에는 찾을 것이 있는 주소만 한 번씩 들어가요', () => {
    expect(SITEMAP).toContain('/css/w/gap'); expect(SITEMAP).toContain('/'); expect(SITEMAP).toContain('/html?f=form')
    expect(SITEMAP.filter((p) => /^\/(mine|check)/.test(p) || p.endsWith('?f=all'))).toEqual([])
    expect(twice(SITEMAP)).toEqual([])
    // nginx 가 주소의 앞부분을 채워요
    const conf = readFileSync('deploy/nginx.conf', 'utf8')
    expect(conf).toContain('location = /sitemap.xml'); expect(readFileSync('public/robots.txt', 'utf8')).toContain('Sitemap: __ORIGIN__/sitemap.xml')
  })
  it('없는 주소는 없다고 알려요', () => {
    for (const p of ['/hello', '/css/w/no-such', '/css/learn/99', '/html/nope']) expect(metaOf(parse(p)).title, p).toBe('없는 주소')
    // 서버가 404 로 답하는 주소는 화면도 없다고 해요
    for (const p of ['/css/learn/03', '/css/w/gap/extra', '/css/tools/nope', '/css/level/nope', '/play/s', '/play/w', '/mine/w', '/index', '/css/w/gap.html']) expect(lost(parse(p)), p).toBe(true)
    for (const p of ['/play/s/jabc', '/css/', '/css/w', '/css/w/', '/check?auto', '/css/w/gap?x=1']) expect(lost(parse(p)), p).toBe(false)
  })
  it('응답 번호만 적은 주소는 그 번호의 항목을 열어요. 404 와 418 은 숨겨 둔 화면이에요', () => {
    expect(parse('/503').path).toBe('/js/w/http-503')
    for (const p of ['/404', '/418', '/999', '/5033']) expect(lost(parse(p)), p).toBe(true)
  })
  it('묶음 주소의 파일 이름이 nginx 의 규칙과 같아요', () => {
    expect(fileOf('/html?f=form')).toBe('html-form')
    expect(readFileSync('deploy/nginx.conf', 'utf8')).toContain('-$arg_f')
  })
  it('nginx 는 미리보기의 주소 두 곳에만 접속한 주소를 붙여요', () => {
    // 이름이 / 로 시작하는 항목(주석 · 정규식)이 있어서, content="/ 만 보고 고치면 제목이 깨져요 (2026-12-11 실제로 났어요)
    expect([...readFileSync('deploy/nginx.conf', 'utf8').matchAll(/^\s*sub_filter '(.*?)' /gm)].map((m) => m[1])).toEqual(['og:url" content="/', 'og:image" content="/'])
    expect(PAGES.filter((p) => metaOf(parse(p)).title[0] === '/').length).toBeGreaterThan(0)
  })
})

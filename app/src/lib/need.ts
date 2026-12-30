// 본문이 올 때까지 기다리기. 사이트는 처음에 가벼운 색인만 받고, 본문은 화면이 필요로 할 때 받아요 (data/index.ts)
import { useEffect, useSyncExternalStore } from 'react'
import { ALL, type Need, byId, dataVersion, filesOf, hasFailed, isReady, load, onData } from '../data'
import { familyOf, isLang, lost, type Route } from './route'

/** 이 화면이 그리려면 있어야 하는 본문. 항목은 그 항목이 든 파일만, 목록은 보이는 카드들의 파일만이에요. 배우기 · 수준 알아보기 · 도구는 항목의 이름만 써서 받지 않아요 (data/index.ts) */
export function needOf(r: Route): Need[] {
  if (lost(r)) return []
  if (!isLang(r.page)) return r.page === 'home' || r.page === 'about' ? ['seed'] : r.page === 'check' ? ['html', 'css', 'js'] : []
  if (/^(learn|level|tools|sass)$/.test(r.sub)) return []
  const l = r.page, e = r.sub === 'w' ? byId(l, r.arg) : undefined, f = familyOf(l, r.q.get('f'))
  return e ? filesOf(l, [e]) : f ? filesOf(l, ALL[l].filter((x) => f.cats.includes(x.cat))) : r.q.get('f') === 'all' ? [l] : ['seed']
}

/** 그 본문들을 받기 시작하고, 다 왔는지 · 못 받았는지를 알려 줘요 */
export function useReady(need: readonly Need[]): { ready: boolean; failed: boolean; retry: () => void } {
  useSyncExternalStore(onData, dataVersion)
  const go = () => { for (const n of need) load(n).catch(() => { /* 못 받은 것은 failed 로 알려요 */ }) }
  // 다시 받아도 안 되는데 서버는 대답하면, 그사이 새 판이 올라가서 옛 묶음이 없어진 거예요. 그때는 화면을 새로 열어요
  const retry = () => { Promise.all(need.map(load)).catch(() => fetch(location.href, { method: 'HEAD', cache: 'no-store' }).then((r) => { if (r.ok) location.reload() }).catch(() => { /* 아직 끊겨 있어요 */ })) }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(go, [need.join()])
  const ready = isReady(need)
  return { ready, failed: !ready && hasFailed(need), retry }
}

import { expect, it } from 'vitest'
import { toKeys } from './keys'

it('우리말을 칠 때 누른 키로 바꿔요', () => {
  for (const [ko, want] of Object.entries({
    가운데: 'rkdnsep', 버튼: 'qjxms', 뚜벅: 'Enqjr', 없애기: 'djqtdorl', 옮기기: 'dhfarlrl', '많이 밟다': 'aksgdl qkfqek', '의자 왜 외 위 웨 워': 'dmlwk dho dhl dnl dnp dnj',
    // 한영 키를 안 바꾸고 친 말은 치려던 영어가 돼요
    ㅎ메: 'gap', ㅡ메: 'map', ㅠㅕㅅ새ㅜ: 'button', 릳ㅌ: 'flex', ㅗ1: 'h1', ㅔㅁㅇ야ㅜㅎ: 'padding', react: 'react',
  })) expect(toKeys(ko), ko).toBe(want)
})
it('서로 다른 글자는 누른 키도 달라요', () => {
  const all = new Set<string>()
  for (let c = 0xac00; c <= 0xd7a3; c++) all.add(toKeys(String.fromCharCode(c)))
  expect(all.size).toBe(11172)
})

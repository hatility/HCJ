// 우리말을 칠 때 누른 영어 키 (두벌식 자판): '가운데' → rkdnsep. 찾기가 오타를 글자가 아니라 누른 키로 세고, 한영 키를 안 바꾸고 친 말('ㅎ메' → gap)도 알아봐요
const CHO = 'r R s e E f a q Q t T d w W c z x v g'.split(' ')
const JUNG = 'k o i O j p u P h hk ho hl y n nj np nl b m ml l'.split(' ')
const JONG = ' r R rt s sw sg e f fr fa fq ft fx fv fg a q qt t T d w c z x v g'.split(' ')
/** 홀로 선 자음 · 모음 (ㄱ 부터 ㅣ 까지 유니코드 차례) */
const JAMO = [...'r R rt s sw sg e E f fr fa fq ft fx fv fg a q Q qt t T d w W c z x v g'.split(' '), ...JUNG]

export const toKeys = (s: string) => s.replace(/[ㄱ-ㅣ가-힣]/g, (ch) => {
  const n = ch.charCodeAt(0) - 0xac00
  return n < 0 ? JAMO[ch.charCodeAt(0) - 0x3131] : CHO[Math.floor(n / 588)] + JUNG[Math.floor(n / 28) % 21] + JONG[n % 28]
})

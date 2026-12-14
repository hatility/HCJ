// 정규식 도구의 일꾼: 탭과 따로 돌아서, (a+)+$ 처럼 오래 걸리는 정규식도 탭을 멈추지 않아요.
// 다 받아져서 일할 수 있게 되면 'ready' 를 알려요. 도구는 그때부터 시간을 재다가, 너무 오래 걸리면 이 일꾼을 통째로 끝내요.
self.onmessage = (e: MessageEvent<{ pat: string; flags: string; text: string }>) => {
  const { pat, flags, text } = e.data
  try {
    const re = new RegExp(pat, flags)
    const all: { i: number; g: (string | undefined)[] }[] = []
    let more = false
    // g 가 없으면 첫 번째 하나만 찾아요 (JS 의 match · exec 와 같아요)
    for (const m of re.global ? text.matchAll(re) : [re.exec(text)]) {
      if (!m) break
      if (all.length === 200) { more = true; break }
      all.push({ i: m.index, g: [...m] })
    }
    self.postMessage({ ok: true, all, more })
  } catch (err) { self.postMessage({ ok: false, msg: (err as Error).message }) }
}
self.postMessage('ready')

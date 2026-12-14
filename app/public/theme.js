// 첫 그림 전에 밝게 · 어둡게를 정해요. (index.html 에서 가장 먼저 불러요)
;(function () {
  var t = 'auto'
  try { t = (JSON.parse(localStorage.getItem('hcj') || '{}').theme) || 'auto' } catch (e) {}
  var dark = t === 'dark' || (t === 'auto' && matchMedia('(prefers-color-scheme: dark)').matches)
  document.documentElement.dataset.theme = dark ? 'dark' : 'light'
})()

// 첫 화면과 목차의 고른 항목: 처음 만나는 것, 날마다 바뀌는 오늘의 낱말과 알고 있었나요.
import type { Lang } from '../types'

/** 처음 만나는 것: 언어의 목차를 열면 먼저 보이는 열 가지 */
export const FIRST: Record<Lang, string[]> = {
  html: ['h1', 'p', 'a', 'img', 'ul', 'button', 'input', 'label', 'div', 'table'],
  css: ['color', 'background-color', 'font-size', 'text-align', 'width', 'padding', 'margin', 'border', 'border-radius', 'box-shadow'],
  js: ['console-log', 'let', 'const', 'template-literal', 'if', 'for', 'function', 'array-push', 'query-selector', 'add-event-listener'],
}

/** 오늘의 낱말: 언어마다 그림이 또렷한 항목을 하루에 하나씩 (네 주마다 되풀이돼요) */
export const DAILY: Record<Lang, string[]> = {
  html: ['button', 'table', 'details', 'img', 'input-range', 'ul', 'mark', 'select', 'ruby', 'video', 'input-checkbox', 'figure', 'progress', 'kbd', 'legend', 'ol', 'input-color', 'svg', 'textarea', 'blockquote', 'input-date', 'math', 'a', 'meter', 'attr-class', 'input-radio', 'dl', 'dialog'],
  css: ['border-radius', 'box-shadow', 'fn-linear-gradient', 'justify-content', 'object-fit', 'filter', 'text-align', 'border-style', 'rotate', 'background-size', 'font-weight', 'opacity', 'grid-template-columns',
    'line-height', 'aspect-ratio', 'text-decoration', 'flex-direction', 'padding', 'letter-spacing', 'background-repeat', 'align-items', 'text-shadow', 'scale', 'outline-offset', 'gap', 'list-style-type', 'fn-drop-shadow', 'line-clamp'],
  js: ['array-map', 'template-literal', 'array-at', 'array-filter', 'math-max', 'object-keys', 'string-split', 'object-entries', 'array-sort', 'class-list', 'arrow-function', 'date-new', 'array-find', 'array-reduce', 'string-replace', 'set', 'array-join', 'object-literal', 'array-includes', 'json-stringify', 'string-repeat', 'text-content', 'array-slice', 'math-round', 'to-fixed', 'array-push', 'typeof', 'query-selector'],
}

/** [글, 이어지는 항목, 글이 맞는지 돌려 볼 식]. 하루에 하나씩 차례로 나와요. 식은 시험(data.test.ts)이 정말 돌려 봐요 */
export const FACTS: [text: string, ref: string, check?: string][] = [
  ['`<b>` 와 `<strong>` 은 똑같이 굵어 보이지만 뜻이 달라요. `<strong>` 은 중요하다는 뜻이에요.', 'html:strong'],
  ['위아래 `margin` 은 더해지지 않고 겹쳐요. 20px 과 30px 이 만나면 30px 이에요.', 'css:idea-margin-collapse'],
  ['`NaN` 은 자기 자신과도 같지 않아요. `NaN === NaN` 은 `false` 예요.', 'js:number-is-nan', 'NaN !== NaN'],
  ['`sort()` 는 숫자도 글자 차례로 세워요. `[10, 9, 1]` 이 `[1, 10, 9]` 가 돼요.', 'js:array-sort', '[10, 9, 1].sort().join() === "1,10,9"'],

  ['`<label>` 을 이어 두면 글자를 눌러도 체크 상자가 켜져요.', 'html:label'],
  ['`border-radius: 50%` 는 정사각형일 때만 동그라미예요. 긴 상자에서는 타원이 돼요.', 'css:border-radius'],
  ['`0.1 + 0.2` 는 `0.3` 이 아니에요. 끝에 아주 작은 숫자가 더 붙어요.', 'js:floating-point', '0.1 + 0.2 !== 0.3'],
  ['`tomato` 와 `papayawhip` 은 정말로 있는 색 이름이에요.', 'css:val-color-names'],

  ['폼 안의 `<button>` 은 `type` 을 안 적으면 보내기 단추가 돼요.', 'html:button'],
  ['`z-index` 는 `position` 을 정했거나 플렉스 · 그리드 안에 있을 때만 통해요.', 'css:z-index'],
  ['`typeof null` 은 `"object"` 예요. 처음 만들 때의 실수가 지금까지 남았어요.', 'js:typeof', 'typeof null === "object"'],
  ['`"👋".length` 는 `2` 예요. 글자 수가 아니라 저장하는 칸 수를 세요.', 'js:string-length', '"👋".length === 2'],

  ['HTML 에서 빈칸은 열 개를 적어도 하나로 보여요.', 'html:idea-whitespace'],
  ['`opacity: 0` 이면 보이지 않아도 자리를 차지하고, 눌리기까지 해요.', 'css:opacity'],
  ['빈 배열 `[]` 은 조건에서 참이에요. 비었는지는 `length` 로 봐요.', 'js:truthy-falsy', '!![] && ![].length'],
  ['`<details>` 를 쓰면 JS 없이도 접었다 펼 수 있어요.', 'html:details'],

  ['꾸밈으로 넣은 그림은 `alt=""` 로 비워 둬요. 아예 빼면 파일 이름을 읽는 낭독기도 있어요.', 'html:attr-alt'],
  ['가로세로 가운데는 두 줄이면 돼요. `display: grid` 와 `place-items: center` 예요.', 'css:idea-center'],
  ['`"10" - 1` 은 `9` 인데 `"10" + 1` 은 `"101"` 이에요.', 'js:type-conversion', '"10" - 1 === 9 && "10" + 1 === "101"'],
  ['JS 의 달은 0부터 세요. `new Date(2026, 0, 1)` 이 1월 1일이에요.', 'js:date-new', 'new Date(2026, 0, 1).getMonth() === 0'],

  ['`<html lang="ko">` 라고 적어야 낭독기가 한국어 발음으로 읽어요.', 'html:attr-lang'],
  ['`rem` 으로 적은 글자는 보는 사람이 정한 글꼴 크기를 따라 커져요.', 'css:unit-rem'],
  ['`const` 로 만든 배열에도 값을 더할 수 있어요. 다른 배열로 바꿔 끼우지 못할 뿐이에요.', 'js:const', '(() => { const a = []; a.push(1); return a.length === 1 })()'],
  ['`Math.max()` 를 빈손으로 부르면 `-Infinity` 가 나와요.', 'js:math-max', 'Math.max() === -Infinity'],

  ['`<h1>` 부터 `<h6>` 까지의 숫자는 크기가 아니라 글의 차례예요.', 'html:h1'],
  ['위아래 `padding` 을 % 로 적으면 높이가 아니라 부모의 너비로 정해져요.', 'css:padding'],
  ['`setTimeout(fn, 0)` 도 바로 돌지 않아요. 하던 코드가 다 끝난 다음이에요.', 'js:set-timeout'],
  ['`display: none` 으로 숨긴 것은 화면 낭독기도 읽지 않아요.', 'css:idea-hide'],

  ['`readonly` 칸의 값은 같이 보내지고, `disabled` 칸의 값은 빠져요.', 'html:vs-readonly-disabled'],
  ['`p:nth-child(2)` 는 둘째 문단이 아니에요. 형제 가운데 둘째이면서 문단인 것이에요.', 'css:vs-nth-child-of-type'],
  ['`0 || "없음"` 은 `"없음"` 이고 `0 ?? "없음"` 은 `0` 이에요.', 'js:vs-nullish-or', '(0 || "없음") === "없음" && (0 ?? "없음") === 0'],
  ['HTTP 의 `418` 은 ‘나는 찻주전자’라는 뜻이에요. 1998년 만우절 장난에서 나왔어요.', 'js:idea-http-status'],

  ['`&nbsp;` 는 그 자리에서 줄이 나뉘지 않게 붙들어 주는 빈칸이에요.', 'html:char-nbsp'],
  ['`position: sticky` 는 `top` 같은 자리를 함께 적어야 붙어요.', 'css:position-sticky'],
  ['`parseInt("12px")` 은 `12` 인데 `Number("12px")` 은 `NaN` 이에요.', 'js:vs-parse-int-number', 'parseInt("12px") === 12 && Number.isNaN(Number("12px"))'],
  ['`rebeccapurple` 은 CSS 를 알려 온 에릭 마이어의 딸 리베카를 기리며 붙인 색 이름이에요.', 'css:colors-purple'],

  ['구글은 2009년에 `<meta name="keywords">` 를 순위에 쓰지 않는다고 밝혔어요.', 'html:meta-keywords'],
  ['`:is()` 와 `:where()` 는 고르는 것이 똑같아요. `:where()` 는 점수가 늘 0점이에요.', 'css:vs-is-where'],
  ['`[NaN].indexOf(NaN)` 은 못 찾아서 `-1`, `[NaN].includes(NaN)` 은 `true` 예요.', 'js:vs-index-of-includes', '[NaN].indexOf(NaN) === -1 && [NaN].includes(NaN)'],
  ['원판 64개짜리 하노이 탑을 1초에 하나씩 옮기면 5,800억 년이 넘게 걸려요.', 'js:make-hanoi', '(2 ** 64 - 1) / (365.25 * 86400) > 5.8e11'],

  ['`aria-hidden="true"` 로 가려도 Tab 키로는 들어가요. 그래서 단추나 링크는 넣지 않아요.', 'html:aria-hidden'],
  ['휴대폰의 `100vh` 는 주소 줄이 숨었을 때의 높이예요. 지금 보이는 높이는 `100dvh` 예요.', 'css:vs-vh-dvh'],
  ['`Math.round(2.5)` 는 `3` 인데 `Math.round(-2.5)` 는 `-2` 예요.', 'js:vs-rounding', 'Math.round(2.5) === 3 && Math.round(-2.5) === -2'],
  ['백만 개도 차례대로 세워 두면 이진 탐색으로 많아야 20번 만에 찾아요.', 'js:make-binary-search', 'Math.floor(Math.log2(1e6)) + 1 === 20'],

  ['폼에 `method` 를 안 적으면 GET 이라서, 적은 값이 주소에 그대로 보여요.', 'html:vs-get-post'],
  ['`line-height` 는 단위 없이 적어요. 그래야 자식이 자기 글자 크기로 다시 셈해요.', 'css:vs-unitless-line-height'],
  ['`NaN` 은 ‘숫자가 아님’이라는 뜻인데 `typeof NaN` 은 `"number"` 예요.', 'js:vs-is-nan', 'typeof NaN === "number"'],
  ['`sort(() => Math.random() - 0.5)` 로는 고르게 섞이지 않아요. 피셔-예이츠로 섞어요.', 'js:make-shuffle'],

  ['`target="_blank"` 링크는 이제 `rel="noopener"` 를 안 적어도 적은 것처럼 움직여요.', 'html:rel-noopener'],
  ['`user-select: none` 은 글을 지켜 주지 못해요. 소스를 열면 그대로 보여요.', 'css:user-select-none'],
  ['`sort()` 는 원래 배열까지 바꿔요. 그대로 두고 싶으면 `toSorted()` 예요.', 'js:vs-sort-to-sorted', '(() => { const a = [2, 1], b = a.toSorted(); a.push(0); return b.join() === "1,2" && a.sort() === a })()'],
  ['`Promise.resolve().then(fn)` 은 먼저 적은 `setTimeout(fn, 0)` 보다도 먼저 돌아요.', 'js:vs-micro-macro'],

  ['`placeholder` 는 적기 시작하면 사라져요. 무슨 칸인지는 `<label>` 로 알려 줘요.', 'html:vs-placeholder-label'],
  ['`translate` 로 옮긴 상자는 보이는 곳만 달라져요. 원래 자리는 그대로 비어 있어요.', 'css:vs-translate-top'],
  ['오류 글 `Cannot read properties of undefined` 는 점 앞의 값이 비었다는 뜻이에요.', 'js:msg-read-undefined'],
  ['가족 그림 글자 👨‍👩‍👧 는 사람 셋을 보이지 않는 글자로 이은 것이에요.', 'html:char-zero-width', '[..."👨‍👩‍👧"].length === 5'],
]

/** 오늘이 며칠째인지로 고른 자리 (0 부터 n-1). 이 기기의 자정에 바뀌어요 */
export const today = (n: number, at = new Date()) => Math.floor((at.getTime() - at.getTimezoneOffset() * 6e4) / 864e5) % n

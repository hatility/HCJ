// 사전에 실을 항목의 목록 (차례 · 갈래 · 수준). 항목 파일(html/ · css/ · js/)은 여기 있는 id 만 써요.
// 묶음(FAMILIES) → 갈래(CATS) → 항목(PLAN) 순서가 곧 목록 화면의 차례예요.
import type { Lang } from '../types'

export interface Family { id: string; ko: string; cats: string[] }
export interface Cat { ko: string; hint: string }

export const LANGS: Lang[] = ['html', 'css', 'js']
export const LANG_NAME: Record<Lang, string> = { html: 'HTML', css: 'CSS', js: 'JS' }
/** 언어마다 맡은 일 */
export const LANG_ROLE: Record<Lang, string> = { html: '무엇이 있는지', css: '어떻게 보일지', js: '무슨 일이 일어날지' }

/** 언어마다의 도구 (화면은 src/Tools.tsx) */
export const TOOLS: Record<Lang, [id: string, name: string, line: string][]> = {
  html: [['outline', '구조 보기', '제목 차례와 구역을 그려 보고, 자주 하는 실수를 찾아요.'], ['entity', '특수 문자', '< > & 같은 글자를 HTML 표기로 바꾸거나 되돌려요.']],
  css: [['spec', '명시도 견주기', '선택자 여럿 가운데 어느 규칙이 이기는지 알려 줘요.'], ['color', '색 · 대비', '색을 여러 꼴로 바꾸고, 글자와 바탕의 대비를 재요.']],
  js: [['json', 'JSON 정리', 'JSON 을 보기 좋게 펴거나 한 줄로 접고, 틀린 곳을 찾아요.'], ['regex', '정규식 시험', '정규식이 글에서 무엇을 찾는지 칠해 보여 줘요.']],
}

/** 목록 위의 거름 칩. 언어마다 여덟 개까지 */
export const FAMILIES: Record<Lang, Family[]> = {
  html: [
    { id: 'frame', ko: '뼈대', cats: ['doc', 'section'] },
    { id: 'text', ko: '글', cats: ['block', 'list', 'text'] },
    { id: 'table', ko: '표', cats: ['table'] },
    { id: 'form', ko: '폼', cats: ['form', 'input'] },
    { id: 'media', ko: '미디어', cats: ['media', 'embed'] },
    { id: 'active', ko: '동작', cats: ['active', 'script'] },
    { id: 'attr', ko: '속성', cats: ['attr', 'eattr'] },
    { id: 'idea', ko: '개념', cats: ['idea'] },
  ],
  css: [
    { id: 'box', ko: '상자', cats: ['box', 'border'] },
    { id: 'color', ko: '색 · 효과', cats: ['bg', 'effect', 'svg'] },
    { id: 'type', ko: '글자', cats: ['font', 'text', 'listtable'] },
    { id: 'layout', ko: '배치', cats: ['layout', 'flex', 'grid'] },
    { id: 'motion', ko: '움직임', cats: ['motion', 'ui'] },
    { id: 'select', ko: '선택자', cats: ['sel', 'pseudo'] },
    { id: 'value', ko: '값 · 단위', cats: ['unit', 'fn'] },
    { id: 'rule', ko: '규칙 · 개념', cats: ['idea', 'at', 'etc'] },
  ],
  js: [
    { id: 'syntax', ko: '문법', cats: ['basic', 'op', 'flow'] },
    { id: 'func', ko: '함수', cats: ['func', 'class', 'module'] },
    { id: 'value', ko: '값', cats: ['string', 'number', 'date', 'regex'] },
    { id: 'array', ko: '배열', cats: ['array'] },
    { id: 'object', ko: '객체', cats: ['object', 'coll'] },
    { id: 'async', ko: '비동기', cats: ['async', 'error'] },
    { id: 'dom', ko: '화면', cats: ['dom', 'event'] },
    { id: 'web', ko: '브라우저', cats: ['web'] },
  ],
}

export const CATS: Record<Lang, Record<string, Cat>> = {
  html: {
    doc: { ko: '문서 뼈대', hint: '모든 페이지에 들어가는 바탕이에요.' },
    section: { ko: '구역 나누기', hint: '페이지를 머리, 본문, 꼬리로 나눠요.' },
    block: { ko: '글 묶음', hint: '문단, 인용, 그림 설명 같은 덩어리를 만들어요.' },
    list: { ko: '목록', hint: '줄줄이 늘어놓는 것을 묶어요.' },
    text: { ko: '글 속 표시', hint: '문장 안에서 일부에 뜻을 줘요.' },
    table: { ko: '표', hint: '가로줄과 세로줄로 자료를 보여 줘요.' },
    form: { ko: '폼', hint: '사용자가 적고, 고르고, 보내는 곳이에요.' },
    input: { ko: '입력 칸 종류', hint: 'input 은 type 에 따라 모양과 하는 일이 달라져요.' },
    media: { ko: '그림 · 소리 · 영상', hint: '글자가 아닌 것을 보여 줘요.' },
    embed: { ko: '끼워 넣기', hint: '다른 문서나 프로그램을 페이지 안에 넣어요.' },
    active: { ko: '열고 닫기', hint: 'JS 를 쓰지 않아도 열리고 닫혀요.' },
    script: { ko: '스크립트 · 틀', hint: '코드를 넣거나, 나중에 쓸 틀을 둬요.' },
    attr: { ko: '공통 속성', hint: '어느 태그에나 쓸 수 있어요.' },
    eattr: { ko: '요소별 속성', hint: '정해진 태그에서만 뜻이 있어요.' },
    idea: { ko: '개념', hint: '태그를 쓰기 전에 알면 좋은 것이에요.' },
  },
  css: {
    box: { ko: '크기 · 여백', hint: '상자가 얼마나 크고, 얼마나 떨어져 있는지 정해요.' },
    border: { ko: '테두리 · 그림자', hint: '상자의 가장자리를 꾸며요.' },
    bg: { ko: '색 · 배경', hint: '글자색과 상자 뒤를 채워요.' },
    effect: { ko: '효과', hint: '흐리게, 잘라서, 섞어서 보여 줘요.' },
    svg: { ko: 'SVG 꾸밈', hint: 'SVG 그림의 칠과 선을 CSS 로 정해요.' },
    font: { ko: '글자', hint: '글꼴과 크기, 굵기를 정해요.' },
    text: { ko: '글 줄 · 정렬', hint: '줄을 어떻게 놓고 어디서 끊을지 정해요.' },
    listtable: { ko: '목록 · 표 꾸밈', hint: '목록의 점과 표의 줄을 다듬어요.' },
    layout: { ko: '놓는 방식', hint: '요소가 어디에, 어떤 꼴로 놓일지 정해요.' },
    flex: { ko: '플렉스', hint: '한 줄로 늘어놓고 맞춰요.' },
    grid: { ko: '그리드', hint: '바둑판처럼 가로세로로 놓아요.' },
    motion: { ko: '움직임', hint: '돌리고, 옮기고, 천천히 바꿔요.' },
    ui: { ko: '조작 · 스크롤', hint: '마우스와 손가락, 스크롤에 어떻게 답할지 정해요.' },
    etc: { ko: '그 밖의 속성', hint: '자주 쓰지는 않지만 알아 두면 좋은 속성이에요.' },
    sel: { ko: '선택자', hint: '어느 요소를 꾸밀지 골라요.' },
    pseudo: { ko: '상태 · 가상 요소', hint: '마우스를 올렸을 때처럼 상태로 고르거나, 없는 요소를 만들어요.' },
    unit: { ko: '단위', hint: '길이와 각도, 시간을 재는 자예요.' },
    fn: { ko: '함수 · 값', hint: '계산하거나 색과 그림을 만드는 값이에요.' },
    at: { ko: '@규칙', hint: '조건을 걸거나, 바깥 것을 불러오는 특별한 규칙이에요.' },
    idea: { ko: '개념', hint: 'CSS 가 어떻게 정해지는지 알려 줘요.' },
  },
  js: {
    basic: { ko: '기초 문법', hint: '값에 이름을 붙이고 종류를 알아봐요.' },
    op: { ko: '연산자', hint: '계산하고, 견주고, 꺼내는 기호예요.' },
    flow: { ko: '흐름', hint: '조건에 따라 가르고, 여러 번 되풀이해요.' },
    func: { ko: '함수', hint: '할 일을 묶어서 이름을 붙여요.' },
    class: { ko: '클래스', hint: '같은 꼴의 객체를 찍어 내는 틀이에요.' },
    module: { ko: '모듈', hint: '코드를 파일로 나눠서 불러 써요.' },
    object: { ko: '객체', hint: '이름표가 붙은 값의 묶음이에요.' },
    coll: { ko: 'Map · Set', hint: '짝으로 담거나 겹치지 않게 담아요.' },
    array: { ko: '배열', hint: '여러 값을 줄 세워 담아요.' },
    string: { ko: '문자열', hint: '글자를 자르고, 찾고, 바꿔요.' },
    number: { ko: '숫자 · Math', hint: '숫자를 계산하고 다듬어요.' },
    date: { ko: '날짜', hint: '날짜와 시간을 다뤄요.' },
    regex: { ko: '정규식', hint: '글자의 모양으로 찾아요.' },
    async: { ko: '비동기', hint: '기다려야 하는 일을 다뤄요.' },
    error: { ko: '오류 · 콘솔', hint: '무엇이 잘못됐는지 알아내요.' },
    dom: { ko: '화면 다루기', hint: 'HTML 요소를 찾고, 바꾸고, 만들어요.' },
    event: { ko: '이벤트', hint: '누르기, 적기 같은 일이 일어날 때 답해요.' },
    web: { ko: '브라우저 기능', hint: '저장, 주소, 화면 감시처럼 브라우저가 주는 기능이에요.' },
  },
}

export const PLAN: Record<Lang, Record<string, string[]>> = {
  html: {
    doc: ['doctype', 'html', 'head', 'title', 'meta', 'meta-charset', 'meta-viewport', 'meta-description', 'meta-og', 'link', 'link-icon', 'link-preload', 'style', 'base', 'body', 'comment'],
    section: ['header', 'nav', 'main', 'section', 'article', 'aside', 'footer', 'h1', 'hgroup', 'address', 'search', 'div'],
    block: ['p', 'hr', 'pre', 'blockquote', 'figure', 'figcaption'],
    list: ['ul', 'ol', 'li', 'dl', 'dt', 'dd', 'menu'],
    text: ['a', 'strong', 'em', 'b', 'i', 'u', 's', 'mark', 'small', 'span', 'br', 'wbr', 'code', 'kbd', 'samp', 'var', 'sub', 'sup', 'abbr', 'cite', 'q', 'dfn', 'time', 'data', 'del', 'ins', 'ruby', 'rt', 'rp', 'bdi', 'bdo'],
    table: ['table', 'caption', 'thead', 'tbody', 'tfoot', 'tr', 'th', 'td', 'colgroup', 'col'],
    form: ['form', 'label', 'input', 'button', 'textarea', 'select', 'option', 'optgroup', 'datalist', 'fieldset', 'legend', 'output', 'progress', 'meter'],
    input: ['input-text', 'input-password', 'input-email', 'input-number', 'input-tel', 'input-url', 'input-search', 'input-checkbox', 'input-radio', 'input-range', 'input-date', 'input-time', 'input-datetime-local', 'input-month', 'input-week', 'input-color', 'input-file', 'input-hidden', 'input-submit', 'input-reset', 'input-button', 'input-image'],
    media: ['img', 'picture', 'source', 'video', 'audio', 'track', 'map', 'area', 'svg', 'canvas'],
    embed: ['iframe', 'embed', 'object', 'math'],
    active: ['details', 'summary', 'dialog'],
    script: ['script', 'noscript', 'template', 'slot'],
    attr: ['attr-id', 'attr-class', 'attr-style', 'attr-title', 'attr-lang', 'attr-dir', 'attr-hidden', 'attr-tabindex', 'attr-data', 'attr-aria', 'attr-role', 'attr-contenteditable', 'attr-draggable', 'attr-inert', 'attr-popover', 'attr-autofocus', 'attr-inputmode', 'attr-enterkeyhint', 'attr-spellcheck', 'attr-translate', 'attr-accesskey', 'attr-on', 'attr-autocapitalize', 'attr-nonce', 'attr-part', 'attr-slot', 'attr-microdata', 'attr-autocorrect', 'attr-exportparts', 'attr-writingsuggestions'],
    eattr: ['attr-href', 'attr-target', 'attr-rel', 'attr-download', 'attr-src', 'attr-alt', 'attr-width-height', 'attr-loading', 'attr-srcset', 'attr-sizes', 'attr-controls', 'attr-autoplay', 'attr-loop-muted', 'attr-poster', 'attr-defer', 'attr-async', 'attr-nomodule', 'attr-type', 'attr-name', 'attr-value', 'attr-placeholder', 'attr-required', 'attr-disabled', 'attr-readonly', 'attr-checked', 'attr-selected', 'attr-multiple', 'attr-pattern', 'attr-step', 'attr-minlength', 'attr-min-max', 'attr-maxlength', 'attr-autocomplete', 'attr-for', 'attr-colspan', 'attr-rowspan', 'attr-span', 'attr-scope', 'attr-abbr', 'attr-action', 'attr-method', 'attr-enctype', 'attr-novalidate', 'attr-form', 'attr-formaction', 'attr-formmethod', 'attr-accept', 'attr-capture', 'attr-size', 'attr-list', 'attr-label', 'attr-rows-cols', 'attr-wrap', 'attr-high-low', 'attr-open', 'attr-details-name', 'attr-closedby', 'attr-popovertarget', 'attr-command', 'attr-reversed-start', 'attr-datetime', 'attr-cite', 'attr-headers', 'attr-decoding', 'attr-fetchpriority', 'attr-crossorigin', 'attr-integrity', 'attr-referrerpolicy', 'attr-sandbox', 'attr-allow', 'attr-srcdoc', 'attr-playsinline', 'attr-preload', 'attr-content', 'attr-http-equiv', 'attr-shadowrootmode', 'attr-shadowroot-options', 'attr-media', 'attr-kind', 'attr-srclang', 'attr-hreflang', 'attr-dirname', 'attr-as', 'attr-imagesrcset', 'attr-blocking', 'attr-ping'],
    idea: ['idea-tag', 'idea-attr', 'idea-nesting', 'idea-block-inline', 'idea-void', 'idea-semantic', 'idea-head-body', 'idea-a11y', 'idea-entity', 'idea-old-tags', 'idea-url-path', 'idea-encoding', 'idea-whitespace', 'idea-dom', 'idea-landmarks', 'idea-heading-structure', 'idea-form-validation', 'idea-seo', 'idea-responsive-images', 'idea-web-components', 'idea-validator', 'idea-buttons-vs-links', 'idea-link-text', 'idea-alt-text', 'idea-skip-link', 'idea-focus-order', 'idea-form-errors', 'idea-table-a11y', 'idea-boolean-attr', 'idea-optional-tags', 'idea-quirks-mode', 'idea-head-order', 'idea-theme-color', 'idea-manifest', 'idea-structured-data', 'idea-resource-hints', 'idea-image-formats', 'idea-media-formats', 'idea-link-safety', 'idea-iframe-safety', 'idea-i18n', 'idea-special-links', 'idea-fragment-links'],
  },
  css: {
    box: ['width', 'height', 'min-width', 'max-width', 'min-height', 'max-height', 'box-sizing', 'padding', 'padding-sides', 'margin', 'margin-sides', 'aspect-ratio', 'overflow', 'overflow-x', 'overflow-clip-margin', 'inline-size', 'max-inline-size', 'margin-inline', 'padding-inline'],
    border: ['border', 'border-width', 'border-style', 'border-color', 'border-sides', 'border-logical', 'border-radius', 'border-radius-corners', 'border-image', 'border-image-parts', 'outline', 'outline-parts', 'outline-offset', 'box-shadow'],
    bg: ['color', 'background-color', 'background', 'background-image', 'background-size', 'background-position', 'background-repeat', 'background-attachment', 'background-clip', 'background-origin', 'opacity', 'accent-color', 'caret-color', 'color-scheme'],
    effect: ['filter', 'backdrop-filter', 'mix-blend-mode', 'background-blend-mode', 'clip-path', 'mask-image', 'object-fit', 'object-position', 'shape-outside', 'shape-margin', 'image-rendering', 'image-orientation', 'mask', 'mask-size', 'mask-composite', 'mask-mode'],
    svg: ['fill', 'stroke', 'stroke-width', 'stroke-dasharray', 'stroke-linecap', 'fill-rule', 'fill-opacity', 'paint-order', 'vector-effect', 'stop-color', 'svg-geometry', 'path-d', 'text-anchor', 'marker-props', 'shape-rendering', 'flood-color', 'color-interpolation-filters', 'transform-box', 'mask-type'],
    font: ['font-family', 'font-size', 'font-weight', 'font-style', 'font', 'line-height', 'letter-spacing', 'word-spacing', 'font-variant-numeric', 'font-variant', 'font-variant-ligatures', 'font-variant-caps', 'font-variant-east-asian', 'font-variant-position', 'font-variant-alternates', 'font-kerning', 'font-size-adjust', 'font-synthesis', 'font-stretch', 'font-optical-sizing', 'font-feature-settings', 'font-variation-settings', 'font-palette', 'font-display', 'unicode-range', 'font-metric-override'],
    text: ['text-align', 'text-decoration', 'text-decoration-line', 'text-decoration-style', 'text-decoration-color', 'text-decoration-thickness', 'text-decoration-skip-ink', 'text-underline-offset', 'text-transform', 'text-indent', 'text-align-last', 'text-emphasis', 'text-emphasis-parts', 'text-underline-position', 'text-shadow', 'text-overflow', 'white-space', 'word-break', 'overflow-wrap', 'line-break', 'white-space-collapse', 'text-wrap', 'vertical-align', 'writing-mode', 'direction', 'text-orientation', 'text-combine-upright', 'unicode-bidi', 'hyphens', 'tab-size', 'line-clamp', 'text-box', 'text-rendering', 'text-autospace', 'text-spacing-trim', 'ruby-position', 'hyphenate-character', '-webkit-text-stroke', '-webkit-text-fill-color', 'initial-letter'],
    listtable: ['list-style', 'list-style-type', 'list-style-position', 'list-style-image', 'border-collapse', 'border-spacing', 'table-layout', 'caption-side', 'empty-cells', 'counter-reset', 'counter-increment', 'counter-set'],
    layout: ['display', 'position', 'top', 'inset', 'inset-logical', 'z-index', 'anchor-name', 'position-try-fallbacks', 'anchor-scope', 'position-visibility', 'float', 'clear', 'visibility', 'isolation', 'columns', 'column-count', 'column-width', 'column-rule', 'column-span', 'break-inside', 'zoom'],
    flex: ['flex-direction', 'flex-wrap', 'flex-flow', 'justify-content', 'align-items', 'align-content', 'align-self', 'gap', 'row-gap', 'flex', 'flex-grow', 'flex-shrink', 'flex-basis', 'order'],
    grid: ['grid-template-columns', 'grid-template-rows', 'grid-template-areas', 'grid-template', 'grid', 'grid-auto-flow', 'grid-auto-columns', 'grid-column', 'grid-row', 'grid-column-start', 'grid-area', 'justify-items', 'justify-self', 'place-items', 'place-content', 'place-self', 'subgrid'],
    motion: ['transform', 'transform-origin', 'translate', 'rotate', 'scale', 'perspective', 'perspective-origin', 'transform-style', 'backface-visibility', 'transition', 'transition-property', 'transition-duration', 'transition-timing-function', 'transition-delay', 'transition-behavior', 'interpolate-size', 'animation', 'animation-name', 'animation-duration', 'animation-timing-function', 'animation-delay', 'animation-iteration-count', 'animation-direction', 'animation-fill-mode', 'animation-play-state', 'animation-composition', 'animation-timeline', 'animation-range', 'scroll-timeline', 'view-timeline', 'timeline-scope', 'view-transition-name', 'view-transition-class', 'offset-path', 'offset-distance', 'offset-rotate', 'will-change'],
    ui: ['cursor', 'pointer-events', 'user-select', 'resize', 'appearance', 'touch-action', 'scroll-behavior', 'scroll-snap-type', 'scroll-snap-align', 'scroll-snap-stop', 'scroll-margin', 'scroll-padding', 'overscroll-behavior', 'overscroll-behavior-axis', 'scrollbar-width', 'scrollbar-color', 'scrollbar-gutter', 'field-sizing'],
    etc: ['content', 'quotes', 'all', 'contain', 'container', 'container-type', 'container-name', 'content-visibility', 'contain-intrinsic-size', 'break-before', 'orphans-widows', 'print-color-adjust', 'overflow-anchor'],
    sel: ['sel-universal', 'sel-type', 'sel-class', 'sel-id', 'sel-attr', 'sel-attr-value', 'sel-list', 'sel-descendant', 'sel-child', 'sel-next', 'sel-sibling', 'sel-compound', 'nesting'],
    pseudo: ['hover', 'active', 'focus', 'focus-visible', 'focus-within', 'link', 'any-link', 'target', 'first-child', 'last-child', 'only-child', 'nth-child', 'nth-last-child', 'first-of-type', 'nth-of-type', 'nth-last-of-type', 'only-of-type', 'not', 'is', 'where', 'has', 'empty', 'root', 'checked', 'disabled', 'required', 'valid', 'in-range', 'default', 'autofill', 'user-invalid', 'user-valid', 'placeholder-shown', 'read-only', 'indeterminate', 'lang', 'dir', 'scope', 'state', 'defined', 'host', 'modal', 'popover-open', 'fullscreen', 'before', 'placeholder', 'selection', 'first-line', 'first-letter', 'marker', 'backdrop', 'file-selector-button', 'slotted', 'part', 'cue', 'target-text', 'highlight', 'media-pseudo', 'picture-in-picture', 'details-content', 'view-transition-pseudo', 'active-view-transition', 'open', 'page-pseudo', 'spelling-error', 'has-slotted'],
    unit: ['unit-px', 'unit-percent', 'unit-em', 'unit-rem', 'unit-vw', 'unit-vi', 'unit-vmin', 'unit-dvh', 'unit-ch', 'unit-ex', 'unit-lh', 'unit-fr', 'unit-deg', 'unit-s', 'unit-cq', 'unit-pt', 'unit-x', 'unit-number'],
    fn: ['val-color-names', 'val-hex', 'fn-rgb', 'fn-hsl', 'fn-oklch', 'fn-oklab', 'fn-hwb', 'fn-lab', 'fn-color', 'fn-relative-color', 'fn-color-mix', 'fn-contrast-color', 'fn-light-dark', 'val-currentcolor', 'val-transparent', 'val-system-color', 'fn-var', 'fn-calc', 'fn-min', 'fn-clamp', 'fn-round', 'fn-abs-sign', 'fn-trig', 'fn-pow', 'fn-linear-gradient', 'fn-radial-gradient', 'fn-conic-gradient', 'fn-repeating-gradient', 'fn-url', 'fn-image-set', 'fn-basic-shape', 'fn-shape', 'fn-ray', 'fn-attr', 'fn-counter', 'fn-repeat', 'fn-minmax', 'fn-fit-content', 'fn-transform', 'fn-translate', 'fn-rotate', 'fn-scale', 'fn-skew', 'fn-matrix', 'fn-perspective', 'fn-filter', 'fn-blur', 'fn-brightness', 'fn-contrast', 'fn-drop-shadow', 'fn-grayscale', 'fn-hue-rotate', 'fn-invert', 'fn-opacity', 'fn-saturate', 'fn-sepia', 'fn-cubic-bezier', 'fn-steps', 'fn-linear-easing', 'fn-scroll-view', 'fn-env', 'val-global', 'val-revert-layer', 'val-auto', 'val-min-content', 'fn-sibling-index', 'fn-anchor', 'fn-anchor-size'],
    at: ['at-media', 'mq-width', 'mq-prefers-color-scheme', 'mq-prefers-reduced-motion', 'mq-orientation', 'mq-hover', 'mq-print', 'mq-prefers-contrast', 'mq-forced-colors', 'mq-resolution', 'mq-aspect-ratio', 'mq-display-mode', 'mq-color-gamut', 'mq-dynamic-range', 'mq-scripting', 'mq-update', 'mq-range', 'at-import', 'at-font-face', 'at-font-palette-values', 'at-font-feature-values', 'at-counter-style', 'at-keyframes', 'at-supports', 'at-container', 'at-layer', 'at-property', 'at-page', 'at-starting-style', 'at-view-transition', 'at-scope', 'at-charset', 'at-position-try', 'at-namespace'],
    idea: ['idea-rule', 'idea-comment', 'idea-ways', 'idea-cascade', 'idea-specificity', 'idea-inheritance', 'idea-important', 'idea-box-model', 'idea-block-inline', 'idea-flow', 'idea-margin-collapse', 'idea-bfc', 'idea-stacking-context', 'idea-containing-block', 'idea-shorthand', 'idea-custom-property', 'idea-vendor-prefix', 'idea-responsive', 'idea-reset', 'idea-logical', 'idea-center', 'idea-hide', 'idea-truncate', 'idea-card-grid', 'idea-fluid-type', 'idea-dark-mode', 'idea-color-space', 'idea-perf-animation', 'idea-naming', 'idea-devtools', 'idea-svg-css', 'idea-line-draw', 'idea-scroll-driven', 'idea-sticky-footer', 'idea-sticky-header', 'idea-full-bleed', 'idea-equal-height', 'idea-overlay', 'idea-gradient-text', 'idea-focus-ring', 'idea-skeleton', 'idea-scroll-shadow', 'idea-tooltip', 'idea-toggle-switch', 'idea-custom-checkbox', 'idea-has-patterns', 'idea-container-query', 'idea-cascade-layers', 'idea-color-tokens', 'idea-spacing-scale'],
  },
  js: {
    basic: ['comment', 'semicolon', 'let', 'const', 'var', 'types', 'typeof', 'null', 'undefined', 'boolean', 'string-literal', 'template-literal', 'tagged-template', 'type-conversion', 'truthy-falsy', 'scope', 'hoisting', 'strict-mode', 'naming', 'numeric-separator', 'global-this', 'block', 'expression-statement', 'reserved-words', 'number-literals', 'tdz', 'eval', 'using'],
    op: ['op-arithmetic', 'op-unary', 'op-string-concat', 'op-assign', 'op-increment', 'op-compare', 'op-equality', 'op-logical', 'op-nullish', 'op-optional-chaining', 'op-ternary', 'op-spread', 'op-rest', 'destructuring-array', 'destructuring-object', 'op-in', 'op-instanceof', 'op-delete', 'op-logical-assign', 'op-bitwise', 'op-precedence', 'op-comma', 'op-void'],
    flow: ['if', 'switch', 'for', 'for-of', 'for-in', 'while', 'do-while', 'break', 'continue', 'label', 'try-catch', 'throw'],
    func: ['function', 'function-expression', 'arrow-function', 'return', 'parameters', 'arguments', 'default-parameters', 'callback', 'closure', 'recursion', 'this', 'bind', 'call-apply', 'iife', 'higher-order', 'pure-function', 'memoize', 'debounce', 'throttle', 'generator', 'yield-star', 'async-generator', 'currying', 'compose', 'function-name-length', 'once'],
    class: ['class', 'new', 'constructor', 'extends', 'super', 'static', 'private-fields', 'private-methods', 'class-fields', 'static-block', 'class-getter', 'prototype', 'object-create', 'get-prototype-of', 'is-prototype-of', 'class-expression', 'mixin', 'new-target'],
    module: ['import', 'export', 'export-default', 'import-dynamic', 'import-meta', 'import-json', 'export-from', 'module-script', 'import-map', 'module-namespace', 'module-cycles'],
    object: ['object-literal', 'property-access', 'property-shorthand', 'method', 'object-keys', 'object-values', 'object-entries', 'object-from-entries', 'object-assign', 'object-freeze', 'object-seal', 'object-is-frozen', 'object-is', 'object-has-own', 'has-own-property', 'property-enumerable', 'property-order', 'object-define-property', 'object-define-properties', 'object-get-own-property-descriptor', 'object-get-own-property-names', 'object-group-by', 'getter-setter', 'object-reference', 'object-copy', 'structured-clone', 'json-stringify', 'json-parse', 'to-json', 'json-raw-json', 'symbol', 'symbol-iterator', 'symbol-for', 'well-known-symbols', 'to-primitive', 'proxy', 'reflect'],
    coll: ['map', 'set', 'weak-map', 'weak-set', 'weak-ref', 'iterator', 'set-operations', 'map-group-by', 'iterator-helpers', 'map-vs-object', 'map-get-or-insert', 'iterator-zip', 'generator-object', 'disposable-stack'],
    array: ['array-literal', 'array-length', 'array-index', 'array-at', 'array-push', 'array-pop', 'array-shift', 'array-unshift', 'array-slice', 'array-splice', 'array-concat', 'array-join', 'array-reverse', 'array-sort', 'array-to-sorted', 'array-to-reversed', 'array-to-spliced', 'array-with', 'array-index-of', 'array-last-index-of', 'array-includes', 'array-find', 'array-find-index', 'array-find-last', 'array-find-last-index', 'array-filter', 'array-map', 'array-for-each', 'array-reduce', 'array-reduce-right', 'array-some', 'array-every', 'array-flat', 'array-flat-map', 'array-fill', 'array-from', 'array-of', 'array-from-async', 'array-is-array', 'array-entries', 'array-keys', 'array-copy-within', 'typed-array', 'array-buffer', 'data-view', 'uint8-base64', 'float16-array', 'shared-array-buffer', 'atomics', 'array-copy', 'array-like', 'array-holes'],
    string: ['string-length', 'string-index', 'string-at', 'string-char-at', 'string-slice', 'string-substring', 'string-index-of', 'string-last-index-of', 'string-search', 'string-includes', 'string-starts-with', 'string-to-upper-case', 'string-trim', 'string-pad-start', 'string-repeat', 'string-concat', 'string-raw', 'string-replace', 'string-replace-all', 'string-split', 'string-match', 'string-match-all', 'string-locale-compare', 'string-normalize', 'string-code-point', 'string-from-char-code', 'string-is-well-formed', 'string-convert', 'string-escape', 'string-iterate', 'intl-segmenter', 'intl-collator', 'intl-list-format', 'intl-plural-rules', 'intl-locale', 'intl-supported-values'],
    number: ['number-type', 'number-convert', 'parse-int', 'parse-float', 'to-fixed', 'to-precision', 'to-string-radix', 'to-locale-string', 'number-is-integer', 'number-is-nan', 'number-is-finite', 'number-epsilon', 'floating-point', 'infinity', 'number-max-safe', 'bigint', 'math-round', 'math-floor', 'math-ceil', 'math-trunc', 'math-abs', 'math-max', 'math-min', 'math-random', 'math-pow', 'math-sqrt', 'math-sign', 'math-hypot', 'math-log', 'math-exp', 'math-trig', 'math-hyperbolic', 'math-pi', 'math-constants', 'intl-number-format', 'math-fround', 'math-clz32-imul', 'math-sum-precise', 'number-max-value', 'to-exponential', 'bigint-as-int-n'],
    date: ['date-new', 'date-now', 'date-get', 'date-get-utc', 'date-set', 'date-set-utc', 'date-day-of-week', 'date-add', 'date-to-iso-string', 'date-to-string', 'date-to-locale', 'date-parse', 'date-utc', 'date-timezone', 'date-diff', 'intl-date-time-format', 'intl-relative-time-format', 'temporal', 'temporal-now', 'temporal-plain-date', 'temporal-plain-time', 'temporal-plain-date-time', 'temporal-zoned-date-time', 'temporal-instant', 'temporal-duration', 'temporal-plain-year-month', 'intl-duration-format'],
    regex: ['regex-literal', 'regex-test', 'regex-exec', 'regex-constructor', 'regex-flags', 'regex-dot-all', 'regex-sticky', 'regex-has-indices', 'regex-v-flag', 'regex-modifiers', 'regex-source-flags', 'regex-unicode', 'regex-classes', 'regex-quantifiers', 'regex-anchors', 'regex-groups', 'regex-backreference', 'regex-lookaround', 'regex-replace-fn', 'regex-last-index', 'regex-escape'],
    async: ['set-timeout', 'set-interval', 'clear-timeout', 'promise', 'promise-resolve', 'promise-try', 'promise-with-resolvers', 'promise-then', 'promise-all', 'promise-all-settled', 'promise-race', 'promise-any', 'async-function', 'await', 'async-error', 'sleep', 'top-level-await', 'event-loop', 'microtask', 'queue-microtask', 'request-animation-frame', 'fetch', 'fetch-options', 'response-json', 'fetch-error', 'headers', 'request-object', 'response-object', 'fetch-cors', 'fetch-stream-read', 'send-beacon', 'event-source', 'abort-controller', 'abort-signal-timeout', 'abort-signal-any', 'async-iteration', 'readable-stream', 'writable-stream', 'transform-stream', 'text-decoder-stream', 'fetch-retry', 'concurrency-limit', 'polling', 'async-in-loops'],
    error: ['console-log', 'console-warn', 'console-error', 'console-table', 'console-time', 'console-group', 'console-count', 'console-assert', 'console-trace', 'console-dir', 'error-object', 'error-types', 'custom-error', 'error-cause', 'error-stack', 'aggregate-error', 'global-error', 'debugger'],
    dom: ['dom-tree', 'node-type', 'document', 'document-title', 'query-selector', 'query-selector-all', 'get-elements-by-class-name', 'get-element-by-id', 'text-content', 'inner-text', 'inner-html', 'outer-html', 'input-value', 'element-checked', 'select-options', 'form-elements', 'get-attribute', 'remove-attribute', 'dataset', 'class-list', 'style', 'get-computed-style', 'create-element', 'create-text-node', 'append', 'remove', 'before-after', 'insert-before', 'replace-with', 'clone-node', 'insert-adjacent-html', 'insert-adjacent-element', 'template-clone', 'closest', 'matches', 'parent-element', 'sibling', 'contains', 'node-list', 'get-bounding-client-rect', 'element-size', 'element-from-point', 'scroll-into-view', 'scroll-to', 'scroll-top', 'focus', 'element-hidden', 'element-animate', 'dialog-show-modal', 'popover-api', 'document-fragment', 'get-selection', 'shadow-dom', 'custom-elements', 'dom-parser', 'tree-walker', 'adopted-style-sheets', 'css-supports', 'css-register-property', 'style-sheets', 'highlight-api', 'input-selection', 'form-request-submit', 'constraint-validation', 'element-internals', 'offset-props', 'active-element', 'design-mode', 'document-collections', 'current-script', 'document-write'],
    event: ['add-event-listener', 'remove-event-listener', 'event-object', 'event-target', 'prevent-default', 'stop-propagation', 'event-bubbling', 'event-delegation', 'listener-options', 'event-click', 'event-dblclick', 'event-contextmenu', 'event-input', 'event-beforeinput', 'event-composition', 'event-submit', 'event-invalid', 'event-keydown', 'event-pointer', 'event-touch', 'event-mouse', 'event-focus', 'event-scroll', 'event-wheel', 'event-resize', 'event-load', 'event-dom-content-loaded', 'event-beforeunload', 'event-error', 'event-drag', 'event-clipboard', 'event-visibility', 'event-hashchange', 'event-popstate', 'event-online', 'event-storage', 'event-message', 'custom-event', 'event-toggle', 'event-transitionend', 'event-animationend', 'dispatch-event', 'pointer-capture', 'event-pageshow', 'event-scrollend', 'event-selectionchange', 'event-focusin', 'event-mouseenter', 'event-animation', 'event-transitionrun', 'event-beforetoggle', 'event-dialog-close', 'event-reset', 'event-formdata', 'event-media', 'event-slotchange', 'event-is-trusted', 'event-composed-path'],
    web: ['window', 'location', 'history', 'navigator', 'local-storage', 'session-storage', 'cookie', 'indexed-db', 'cache-api', 'url', 'url-search-params', 'form-data', 'alert', 'window-open', 'window-print', 'window-size', 'intersection-observer', 'mutation-observer', 'resize-observer', 'match-media', 'clipboard', 'web-share', 'notification', 'wake-lock', 'geolocation', 'crypto-random-uuid', 'get-random-values', 'crypto-subtle', 'encode-uri-component', 'atob-btoa', 'text-encoder', 'compression-stream', 'blob-file', 'file-reader', 'download-file', 'canvas-2d', 'audio-play', 'web-audio', 'speech-synthesis', 'get-user-media', 'performance-now', 'fullscreen', 'view-transition', 'web-worker', 'service-worker', 'post-message', 'broadcast-channel', 'websocket', 'intl-display-names', 'permissions-api', 'storage-manager', 'opfs', 'media-element', 'media-session', 'media-recorder', 'get-display-media', 'screen-orientation', 'gamepad', 'pointer-lock', 'url-can-parse', 'url-pattern', 'blob-read', 'clipboard-item', 'offscreen-canvas', 'canvas-to-blob', 'image-decode', 'path2d', 'canvas-image-data', 'performance-mark', 'performance-observer', 'report-error', 'message-channel', 'navigation-api', 'request-idle-callback', 'navigator-language'],
  },
}

/** 수준 1(처음 만나는 것)인 항목. 여기 있는 것만 lv: 1 이고, 나머지는 2(자주) 또는 3(깊이)이에요 */
export const LV1: Record<Lang, string[]> = {
  html: ['doctype', 'html', 'head', 'title', 'meta', 'link', 'style', 'body', 'comment', 'header', 'nav', 'main', 'section', 'footer', 'h1', 'div', 'p', 'ul', 'ol', 'li', 'a', 'strong', 'em', 'span', 'br', 'table', 'tr', 'th', 'td', 'form', 'label', 'input', 'button', 'textarea', 'select', 'option', 'input-text', 'input-password', 'input-checkbox', 'input-radio', 'img', 'script', 'attr-id', 'attr-class', 'attr-href', 'attr-src', 'attr-alt', 'attr-type', 'attr-name', 'attr-value', 'attr-placeholder', 'idea-tag', 'idea-attr', 'idea-nesting', 'idea-block-inline'],
  css: ['width', 'height', 'padding', 'margin', 'border', 'border-radius', 'box-shadow', 'color', 'background-color', 'background', 'font-family', 'font-size', 'font-weight', 'line-height', 'text-align', 'text-decoration', 'display', 'flex-direction', 'justify-content', 'align-items', 'gap', 'cursor', 'sel-type', 'sel-class', 'sel-id', 'sel-list', 'sel-descendant', 'hover', 'unit-px', 'unit-percent', 'unit-rem', 'val-color-names', 'val-hex', 'idea-rule', 'idea-comment', 'idea-ways', 'idea-box-model'],
  js: ['comment', 'semicolon', 'let', 'const', 'types', 'string-literal', 'template-literal', 'op-arithmetic', 'op-string-concat', 'op-assign', 'op-compare', 'op-equality', 'op-logical', 'if', 'for', 'for-of', 'while', 'function', 'arrow-function', 'return', 'parameters', 'object-literal', 'property-access', 'array-literal', 'array-length', 'array-index', 'array-push', 'array-includes', 'array-for-each', 'array-map', 'array-filter', 'string-length', 'number-type', 'console-log', 'set-timeout', 'dom-tree', 'query-selector', 'text-content', 'input-value', 'class-list', 'add-event-listener', 'event-click', 'event-input', 'alert'],
}

/** 그 항목이 어느 갈래인지 (id → cat) */
export const CAT_OF: Record<Lang, Record<string, string>> = { html: {}, css: {}, js: {} }
for (const lang of LANGS) for (const [cat, ids] of Object.entries(PLAN[lang])) for (const id of ids) CAT_OF[lang][id] = cat

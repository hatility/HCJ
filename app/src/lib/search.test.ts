// 처음 배우는 사람이 실제로 칠 말 → 넷째 안에 나와야 하는 항목 (앞의 것 가운데 하나라도). 못 찾는 말이 나오면 먼저 search.ts 의 같은 말 · 꼬리를 보고, 그래도 안 되면 그 항목의 kw 에 넣어요
import { expect, it } from 'vitest'
import { JS } from '../data'
import { apart, errorEntry, search } from './search'

const T: Record<string, string[]> = {
 'html:a': ['a태그', 'a 태그', '링크 태그', '링크 걸기', '링크 넣기', '하이퍼링크'], 'html:img': ['img태그', 'img 태그', '이미지 태그', '이미지 넣기', '그림 넣기', '사진 넣기'], 'html:div': ['div태그', 'div 태그'], 'html:p': ['p태그', 'p 태그', '문단 태그', '문단'], 'html:span': ['span태그', 'span 태그'], 'html:br': ['br태그', 'br 태그', '줄바꿈 태그', '엔터'],
 'html:h1': ['h1태그', 'h1 태그', '제목 태그', '제목', 'h2', 'h3 태그', '큰 제목', '소제목'], 'html:button': ['버튼 태그', '버튼 만들기', '버튼', 'button 태그'], 'html:table': ['표 태그', '표 만들기', '테이블', 'table 태그', '테이블 만들기'], 'html:ul html:ol html:li': ['목록 태그', '리스트', 'ul 태그', 'li 태그', '리스트 만들기'], 'html:input html:input-text html:textarea': ['입력창', '입력칸', '입력 태그', 'input 태그', '글 입력', '텍스트박스', '텍스트 입력'],
 'html:input-checkbox': ['체크박스', '체크박스 만들기', '체크'], 'html:input-password': ['비밀번호 입력', '비밀번호 칸'], 'html:input-search': ['검색창', '검색'], 'html:canvas js:make-snake js:make-number-guess': ['게임', '게임 만들기'], 'html:make-search-form css:make-search-box html:input-search': ['검색창 만들기'], 'html:iframe': ['유튜브', '유튜브 넣기', '지도 넣기', '아이프레임'], 'html:attr-target js:window-open': ['새 탭', '새탭', '새 창', '새창', '새 탭으로 열기', '새창으로 열기'], 'html:link-icon': ['파비콘', '탭 아이콘'], 'html:video': ['동영상', '동영상 넣기', '영상 넣기'],
 'css:display css:flex css:flex-direction': ['flexbox', 'flex box', '플렉스박스', '플렉스 박스', '플렉스', 'flex 속성'], 'css:display-flex': ['display flex', 'display:flex'], 'css:grid css:grid-template-columns css:display': ['그리드', 'css grid', '그리드 레이아웃'], 'css:display-grid': ['display grid'], 'css:idea-center': ['가운데 정렬', 'css 가운데 정렬', 'div 가운데 정렬', '세로 가운데 정렬', '수직 정렬', '정가운데', '중앙 정렬', '중앙정렬', '가운데정렬', '센터'], 'css:text-align': ['가운데', '글자 가운데', '글자 가운데 정렬', '텍스트 정렬', '오른쪽 정렬'],
 'css:background-color css:background': ['배경색', '배경색 바꾸기', '배경 색', '바탕색', '버튼 색 바꾸기'], 'css:color': ['글자색', '글자 색', '글자색 바꾸기', '글씨 색', '글씨색', '폰트 색', '텍스트 색'], 'css:font-size': ['글자 크기', '글씨 크기', '글자 크기 바꾸기', '글자 크게', '폰트 크기', '폰트 사이즈', '글씨크기'], 'css:font-family css:font css:at-font-face': ['글꼴', '글꼴 바꾸기', '글씨체', '폰트 바꾸기', '폰트', '구글 폰트'], 'css:font-weight': ['굵게', '글자 굵게', '글씨 굵게', '폰트 굵기', '볼드', 'bold'],
 'css:line-height': ['줄 간격', '줄간격', '행간', '줄 높이'], 'css:letter-spacing': ['자간', '글자 간격'], 'css:border-radius': ['둥글게', '둥근 모서리', '모서리 둥글게', '라운드', '원 만들기'], 'css:box-shadow css:text-shadow': ['그림자', '그림자 넣기', '쉐도우'], 'css:hover': ['호버', '마우스 올리면', '마우스 올렸을 때', '마우스 오버', '마우스오버', 'hover 효과', '호버 효과'],
 'css:display css:flex-direction css:justify-content css:idea-ways css:flex css:gap': ['가로 배치', '가로로 배치', '옆으로 나란히', '나란히 배치', '가로 정렬'], 'css:position css:idea-sticky-header': ['상단 고정', '헤더 고정', '메뉴 고정', '고정', '화면 고정', '포지션'], 'css:z-index css:idea-overlay css:position': ['겹치기', '맨 앞으로', '위에 올리기', '레이어'], 'css:opacity': ['투명도', '반투명', '투명하게'], 'css:at-media css:idea-responsive html:meta-viewport': ['미디어쿼리', '미디어 쿼리', '모바일', '화면 크기별', '반응형 웹'],
 'css:scrollbar-width css:scrollbar-color': ['스크롤바', '스크롤바 숨기기', '스크롤바 없애기'], 'css:text-decoration css:text-decoration-line': ['밑줄', '밑줄 없애기', '밑줄 제거', '링크 밑줄 없애기', '취소선', '가운데 줄', '가운데줄'], 'css:list-style css:list-style-type': ['점 없애기', '리스트 점 없애기', '목록 점 없애기', '글머리'], 'css:object-fit css:aspect-ratio': ['이미지 비율', '사진 비율', '이미지 꽉 채우기', '비율 유지'], 'css:transition': ['서서히', '부드럽게', '트랜지션', '서서히 바뀌기'], 'css:rotate css:fn-rotate css:transform': ['회전', '돌리기', '회전시키기'], 'css:fn-linear-gradient': ['그라데이션', '그라디언트', '그래디언트'], 'css:padding': ['안쪽 여백', '패딩', '안 여백'], 'css:margin': ['바깥 여백', '마진', '위 여백'], 'css:width css:max-width': ['너비', '넓이', '가로 길이', '폭'], 'css:height css:min-height': ['높이', '세로 길이', '화면 높이'],
 'js:for js:for-of': ['for문', 'for 문', '반복문', '반복', '포문'], 'js:while': ['while문', 'while 문', '와일문'], 'js:if': ['if문', 'if 문', '조건문', '이프문', 'else if'], 'js:switch': ['switch문', 'switch 문', '스위치문'], 'js:array-map': ['map 함수', 'map함수', 'map 메서드'], 'js:array-filter': ['filter 함수', 'filter함수', 'filter 메서드', '걸러내기'], 'js:array-sort': ['배열 정렬', '정렬하기', '오름차순', '내림차순', '숫자 정렬', '순서대로'], 'js:array-push js:array-unshift js:append': ['배열 추가', '배열에 추가', '배열에 넣기', '요소 추가하기'], 'js:array-splice js:array-pop js:array-filter js:array-shift js:make-remove-item': ['배열 삭제', '배열에서 빼기', '배열 제거', '배열 요소 삭제'], 'js:array-length': ['배열 길이', '배열 개수', '개수 세기'],
 'js:string-length': ['문자열 길이', '글자 수', '글자수'], 'js:make-char-counter js:string-length': ['글자 수 세기'], 'js:string-replace js:string-replace-all js:text-content': ['문자열 바꾸기', '문자 바꾸기', '문자열 치환', '글자 바꾸기'], 'js:string-slice js:string-substring js:string-split': ['문자열 자르기', '문자열 나누기', '글자 자르기'], 'js:number-convert js:parse-int js:type-conversion': ['숫자로 바꾸기', '숫자 변환', '문자를 숫자로', '문자열을 숫자로'], 'js:math-random': ['랜덤', '랜덤 숫자', '랜덤 뽑기', '난수 만들기', '무작위'], 'js:date-new js:date-now js:temporal-now': ['오늘 날짜', '현재 시간', '지금 시간', '현재 날짜', '날짜 구하기'], 'js:date-day-of-week': ['요일', '요일 구하기'],
 'js:event-click js:add-event-listener': ['클릭', '클릭 이벤트', '버튼 클릭', '버튼 클릭 이벤트', '클릭하면', '버튼 누르면', '눌렀을 때', 'click 이벤트', 'onclick'], 'js:event-keydown': ['키보드 이벤트', '엔터키', '엔터 누르면', '키 입력'], 'js:input-value': ['입력값', '입력값 가져오기', '입력 값', '인풋 값', 'input 값 가져오기'], 'js:fetch': ['데이터 가져오기', '서버에서 가져오기', 'api', 'api 호출', 'ajax'], 'js:make-weather js:fetch': ['날씨 api'], 'js:idea-npm': ['npm', 'npm install'], 'js:local-storage': ['로컬스토리지', '로컬 스토리지', '데이터 저장', '브라우저에 저장'], 'js:history js:navigation-api js:location': ['뒤로가기', '뒤로 가기', '페이지 이동', '새로고침'], 'js:alert html:dialog js:window-open js:dialog-show-modal': ['팝업', '팝업창', '알림창', '경고창', '모달'], 'js:query-selector js:get-element-by-id js:query-selector-all': ['요소 가져오기', '요소 선택', '요소 찾기', '태그 선택', 'html 요소 가져오기'], 'js:append js:create-element js:insert-before': ['요소 추가', '요소 만들기', '태그 추가'], 'js:remove': ['요소 삭제', '요소 제거', '요소 지우기'], 'js:text-content js:inner-text js:inner-html': ['글자 넣기', '텍스트 바꾸기', '내용 바꾸기'], 'js:class-list': ['클래스 추가', '클래스 추가하기', '클래스 바꾸기'], 'js:style': ['스타일 바꾸기', 'js 스타일'], 'js:set-timeout js:sleep': ['몇 초 뒤', '3초 뒤', '딜레이', '지연'], 'js:set-interval': ['1초마다', '반복 실행', '몇 초마다'], 'js:destructuring-object js:destructuring-array': ['구조 분해', '구조분해', '구조분해할당', '구조 분해 할당'], 'js:op-ternary': ['삼항연산자', '삼항 연산자'], 'js:template-literal': ['템플릿 문자열', '템플릿 리터럴', '백틱'], 'js:try-catch': ['예외 처리', '예외처리', '에러 처리', 'try catch', '오류 처리'], 'js:typeof js:types': ['타입 확인', '자료형', '데이터 타입', '타입'], 'js:console-log': ['콘솔', '콘솔 출력', '출력', '출력하기', '콘솔로그'], 'js:array-literal': ['배열', '배열 만들기', 'js 배열', '자바스크립트 배열', '리스트 js'], 'js:function': ['함수', '함수 만들기', 'function 함수'], 'js:let js:const': ['변수', '변수 선언', '변수 만들기', '상수'],
}
it('흔히 쓰는 말로 찾으면 넷째 안에, 거의 다 첫째로 나와요', () => {
  const bad: string[] = []
  let first = 0
  for (const [want, qs] of Object.entries(T)) {
    const ids = want.split(' ')
    for (const q of qs) {
      const at = search(q).findIndex((h) => ids.includes(`${h.lang}:${h.entry.id}`))
      if (at === 0) first++
      if (at < 0 || at > 3) bad.push(`${q} → ${ids[0]} ${at < 0 ? '없음' : `${at + 1}번째`} (${search(q, { limit: 3 }).map((h) => h.entry.name).join(', ')})`)
    }
  }
  expect(bad).toEqual([])
  // 점수 방식(search.ts)을 바꿀 때 나빠지지 않게: 388개 가운데 352개가 첫째예요 (2026-12-17)
  expect(first).toBeGreaterThan(340)
})

it('글자 사이의 거리를 세요', () => {
  expect(apart('border', 'boder', 2)).toBe(1) // 빠진 글자
  expect(apart('lenght', 'length', 2)).toBe(0.8) // 자리 바꾼 두 글자
  expect(apart('가운대', '가운데', 1)).toBe(1)
  expect(apart('gap', 'gap', 1)).toBe(0)
  expect(apart('flex', 'grid', 1)).toBe(99) // max 를 넘으면 더 세지 않아요
})
/** 넷째 안에 바라는 항목이 나오는지. near 를 주면 잘못 친 말로 봤는지도 견줘요 */
function check(list: Record<string, string>, near: boolean) {
  const bad: string[] = []
  for (const [want, qs] of Object.entries(list)) for (const q of qs.split(' | ')) {
    const hits = search(q, { limit: 4 }), got = hits.map((h) => `${h.lang}:${h.entry.id}`)
    if (!got.includes(want) || !!hits[0].near !== near) bad.push(`${q} → ${want} (${hits[0]?.near ? `[${hits[0].near}] ` : ''}${got.join(', ') || '없음'})`)
  }
  expect(bad).toEqual([])
}
it('오타를 내도 찾아요', () => {
  check({
    'css:border-radius': 'boder-radius | boder-rad | border raduis | boder-radius 속성', 'js:string-length': 'lenght | js lenght | lenght 속성', 'css:width': 'widht', 'css:height': 'heigth', 'css:color': 'colro | colorr',
    'css:background': 'backgroud', 'css:justify-content': 'justfy-content', 'css:display': 'dispaly', 'css:margin': 'margn', 'html:button': 'buton | html buton | buton 태그 | buton태그 | 버턴', 'html:table': 'tabel | tabel 태그',
    'css:filter': 'fliter', 'js:query-selector': 'querySelecter | querySelecter 함수', 'js:add-event-listener': 'addEventListner | add event listner | 이벤트 리스나', 'js:array-for-each': 'forEahc', 'css:transition': 'trasition',
    'css:flex-direction': 'flex direcion', 'js:set-timeout': 'set timout', 'css:border': 'css boder', 'css:grid': 'css gird | 그리더', 'js:let': 'lte', 'css:gap': 'gpa',
    // 다른 말의 토막('scalable' · 'writeText readText')에 맞아도 오타로 봐요
    'html:label': 'lable', 'html:textarea': 'textrea', 'css:outline': 'outine', 'html:audio': 'adio',
    // 글자 하나를 빠뜨린 짧은 이름, 맨 앞이 잘린 이름, 한글을 영어 자판으로 친 것처럼 보이는 이름('ahs' 는 '모니터' 의 앞머리와 같아요)
    'html:html': 'htl', 'html:base': 'bae', 'css:background-color': 'ackground-color', 'css:has': 'ahs', 'html:form': 'fotm',
    // 점으로 이은 이름은 통째로 견줘요. 뒤쪽만 틀려도 찾아요
    'js:math-floor': 'Math.foor', 'js:math-random': 'Math.radom', 'js:array-from': 'Array.form', 'js:object-keys': 'Object.kyes', 'js:prevent-default': 'e.preventDefalt()', 'js:array-filter': 'arr.fliter',
    // CSS 의 긴 이름은 사전에 있는 짧은 이름으로 이어 줘요
    'css:border-sides': 'border-top-color | border-bottom-width', 'css:margin-inline': 'margin-block-start', 'css:box-shadow': '그림지 | -webkit-box-shadow',
    // 우리말은 누른 키로 세요. 두 글자도, 여러 낱말 가운데 하나만 틀려도 찾아요
    'css:padding': '페딩', 'js:event-click': '클맄', 'html:header': '해더 | eader', 'js:callback': '콜벡', 'css:text-decoration': '밑쥴', 'css:opacity': '투명토', 'css:animation': '애니매이션',
    'js:for': '반복뮨', 'js:if': '조건뮨', 'js:math-trig': '삼각함슈', 'html:input-checkbox': '체크박수 | 체크박수 만들기', 'css:flex': '플랙스', 'css:line-height': '줄간겹', 'css:font-size': '글자 크키', 'css:font-weight': '글씨 굴게', 'css:text-align': '텍스트 정럴', 'css:idea-center': '가운대 정렬',
  }, true)
  expect(search('체크박수')[0].near).toBe('체크박스') // 무슨 말로 찾았는지 알려 줘요
})
it('한영 키를 안 바꾸고 쳐도 찾아요', () => {
  check({
    'css:gap': 'ㅎ메', 'js:array-map': 'ㅡ메', 'html:button': 'ㅠㅕㅅ새ㅜ | qjxms', 'html:div': '얖', 'html:span': '네무', 'html:img': 'ㅑㅡㅎ | dlalwl', 'css:flex': '릳ㅌ', 'js:for': '랙',
    'css:grid': 'rmflem', 'js:global-this': 'rmffhqjf', 'css:idea-center': 'rkdnsep wjdfuf', 'html:table': 'vy',
  }, true)
  // 짧은 우리말은 우연히 맞는 영어('go' · 'ro')가 있어도 바꿔 보지 않아요
  for (const q of ['해', '개', '애', '비', 'ㅎㅎ', 'ㅋㅋㅋ']) expect(search(q).some((h) => h.near), q).toBe(false)
})
it('코드 조각을 그대로 붙여 넣어도 찾아요', () => {
  check({
    'css:width': 'width: 100%', 'css:margin': 'margin: 0 auto', 'css:display': 'display: flex;', 'css:fn-rgb': 'rgba(0, 0, 0, 0.5)', 'css:fn-calc': 'calc(100% - (20px + 1em))', 'css:fn-var': 'var(--main-color)', 'css:fn-url': 'url(image.png)',
    'css:val-hex': '#fff | #3451c6', 'css:unit-px': '10px', 'css:unit-em': '2em', 'css:unit-fr': '1fr', 'css:unit-s': '0.5s', 'css:unit-percent': '100%', 'html:attr-target': 'target="_blank"', 'html:input-date': 'type="date"',
    'js:get-element-by-id': 'document.getElementById("box")', 'js:local-storage': 'localStorage.setItem', 'js:create-element': 'document.createElement', 'js:class-list': 'classList.toggle', 'js:prevent-default': 'event.preventDefault() | e.preventDefault()',
    'js:input-value': 'e.target.value', 'js:event-target': 'e.target', 'js:array-map': 'list.map((x) => x * 2)', 'js:array-for-each': 'items.forEach', 'js:alert': 'window.alert',
    'js:op-nullish': '?? 연산자', 'js:op-optional-chaining': '?. 뜻', 'js:op-equality': '== === | == 과 === 차이', 'js:op-ternary': '?:', 'js:comment': '/* */', 'js:string-literal': '"', 'css:sel-sibling': '~', 'css:sel-id': '#',
    'js:set-interval': '1초마다 실행', 'css:unit-dvh': '100vh 안 맞음', 'css:nth-child': '2번째 요소 선택',
  }, false)
})
it('브라우저에 있는 이름을 다른 이름의 오타로 보지 않아요', () => {
  check({
    'js:local-storage': 'getItem | setItem | removeItem', 'js:canvas-rect': 'clearRect | strokeRect', 'js:canvas-draw-image': 'drawImage', 'js:canvas-text': 'fillText', 'js:canvas-style': 'lineWidth', 'js:canvas-arc': 'arc', 'js:parent-element': 'lastElementChild | childNodes | hasChildNodes', 'js:get-computed-style': 'getPropertyValue',
    'js:request-animation-frame': 'cancelAnimationFrame', 'js:stop-propagation': 'stopImmediatePropagation', 'js:location': 'reload', 'js:history': 'replaceState', 'js:event-mouse': 'clientY | pageX | offsetY', 'js:event-keydown': 'shiftKey | ctrlKey',
    'js:intersection-observer': 'unobserve', 'js:closure': 'closure', 'html:idea-landmarks': 'landmarks', 'css:scrollbar-color': '::-webkit-scrollbar-thumb', 'css:overflow': '오버플로우', 'css:box-shadow': '섀도우 | 쉐도우',
  }, false)
})
it('흔한 말은 바라는 항목이 첫째예요', () => {
  for (const [q, want] of Object.entries({ 반복문: 'js:for', 조건문: 'js:if', '원 만들기': 'css:border-radius', '%': 'css:unit-percent', 'a href': 'html:attr-href', 'input type': 'html:attr-type', 'form data': 'js:form-data', 토스트: 'css:make-toast', 타임라인: 'css:make-timeline', 삼각형: 'css:make-triangle', 비밀번호: 'html:input-password', 구분선: 'html:hr', relative: 'css:position-relative', absolute: 'css:position-absolute', 'e.target': 'js:event-target', 'e.key': 'js:key-names', 'arr.length': 'js:array-length', 'fn.length': 'js:function-name-length', 'console.l': 'js:console-log', 'Promise.al': 'js:promise-all', '체크 상자': 'html:input-checkbox', 'rgb(from …)': 'css:fn-relative-color', 'str.replace(re, fn)': 'js:regex-replace-fn' })) {
    const [h] = search(q)
    expect(`${h?.lang}:${h?.entry.id}`, q).toBe(want)
  }
})
/** 바라는 항목이 첫째로 나오는지 */
function first(list: Record<string, string>) {
  const bad: string[] = []
  for (const [want, qs] of Object.entries(list)) for (const q of qs.split(' | ')) { const got = search(q, { limit: 3 }).map((h) => `${h.lang}:${h.entry.id}`); if (got[0] !== want) bad.push(`${q} → ${want} (${got.join(', ') || '없음'})`) }
  expect(bad).toEqual([])
}
it('코드 한 줄을 붙여 넣으면 그 줄의 알맹이가 첫째예요', () => first({
  'js:if': 'if (x) { | if (a > b) { | } else if (x) {', 'js:for': 'for (let i = 0; i < 10; i++) {', 'js:while': 'while (i < 10) {', 'js:switch': 'switch (x) {', 'js:let': 'let x = 10; | let x', 'js:const': "const a = [1, 2, 3]; | const name = '여행'",
  'js:function': 'function add(a, b) {', 'js:extends': 'class Card extends HTMLElement {', 'js:import': "import { add } from './math.js' | import x from 'y'", 'js:export': 'export const a = 1', 'js:export-default': 'export default x',
  'js:destructuring-object': 'const { name } = user', 'js:destructuring-array': 'const [a, b] = list', 'js:arrow-function': 'x => x * 2 | (a, b) => a + b', 'js:op-ternary': 'x ? a : b', 'js:op-nullish': 'a ?? b', 'js:op-logical': 'a && b', 'js:op-equality': 'a === b',
  'js:op-optional-chaining': 'a?.b', 'js:op-increment': 'i++', 'js:history': 'history.back() | history.go(-1)', 'js:math-max': 'Math.max(1, 2)',
}))
it('묻는 말투로 적어도 찾아요', () => first({
  'js:event-click': '클릭했을 때 | 클릭할 때 | 클릭했을때', 'js:event-input': '입력했을 때 | 변경될 때 | 바뀌었을 때', 'js:event-scroll': '스크롤했을 때', 'js:event-submit': '제출했을 때', 'js:event-load': '로드됐을 때 | 페이지가 열릴 때', 'js:event-keydown': '키를 눌렀을 때', 'js:event-resize': '화면 크기가 바뀔 때',
  'js:array-sort': '배열 정렬하는 법 | 배열을 정렬하려면', 'js:array-push': '배열에 추가하는 방법', 'css:color': '글자색 바꾸는 방법 | 글자색 바꾸는 법', 'css:text-align': '가운데 정렬 어떻게 해요? | 글자 가운데 정렬하고 싶어요', 'css:flex': 'flex란? | flex가 뭐예요', 'css:idea-center': 'how to center a div', 'css:vs-margin-padding': 'margin padding 뭐가 달라요',
}))
it('짧은 말과 흔한 일을 바로 찾아요', () => first({
  'js:fetch': '데이터 받기 | 서버에서 데이터 받기 | 데이터 가져오기', 'js:vs-equality': '== vs === | === vs ==', 'js:vs-null-undefined': 'null vs undefined | undefined vs null', 'css:vs-flex-grid': 'flex vs grid',
  'css:colors-red': 'red | tomato', 'css:colors-blue': 'navy | skyblue | blue', 'css:colors-orange': 'yellow | gold', 'css:colors-gray': 'black', 'css:position-sticky': 'sticky', 'css:position-absolute': 'absolute', 'css:display-inline-block': 'inline-block', 'css:display-none': 'none',
  'html:input-email': '이메일', 'html:progress': '진행바', 'html:meta-og': 'og 태그', 'js:array-sort': 'sort', 'js:number-is-nan': 'NaN 체크', 'js:string-includes': '문자열 포함', 'js:string-replace': '문자열 바꾸기', 'js:array-push': '배열 추가', 'js:if': '조건 | if 문', 'js:make-back-to-top': '위로 가기 버튼', 'css:grid-template-columns': '한 줄에 세 개',
}))
it('오류 글 뒤에 줄 번호나 빈칸이 붙어도 알아봐요', () => {
  for (const [q, want] of Object.entries({ 'Script error. ': 'msg-script-error', 'Script error. (:0)': 'msg-script-error', 'SyntaxError: Invalid regular expression: missing ) script.js:12': 'msg-invalid-regex' })) expect(search(q)[0]?.entry.id, q).toBe(want)
  // 아주 긴 글을 붙여 넣어도 멈추지 않아요
  const t = performance.now(); errorEntry('Cannot read properties '.repeat(50000)); expect(performance.now() - t).toBeLessThan(300)
})
it('묻는 말투로 된 제목도, 풀어 쓴 한글도 그대로 찾아요', () => {
  for (const [q, want] of Object.entries({ '자리 잡는 방법': 'position', '파일 주소 적는 법': 'idea-url-path', '너비에 무엇을 넣나': 'vs-box-sizing', '움직임을 시작할 때': 'svg-begin' })) expect(search(q)[0]?.entry.id, q).toBe(want)
  expect(search('가운데 정렬'.normalize('NFD')).map((h) => h.entry.id)).toEqual(search('가운데 정렬').map((h) => h.entry.id))
})
it('이름을 기호까지 똑같이 적으면 그것이 첫째예요', () => {
  for (const [q, want] of Object.entries({ '@media': 'css:at-media', '<var>': 'html:var', '<map>': 'html:map', '@scope': 'css:at-scope', ':default': 'css:default', ':target': 'css:target', 'console.table()': 'js:console-table', 'new.target': 'js:new-target' })) {
    const [h] = search(q)
    expect(`${h?.lang}:${h?.entry.id}`, q).toBe(want)
  }
})
it('만들기와 헷갈리는 짝은 그 말을 물을 때 앞에 나와요', () => {
  check({
    'css:make-triangle': '삼각형 만들기 | 세모 만들기', 'html:make-login': '로그인 폼 만들기 | 로그인 화면 만들기', 'js:make-dice': '주사위 만들기 | 주사위',
    'css:vs-margin-padding': 'margin padding 차이 | 마진 패딩 차이', 'js:vs-slice-splice': 'slice splice 차이 | slice 와 splice 차이', 'html:vs-strong-b': 'strong b 차이', 'js:date-diff': '날짜 차이',
  }, false)
  // 이름만 적으면 그 이름의 항목이 먼저예요
  for (const [q, want] of Object.entries({ margin: 'css:margin', padding: 'css:padding', splice: 'js:array-splice', strong: 'html:strong' })) { const [h] = search(q); expect(`${h?.lang}:${h?.entry.id}`, q).toBe(want) }
})
it('콘솔의 오류 글을 통째로 붙여 넣으면 그 오류가 첫째예요', () => {
  for (const [q, want] of Object.entries({
    "Uncaught TypeError: Cannot read properties of undefined (reading 'name')": 'msg-read-undefined', "app.js:12 Uncaught TypeError: Cannot read properties of undefined (reading 'length')\n    at draw (app.js:12:9)": 'msg-read-undefined',
    "TypeError: undefined is not an object (evaluating 'user.name')": 'msg-read-undefined', "Cannot set properties of null (setting 'innerHTML')": 'msg-set-null', "Uncaught TypeError: can't access property \"textContent\", box is null": 'msg-set-null',
  })) expect(search(q)[0]?.entry.id, q).toBe(want)
})
// 사파리는 const 에 다시 넣을 때도 얼린 객체를 고칠 때도 같은 글을 써요. 같은 글을 적어 둔 항목끼리는 어느 쪽이 나와도 돼요
it('오류 글마다 적어 둔 세 브라우저의 말이 저마다 그 항목을 찾아요', () => {
  const miss: string[] = []
  for (const e of JS) for (const s of e.says ?? []) { const hit = errorEntry(s); if (hit !== e && !hit?.says?.includes(s)) miss.push(`${e.id}: ${s} → ${hit?.id}`) }
  expect(miss).toEqual([])
})
it('맞는 것이 있거나 아직 적는 중이면 오타로 보지 않아요', () => {
  for (const q of ['gap', 'border-radius', '가운데 정렬', 'map', '버튼', '글자굵게', '새창으로열기', '가운ㄷ', '배경ㅅ', '배겨', '둥ㄱ', '입ㄹ', '테둘']) { const hits = search(q, { limit: 5 }); expect(hits.length, q).toBeGreaterThan(0); expect(hits.some((h) => h.near), q).toBe(false) }
  // 사전 밖의 말에 엉뚱한 것을 내놓지 않아요
  for (const q of ['zzzzzzzz', 'sql', 'php', 'dog', '비빔밥']) expect(search(q), q).toEqual([])
})

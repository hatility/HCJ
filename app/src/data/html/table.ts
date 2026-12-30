// 표: 가로줄과 세로줄로 자료를 보여 줘요
import type { HtmlEntry } from '../../types'

// 예시마다 칸이 잘 보이게 곁들이는 최소한의 꾸밈
const T = `table { border-collapse: collapse; }
th, td {
  border: 1px solid #9aa5e8;
  padding: 4px 12px;
}`

export default [
  {
    id: 'table', name: '<table>', ko: '표', cat: 'table', lv: 1, kind: 'el', box: 'block',
    easy: '가로줄과 세로줄로 자료를 정리해 보여 줘요. 가로줄은 tr, 머리 칸은 th, 자료 칸은 td 로 적어요.',
    pro: '표는 줄과 칸에 뜻이 있는 자료에만 써요. 안에는 caption, colgroup, thead, tbody, tfoot 차례로 넣어요. tr 을 바로 넣으면 브라우저가 tbody 를 만들어 감싸요. 화면 배치에 쓰면 화면 낭독기가 몇째 줄 몇째 칸인지 읽어 줘서 헷갈리고, 좁은 화면에 맞추기도 어려워요. 배치는 CSS 의 grid 나 flex 로 해요.',
    tips: ['caption 으로 표의 제목을, th 로 머리 칸을 꼭 적어 줘요.', '테두리와 칸 사이는 border 같은 옛 속성 대신 CSS 로 꾸며요.', '좁은 화면에서 넘치면 표를 overflow-x: auto 인 상자로 감싸 옆으로 밀어 보게 해요.'],
    code: `<table>
  <caption>오늘의 날씨</caption>
  <tr>
    <th scope="col">도시</th>
    <th scope="col">날씨</th>
    <th scope="col">기온</th>
  </tr>
  <tr><td>서울</td><td>맑음</td><td>18도</td></tr>
  <tr><td>부산</td><td>흐림</td><td>20도</td></tr>
  <tr><td>제주</td><td>비</td><td>17도</td></tr>
</table>`,
    css: T,
    parent: ['main', 'section', 'article', 'figure'], child: ['caption', 'thead', 'tbody', 'tr'], role: 'table',
    see: ['tr', 'th', 'td', 'caption', 'thead', 'css:border-collapse', 'idea-table-a11y', 'role-table'],
    kw: '테이블 표 만들기 행 열 데이터 격자 성적표 급식표 출석부',
  },
  {
    id: 'caption', name: '<caption>', ko: '표 제목', cat: 'table', lv: 2, kind: 'el', box: 'etc',
    easy: '표가 무엇을 보여 주는지 알리는 제목이에요. table 을 열자마자 맨 처음에 적어요.',
    pro: 'caption 은 table 의 첫 자식이어야 하고, 그 글은 표의 접근성 이름이 돼요. 화면 낭독기는 표에 들어설 때 이 이름을 읽어 줘서 여러 표 가운데 무엇인지 바로 알 수 있어요. 기본은 표 위 가운데에 놓이고, CSS 의 caption-side: bottom 으로 아래로 옮겨요.',
    tips: ['표 위에 h2 나 p 로 제목을 적으면 표와 이어지지 않으니 caption 을 써요.', '표가 figure 안에 figcaption 하고만 있으면 caption 은 빼고 figcaption 을 써요.', '화면에서 숨겨야 하면 display: none 말고 눈에만 안 보이게 하는 방법으로 감춰요.'],
    code: `<table>
  <caption>강릉 사흘 날씨</caption>
  <tr>
    <th scope="col">날</th>
    <th scope="col">날씨</th>
    <th scope="col">기온</th>
  </tr>
  <tr><td>오늘</td><td>맑음</td><td>2도</td></tr>
  <tr><td>내일</td><td>눈</td><td>-3도</td></tr>
  <tr><td>모레</td><td>흐림</td><td>0도</td></tr>
</table>`,
    css: T + `
caption {
  padding-bottom: 6px;
  font-weight: 600;
}`,
    parent: ['table'], role: 'caption',
    see: ['table', 'th', 'figcaption', 'css:caption-side', 'make-exchange-table'],
    kw: '캡션 표 제목 표 이름 테이블 제목 설명',
  },
  {
    id: 'thead', name: '<thead>', ko: '표 머리', cat: 'table', lv: 2, kind: 'el', box: 'etc',
    easy: '표의 머리 줄을 묶어요. 열마다 무엇을 적었는지 알리는 th 가 든 줄이 들어가요.',
    pro: 'thead 는 caption 과 colgroup 뒤, tbody 앞에 하나만 둘 수 있고, 안에는 tr 만 넣어요. 표가 길어 여러 쪽에 걸쳐 인쇄하면 쪽마다 머리 줄을 다시 찍어 주는 브라우저가 많아요. CSS 에서는 thead 로 머리 줄만 골라 꾸밀 수 있어요.',
    tips: ['머리 칸은 td 가 아니라 th 로 적어요.', '스크롤해도 머리 줄을 붙여 두려면 thead 의 th 에 position: sticky 와 top: 0 을 줘요.', 'thead 를 쓰면 본문 줄은 tbody 로 감싸 구조를 분명히 해요.'],
    code: `<table>
  <thead>
    <tr><th scope="col">도시</th><th scope="col">날씨</th></tr>
  </thead>
  <tbody>
    <tr><td>서울</td><td>맑음</td></tr>
    <tr><td>부산</td><td>흐림</td></tr>
  </tbody>
</table>`,
    css: T + `
thead { background: #dbe1ff; }`,
    parent: ['table'], child: ['tr'], role: 'rowgroup',
    see: ['tbody', 'tfoot', 'th', 'tr', 'css:position'],
    kw: '테이블 헤드 머리글 머리 행 헤더고정 머리줄',
  },
  {
    id: 'tbody', name: '<tbody>', ko: '표 몸통', cat: 'table', lv: 2, kind: 'el', box: 'etc',
    easy: '표의 본문 줄을 묶어요. 머리 줄은 thead, 합계 같은 꼬리 줄은 tfoot 에 두고, 그 사이의 자료 줄이 tbody 에 들어가요.',
    pro: 'tbody 는 thead 뒤, tfoot 앞에 여러 개 둘 수 있어서 줄을 덩어리로 나눌 때도 써요. 적지 않아도 브라우저가 tr 을 감싸는 tbody 를 만들어 넣어요. 그래서 HTML 로 적은 표에서는 CSS 의 table > tr 이 아무것도 고르지 못해요. JS 에서는 table.tBodies 로 모두 찾을 수 있어요.',
    tips: ['CSS 의 table > tr 이 안 먹으면 브라우저가 넣은 tbody 때문이에요.', '줄을 덩어리로 나누고 싶으면 tbody 를 여러 개 둬요.', 'tbody tr:nth-child(even) 처럼 본문 줄만 골라 번갈아 칠할 수 있어요.'],
    code: `<table>
  <thead>
    <tr><th scope="col">도시</th><th scope="col">기온</th></tr>
  </thead>
  <tbody>
    <tr><td>서울</td><td>18도</td></tr>
    <tr><td>부산</td><td>20도</td></tr>
    <tr><td>제주</td><td>17도</td></tr>
    <tr><td>강릉</td><td>15도</td></tr>
  </tbody>
</table>`,
    css: T + `
tbody tr:nth-child(even) { background: #eef0ff; }`,
    parent: ['table'], child: ['tr'], role: 'rowgroup',
    see: ['thead', 'tfoot', 'tr', 'css:nth-child', 'css:sel-child'],
    kw: '테이블 바디 본문 행 묶음 줄무늬 지브라',
  },
  {
    id: 'tfoot', name: '<tfoot>', ko: '표 꼬리', cat: 'table', lv: 2, kind: 'el', box: 'etc',
    easy: '합계처럼 열의 내용을 정리하는 꼬리 줄을 묶어요. 표의 맨 아래에 보여요.',
    pro: 'tfoot 은 열마다의 요약, 곧 합계나 평균 같은 줄을 담아요. 지금 표준에서는 tbody 뒤, 표의 맨 끝에 하나만 둬요. 여러 쪽에 걸쳐 인쇄하면 쪽마다 꼬리 줄을 다시 찍어 주는 브라우저도 있어요.',
    tips: ['‘합계’처럼 그 줄을 설명하는 칸은 th 로 적고 scope="row" 를 줘요.', '옛 코드처럼 tbody 앞에 적어도 화면에는 맨 아래에 그려져요.'],
    code: `<table>
  <thead><tr><th scope="col">쓴 곳</th><th scope="col">경비</th></tr></thead>
  <tbody>
    <tr><td>배표</td><td>60,000원</td></tr>
    <tr><td>숙소</td><td>45,000원</td></tr>
    <tr><td>먹거리</td><td>15,000원</td></tr>
  </tbody>
  <tfoot><tr><th scope="row">합계</th><td>120,000원</td></tr></tfoot>
</table>`,
    css: T + `
tfoot { background: #fff3c4; }`,
    parent: ['table'], child: ['tr'], role: 'rowgroup',
    see: ['thead', 'tbody', 'th', 'td', 'make-receipt'],
    kw: '테이블 푸터 합계 총계 바닥글 요약 줄 꼬리말',
  },
  {
    id: 'tr', name: '<tr>', ko: '표의 가로줄', cat: 'table', lv: 1, kind: 'el', box: 'etc',
    easy: '표의 가로줄 하나를 만들어요. 그 안에 칸을 이루는 th 와 td 를 차례로 넣어요.',
    pro: 'tr 은 thead, tbody, tfoot 안에 넣고, table 에 바로 적으면 브라우저가 tbody 로 감싸요. 안에는 th 와 td 만 넣을 수 있어요. 줄마다 칸 수가 다르면 비는 자리가 생기니, colspan 과 rowspan 까지 셈해서 칸 수를 맞춰요.',
    tips: ['tr 안에 글을 바로 적으면 표 밖으로 밀려나니 td 나 th 안에 적어요.', '줄을 번갈아 칠하려면 tr:nth-child(even) 를 써요.', 'tr 에 테두리를 주려면 table 에 border-collapse: collapse 가 있어야 해요.'],
    code: `<table>
  <tr>
    <th scope="col">날짜</th>
    <th scope="col">도시</th>
    <th scope="col">할 일</th>
  </tr>
  <tr><td>12월 10일</td><td>제주</td><td>바닷가 걷기</td></tr>
  <tr><td>12월 11일</td><td>강릉</td><td>해돋이 보기</td></tr>
  <tr><td>12월 12일</td><td>전주</td><td>한옥 마을 둘러보기</td></tr>
</table>`,
    css: T + `
tr:nth-child(even) { background: #eef0ff; }`,
    parent: ['tbody', 'thead', 'tfoot', 'table'], child: ['th', 'td'], role: 'row',
    see: ['td', 'th', 'tbody', 'css:nth-child'],
    kw: '로우 row 행 가로 줄 줄추가 테이블',
  },
  {
    id: 'th', name: '<th>', ko: '머리 칸', cat: 'table', lv: 1, kind: 'el', box: 'etc',
    easy: '줄이나 열이 무엇인지 알려 주는 머리 칸이에요. 자료를 담는 td 와 달리 이름표 노릇을 하고, 굵게 가운데에 보여요.',
    pro: 'scope 에 col 을 주면 그 열의, row 를 주면 그 줄의 머리 칸이 돼요. 화면 낭독기는 칸을 옮겨 다닐 때 이어진 머리 칸을 함께 읽어 줘서, 칸만 들어도 무슨 값인지 알 수 있어요. 머리가 여러 겹인 복잡한 표는 td 의 headers 에 머리 칸들의 id 를 적어 이어요. 역할은 자리에 따라 columnheader 나 rowheader 가 돼요.',
    tips: ['굵은 글씨가 필요할 뿐이면 th 가 아니라 CSS 를 써요.', '첫 열이 줄의 이름이면 그 칸도 th 로 적고 scope="row" 를 줘요.', 'scope 를 빼도 단순한 표는 브라우저가 짐작하지만, 적어 두는 편이 확실해요.'],
    code: `<table>
  <tr>
    <th scope="col">도시</th>
    <th scope="col">오늘</th>
    <th scope="col">내일</th>
  </tr>
  <tr><th scope="row">서울</th><td>맑음</td><td>흐림</td></tr>
  <tr><th scope="row">부산</th><td>흐림</td><td>비</td></tr>
  <tr><th scope="row">제주</th><td>비</td><td>맑음</td></tr>
</table>`,
    css: T + `
th { background: #dbe1ff; }`,
    attrs: [['scope', '어느 쪽의 머리 칸인지', 'col · row · colgroup · rowgroup'], ['colspan', '가로로 합칠 칸 수', '2'], ['rowspan', '세로로 합칠 칸 수', '2'], ['headers', '이 칸을 설명하는 다른 머리 칸들의 id'], ['abbr', '머리 칸을 짧게 부르는 이름']],
    parent: ['tr'], role: 'columnheader 또는 rowheader',
    see: ['td', 'tr', 'attr-scope', 'attr-colspan', 'caption', 'attr-abbr', 'idea-table-a11y'],
    kw: '헤더 셀 머리글 제목 칸 열 제목 행 제목 테이블',
  },
  {
    id: 'td', name: '<td>', ko: '자료 칸', cat: 'table', lv: 1, kind: 'el', box: 'etc',
    easy: '표에서 자료를 담는 칸이에요. 그 줄이나 열이 무엇인지 알리는 칸은 td 가 아니라 th 로 적어요.',
    pro: 'colspan 은 가로로, rowspan 은 세로로 칸을 합쳐요. 합친 칸이 차지한 자리만큼 그 줄이나 아래 줄에 적는 칸 수를 줄여요. 칸 안에는 글, 링크, 그림, 목록처럼 거의 무엇이든 넣을 수 있어요. 머리가 여러 겹인 표는 headers 에 이어질 th 의 id 를 띄어쓰기로 적어요.',
    tips: ['칸을 합치면 화면 낭독기 사용자가 헷갈리기 쉬우니 꼭 필요할 때만 합쳐요.', '빈 칸도 td 를 지우지 말고 남겨야 뒤의 칸이 밀리지 않아요.', '칸 안의 세로 자리는 CSS 의 vertical-align 으로 정해요.'],
    code: `<table>
  <tr>
    <th scope="col">때</th>
    <th scope="col">첫째 날</th>
    <th scope="col">둘째 날</th>
  </tr>
  <tr>
    <th scope="row">오전</th>
    <td rowspan="2">제주 바닷가 걷기</td>
    <td>박물관 구경</td>
  </tr>
  <tr>
    <th scope="row">오후</th>
    <td>시장 구경</td>
  </tr>
  <tr><td colspan="3">비가 오면 일정을 바꿔요.</td></tr>
</table>`,
    css: T,
    attrs: [['colspan', '가로로 합칠 칸 수', '2'], ['rowspan', '세로로 합칠 칸 수', '2'], ['headers', '이 칸을 설명하는 th 의 id', 'h-city h-temp']],
    parent: ['tr'], role: 'cell',
    see: ['th', 'tr', 'attr-colspan', 'css:vertical-align', 'css:empty-cells'],
    kw: '셀 데이터 셀 칸 합치기 병합 셀 병합 테이블',
  },
  {
    id: 'colgroup', name: '<colgroup>', ko: '세로줄 묶음', cat: 'table', lv: 3, kind: 'el', box: 'etc',
    easy: '표의 세로줄 몇 개를 한 묶음으로 정해요. 묶은 세로줄에 바탕색이나 너비를 한꺼번에 줄 때 써요.',
    pro: 'colgroup 은 caption 뒤, thead 와 tbody 앞에 둬요. 안에 col 을 넣어 세로줄을 하나씩 정하거나, col 없이 span 으로 몇 줄을 묶을지 적어요. 세로줄에 먹는 CSS 는 background, border, width, visibility 정도예요. scope="colgroup" 인 th 는 이 묶음 전체의 머리 칸이 돼요.',
    tips: ['글자색이나 정렬은 colgroup 에서 먹지 않으니 칸에 직접 줘요.', 'col 이 들어 있으면 colgroup 에는 span 을 적지 않아요.', '세로줄의 테두리는 table 에 border-collapse: collapse 가 있어야 보여요.'],
    code: `<table>
  <colgroup><col></colgroup>
  <colgroup class="temp" span="2"></colgroup>
  <tr>
    <th scope="col">도시</th>
    <th scope="col">최저</th>
    <th scope="col">최고</th>
  </tr>
  <tr><td>서울</td><td>-3도</td><td>6도</td></tr>
  <tr><td>부산</td><td>2도</td><td>10도</td></tr>
</table>`,
    css: T + `
.temp { background: #dbe1ff; }`,
    attrs: [['span', '묶을 세로줄 수 (안에 col 이 없을 때)', '2']],
    parent: ['table'], child: ['col'], role: '없음',
    see: ['col', 'table', 'th', 'css:table-layout'],
    kw: '열 그룹 컬럼 그룹 열 묶음 column 세로 줄 색',
  },
  {
    id: 'col', name: '<col>', ko: '세로줄', cat: 'table', lv: 3, kind: 'el', box: 'etc', void: true,
    easy: '표의 세로줄 하나를 가리켜요. colgroup 안에 차례대로 넣고, 그 세로줄 전체에 바탕색이나 너비를 줄 때 써요.',
    pro: 'col 은 colgroup 안에 넣는 빈 요소이고, span 으로 세로줄 몇 개를 맡을지 정해요. 칸은 col 의 자식이 아니라서 CSS 가 물려 내려가지 않아요. 그래서 background, border, width, visibility 같은 몇 가지만 먹어요.',
    tips: ['color 나 text-align 은 col 에서 먹지 않으니 td:nth-child() 로 칸에 줘요.', 'col 을 table 에 바로 적으면 브라우저가 colgroup 을 만들어 감싸요.', '닫는 태그가 없어요.'],
    code: `<table>
  <colgroup>
    <col>
    <col class="temp">
  </colgroup>
  <tr><th scope="col">도시</th><th scope="col">기온</th></tr>
  <tr><td>서울</td><td>18도</td></tr>
  <tr><td>부산</td><td>20도</td></tr>
</table>`,
    css: T + `
.temp {
  background: #dbe1ff;
  width: 8em;
}`,
    attrs: [['span', '이 col 이 맡을 세로줄 수', '2']],
    parent: ['colgroup'], role: '없음',
    see: ['colgroup', 'table', 'css:nth-child', 'css:background-color', 'attr-span'],
    kw: '열 컬럼 column 세로 줄 너비 열 색 열 너비',
  },
] satisfies HtmlEntry[]

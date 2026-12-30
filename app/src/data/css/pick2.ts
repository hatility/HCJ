// 고르기 모음 2: 표의 열과 줄, 개수, 상태, 링크, 단계처럼 하고 싶은 일마다 쓰는 선택자를 이어서 모아 둬요
import type { CssEntry } from '../../types'

export default [
  {
    id: 'pick-even-column', name: 'td:nth-child(even)', ko: '표의 짝수 열', cat: 'pick', lv: 2, kind: 'sel',
    easy: '표에서 둘째, 넷째 열의 칸만 골라요. 요일이나 시간처럼 위아래로 훑어 읽는 표에서 열과 열을 색으로 나눠 줄 때 써요.',
    pro: '표에는 열을 감싸는 태그가 없어요. 그래서 줄마다 몇 번째 칸인지 세어 고르고, 그 칸들이 위아래로 이어져 열로 보여요. 머리 칸은 th 라서 빠지니 함께 칠하려면 :is(td, th):nth-child(even) 으로 적어요. colspan 으로 합친 칸은 한 개로 세서, 그 줄만 뒤쪽 칸의 짝수와 홀수가 어긋날 수 있어요. 명시도는 (0, 1, 1)이에요.',
    tips: ['줄무늬와 열무늬를 함께 칠하면 바둑판이 돼서 더 읽기 어려워요. 하나만 골라요.', '줄의 첫 칸을 th 로 적은 표에서도 그 th 를 1로 세요. 그래서 바로 뒤의 td 가 짝수예요.'],
    sel: {
      html: `<table>
  <tr><td>월</td><td>화</td><td>수</td><td>목</td></tr>
  <tr><td>3도</td><td>5도</td><td>8도</td><td>6도</td></tr>
  <tr><td>눈</td><td>맑음</td><td>비</td><td>흐림</td></tr>
</table>`,
      pick: 'td:nth-child(even)',
      decl: 'background: #dbe1ff',
    },
    see: ['nth-child', 'pick-zebra-table', 'pick-column-hover', 'pick-wide-table', 'html:col', 'html:table'],
    kw: '표 세로줄 색 열 배경색 컬럼 색칠 세로 줄무늬 특정 열만 테이블 칸 번갈아',
    mdn: 'Web/CSS/:nth-child',
  },
  {
    id: 'pick-last-row', name: 'tbody tr:last-child', ko: '표의 맨 끝줄', cat: 'pick', lv: 2, kind: 'sel',
    easy: '표 몸통의 마지막 줄만 골라요. 여행 경비표에서 합계가 든 끝줄을 굵게 하거나, 그 위에 금을 하나 그을 때 써요.',
    pro: '맨 끝에 있다는 자리만 보고, 그 줄이 정말 합계인지는 몰라요. 줄을 정렬하거나 새로 더하면 다른 줄이 굵어져요. 합계라면 tfoot 에 넣고 tfoot tr 로 고르는 쪽이 튼튼해요. tbody 가 여럿이면 저마다의 끝줄이 모두 골라져요. 맨 마지막 하나만 고르려면 tbody:last-of-type tr:last-child 로 적어요. 명시도는 (0, 1, 2)예요.',
    tips: ['tr 에 준 border-top 은 표에 border-collapse: collapse 가 있어야 보여요. 없으면 칸(td)에 그어요.', '끝줄 밑의 금만 없애려는 것이면 tr:not(:last-child) 로 나머지에만 금을 그어요.'],
    sel: {
      html: `<table>
  <tbody>
    <tr><td>기차표</td><td>59800원</td></tr>
    <tr><td>숙소</td><td>70000원</td></tr>
    <tr><td>우산</td><td>9000원</td></tr>
    <tr><td>합계</td><td>138800원</td></tr>
  </tbody>
</table>`,
      pick: 'tbody tr:last-child',
      decl: 'background: #ffd65a; font-weight: 700',
    },
    see: ['last-child', 'pick-not-last', 'pick-zebra-table', 'html:tfoot', 'border-collapse', 'make-table'],
    kw: '합계 줄 강조 총합 마지막 행 굵게 표 끝줄 테이블 맨 아래 마지막 tr',
    mdn: 'Web/CSS/:last-child',
  },
  {
    id: 'pick-last-if-odd', name: 'li:last-child:nth-child(odd)', ko: '짝 없는 마지막', cat: 'pick', lv: 3, kind: 'sel',
    easy: '개수가 홀수여서 혼자 남은 마지막 하나만 골라요. 두 칸씩 놓은 카드에서 끝의 빈자리까지 넓혀 채울 때 써요.',
    pro: '맨 뒤에 있으면서 홀수 번째인 것만 남아요. 여섯이면 마지막이 짝수 번째라 아무것도 안 골라지고, 하나를 더하면 저절로 다시 맞아요. 세 칸씩 놓았다면 li:last-child:nth-child(3n + 1) 이 줄에 혼자 남은 하나예요. 둘이 남은 때는 :nth-child(3n + 2) 로 따로 적어요. 가상 클래스를 둘 써서 명시도는 (0, 2, 1)이에요.',
    tips: ['칸 수가 저절로 바뀌는 auto-fit 그리드에서는 몇 칸인지 몰라서 맞지 않아요. 칸 수를 정한 곳에서만 써요.', '하나뿐일 때도 그 하나가 홀수 번째라서 골라져요. 그대로 두면 한 칸이 줄을 다 채워요.'],
    html: `<ul>
  <li>서울</li>
  <li>부산</li>
  <li>제주</li>
  <li>강릉</li>
  <li>전주</li>
</ul>`,
    code: `li:last-child:nth-child(odd) {
  grid-column: 1 / -1;
  background: #ffd65a;
}
ul {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  width: 220px;
  margin: 0;
  padding: 0;
  list-style: none;
}
li {
  padding: 10px;
  outline: 1px solid #3451c6;
  text-align: center;
}`,
    see: ['last-child', 'nth-child', 'pick-odd', 'grid-column', 'sel-compound', 'pick-quantity-three'],
    kw: '홀수개 마지막 칸 꽉 채우기 두 칸 그리드 빈자리 혼자 남은 카드 넓게 2열 마지막 하나',
    mdn: 'Web/CSS/:nth-child',
  },
  {
    id: 'pick-not-several', name: 'button:not(.primary, .danger)', ko: '여럿을 빼고 고르기', cat: 'pick', lv: 2, kind: 'sel', since: 2021,
    easy: 'primary 도 danger 도 아닌 단추만 골라요. 특별한 단추는 두고 나머지 보통 단추에만 같은 꾸밈을 줄 때 써요.',
    pro: '괄호 안의 쉼표는 ‘또는’ 이에요. 둘 가운데 하나라도 붙어 있으면 빠져요. :not(.primary):not(.danger) 와 고르는 것은 같지만 힘이 달라요. 이어 쓰면 하나하나 더해져 (0, 2, 1)이 되고, 쉼표로 적으면 가장 센 하나만 세서 (0, 1, 1)이에요. :not(.primary.danger) 는 점을 붙여 쓴 것이라 둘 다 붙은 것만 빼요.',
    tips: ['뺄 것이 셋을 넘으면 거꾸로 보통 단추에 class 를 하나 주는 편이 읽기 쉬워요.', '나중에 새 단추 종류를 만들면 여기에도 이름을 더해야 해요. 빠뜨리면 보통 단추처럼 칠해져요.'],
    sel: {
      html: `<p>
  <button class="primary">예약하기</button>
  <button>지도 보기</button>
</p>
<p>
  <button class="danger">예약 취소</button>
  <button>일정 보기</button>
</p>`,
      pick: 'button:not(.primary, .danger)',
      decl: 'background: #dbe1ff; border: 2px dashed #3451c6; border-radius: 6px',
    },
    see: ['not', 'sel-list', 'pick-not-first', 'pick-no-class', 'idea-specificity', 'where'],
    kw: '여러 개 제외 두 클래스 빼고 not 쉼표 나머지 버튼만 특정 클래스 제외 여러 조건',
    mdn: 'Web/CSS/:not',
  },
  {
    id: 'pick-not-nested', name: '.card:not(.card .card)', ko: '맨 바깥 것만', cat: 'pick', lv: 3, kind: 'sel', since: 2021,
    easy: '카드 안에 또 카드가 있을 때 맨 바깥 카드만 골라요. 겹칠 때마다 그림자나 테두리가 이중으로 생기는 것을 막을 때 써요.',
    pro: '.card .card 는 다른 카드 안에 든 카드예요. 그것을 :not() 으로 빼면 바깥 것만 남아요. 몇 겹 사이에 다른 상자가 끼어 있어도 맞아요. 거꾸로 안쪽만 고치려면 .card .card 로 바로 적으면 돼요. 명시도는 앞의 .card 에 괄호 안의 class 둘을 더한 (0, 3, 0)이에요. .card:where(:not(.card .card)) 로 감싸면 (0, 1, 0)으로 내려가요.',
    tips: ['괄호 안에 띄어쓴 선택자는 2021년부터 모든 브라우저가 알아들어요. 옛 브라우저는 규칙을 통째로 버려요.', '상자가 겹치지 않게 만드는 것이 먼저예요. 안쪽은 card 가 아닌 다른 이름을 주면 이 선택자가 필요 없어요.'],
    sel: {
      html: `<div class="card">
  바깥 카드: 제주 여행
  <div class="card">안쪽 카드: 바다</div>
  <div class="card">안쪽 카드: 산</div>
</div>
<div class="card">바깥 카드: 부산 여행</div>`,
      pick: '.card:not(.card .card)',
      decl: 'margin: 0 0 8px; padding: 10px 14px; border: 3px solid #3451c6; border-radius: 10px',
    },
    see: ['not', 'sel-descendant', 'pick-nested-list', 'at-scope', 'where', 'idea-nested-radius'],
    kw: '중첩된 카드 제외 가장 바깥 최상위만 겹친 상자 안쪽 빼고 부모만 이중 테두리',
    mdn: 'Web/CSS/:not',
  },
  {
    id: 'pick-quantity-few', name: 'ul:not(:has(li:nth-child(4)))', ko: '셋 이하일 때', cat: 'pick', lv: 3, kind: 'sel', since: 2023,
    easy: '줄이 셋 이하인 짧은 목록만 골라요. 몇 개 안 되면 글자를 크게 하고, 많으면 작게 줄여 보여 줄 때 써요.',
    pro: '넷째 줄이 있으면 넷 이상이라는 뜻이니, 넷째를 품은 목록을 빼면 셋 이하가 남아요. 적는 숫자는 바라는 개수보다 하나 커요. 다섯 이하면 :nth-child(6) 이에요. 줄이 아니라 목록이 골라져서, 몇 칸으로 나눌지 같은 목록의 배치도 바꿀 수 있어요. 비어 있는 목록도 셋 이하라 함께 맞아요. 명시도는 괄호 안까지 더해 (0, 1, 2)예요.',
    tips: ['안에 또 목록이 있으면 안쪽의 넷째 줄도 세요. ul:not(:has(> li:nth-child(4))) 로 바로 아래만 보게 해요.', '빈 목록을 빼려면 ul:has(li):not(:has(li:nth-child(4))) 로 하나는 있다는 조건을 더해요.'],
    sel: {
      html: `<ul>
  <li>우산</li>
  <li>물병</li>
</ul>
<hr>
<ul>
  <li>서울</li>
  <li>부산</li>
  <li>제주</li>
  <li>강릉</li>
</ul>`,
      pick: 'ul:not(:has(li:nth-child(4)))',
      decl: 'font-size: 1.4em; font-weight: 700; color: #3451c6',
    },
    see: ['has', 'not', 'pick-quantity-more', 'pick-quantity-three', 'pick-empty-list', 'idea-has-patterns'],
    kw: '개수 적을 때 몇 개 이하 3개 이하 아이템 수에 따라 자식 개수 조건 적으면 크게',
    mdn: 'Web/CSS/:has',
  },
  {
    id: 'pick-no-image', name: '.card:not(:has(img))', ko: '그림이 없는 카드', cat: 'pick', lv: 2, kind: 'sel', since: 2023,
    easy: '안에 그림이 하나도 없는 카드만 골라요. 사진이 빠진 카드에 바탕색을 깔아서, 사진 카드 옆에서도 허전하지 않게 할 때 써요.',
    pro: ':has(img) 가 그림이 든 카드이고, 그것을 :not() 으로 뒤집은 것이에요. 순서를 바꿔 .card:has(:not(img)) 로 적으면 뜻이 달라져요. 그림이 아닌 태그가 하나라도 든 카드라서, 그림과 p 가 함께 있어도 맞아요. svg 나 배경 그림은 img 가 아니니 없는 것으로 쳐요. 넓히려면 :has(img, svg, video) 로 적어요. 명시도는 (0, 1, 1)이에요.',
    tips: ['주소가 틀려 깨진 그림도 img 가 있으니 걸리지 않아요. 깨진 것은 JS 의 error 이벤트로 찾아요.', '.card 를 빼고 :not(:has(img)) 만 적으면 글자를 감싼 p 나 b 까지 다 골라져요.'],
    sel: {
      html: `<div class="card">
  <img src="mountain.svg" alt="" width="80" height="50">
  제주
</div>
<div class="card">부산은 사진이 없어요</div>
<div class="card">
  <img src="weather.svg" alt="" width="60" height="45">
  강릉
</div>`,
      pick: '.card:not(:has(img))',
      decl: 'margin: 6px 0; padding: 14px; background: #ffd65a; border-radius: 8px; font-weight: 700',
    },
    see: ['pick-has-image', 'has', 'not', 'pick-no-alt', 'idea-has-patterns', 'html:img'],
    kw: '이미지 없는 카드 썸네일 없을 때 사진 없으면 기본 배경 대체 no image not has',
    mdn: 'Web/CSS/:has',
  },
  {
    id: 'pick-empty-list', name: 'ul:not(:has(li))', ko: '비어 있는 목록', cat: 'pick', lv: 2, kind: 'sel', since: 2023,
    easy: '줄이 하나도 없는 목록을 골라요. 담은 것이 없을 때 빈자리에 테두리를 두르거나, 아직 없다는 안내를 보여 줄 때 써요.',
    pro: 'ul:empty 는 브라우저에서 태그 사이에 줄바꿈만 있어도 안 맞아요. 이쪽은 li 가 있는지만 보니 줄바꿈이나 주석이 남아 있어도 돼요. JS 로 줄을 넣고 빼면 그때마다 다시 맞춰져요. 안내 글을 목록 바로 뒤에 두고 ul:has(li) + .none 을 display: none 으로 감추면, 비었을 때만 글이 보여요. 명시도는 (0, 0, 2)예요.',
    tips: ['걸러 내느라 display: none 으로 숨긴 줄도 있는 것으로 쳐요. ul:not(:has(li:not([hidden]))) 이면 hidden 을 뺀 줄만 봐요.', '안내는 content 보다 진짜 문단으로 적어요. 그래야 글자를 고르거나 번역할 수 있어요.'],
    sel: {
      html: `<p>챙긴 것</p>
<ul>
  <li>우산</li>
  <li>지도</li>
</ul>
<p>안 챙긴 것</p>
<ul>
</ul>`,
      pick: 'ul:not(:has(li))',
      decl: 'height: 40px; border: 2px dashed #b3400a; border-radius: 8px; background: #ffe8d9',
    },
    see: ['empty', 'has', 'pick-empty-cell', 'make-empty-state', 'pick-quantity-few', 'not'],
    kw: '빈 목록 없습니다 안내 장바구니 비었을 때 결과 없음 데이터 없을 때 empty 안먹힘',
    mdn: 'Web/CSS/:has',
  },
  {
    id: 'pick-has-caption', name: 'figure:has(figcaption) img', ko: '설명 글이 딸린 그림', cat: 'pick', lv: 2, kind: 'sel', since: 2023,
    easy: '아래에 설명 글이 붙은 그림만 골라요. 설명과 맞닿는 아래쪽 모서리를 각지게 하거나, 글과 한 덩어리로 보이게 꾸밀 때 써요.',
    pro: 'figure 가 설명을 품었는지 먼저 보고, 맞으면 그 안의 img 로 내려가요. :has() 뒤에도 이렇게 선택자를 이어 쓸 수 있어요. 그림과 설명의 앞뒤 순서는 상관없어요. 설명이 그림 바로 뒤에 올 때만 고르려면 img:has(+ figcaption) 으로 적어요. 명시도는 태그 셋을 더한 (0, 0, 3)이에요.',
    tips: ['글이 비어 있는 figcaption 도 있는 것으로 쳐요. 비면 빼려면 figure:has(figcaption:not(:empty)) img 로 적어요.', '설명 글이 있어도 alt 는 따로 적어요. 둘은 하는 일이 달라요.'],
    sel: {
      html: `<figure>
  <img src="mountain.svg" alt="산 위로 뜬 해" width="110">
  <figcaption>제주에서 본 아침</figcaption>
</figure>
<figure>
  <img src="mountain.svg" alt="산 위로 뜬 해" width="110">
</figure>`,
      pick: 'figure:has(figcaption) img',
      decl: 'border: 4px solid #b3400a; border-radius: 14px 14px 0 0',
    },
    see: ['has', 'pick-has-image', 'html:figure', 'html:figcaption', 'html:vs-alt-figcaption', 'sel-descendant'],
    kw: '캡션 있는 이미지 사진 설명 있을 때 figure 꾸미기 그림 아래 글 피그캡션',
    mdn: 'Web/CSS/:has',
  },
  {
    id: 'pick-current-parent', name: 'li:has(> [aria-current])', ko: '지금 메뉴를 감싼 줄', cat: 'pick', lv: 2, kind: 'sel', since: 2023,
    easy: '지금 보는 페이지의 링크를 감싼 li 를 골라요. 링크의 글자만이 아니라 메뉴 한 줄을 통째로 칠할 때 써요.',
    pro: '> 는 바로 아래의 자식만 봐요. 이것을 빼고 li:has([aria-current]) 로 적으면, 펼침 메뉴에서 지금 링크를 품은 윗단계 li 까지 모두 골라져요. 큰 메뉴도 함께 표시하고 싶을 때는 오히려 그쪽이 맞아요. 예전에는 서버나 JS 가 li 에 active 같은 class 를 따로 붙여야 하던 일이에요. 명시도는 (0, 1, 1)이에요.',
    tips: ['aria-current="false" 라고 적은 링크도 속성은 있어서 걸려요. [aria-current="page"] 로 값까지 적으면 안전해요.', 'li 를 칠해도 눌리는 곳은 a 뿐이에요. a 를 display: block 으로 넓혀 칠한 곳이 다 눌리게 해요.'],
    sel: {
      html: `<ul>
  <li><a href="/seoul">서울</a></li>
  <li><a href="/city">남쪽 도시</a>
    <ul>
      <li><a href="/busan">부산</a></li>
      <li><a href="/jeju" aria-current="page">제주</a></li>
    </ul>
  </li>
</ul>`,
      pick: 'li:has(> [aria-current])',
      decl: 'background: #dbe1ff; box-shadow: -6px 0 #3451c6; list-style: none; font-weight: 700',
    },
    see: ['pick-current-link', 'has', 'sel-child', 'html:aria-current', 'make-side-menu', 'pick-has-image'],
    kw: '현재 메뉴 li 활성 메뉴 부모 active 부모 선택 선택된 메뉴 한 줄 배경 상위 메뉴',
    mdn: 'Web/CSS/:has',
  },
  {
    id: 'pick-column-hover', name: 'table:has(.temp:hover) .temp', ko: '올린 열 전체', cat: 'pick', lv: 3, kind: 'sel', since: 2023,
    easy: '기온 열의 아무 칸에나 마우스를 올리면 그 열의 칸을 모두 골라요. 큰 표에서 위아래로 눈을 옮길 때 길잡이가 돼요.',
    pro: '같은 열의 칸끼리는 형제가 아니라서 칸에서 칸으로 바로 갈 수 없어요. 그래서 표가 ‘내 기온 칸 하나에 마우스가 있나’ 를 보고, 다시 내려와 기온 칸을 모두 골라요. class 를 붙이기 어려우면 .temp 두 곳을 td:nth-child(2) 로 바꿔 둘째 열이라고 적어요. CSS 는 올린 칸이 몇 번째인지 옮겨 적지 못해서 열마다 규칙이 하나씩 필요해요. 명시도는 (0, 3, 1)이에요.',
    tips: ['손가락으로 쓰는 화면에서는 올리기가 잘 안 돼요. 이 꾸밈이 없어도 표를 읽을 수 있어야 해요.', '열이 많아 규칙이 길어지면 JS 로 올린 칸의 cellIndex 를 읽어 열을 칠하는 편이 짧아요.', '가로줄만 칠할 때는 :has() 없이 tr:hover 하나면 돼요.'],
    sel: {
      html: `<table>
  <tr><td>서울</td><td class="temp">3도</td><td>눈</td></tr>
  <tr><td>부산</td><td class="temp">8도</td><td>맑음</td></tr>
  <tr><td>제주</td><td class="temp">12도</td><td>비</td></tr>
  <tr><td>강릉</td><td class="temp">5도</td><td>흐림</td></tr>
</table>`,
      pick: 'table:has(.temp:hover) .temp',
      decl: 'background: #ffd65a',
    },
    see: ['has', 'hover', 'nth-child', 'pick-even-column', 'pick-previous', 'pick-parent-hover'],
    kw: '세로줄 하이라이트 열 강조 컬럼 호버 마우스 올리면 열 전체 표 십자 강조 테이블',
    mdn: 'Web/CSS/:has',
  },
  {
    id: 'pick-two-rows', name: 'tr:nth-child(4n + 1), tr:nth-child(4n + 2)', ko: '두 줄씩 번갈아', cat: 'pick', lv: 3, kind: 'sel',
    easy: '두 줄을 한 묶음으로 보고 묶음마다 번갈아 칠해요. 도시 하나가 낮과 밤 두 줄을 차지하는 표에서 어디까지가 한 도시인지 보여 줘요.',
    pro: '색이 네 줄마다 되풀이되니 4n 이에요. 4n + 1 은 1, 5, 9이고 4n + 2 는 2, 6, 10이라 둘을 쉼표로 이으면 두 줄씩 짝을 이뤄요. 세 줄씩이면 6n + 1, 6n + 2, 6n + 3 으로 적어요. 묶음마다 줄 수가 다르면 이 식으로는 안 돼요. 그때는 묶음을 tbody 로 하나씩 감싸고 tbody:nth-of-type(odd) 로 골라요. 명시도는 (0, 1, 1)이에요.',
    tips: ['머리 줄을 thead 에 넣지 않으면 그 줄부터 1로 세서 묶음이 한 줄씩 어긋나요.', '나머지 묶음은 4n + 3 과 4n 이에요. 4n + 4 라고 적어도 같은 줄이에요.'],
    sel: {
      html: `<table>
  <tr><td rowspan="2">서울</td><td>낮 3도</td></tr>
  <tr><td>밤 -4도</td></tr>
  <tr><td rowspan="2">부산</td><td>낮 8도</td></tr>
  <tr><td>밤 2도</td></tr>
  <tr><td rowspan="2">제주</td><td>낮 12도</td></tr>
  <tr><td>밤 7도</td></tr>
</table>`,
      pick: 'tr:nth-child(4n + 1), tr:nth-child(4n + 2)',
      decl: 'background: #dcefe1',
    },
    see: ['nth-child', 'pick-zebra-table', 'pick-every-third', 'nth-of-type', 'html:attr-rowspan', 'sel-list'],
    kw: '두 줄마다 색 2줄씩 줄무늬 묶음 줄무늬 행 두 개씩 병합된 표 rowspan 줄무늬 4n+1',
    mdn: 'Web/CSS/:nth-child',
  },
  {
    id: 'pick-before-last', name: 'li:nth-last-child(2)', ko: '끝에서 둘째', cat: 'pick', lv: 2, kind: 'sel',
    easy: '맨 끝의 바로 앞 하나만 골라요. 지금 자리를 보여 주는 길에서 한 단계 위, 곧 되돌아갈 곳을 눈에 띄게 할 때 써요.',
    pro: '뒤에서부터 세니 앞에 몇 개가 있든 늘 끝에서 둘째예요. 괄호에 숫자만 적으면 딱 하나이고, -n + 2 로 적으면 끝의 둘을 함께 골라요. 하나뿐인 목록에서는 아무것도 안 골라지고, 둘이면 첫째가 골라져요. 좁은 화면에서 이것만 남기고 나머지를 감추면 뒤로 가기 링크가 돼요. 명시도는 (0, 1, 1)이에요.',
    tips: ['문단처럼 다른 태그와 섞여 있는 곳에서는 그것도 함께 세요. 그럴 때는 :nth-last-of-type(2) 로 같은 태그끼리 세요.', '‘서울, 부산 그리고 제주’ 처럼 끝에서 둘째 뒤에만 다른 말을 붙일 때도 ::after 와 함께 써요.'],
    sel: {
      html: `<ol>
  <li>여행</li>
  <li>우리나라</li>
  <li>제주</li>
  <li>오늘의 날씨</li>
</ol>`,
      pick: 'li:nth-last-child(2)',
      decl: 'padding: 0 10px; background: #3451c6; color: #fff; border-radius: 6px',
    },
    see: ['nth-last-child', 'pick-last-two', 'pick-previous', 'make-breadcrumb', 'nth-last-of-type', 'last-child'],
    kw: '뒤에서 두번째 마지막 바로 앞 끝에서 2번째 상위 단계 뒤로가기 경로 직전',
    mdn: 'Web/CSS/:nth-last-child',
  },
  {
    id: 'pick-before-now', name: 'li:has(~ .now)', ko: '지나온 단계', cat: 'pick', lv: 3, kind: 'sel', since: 2023,
    easy: '지금 단계보다 앞에 있는 것을 모두 골라요. 예약 순서에서 이미 끝낸 단계에 줄을 긋거나 초록으로 칠할 때 써요.',
    pro: '~ 는 뒤쪽만 봐서 예전에는 앞의 형제를 고를 길이 없었어요. :has(~ .now) 는 ‘내 뒤 어딘가에 지금이 있나’ 를 묻는 말이라 앞쪽이 골라져요. 지금 단계 자신은 빠지니 함께 칠하려면 쉼표로 .now 를 더해요. 바로 앞 하나만이면 ~ 를 + 로 바꿔요. .now 가 아무 데도 없으면 하나도 안 골라져요. 명시도는 (0, 1, 1)이에요.',
    tips: ['다 끝나서 .now 를 떼면 앞의 표시까지 모두 풀려요. 마지막 단계에 남겨 두거나 끝났다는 class 를 따로 줘요.', '지금 단계에는 aria-current="step" 도 붙여요. 그것으로 고르면 li:has(~ [aria-current]) 예요.'],
    sel: {
      html: `<ol>
  <li>날짜 고르기</li>
  <li>숙소 고르기</li>
  <li class="now">돈 내기 (지금)</li>
  <li>짐 싸기</li>
  <li>떠나기</li>
</ol>`,
      pick: 'li:has(~ .now)',
      decl: 'color: #3f6549; background: #dcefe1; text-decoration: line-through',
    },
    see: ['pick-after-now', 'pick-between', 'pick-previous', 'has', 'sel-sibling', 'make-stepper'],
    kw: '이전 단계 완료 표시 앞의 형제 모두 이전 형제 전부 진행 단계 스텝 지난 것 previous all',
    mdn: 'Web/CSS/:has',
  },
  {
    id: 'pick-all-checked', name: 'fieldset:not(:has(input:not(:checked)))', ko: '모두 체크했을 때', cat: 'pick', lv: 3, kind: 'sel', since: 2023,
    easy: '안의 체크 상자를 하나도 빠짐없이 켰을 때 그 묶음을 골라요. 짐을 다 챙겼으면 묶음을 초록으로 바꿔 알려 주는 식이에요.',
    pro: 'CSS 에는 ‘모두’ 를 묻는 말이 없어요. 그래서 ‘안 켜진 것이 있다’ 를 먼저 적고 그것을 뒤집어요. 안쪽의 input:not(:checked) 가 안 켜진 칸이고, 바깥의 :not(:has()) 이 그런 칸이 없는 묶음이에요. 글자를 적는 칸은 켜질 수 없어서 하나만 섞여도 영영 안 맞아요. 그때는 input 뒤에 [type="checkbox"] 를 붙여요. 명시도는 (0, 1, 2)예요.',
    tips: ['체크 상자가 하나도 없는 묶음도 안 켜진 것이 없으니 골라져요. 나중에 채우는 목록이라면 :has(input) 을 앞에 더해요.', '색이 바뀌었다고 화면 낭독기가 알려 주지는 않아요. 꼭 알려야 하면 JS 로 글도 함께 바꿔요.'],
    sel: {
      html: `<fieldset>
  <legend>가방</legend>
  <label><input type="checkbox" checked> 우산</label>
  <label><input type="checkbox" checked> 물병</label>
</fieldset>
<fieldset>
  <legend>주머니</legend>
  <label><input type="checkbox" checked> 지도</label>
  <label><input type="checkbox"> 충전기</label>
</fieldset>`,
      pick: 'fieldset:not(:has(input:not(:checked)))',
      decl: 'background: #dcefe1; border: 3px solid #4f7a5a',
    },
    see: ['pick-any-checked', 'has', 'not', 'checked', 'pick-checked-label', 'html:fieldset'],
    kw: '전부 체크 전체 선택 완료 모든 체크박스 다 켜졌을 때 할 일 모두 끝 체크리스트 완성',
    mdn: 'Web/CSS/:has',
  },
  {
    id: 'pick-any-checked', name: 'form:has(input:checked)', ko: '하나라도 체크했을 때', cat: 'pick', lv: 2, kind: 'sel', since: 2023,
    easy: '체크 상자를 하나라도 켜면 폼 전체를 골라요. 고른 것이 있을 때만 지우기 단추나 아래쪽 막대를 보여 줄 때 써요.',
    pro: '켜진 칸을 하나만 찾으면 바로 맞고, 마지막 하나까지 끄면 풀려요. form:has(input:checked) .bar 처럼 뒤를 이으면 폼 안의 다른 곳을 바꿔요. 괄호에서 input 을 빼고 :checked 만 적지는 않아요. select 에서 골라진 option 도 :checked 라서, 폼에 select 가 있으면 처음부터 맞을 때가 많아요. 명시도는 (0, 1, 2)예요.',
    tips: ['몇 개를 골랐는지는 이 선택자로 알 수 없어요. 수를 보여 주려면 JS 로 세요.', '라디오 단추도 켜지면 맞아요. 체크 상자만 보려면 input[type="checkbox"]:checked 로 좁혀요.'],
    sel: {
      html: `<form>
  <label><input type="checkbox"> 서울</label>
  <label><input type="checkbox" checked> 제주</label>
</form>
<hr>
<form>
  <label><input type="checkbox"> 부산</label>
  <label><input type="checkbox"> 강릉</label>
</form>`,
      pick: 'form:has(input:checked)',
      decl: 'padding: 12px; background: #ffd65a; border-radius: 10px',
    },
    see: ['pick-all-checked', 'has', 'checked', 'pick-invalid-form', 'pick-checked-label', 'html:input-checkbox'],
    kw: '하나 이상 선택 선택하면 버튼 나타나기 체크되면 폼 바꾸기 선택 삭제 막대 메일함',
    mdn: 'Web/CSS/:has',
  },
  {
    id: 'pick-etc-option', name: 'select:has(option[value="etc"]:checked) + input', ko: '기타를 고르면 적는 칸', cat: 'pick', lv: 3, kind: 'sel', since: 2023,
    easy: '고르는 목록에서 기타를 고르면 바로 뒤의 입력 칸을 골라요. 평소에는 감춰 두었다가 직접 적어야 할 때만 보여 줄 때 써요.',
    pro: 'select 자신은 무엇이 골라졌는지 CSS 에 알려 주지 않아요. select[value="etc"] 는 없는 속성을 보는 것이라 안 맞아요. 대신 골라진 option 이 :checked 가 되니, 그것을 품은 select 를 찾아 + 로 바로 뒤 칸으로 가요. select 와 칸 사이에 label 이 끼면 ~ 로 바꿔요. 명시도는 (0, 2, 3)이에요.',
    tips: ['display: none 으로 감춘 칸도 폼을 보낼 때 값이 함께 가요. 빼야 하면 JS 로 disabled 를 켜고 꺼요.', '감춘 칸에 required 를 적으면 빈칸에 걸려 폼이 안 보내지는데, 안내는 보이지 않아요.'],
    sel: {
      html: `<p>
  <select aria-label="갈 곳">
    <option>제주</option>
    <option value="etc" selected>기타</option>
  </select>
  <input size="9" placeholder="직접 적기" aria-label="다른 곳">
</p>
<select aria-label="탈것">
  <option>기차</option>
  <option value="etc">기타</option>
</select> <input size="9" placeholder="직접 적기" aria-label="다른 탈것">`,
      pick: 'select:has(option[value="etc"]:checked) + input',
      decl: 'background: #ffd65a; border: 2px solid #b3400a',
    },
    see: ['has', 'checked', 'sel-next', 'html:select', 'html:option', 'pick-checked-panel'],
    kw: '셀렉트 값에 따라 보이기 직접 입력 기타 선택하면 입력창 나타나기 옵션 선택 조건',
    mdn: 'Web/CSS/:has',
  },
  {
    id: 'pick-dark-toggle', name: '.page:has(#dark:checked)', ko: '스위치로 화면 바꾸기', cat: 'pick', lv: 3, kind: 'sel', since: 2023,
    easy: '어두운 화면 스위치를 켜면 그것을 품은 페이지 전체를 골라요. 스위치가 어디에 있든 바탕색과 글자색을 한 번에 바꿀 수 있어요.',
    pro: '실제 사이트에서는 .page 자리에 :root 를 적고, 그 안에서 색 변수와 color-scheme 만 바꿔요. 그러면 색 변수를 쓰는 모든 곳이 따라 바뀌어요. :has() 가 없을 때는 스위치를 페이지 맨 앞에 두고 #dark:checked ~ .page 로 적어야 했어요. id 가 들어가서 명시도는 (1, 2, 0)으로 높아요. 여기에는 변수만 적어 두는 것이 좋아요.',
    tips: ['페이지를 새로 열면 스위치가 처음으로 돌아가요. 고른 것을 기억하려면 JS 로 localStorage 에 적어 둬요.', '기기의 설정도 따르게 하려면 @media (prefers-color-scheme: dark) 를 바탕으로 두고 스위치를 얹어요.'],
    sel: {
      html: `<div class="page">
  <label><input type="checkbox" id="dark" checked> 어두운 화면</label>
  <p>오늘의 날씨</p>
  <p>제주는 밤새 비가 와요.</p>
</div>`,
      pick: '.page:has(#dark:checked)',
      decl: 'padding: 14px; border-radius: 10px; background: #1f2a5c; color: #fff',
    },
    see: ['has', 'checked', 'idea-theme-switch', 'pick-theme-attr', 'idea-dark-mode', 'js:make-theme-toggle'],
    kw: '다크모드 토글 CSS 만으로 자바스크립트 없이 다크모드 체크박스 테마 전환 야간 모드 스위치',
    mdn: 'Web/CSS/:has',
  },
  {
    id: 'pick-dialog-open', name: 'body:has(dialog[open])', ko: '창이 열린 동안', cat: 'pick', lv: 3, kind: 'sel', since: 2023,
    easy: '대화 상자가 열려 있는 동안 페이지를 골라요. 창 뒤의 화면이 스크롤되지 않게 멈추거나 흐리게 할 때 써요.',
    pro: 'showModal() 로 열면 브라우저가 dialog 에 open 속성을 붙이고, 닫으면 떼요. 그래서 여닫을 때마다 JS 로 body 에 class 를 붙일 일이 없어요. 가장 흔한 쓰임은 overflow: hidden 이에요. 막지 않고 곁에 띄우는 show() 도 같은 속성을 쓰니, 막는 창만 보려면 body:has(dialog:modal) 로 적어요. 명시도는 (0, 1, 2)예요. 무대에서는 body 대신 .page 로 보여 줘요.',
    tips: ['overflow: hidden 으로 스크롤 막대가 사라지면 글이 옆으로 밀려요. html 에 scrollbar-gutter: stable 을 줘서 자리를 남겨요.', 'popover 로 띄운 것에는 open 속성이 없어요. 그쪽은 :popover-open 으로 봐요.'],
    sel: {
      html: `<div class="page">
  <p>부산 숙소 (창이 닫힘)</p>
  <dialog>예약할까요?</dialog>
</div>
<hr>
<div class="page">
  <p>제주 숙소 (창이 열림)</p>
  <dialog open>예약할까요?</dialog>
</div>`,
      pick: '.page:has(dialog[open])',
      decl: 'padding: 8px 12px; background: #c9ccd6; color: #555',
    },
    see: ['has', 'modal', 'open', 'html:dialog', 'overflow-hidden', 'scrollbar-gutter', 'js:make-modal'],
    kw: '모달 열리면 스크롤 막기 배경 스크롤 방지 팝업 뒤 고정 body 스크롤 잠금 다이얼로그',
    mdn: 'Web/CSS/:has',
  },
  {
    id: 'pick-details-open', name: 'details[open] summary', ko: '펼친 상자의 제목', cat: 'pick', lv: 2, kind: 'sel',
    easy: '접고 펴는 상자에서 지금 펼쳐진 것의 제목만 골라요. 펼친 제목에 색을 칠하거나 화살표를 돌려서 어디가 열렸는지 보여 줘요.',
    pro: '누를 때마다 브라우저가 details 에 open 속성을 붙였다 떼니 JS 가 필요 없어요. 상자 안에 상자를 넣었다면 접힌 안쪽 제목까지 골라져요. 그때는 details[open] > summary 로 바로 아래만 봐요. 같은 일을 하는 :open 은 사파리 26.5(2026년 5월)부터라, 옛 판까지 보려면 [open] 이 안전해요. 명시도는 (0, 1, 2)예요.',
    tips: ['세모 대신 다른 그림을 쓰려면 summary 에 list-style: none 을 주고 ::after 로 그려요. 옛 사파리는 ::-webkit-details-marker 도 감춰야 해요.', '펼쳐진 내용까지 한 덩어리로 칠하려면 summary 가 아니라 details[open] 에 꾸밈을 줘요.'],
    sel: {
      html: `<details open>
  <summary>제주 날씨</summary>
  <p>비가 오고 12도예요.</p>
</details>
<details>
  <summary>부산 날씨</summary>
  <p>맑고 8도예요.</p>
</details>`,
      pick: 'details[open] summary',
      decl: 'padding: 6px 12px; background: #3451c6; color: #fff; border-radius: 8px 8px 0 0',
    },
    see: ['open', 'html:details', 'html:summary', 'make-accordion', 'details-marker', 'pick-aria-state'],
    kw: '아코디언 열렸을 때 화살표 회전 펼침 제목 색 토글 상자 접기 열린 상태 디테일즈',
    mdn: 'Web/CSS/Attribute_selectors',
  },
  {
    id: 'pick-class-starts', name: '[class^="icon-"], [class*=" icon-"]', ko: '이름 앞부분이 같은 것', cat: 'pick', lv: 3, kind: 'sel',
    easy: 'icon-sun, icon-rain 처럼 icon- 으로 시작하는 class 가 붙은 것을 모두 골라요. 크기나 간격 같은 공통 꾸밈을 한 번에 줄 때 써요.',
    pro: 'class 도 속성이라, 적힌 글자 전체를 하나의 문자열로 봐요. ^= 는 그 문자열의 맨 앞만 보니 class="big icon-sun" 을 놓쳐요. 그래서 앞에 빈칸이 붙은 " icon-" 이 어딘가 있는지도 함께 봐요. [class*="icon-"] 하나로 줄이면 no-icon-text 처럼 가운데에 든 것까지 걸려요. 명시도는 (0, 1, 0)으로 class 하나와 같아요.',
    tips: ['HTML 에서 class 사이를 줄바꿈으로 나누면 빈칸이 아니라서 둘째 선택자가 놓쳐요.', '새로 만든다면 class="icon icon-sun" 처럼 공통 이름을 하나 더 붙이고 .icon 으로 고르는 쪽이 튼튼해요.'],
    sel: {
      html: `<p><span class="icon-sun">icon-sun</span></p>
<p><span class="big icon-rain">big icon-rain</span></p>
<p><span class="no-icon-text">no-icon-text</span></p>
<p><span class="icons">icons</span></p>`,
      pick: '[class^="icon-"], [class*=" icon-"]',
      decl: 'padding: 2px 8px; background: #ffd65a; border-radius: 99px; font-weight: 700',
    },
    see: ['sel-attr-value', 'pick-attr-contains', 'pick-attr-word', 'sel-class', 'idea-naming', 'sel-list'],
    kw: '클래스 이름 시작 접두사 앞글자 같은 클래스 아이콘 폰트 와일드카드 class 일부 일치 ^= *=',
    mdn: 'Web/CSS/Attribute_selectors',
  },
  {
    id: 'pick-http-link', name: 'a[href^="http://"]', ko: '안전하지 않은 링크', cat: 'pick', lv: 2, kind: 'sel',
    easy: 's 가 빠진 옛 주소 http:// 로 가는 링크만 골라요. 오래된 글에서 https 로 고쳐야 할 링크를 눈으로 찾아낼 때 써요.',
    pro: 'http:// 로 여는 페이지는 오가는 내용이 암호로 바뀌지 않아요. 적어도 쌍점까지는 적어야 https 와 갈려요. a[href^="http"] 로 줄이면 https 링크까지 모두 걸려요. href 의 값은 대소문자를 가려서 HTTP:// 로 적힌 것은 놓쳐요. 함께 찾으려면 닫는 괄호 앞에 i 를 붙여 [href^="http://" i] 로 적어요. 명시도는 (0, 1, 1)이에요.',
    tips: ['s 만 붙이면 안 열리는 옛 사이트도 있어요. 고친 뒤에 한 번씩 눌러 봐요.', '그림과 스크립트의 주소는 링크가 아니라 여기에 안 걸려요. [src^="http://"] 로 따로 찾아요.'],
    sel: {
      html: `<ul>
  <li><a href="https://example.com">https://example.com</a></li>
  <li><a href="http://example.com">http://example.com</a></li>
  <li><a href="/seoul">/seoul</a></li>
  <li><a href="http://example.org">http://example.org</a></li>
</ul>`,
      pick: 'a[href^="http://"]',
      decl: 'color: #b3400a; text-decoration: underline wavy; background: #ffe8d9',
    },
    see: ['pick-external-link', 'sel-attr-value', 'pick-no-alt', 'html:attr-href', 'html:idea-link-safety', 'pick-file-link'],
    kw: 'http 링크 찾기 보안 안됨 주소 https 로 바꾸기 자물쇠 옛날 링크 점검 혼합 콘텐츠',
    mdn: 'Web/CSS/Attribute_selectors',
  },
  {
    id: 'pick-mailto', name: 'a[href^="mailto:"], a[href^="tel:"]', ko: '메일과 전화 링크', cat: 'pick', lv: 2, kind: 'sel',
    easy: '누르면 메일 앱이나 전화가 열리는 링크만 골라요. 페이지로 가는 링크와 달리 다른 앱이 뜬다고 미리 알려 줄 때 써요.',
    pro: '이런 주소는 // 없이 mailto: 나 tel: 로 시작해요. 쉼표로 이은 둘은 따로따로 골라져요. 한쪽만 꾸미고 싶으면 규칙을 나눠 적어요. 앞에 그림을 붙이려면 저마다 ::before 를 이어요. 가상 요소는 :is() 안에 못 넣으니 a:is([href^="mailto:"], [href^="tel:"])::before 처럼 밖에 적어요. 명시도는 저마다 (0, 1, 1)이에요.',
    tips: ['메일 앱을 정해 두지 않은 컴퓨터에서는 눌러도 메일 쓰는 창이 안 열려요. 주소를 글자로도 보여 줘서 옮겨 적게 해요.', '전화 링크를 넓은 화면에서 보통 글자처럼 보이려면 @media 안에서 색과 밑줄을 빼요.'],
    sel: {
      html: `<ul>
  <li><a href="mailto:trip@example.com">메일로 묻기</a></li>
  <li><a href="/faq">자주 묻는 것</a></li>
  <li><a href="tel:064-000-0000">전화로 묻기</a></li>
  <li><a href="/map">오시는 길</a></li>
</ul>`,
      pick: 'a[href^="mailto:"], a[href^="tel:"]',
      decl: 'padding: 4px 12px; background: #4f7a5a; color: #fff; border-radius: 99px; text-decoration: none',
    },
    see: ['sel-attr-value', 'html:idea-special-links', 'pick-external-link', 'pick-file-link', 'sel-list', 'before'],
    kw: '이메일 링크 전화번호 링크 메일투 텔 연락처 아이콘 붙이기 전화 걸기 메일 보내기',
    mdn: 'Web/CSS/Attribute_selectors',
  },
  {
    id: 'pick-hash-link', name: '[href^="#"]', ko: '같은 페이지 안 링크', cat: 'pick', lv: 2, kind: 'sel',
    easy: '주소가 # 로 시작해서 이 페이지 안의 다른 자리로 가는 링크만 골라요. 차례에 든 링크를 바깥 링크와 다르게 보여 줄 때 써요.',
    pro: '적힌 글자가 # 로 시작할 때만 맞아요. /guide#pack 처럼 다른 페이지의 어느 자리로 가는 링크는 빠져요. 그것까지 넣으려면 a[href*="#"] 로 적어요. 이 페이지의 전체 주소를 적고 끝에 # 을 단 링크는 같은 자리로 가지만 안 골라져요. CSS 가 주소를 풀어서 견주지는 않기 때문이에요. 예시처럼 a 까지 적으면 명시도는 (0, 1, 1)이에요.',
    tips: ['href="#" 만 적은 링크도 걸려요. a[href^="#"]:not([href="#"]) 로 빼요. 단추 대신 쓴 것이라면 button 으로 고쳐요.', '부드럽게 굴러가게 하는 것은 링크가 아니라 html 에 주는 scroll-behavior: smooth 예요.'],
    sel: {
      html: `<ol>
  <li><a href="#plan">일정</a> #plan</li>
  <li><a href="#pack">준비물</a> #pack</li>
  <li><a href="/jeju">제주</a> /jeju</li>
  <li><a href="/jeju#rain">제주의 비</a> /jeju#rain</li>
</ol>`,
      pick: 'a[href^="#"]',
      decl: 'color: #4f7a5a; font-weight: 700; text-decoration: underline dotted 3px',
    },
    see: ['sel-attr-value', 'target', 'html:idea-fragment-links', 'scroll-behavior', 'scroll-margin', 'pick-external-link'],
    kw: '앵커 링크 목차 링크 샵 해시 페이지 내 이동 내부 링크 책갈피 차례 # 으로 시작',
    mdn: 'Web/CSS/Attribute_selectors',
  },
  {
    id: 'pick-blank-link', name: 'a[target="_blank"]', ko: '새 탭으로 여는 링크', cat: 'pick', lv: 2, kind: 'sel',
    easy: '누르면 새 탭이 열리는 링크만 골라요. 뒤에 작은 화살표를 붙여서, 보던 페이지가 그대로 남는다고 미리 알려 줄 때 써요.',
    pro: '주소가 아니라 target 에 적힌 값을 봐요. 바깥 사이트로 가도 target 이 없으면 빠지고, 우리 페이지라도 _blank 면 골라져요. target="map" 처럼 이름을 지어 준 창도 새로 열릴 수 있지만 안 걸려요. JS 의 window.open() 으로 여는 단추는 CSS 로 알 수 없어요. 명시도는 (0, 1, 1)이에요.',
    tips: ['::after 의 content 를 ‘(새 탭)’ 처럼 글로 적으면 그림만 넣을 때보다 뜻이 분명해요.', '새 탭에서는 뒤로 가기가 안 될 때가 많아서 헤매는 사람이 있어요. 꼭 필요한 링크에만 _blank 를 써요.'],
    sel: {
      html: `<p><a href="/plan">일정 보기</a></p>
<p><a href="/map" target="_blank">지도 크게 보기</a></p>
<p><a href="/pack">준비물 보기</a></p>
<p><a href="/photo" target="_blank">사진 크게 보기</a></p>`,
      pick: 'a[target="_blank"]',
      decl: 'padding: 3px 10px; border: 2px solid #3451c6; border-right-width: 10px; border-radius: 6px; text-decoration: none',
    },
    see: ['html:attr-target', 'pick-external-link', 'html:idea-link-safety', 'html:rel-noopener', 'before', 'sel-attr-value'],
    kw: '새창 링크 표시 새 탭 아이콘 타겟 블랭크 _blank 화살표 붙이기 바깥 창으로 열기',
    mdn: 'Web/CSS/Attribute_selectors',
  },
  {
    id: 'pick-plain-link', name: 'a:not([class])', ko: '꾸미지 않은 링크만', cat: 'pick', lv: 2, kind: 'sel',
    easy: '글 속에 그냥 적은 링크만 골라요. 단추처럼 만든 링크는 class 가 붙어 있으니, 밑줄이나 색을 본문 링크에만 줄 때 써요.',
    pro: '그냥 a 에 꾸밈을 주면 단추 모양 링크에도 밑줄과 글자색이 번져서 하나하나 되돌려야 해요. 이렇게 적으면 처음부터 번지지 않아요. 다만 명시도가 (0, 1, 1)이라 .menu a 와 똑같아요. 메뉴의 링크처럼 둘 다 맞는 곳에서는 나중에 적은 쪽이 이겨요. 바탕 꾸밈이라면 :where(a:not([class])) 로 감싸 0으로 낮춰 두면 늘 져 줘요.',
    tips: ['글 속 링크의 밑줄은 남겨요. 색만 다르면 색을 가리기 어려운 사람은 링크인 줄 몰라요.', '메뉴의 링크도 class 가 없으면 걸려요. .article a:not([class]) 처럼 본문 안으로 좁혀요.'],
    sel: {
      html: `<p>제주는 <a href="/rain">비가 자주</a> 와요.</p>
<p><a class="btn" href="/book">숙소 예약</a></p>
<p>떠나기 전에 <a href="/pack">준비물</a> 을 봐요.</p>
<p><a class="btn" href="/map">지도 열기</a></p>`,
      pick: 'a:not([class])',
      decl: 'color: #b3400a; text-decoration: underline 3px; text-underline-offset: 4px',
    },
    see: ['pick-no-class', 'not', 'any-link', 'where', 'text-decoration', 'html:idea-buttons-vs-links'],
    kw: '본문 링크만 버튼 링크 제외 클래스 없는 a 태그 밑줄 글 안의 링크 기본 링크 꾸미기',
    mdn: 'Web/CSS/:not',
  },
  {
    id: 'pick-double-heading', name: 'h2 + h3', ko: '붙어 있는 두 제목', cat: 'pick', lv: 3, kind: 'sel',
    easy: '큰 제목 바로 다음에 온 작은 제목만 골라요. 제목 둘이 이어질 때 사이가 휑하게 벌어지는 것을 좁힐 때 써요.',
    pro: '이 h3 의 margin-top 만 0으로 해서는 그대로일 때가 많아요. 위아래로 맞닿은 여백은 더하지 않고 큰 쪽 하나만 남는데, 브라우저의 처음 값으로는 h2 의 아래 여백이 더 커요. 그래서 h2:has(+ h3) 의 margin-bottom 도 함께 줄여야 좁아져요. 사이에 문단이 하나라도 있으면 안 골라져요. 명시도는 (0, 0, 2)예요.',
    tips: ['부모가 flex 나 grid 면 여백이 합쳐지지 않고 둘 다 벌어져요. 거기서는 이쪽만 줄여도 좁아져요.', '모든 단계를 챙기려면 :is(h1, h2, h3) + :is(h2, h3, h4) 로 넓혀요.'],
    sel: {
      html: `<h2>제주 여행</h2>
<h3>첫째 날</h3>
<p>바다를 걸어요.</p>
<h3>둘째 날</h3>
<p>산에 올라요.</p>`,
      pick: 'h2 + h3',
      decl: 'padding-left: 8px; border-left: 6px solid #b3400a; color: #b3400a',
    },
    see: ['sel-next', 'pick-heading-next', 'idea-margin-collapse', 'has', 'pick-owl', 'heading'],
    kw: '제목 연속 소제목 간격 줄이기 제목 두 개 사이 여백 h2 다음 h3 붙은 제목 너무 떨어짐',
    mdn: 'Web/CSS/Next-sibling_combinator',
  },
  {
    id: 'pick-error-text', name: 'input:user-invalid ~ .error', ko: '틀린 칸의 오류 글', cat: 'pick', lv: 3, kind: 'sel', since: 2023,
    easy: '잘못 적은 칸 뒤에 있는 오류 글을 골라요. 평소에는 감춰 두고, 적은 값이 틀린 뒤에만 보여 주는 식으로 써요.',
    pro: '~ 는 뒤에 오는 형제면 떨어져 있어도 골라요. 그래서 칸과 오류 글 사이에 도움말이 끼어도 돼요. 대신 같은 부모 안의 뒤쪽 .error 를 모두 고르니, 칸마다 div 로 따로 감싸야 남의 오류 글이 안 켜져요. 여는 순간이 아니라 고치고 떠난 뒤에 맞아요. 오류 글이 칸 앞에 있으면 .error:has(~ input:user-invalid) 로 적어요. 명시도는 (0, 2, 1)이에요.',
    tips: ['aria-describedby 로 칸과 이은 글은 display: none 이어도 설명으로 읽힐 수 있어요. 맞게 적었는데 오류로 들리지 않게 살펴요.', '색만 바꾸지 말고 ‘@ 를 넣어 적어요’ 처럼 고치는 법을 글로 적어요.'],
    sel: {
      html: `<div>
  <input type="email" value="bom" aria-label="메일">
  <p>예약 번호를 보내 드려요.</p>
  <p class="error">메일 주소에는 @ 가 있어야 해요.</p>
</div>
<div>
  <input type="number" max="9" value="2" aria-label="사람 수">
  <p class="error">아홉 명까지 갈 수 있어요.</p>
</div>`,
      pick: 'input:user-invalid ~ .error',
      decl: 'color: #b3400a; background: #ffe3dc; font-weight: 700',
    },
    see: ['user-invalid', 'sel-sibling', 'pick-invalid-form', 'pick-focused-field', 'html:aria-describedby', 'html:aria-errormessage'],
    kw: '에러 메시지 보이기 유효성 검사 문구 입력 오류 표시 틀렸을 때 안내 폼 검증 빨간 글씨',
    mdn: 'Web/CSS/:user-invalid',
  },
  {
    id: 'pick-locked-field', name: ':is([readonly], [disabled])', ko: '손댈 수 없는 칸', cat: 'pick', lv: 2, kind: 'sel', since: 2021,
    easy: '읽기만 되는 칸과 아예 막은 칸을 한 번에 골라요. 둘 다 바탕을 회색으로 깔아서 눌러 보기 전에 못 고친다고 알려 줘요.',
    pro: 'readonly 만 붙은 칸은 브라우저가 보통 칸과 똑같이 그려서 눌러 봐야 알아요. :read-only 로 골라도 되지만, 그쪽은 p 나 div 처럼 원래 못 고치는 것까지 다 걸려요. [disabled] 는 속성이 적힌 것만 봐요. fieldset 하나로 막은 안쪽 칸까지 넣으려면 :disabled 로 바꿔요. 명시도는 (0, 1, 0)이에요.',
    tips: ['[disabled] 는 단추와 option 에도 걸려요. 입력 칸만 보려면 앞에 input 을 붙여요.', '두 칸을 똑같이 칠하면 차이가 안 보여요. readonly 의 값은 보내지고 disabled 의 값은 빠진다고 글로 알려 줘요.'],
    sel: {
      html: `<p><label>이름 <input size="12" value="봄"></label></p>
<p>
  <label>번호 <input size="12" value="2412 (읽기만)" readonly></label>
</p>
<p>
  <label>할인 <input size="12" value="없음 (막음)" disabled></label>
</p>
<p><label>도시 <input size="12" value="제주"></label></p>`,
      pick: ':is([readonly], [disabled])',
      decl: 'background: #d5d9e0; color: #444; border: 2px dashed #7b828f',
    },
    see: ['is', 'read-only', 'disabled', 'html:vs-readonly-disabled', 'html:attr-readonly', 'sel-attr'],
    kw: '수정 불가 입력칸 회색 읽기 전용 비활성화 잠긴 칸 못 고치는 input 배경색 리드온리',
    mdn: 'Web/CSS/:is',
  },
  {
    id: 'pick-label-focus', name: 'label:has(input:focus-visible)', ko: '키보드로 온 이름표', cat: 'pick', lv: 3, kind: 'sel', since: 2023,
    easy: '안에 든 입력 칸에 키보드로 닿았을 때 그것을 감싼 label 을 골라요. 카드처럼 크게 만든 체크 상자에 초점 테두리를 둘러 줄 때 써요.',
    pro: '체크 상자를 opacity: 0 으로 감추면 초점 테두리도 안 보여서 키보드로 어디에 있는지 모르게 돼요. 그 테두리를 label 이 대신 그려요. 체크 상자는 마우스로 누를 때는 안 맞고 Tab 으로 올 때 맞아요. 글자를 적는 칸은 마우스로 눌러도 맞아요. 라디오 단추를 화살표로 옮길 때는 사파리 엔진에서 안 맞기도 하니, 거기에는 label:focus-within 을 써요. 명시도는 (0, 1, 2)예요.',
    tips: ['input 을 display: none 으로 감추면 초점을 아예 못 받아서 이 선택자도 소용없어요.', '맥의 사파리는 설정에 따라 Tab 이 체크 상자를 건너뛰어요. 안 될 때는 Option 과 Tab 을 함께 눌러 봐요.'],
    sel: {
      html: `<p>Tab 을 눌러 옮겨 봐요.</p>
<label><input type="checkbox"> 우산</label>
<label><input type="checkbox"> 물병</label>
<label><input type="checkbox"> 지도</label>`,
      pick: 'label:has(input:focus-visible)',
      decl: 'padding: 4px; outline: 3px solid #b3400a; border-radius: 8px; background: #ffd65a',
    },
    see: ['focus-visible', 'has', 'focus-within', 'pick-focused-field', 'make-checkbox', 'pick-checked-label'],
    kw: '포커스 테두리 라벨 체크박스 카드 초점 키보드 접근성 숨긴 체크박스 포커스 안보임',
    mdn: 'Web/CSS/:has',
  },
  {
    id: 'pick-card-not-button', name: '.card:hover:not(:has(a:hover))', ko: '안쪽 링크는 빼고 카드', cat: 'pick', lv: 3, kind: 'sel', since: 2023,
    easy: '마우스가 카드 위에 있되 안의 링크 위는 아닐 때만 카드를 골라요. 카드와 링크가 동시에 반응해서 어느 쪽이 눌릴지 헷갈리는 것을 막아요.',
    pro: '안쪽 링크에 올려도 그것을 품은 카드까지 :hover 예요. 그래서 .card:hover 만으로는 둘 다 켜져요. 뒤에 붙은 :not() 이 링크에 올린 때를 빼 줘요. 카드 안에 단추도 있으면 :has(:is(a, button):hover) 로 넓혀요. 바깥 카드가 안쪽 카드 때문에 켜지는 것도 같은 꼴로 막아요. 명시도는 (0, 3, 1)이에요.',
    tips: ['겉모습만 나눠 줘요. 카드에 클릭 리스너가 있으면 안쪽을 눌러도 불리니 JS 에서 따로 걸러요.', '링크를 display: block 으로 두면 글자 옆 빈자리도 링크라서, 거기서도 카드 색이 꺼져요.'],
    sel: {
      html: `<div class="card">
  <b>제주 숙소</b>
  <p>바다가 보여요.</p>
  <a href="#map">지도 보기</a>
</div>
<div class="card">
  <b>부산 숙소</b>
  <p>역이 가까워요.</p>
  <a href="#map">지도 보기</a>
</div>`,
      pick: '.card:hover:not(:has(a:hover))',
    },
    see: ['hover', 'pick-parent-hover', 'has', 'not', 'pick-siblings-dim', 'html:idea-buttons-vs-links'],
    kw: '카드 안 버튼 호버 따로 부모 호버 막기 버튼에 올리면 카드 반응 안하게 이중 호버 겹침',
    mdn: 'Web/CSS/:has',
  },
  {
    id: 'pick-after-now', name: '.now ~ li', ko: '아직 안 온 단계', cat: 'pick', lv: 2, kind: 'sel',
    easy: '지금 단계보다 뒤에 있는 것을 모두 골라요. 아직 갈 차례가 아닌 곳을 흐리게 해서 지금까지 온 길을 돋보이게 할 때 써요.',
    pro: '~ 는 같은 부모 안에서 뒤에 오는 형제를 모두 골라요. .now 자신은 빠져요. 지금 단계의 class 하나만 옮기면 뒤쪽이 한꺼번에 바뀌어서, 단계마다 표시를 달 일이 없어요. 모두에게 ‘지난 것’ 꾸밈을 준 뒤 이 선택자로 뒤쪽만 되돌리면 :has() 없이도 앞쪽을 꾸밀 수 있어요. 명시도는 (0, 1, 1)이에요.',
    tips: ['+ 로 바꾸면 바로 다음 하나만 골라져요. ‘다음은 부산’ 처럼 한 곳만 알릴 때 써요.', '단계마다 다른 상자로 감싸면 형제가 아니게 돼서 안 맞아요. 같은 목록 안에 나란히 둬요.'],
    sel: {
      html: `<ol>
  <li>서울 출발</li>
  <li class="now">제주 (지금 여기)</li>
  <li>부산</li>
  <li>강릉</li>
  <li>서울 도착</li>
</ol>`,
      pick: '.now ~ li',
      decl: 'color: #5b6270; outline: 1px dashed #9aa3b2; background: #f1f2f5; font-style: italic',
    },
    see: ['pick-before-now', 'sel-sibling', 'sel-next', 'pick-between', 'make-stepper', 'make-timeline'],
    kw: '다음 단계 흐리게 남은 단계 이후 형제 모두 뒤에 오는 것 전부 진행 표시 스텝 예정',
    mdn: 'Web/CSS/Subsequent-sibling_combinator',
  },
  {
    id: 'pick-between', name: '.start ~ li:has(~ .end)', ko: '둘 사이의 모두', cat: 'pick', lv: 3, kind: 'sel', since: 2023,
    easy: '시작과 끝을 표시해 두면 그 사이에 낀 것을 모두 골라요. 달력에서 떠나는 날과 돌아오는 날 사이를 이어 칠할 때 써요.',
    pro: '앞부분은 시작보다 뒤, 뒷부분은 끝보다 앞이라는 조건이에요. 둘 다 맞는 것만 남으니 사이가 골라져요. 몇 번째인지 세지 않아서 날짜를 바꿔도 class 만 옮기면 돼요. 시작과 끝은 빠져요. 함께 칠하려면 쉼표로 .start 와 .end 를 더해요. 한 부모 안에 구간이 둘이면 첫 시작과 마지막 끝 사이가 통째로 골라져요. 명시도는 (0, 2, 1)이에요.',
    tips: ['달력을 한 주씩 다른 줄로 감쌌다면 주를 넘는 구간은 형제가 아니라서 안 이어져요.', '시작만 고르고 끝을 아직 안 골랐을 때는 아무것도 안 칠해져요.'],
    sel: {
      html: `<ol>
  <li>19일 짐 싸기</li>
  <li class="start">20일 떠나는 날</li>
  <li>21일 바다</li>
  <li>22일 산</li>
  <li>23일 시장</li>
  <li class="end">24일 돌아오는 날</li>
  <li>25일 쉬기</li>
</ol>`,
      pick: '.start ~ li:has(~ .end)',
      decl: 'background: #ffd65a; box-shadow: 0 0 0 1px #ffd65a',
    },
    see: ['pick-range', 'pick-after-now', 'pick-before-now', 'has', 'sel-sibling', 'idea-has-patterns'],
    kw: '달력 기간 선택 시작일 종료일 사이 범위 칠하기 두 요소 사이 형제 구간 날짜 고르기',
    mdn: 'Web/CSS/:has',
  },
  {
    id: 'pick-nested-list', name: 'li li', ko: '목록 안의 목록 줄', cat: 'pick', lv: 2, kind: 'sel',
    easy: '줄 안에 또 목록을 넣었을 때 안쪽 줄만 골라요. 큰 항목은 그대로 두고 작은 항목의 글자를 줄이거나 색을 옅게 할 때 써요.',
    pro: 'li 안 어딘가에 있는 li 라는 뜻이라 둘째 단계와 그 아래가 모두 골라져요. 셋째 단계부터면 li li li 로 하나 더 적어요. 안쪽 목록이 ul 이든 ol 이든 상관없어요. 바깥 줄만 고르려면 li:not(li li) 로 뒤집어요. 바깥 줄에 준 글자색은 안쪽이 물려받으니, 바깥만 칠하려다 안쪽까지 물들면 li li 로 되돌려요. 명시도는 (0, 0, 2)예요.',
    tips: ['li li 에 font-size: 0.9em 을 주면 셋째 단계는 0.9의 0.9배로 더 작아져요. rem 으로 적으면 늘 같아요.', '안쪽 목록은 li 안에 넣어야 해요. ul 바로 아래에 ul 을 넣으면 틀린 HTML 이고 이 선택자도 못 찾아요.'],
    sel: {
      html: `<ul>
  <li>옷
    <ul>
      <li>모자</li>
      <li>장갑</li>
    </ul>
  </li>
  <li>우산</li>
  <li>지도</li>
</ul>`,
      pick: 'li li',
      decl: 'color: #b3400a; font-size: 0.85em; list-style-type: square',
    },
    see: ['sel-descendant', 'why-em-nested', 'pick-not-nested', 'sel-child', 'list-style-type', 'html:li'],
    kw: '중첩 목록 안쪽 리스트 하위 메뉴 서브 메뉴 두번째 단계 ul 안의 ul 들여쓰기 2단계',
    mdn: 'Web/CSS/Descendant_combinator',
  },
  {
    id: 'pick-theme-attr', name: '[data-theme="dark"] .card', ko: '어두운 곳의 카드', cat: 'pick', lv: 2, kind: 'sel',
    easy: '어두운 테마라고 표시한 곳 안의 카드만 골라요. html 이나 한 구역에 표시 하나만 붙이면 그 안의 카드가 모두 어두운 꾸밈으로 바뀌어요.',
    pro: '바깥의 표시를 보고 안을 고르는 꼴이에요. 어두운 곳 안에 밝은 구역을 또 두면 문제가 생겨요. [data-theme="light"] .card 와 힘이 똑같아서, 가까운 쪽이 아니라 CSS 에 나중에 적은 쪽이 이겨요. 색을 변수로 두고 [data-theme="dark"] 에서 변수만 바꾸면 가까운 쪽 값을 물려받아 늘 맞아요. 명시도는 (0, 2, 0)이에요.',
    tips: ['표시를 카드 자신에게 붙이면 안 맞아요. 띄어쓰기는 안쪽만 뜻하니 .card[data-theme="dark"] 를 더해요.', '입력 칸과 스크롤 막대까지 어둡게 하려면 같은 곳에 color-scheme: dark 도 줘요.'],
    sel: {
      html: `<section>
  <p>낮</p>
  <div class="card">제주는 맑아요</div>
</section>
<section data-theme="dark">
  <p>밤</p>
  <div class="card">제주는 비가 와요</div>
</section>`,
      pick: '[data-theme="dark"] .card',
      decl: 'padding: 10px 14px; background: #1f2a5c; color: #ffd65a; border-radius: 8px',
    },
    see: ['pick-dark-toggle', 'idea-theme-switch', 'idea-dark-mode', 'color-scheme', 'pick-data-state', 'html:attr-data'],
    kw: '다크모드 카드 테마별 스타일 data-theme 야간 모드 부모에 따라 다르게 테마 바꾸기',
    mdn: 'Web/CSS/Attribute_selectors',
  },
  {
    id: 'pick-wide-table', name: 'table:has(td:nth-child(6))', ko: '칸이 많은 표', cat: 'pick', lv: 3, kind: 'sel', since: 2023,
    easy: '한 줄에 칸이 여섯 개 이상 든 표만 골라요. 넓은 표만 글자를 줄이거나 여백을 좁혀서 화면 밖으로 덜 나가게 할 때 써요.',
    pro: '여섯째 칸이 한 줄에라도 있으면 맞아요. 숫자를 바꾸면 기준도 바뀌어서 여덟 칸부터면 td:nth-child(8) 이에요. 너비가 아니라 칸 수만 봐요. 칸이 둘뿐이라도 글이 길면 넓을 수 있고, 그것은 잡지 못해요. colspan 으로 합친 칸은 하나로 세니, 합치지 않은 줄이 하나는 있어야 맞아요. 명시도는 (0, 1, 2)예요.',
    tips: ['글자를 줄이는 것보다 표를 overflow-x: auto 인 상자로 감싸 옆으로 밀게 하는 편이 읽기 좋아요.', '여섯째 칸이 th 인 표도 있으면 table:has(tr > :nth-child(6)) 으로 태그를 가리지 않게 해요.'],
    sel: {
      html: `<table>
  <tr><td>월</td><td>화</td><td>수</td><td>목</td><td>금</td><td>토</td></tr>
  <tr><td>3</td><td>5</td><td>8</td><td>6</td><td>4</td><td>7</td></tr>
</table>
<hr>
<table>
  <tr><td>서울</td><td>부산</td><td>제주</td></tr>
  <tr><td>3</td><td>8</td><td>12</td></tr>
</table>`,
      pick: 'table:has(td:nth-child(6))',
      decl: 'font-size: 0.8em; background: #dcefe1; outline: 3px solid #4f7a5a',
    },
    see: ['has', 'pick-quantity-few', 'make-table-scroll', 'pick-even-column', 'why-table-width', 'nth-child'],
    kw: '넓은 표 열 많은 테이블 칸 개수 표 삐져나옴 글자 작게 컬럼 수에 따라 6열 이상',
    mdn: 'Web/CSS/:has',
  },
  {
    id: 'pick-alt-empty', name: 'img[alt=""]', ko: '꾸밈용 그림', cat: 'pick', lv: 2, kind: 'sel',
    easy: 'alt 를 일부러 비워 둔 그림만 골라요. 정말 꾸밈일 뿐인지, 뜻이 있는데 설명을 비운 것은 아닌지 살펴볼 때 써요.',
    pro: 'alt="" 는 뜻 없는 그림이니 읽지 말고 지나가라는 표시예요. 값 없이 alt 만 적은 것도 빈 값이라 똑같이 맞아요. alt 가 아예 없는 그림은 여기에 안 걸리고 img:not([alt]) 로 찾아요. 빈칸 하나를 넣은 alt=" " 도 값이 다르니 빠져요. 명시도는 (0, 1, 1)이에요.',
    tips: ['링크 안에 이런 그림 하나만 있으면 이름 없는 링크가 돼요. 그때는 어디로 가는지 alt 에 적어요.', '바로 옆 글이 그림의 뜻을 다 말하고 있다면 비워 두는 것이 맞아요. 같은 말을 두 번 듣지 않아요.'],
    sel: {
      html: `<p>
  <img src="weather.svg" alt="" width="64" height="48">
  alt=""
</p>
<p>
  <img src="mountain.svg" alt="산 위로 뜬 해" width="64" height="40">
  alt="산 위로 뜬 해"
</p>`,
      pick: 'img[alt=""]',
      decl: 'outline: 4px dashed #4f7a5a; outline-offset: 2px; opacity: 0.5',
    },
    see: ['pick-no-alt', 'html:attr-alt', 'html:img', 'sel-attr-value', 'pick-no-image', 'html:vs-alt-figcaption'],
    kw: '빈 alt 장식 이미지 대체 텍스트 비움 접근성 점검 alt 확인 꾸미는 그림 찾기',
    mdn: 'Web/CSS/Attribute_selectors',
  },
  {
    id: 'pick-zero-count', name: '[data-count="0"]', ko: '개수가 0인 것', cat: 'pick', lv: 2, kind: 'sel',
    easy: '개수를 적어 둔 속성이 0인 것만 골라요. 새 소식이 없을 때 숫자 배지를 감추거나, 텅 빈 갈래를 흐리게 할 때 써요.',
    pro: 'CSS 는 안에 적힌 글자를 읽지 못해요. 그래서 개수를 data-count 에도 적어 줘야 해요. 숫자가 아니라 글자로 견주니 0과 똑같이 적힌 것만 맞고 00 이나 10 은 빠져요. 다섯보다 큰 것처럼 크기를 견주는 선택자도 없어요. JS 에서 el.dataset.count = 0 으로 적으면 속성에는 글자 0이 들어가요. 명시도는 (0, 1, 0)이에요.',
    tips: ['화면의 숫자와 속성을 따로 고치면 어긋나요. 숫자를 속성에만 두고 ::after 에서 content: attr(data-count) 로 보여 주는 방법도 있어요.', '0에서 1로 바뀔 때 배지가 튀어나와 옆이 밀리면 display: none 대신 visibility: hidden 을 써요.'],
    sel: {
      html: `<ul>
  <li>쪽지 <b data-count="3">3</b></li>
  <li>댓글 <b data-count="0">0</b></li>
  <li>사진 <b data-count="10">10</b></li>
  <li>예약 <b data-count="0">0</b></li>
</ul>`,
      pick: '[data-count="0"]',
      decl: 'padding: 0 10px; border-radius: 99px; background: #b3400a; color: #fff',
    },
    see: ['sel-attr-value', 'pick-data-state', 'html:attr-data', 'fn-attr', 'pick-empty-list', 'pick-attr-contains'],
    kw: '알림 배지 숨기기 0이면 안보이게 카운트 0 개수 없을 때 숫자 배지 dataset 값 0',
    mdn: 'Web/CSS/Attribute_selectors',
  },
] satisfies CssEntry[]

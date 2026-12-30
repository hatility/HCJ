// 고르기 모음: 하고 싶은 일마다 쓰는 선택자. 이미 있는 선택자 항목(:nth-child 같은 것)을 어떻게 써먹는지 보여 줘요
import type { CssEntry } from '../../types'

export default [
  {
    id: 'pick-odd', name: 'li:nth-child(odd)', ko: '홀수 번째', cat: 'pick', lv: 2, kind: 'sel',
    easy: '첫째, 셋째, 다섯째처럼 홀수 번째에 있는 것만 골라요. 긴 목록을 하나 걸러 하나씩 칠해서 눈으로 따라 읽기 쉽게 만들 때 써요.',
    pro: 'odd 는 2n + 1 을 줄여 쓴 말이에요. n 이 0부터 커지니 1, 3, 5가 나와서 첫째가 늘 들어가요. 가운데에 줄을 끼우거나 빼도 브라우저가 다시 세어서 무늬가 이어져요. 다만 숨긴 줄도 세기 때문에, 몇 줄을 걸러 숨기면 같은 색이 나란히 올 수 있어요. hidden 으로 숨겼다면 li:nth-child(odd of :not([hidden])) 로 보이는 줄만 세게 해요. 명시도는 (0, 1, 1)이에요.',
    tips: ['첫 줄부터 칠하려면 odd, 둘째 줄부터 칠하려면 even 이에요.', '칠하는 색은 바탕과 살짝만 달라도 충분해요. 진하면 글이 묻혀요.'],
    sel: {
      html: `<ol>
  <li>우산</li>
  <li>충전기</li>
  <li>물병</li>
  <li>지도</li>
  <li>모자</li>
</ol>`,
      pick: 'li:nth-child(odd)',
    },
    see: ['nth-child', 'pick-even', 'pick-every-third', 'pick-nth-of', 'pick-zebra-table', 'nth-of-type'],
    kw: '홀수만 홀수줄 번갈아 하나 건너 하나씩 얼룩말 오드 2n+1 교대로',
    mdn: 'Web/CSS/:nth-child',
  },
  {
    id: 'pick-even', name: 'li:nth-child(even)', ko: '짝수 번째', cat: 'pick', lv: 2, kind: 'sel',
    easy: '둘째, 넷째, 여섯째처럼 짝수 번째에 있는 것만 골라요. 하나씩 번갈아 반대쪽으로 미는 지그재그 배치를 만들 때 써요.',
    pro: 'even 은 2n 을 줄여 쓴 말이에요. n 이 0일 때 나오는 0번째는 없으니 둘째부터 골라져요. 세는 것은 li 만이 아니라 같은 부모 안의 모든 형제예요. 그래서 dt 와 dd 가 번갈아 놓인 dl 에서는 dt 가 늘 홀수 번째예요. dt:nth-child(even) 은 아무것도 못 고르니, 같은 태그끼리 세는 dt:nth-of-type(even) 을 써요. 명시도는 (0, 1, 1)이에요.',
    tips: ['사진과 글의 좌우를 번갈아 바꾸려면 고른 줄에 flex-direction: row-reverse 를 줘요.', '휴대폰처럼 한 줄로 쌓이는 화면에서는 뒤집을 까닭이 없으니, 넓은 화면의 @media 안에만 적어요.'],
    sel: {
      html: `<ol>
  <li>서울 출발</li>
  <li>부산 도착</li>
  <li>바다 걷기</li>
  <li>제주 도착</li>
  <li>산 오르기</li>
  <li>서울 도착</li>
</ol>`,
      pick: 'li:nth-child(even)',
      decl: 'margin-left: 72px; background: #dbe1ff; outline: 2px solid #3451c6; border-radius: 4px',
    },
    see: ['nth-child', 'pick-odd', 'pick-zebra-table', 'nth-of-type', 'flex-direction', 'make-timeline'],
    kw: '짝수만 짝수줄 번갈아 지그재그 엇갈리게 좌우 번갈아 이븐 2n',
    mdn: 'Web/CSS/:nth-child',
  },
  {
    id: 'pick-every-third', name: 'li:nth-child(3n)', ko: '셋마다 하나씩', cat: 'pick', lv: 2, kind: 'sel',
    easy: '셋째, 여섯째, 아홉째처럼 셋마다 하나씩 골라요. 사흘마다 오는 쉬는 날을 칠하거나, 세 칸씩 놓은 사진에서 줄 끝 칸만 다르게 할 때 써요.',
    pro: '3n 은 n 에 0, 1, 2를 차례로 넣은 0, 3, 6이에요. 0번째는 없으니 셋째부터 골라져요. 숫자를 더하면 시작하는 자리가 바뀌어요. 3n + 1 은 1, 4, 7이라 세 칸 줄의 맨 앞 칸이고, 3n + 2 는 2, 5, 8이라 가운데 칸이에요. 네 칸씩이면 4n 처럼 앞의 숫자를 바꿔요. 어떤 식을 적든 명시도는 (0, 1, 1)이에요.',
    tips: ['화면이 좁아져 두 칸씩 놓이면 3n 은 더는 줄 끝이 아니니, 칸 수를 바꾸는 @media 안에서 함께 고쳐요.', 'li:nth-child(3 n) 처럼 숫자와 n 을 띄우면 틀린 선택자라서 규칙이 통째로 버려져요.', '칸 사이만 벌리려는 것이라면 줄 끝 칸을 고르지 말고 부모에 gap 을 줘요.'],
    sel: {
      html: `<ol>
  <li>서울 걷기</li>
  <li>부산 걷기</li>
  <li>쉬는 날</li>
  <li>제주 걷기</li>
  <li>강릉 걷기</li>
  <li>쉬는 날</li>
</ol>`,
      pick: 'li:nth-child(3n)',
    },
    see: ['nth-child', 'pick-odd', 'pick-first-three', 'grid-template-columns', 'gap'],
    kw: '3의배수 세 개마다 세번째마다 3개씩 줄 끝 간격 4n 3n+1',
    mdn: 'Web/CSS/:nth-child',
  },
  {
    id: 'pick-first-three', name: 'li:nth-child(-n + 3)', ko: '앞의 셋', cat: 'pick', lv: 2, kind: 'sel',
    easy: '앞에서 셋까지만 골라요. 순위표의 1등에서 3등까지를 눈에 띄게 하거나, 새 글 셋만 크게 보여 줄 때 써요.',
    pro: 'n 이 0, 1, 2, 3으로 커지면 -n + 3 은 3, 2, 1, 0으로 작아져요. 0번째와 그 아래는 없으니 셋에서 저절로 멈춰요. 뒤의 숫자가 곧 개수라서 다섯까지면 -n + 5 로 적어요. 형제가 둘뿐이면 둘만 골라요. class 가 붙은 것끼리 세려면 :nth-child(-n + 3 of .new) 처럼 of 를 이어요. 명시도는 (0, 1, 1)이에요.',
    tips: ['li:nth-child(- n + 3) 처럼 빼기와 n 을 띄우면 틀린 선택자예요. + 의 앞뒤는 띄어도 돼요.', '나머지를 다르게 꾸미려면 넷째부터 고르는 li:nth-child(n + 4) 를 짝으로 써요.'],
    sel: {
      html: `<ol>
  <li>제주 41표</li>
  <li>부산 35표</li>
  <li>강릉 28표</li>
  <li>전주 19표</li>
  <li>서울 12표</li>
</ol>`,
      pick: 'li:nth-child(-n + 3)',
      decl: 'background: #ffd65a; font-weight: 700; border-radius: 4px',
    },
    see: ['nth-child', 'pick-from-fourth', 'pick-last-two', 'pick-range', 'pick-nth-of'],
    kw: '처음 세 개 상위 3개 순위 랭킹 1등 2등 3등 앞에서 몇 개 -n+3',
    mdn: 'Web/CSS/:nth-child',
  },
  {
    id: 'pick-from-fourth', name: 'li:nth-child(n + 4)', ko: '넷째부터 끝까지', cat: 'pick', lv: 2, kind: 'sel',
    easy: '넷째부터 끝까지 모두 골라요. 앞의 셋만 먼저 보여 주고 나머지는 접어 두거나 작게 보여 줄 때 써요.',
    pro: 'n 이 0부터 커지니 n + 4 는 4, 5, 6으로 끝없이 이어져요. 앞의 셋을 고르는 -n + 3 과 짝이라서, 둘로 나누면 빠지거나 겹치는 줄이 없어요. :not(:nth-child(-n + 3)) 도 같은 것을 고르지만 이쪽이 읽기 쉬워요. 형제가 셋 이하면 아무것도 골라지지 않아요. 명시도는 (0, 1, 1)이에요.',
    tips: ['접어 둔 줄이 있으면 더 보기 단추를 꼭 둬요. 없으면 줄이 더 있다는 것을 아무도 몰라요.', 'display: none 으로 접은 줄은 화면 낭독기도 읽지 않고, 브라우저의 페이지에서 찾기에도 안 걸려요.'],
    sel: {
      html: `<ul>
  <li>첫째 날은 서울</li>
  <li>둘째 날은 부산</li>
  <li>셋째 날은 제주</li>
  <li>넷째 날은 강릉</li>
  <li>다섯째 날은 전주</li>
  <li>여섯째 날은 서울</li>
</ul>`,
      pick: 'li:nth-child(n + 4)',
    },
    see: ['nth-child', 'pick-first-three', 'pick-range', 'idea-hide', 'js:make-load-more'],
    kw: '나머지 전부 네번째부터 이후 모두 더보기 접기 숨기기 n+4',
    mdn: 'Web/CSS/:nth-child',
  },
  {
    id: 'pick-range', name: 'li:nth-child(n + 2):nth-child(-n + 5)', ko: '둘째에서 다섯째까지', cat: 'pick', lv: 3, kind: 'sel',
    easy: '가운데의 한 구간만 골라요. 일정표에서 여행 가는 날만 이어서 칠할 때처럼, 처음과 끝이 정해진 묶음에 써요.',
    pro: '조건 둘을 붙여 쓰면 둘 다 맞는 것만 남아요. n + 2 는 둘째부터 끝까지, -n + 5 는 처음부터 다섯째까지라서 겹치는 2, 3, 4, 5만 골라져요. 앞의 숫자가 시작하는 자리, 뒤의 숫자가 끝나는 자리예요. 가상 클래스를 둘 써서 명시도가 (0, 2, 1)로 올라가요. li:where(:nth-child(n + 2):nth-child(-n + 5)) 로 감싸면 (0, 0, 1)로 낮아져 덮어쓰기 쉬워요.',
    tips: ['n + 5 와 -n + 2 처럼 거꾸로 적으면 겹치는 자리가 없어 아무것도 안 골라져요.', '날마다 바뀌는 달력이라면 몇 번째인지 세지 말고, JS 로 그 날짜에 class 를 붙이는 편이 안전해요.'],
    sel: {
      html: `<ol>
  <li>짐 싸기</li>
  <li>서울 출발</li>
  <li>부산 구경</li>
  <li>제주 구경</li>
  <li>서울 도착</li>
  <li>짐 풀기</li>
</ol>`,
      pick: 'li:nth-child(n + 2):nth-child(-n + 5)',
    },
    see: ['nth-child', 'pick-first-three', 'pick-from-fourth', 'sel-compound', 'where'],
    kw: '구간 범위 사이만 중간만 몇 번째부터 몇 번째까지 기간 달력',
    mdn: 'Web/CSS/:nth-child',
  },
  {
    id: 'pick-last-two', name: 'li:nth-last-child(-n + 2)', ko: '맨 뒤의 둘', cat: 'pick', lv: 2, kind: 'sel',
    easy: '맨 뒤의 둘만 골라요. 시간 차례로 쌓이는 기록에서 방금 올라온 둘을 새것으로 표시할 때 써요.',
    pro: ':nth-last-child() 는 맨 뒤를 1로 놓고 거꾸로 세요. 그래서 줄이 늘어도 늘 끝의 둘이에요. 두 칸씩 놓은 격자의 마지막 줄을 고를 때는 조심해요. 개수가 홀수면 마지막 줄에 하나만 남아서 윗줄의 것까지 걸려요. 그럴 때는 li:nth-last-child(-n + 2):nth-child(odd) 로 마지막 줄의 첫 칸을 잡고, ~ 로 뒤의 li 를 이어요. 명시도는 (0, 1, 1)이에요.',
    tips: ['맨 뒤에 더 보기 줄이 li 로 들어 있으면 그것도 세어서 기록은 하나만 골라져요.', '새 글이 위에 쌓이는 목록이라면 앞의 둘을 고르는 li:nth-child(-n + 2) 를 써요.'],
    sel: {
      html: `<ul>
  <li>09:10 서울역 출발</li>
  <li>11:50 부산역 도착</li>
  <li>13:00 점심</li>
  <li>15:30 바다 걷기</li>
  <li>18:20 숙소 도착</li>
</ul>`,
      pick: 'li:nth-last-child(-n + 2)',
      decl: 'background: #ffe8d9; color: #b3400a; font-weight: 700; border-radius: 4px',
    },
    see: ['nth-last-child', 'last-child', 'pick-first-three', 'pick-not-last', 'grid-template-columns'],
    kw: '마지막 두 개 끝에서 둘 뒤에서 2개 최근 것 마지막 줄만 격자 -n+2',
    mdn: 'Web/CSS/:nth-last-child',
  },
  {
    id: 'pick-nth-of', name: 'li:nth-child(2 of .sale)', ko: '조건에 맞는 것 중 둘째', cat: 'pick', lv: 3, kind: 'sel', since: 2023,
    easy: '.sale 이 붙은 것만 세어서 그 가운데 둘째를 골라요. 여러 가지가 섞인 목록에서 조건에 맞는 것끼리 몇 번째인지 따질 때 써요.',
    pro: 'of 뒤에 적은 선택자에 맞는 형제만 세요. 자리를 바꾼 li.sale:nth-child(2) 와는 달라요. 그쪽은 모든 형제를 세어 둘째이면서 .sale 도 붙은 것을 골라요. 2 자리에는 odd 나 -n + 3 도 적을 수 있고, 뒤에서 세는 :nth-last-child(2 of .sale) 도 돼요. 명시도는 of 뒤에서 가장 센 선택자까지 더해서 (0, 2, 1)이에요.',
    tips: ['of 는 :nth-child() 와 :nth-last-child() 에만 적을 수 있어요. :nth-of-type() 에 적으면 규칙이 통째로 버려져요.', '크롬 111, 파이어폭스 113 판(2023년)부터 돼요. 더 옛 브라우저까지 챙겨야 하면 class 를 따로 붙여요.'],
    sel: {
      html: `<ul>
  <li>서울</li>
  <li class="sale">부산 <mark>할인</mark></li>
  <li>제주</li>
  <li class="sale">강릉 <mark>할인</mark></li>
  <li class="sale">전주 <mark>할인</mark></li>
</ul>`,
      pick: 'li:nth-child(2 of .sale)',
    },
    see: ['nth-child', 'nth-of-type', 'pick-odd', 'pick-first-three', 'vs-nth-child-of-type', 'sel-class'],
    kw: '같은 클래스 중 두번째 클래스끼리 세기 특정 클래스 몇 번째 nth-child 안먹힘 of 문법',
    mdn: 'Web/CSS/:nth-child',
  },
  {
    id: 'pick-not-first', name: 'li:not(:first-child)', ko: '첫째만 빼고', cat: 'pick', lv: 2, kind: 'sel',
    easy: '맨 앞의 하나만 빼고 나머지를 모두 골라요. 첫 글은 그대로 두고 그 아래 답글만 들여쓸 때처럼, 시작하는 것만 다를 때 써요.',
    pro: '첫째인지는 li 끼리가 아니라 모든 형제를 놓고 따져요. 제목이 먼저 오는 곳의 p:not(:first-child) 는 첫 문단도 첫째 자식이 아니라서 함께 골라요. p 끼리만 따지려면 p:not(:first-of-type) 으로 적어요. li + li 도 비슷하지만 바로 앞이 li 인 것만 골라요. 명시도는 그쪽이 (0, 0, 2), 이쪽이 (0, 1, 1)이라 이쪽이 더 세요.',
    tips: ['모두 꾸민 다음 :first-child 에서 지우는 것보다, 처음부터 빼고 꾸미면 지우는 규칙이 필요 없어요.', '첫째를 hidden 으로 숨겨도 자리는 그대로라, 눈에 맨 위로 보이는 줄에도 꾸밈이 붙어요.'],
    sel: {
      html: `<ul>
  <li>봄: 제주는 지금 어때요?</li>
  <li>여름: 아침에는 비가 왔어요.</li>
  <li>가람: 지금은 맑아요.</li>
  <li>나래: 바람이 조금 불어요.</li>
</ul>`,
      pick: 'li:not(:first-child)',
      decl: 'margin-left: 28px; background: #dbe1ff; border-radius: 4px',
    },
    see: ['not', 'first-child', 'pick-not-last', 'pick-owl', 'sel-next', 'first-of-type'],
    kw: '첫번째 제외 처음만 빼기 두번째부터 나머지 답글 댓글 들여쓰기 not first',
    mdn: 'Web/CSS/:not',
  },
  {
    id: 'pick-not-last', name: 'li:not(:last-child)', ko: '마지막만 빼고', cat: 'pick', lv: 2, kind: 'sel',
    easy: '맨 뒤의 하나만 빼고 모두 골라요. 줄마다 아래에 금을 긋되 마지막 줄 밑에는 긋지 않을 때 써요.',
    pro: '모두에게 금을 긋고 li:last-child 에서 지우던 규칙 둘을 하나로 줄여 줘요. 문단 뒤에 단추 같은 다른 태그가 있으면 마지막 p 도 마지막 자식이 아니에요. 그래서 p:not(:last-child) 에 걸리니 p:not(:last-of-type) 으로 적어요. ::after 를 이어 쉼표를 넣으면 ‘서울, 부산, 제주’ 처럼 사이에만 찍혀요. 명시도는 (0, 1, 1)이에요.',
    tips: ['금 없이 사이만 벌리려면 부모를 flex 나 grid 로 두고 gap 을 줘요.', 'JS 로 끝에 한 줄을 더하면 마지막이던 줄에도 금이 저절로 생겨요.'],
    sel: {
      html: `<ul>
  <li>서울은 3도</li>
  <li>부산은 8도</li>
  <li>제주는 12도</li>
  <li>강릉은 5도</li>
</ul>`,
      pick: 'li:not(:last-child)',
      decl: 'border-bottom: 2px solid #3451c6',
    },
    see: ['not', 'last-child', 'pick-not-first', 'pick-last-two', 'border-sides', 'gap'],
    kw: '마지막 제외 끝만 빼기 구분선 사이 줄 마지막 밑줄 없애기 쉼표 넣기 not last',
    mdn: 'Web/CSS/:not',
  },
  {
    id: 'pick-owl', name: '* + *', ko: '둘째부터 모두', cat: 'pick', lv: 3, kind: 'sel',
    easy: '앞에 무엇이든 하나가 있는 요소를 모두 골라요. 첫째만 빠지니, 사이사이에만 여백을 줄 때 써요.',
    pro: '* 는 아무 요소나, + 는 바로 뒤에 오는 형제를 뜻해요. .stack > * + * 처럼 부모를 앞에 적어 그 안에서만 쓰는 것이 안전해요. * 와 + 는 명시도를 올리지 않아서, 나중에 다른 규칙으로 쉽게 덮을 수 있어요. 생김새가 부엉이 얼굴 같아서 부엉이 선택자라고도 해요. 플렉스나 그리드라면 gap 이 같은 일을 더 간단히 해요.',
    tips: ['부모 없이 * + * 만 쓰면 앞에 형제가 있는 요소가 페이지 전체에서 다 걸려요.', '앞에 숨겨 둔 요소가 있으면 눈에는 첫째인 것에도 여백이 생겨요.'],
    sel: {
      html: `<div class="stack">
  <h3>제주</h3>
  <p>비가 와요.</p>
  <p>우산을 챙겨요.</p>
  <button>다시 보기</button>
</div>`,
      pick: '.stack > * + *',
    },
    see: ['sel-universal', 'sel-next', 'sel-child', 'pick-not-first', 'gap', 'margin'],
    kw: '부엉이 선택자 owl 사이 여백 첫번째 빼고 간격 스택 로보토마이즈드',
    mdn: 'Web/CSS/Next-sibling_combinator',
  },
  {
    id: 'pick-only-one', name: 'li:only-child', ko: '하나뿐일 때', cat: 'pick', lv: 2, kind: 'sel',
    easy: '목록에 하나만 들어 있을 때 그 하나를 골라요. 사진이나 할 일이 하나뿐이면 크게 보여 주는 식으로, 개수를 보고 꾸밈을 바꿀 때 써요.',
    pro: 'JS 로 개수를 세어 class 를 붙이지 않아도, 줄이 늘고 줄 때마다 저절로 다시 정해져요. 개수별로 나누면 하나도 없을 때는 ul:empty, 하나면 li:only-child, 둘부터는 li:not(:only-child) 예요. 다만 ul 안에서 줄을 바꿔 적었다면 li 가 없어도 ul:empty 에 안 맞아요. 그럴 때는 ul:not(:has(li)) 로 골라요. 명시도는 (0, 1, 1)이에요.',
    tips: ['숨긴 형제도 세어서, display: none 인 줄이 하나라도 섞이면 :only-child 가 아니에요.', '카드가 하나뿐일 때 넓게 펴기만 하려는 것이라면, 격자의 auto-fit 이 저절로 해 줘요.'],
    sel: {
      html: `<h4>오늘 할 일</h4>
<ul>
  <li>비행기 타기</li>
</ul>
<h4>내일 할 일</h4>
<ul>
  <li>바다 걷기</li>
  <li>시장 구경</li>
</ul>`,
      pick: 'li:only-child',
      decl: 'font-size: 1.5em; font-weight: 700; color: #3451c6',
    },
    see: ['only-child', 'empty', 'pick-quantity-three', 'pick-quantity-more', 'grid-auto-fit', 'has'],
    kw: '하나만 있을 때 한 개일 때 혼자 단독 개수에 따라 1개 크게 보이기',
    mdn: 'Web/CSS/:only-child',
  },
  {
    id: 'pick-quantity-three', name: 'li:first-child:nth-last-child(3)', ko: '딱 셋일 때', cat: 'pick', lv: 3, kind: 'sel',
    easy: '앞에서 첫째이면서 뒤에서 셋째인 것을 골라요. 형제가 딱 셋일 때만 그런 자리가 생겨서, 셋이 든 목록만 따로 꾸밀 수 있어요.',
    pro: '셋이 있으면 첫째는 뒤에서 세어도 셋째예요. 둘이거나 넷이면 두 조건이 한 요소에서 만나지 못해요. 이 선택자는 첫째 하나만 고르니, ~ 로 li 를 이은 것을 쉼표로 함께 적어야 셋이 다 골라져요. 무대에는 그렇게 적어 두었어요. 목록을 통째로 고르려면 ul:has(> li:nth-child(3):last-child) 로 적어요. 셋째가 마지막이면 딱 셋이에요. 명시도는 (0, 2, 1)이에요.',
    tips: ['딱 다섯일 때를 고르려면 li:first-child:nth-last-child(5) 처럼 숫자만 바꿔요.', '개수에 따라 칸 수를 바꾸려면 li 가 아니라 ul 을 골라야 하니 :has() 쪽을 써요.'],
    sel: {
      html: `<ol><li>서울</li><li>부산</li></ol>
<ol><li>서울</li><li>부산</li><li>제주</li></ol>
<ol><li>서울</li><li>부산</li><li>제주</li><li>강릉</li></ol>`,
      pick: 'li:first-child:nth-last-child(3), li:first-child:nth-last-child(3) ~ li',
    },
    see: ['nth-last-child', 'first-child', 'sel-sibling', 'pick-quantity-more', 'pick-only-one', 'idea-has-patterns'],
    kw: '세 개일 때 3개일 때만 개수에 따라 다르게 개수 세기 수량 쿼리 quantity query',
    mdn: 'Web/CSS/:nth-last-child',
  },
  {
    id: 'pick-quantity-more', name: 'li:nth-last-child(n + 4)', ko: '넷 이상일 때 앞쪽', cat: 'pick', lv: 3, kind: 'sel',
    easy: '뒤의 셋을 뺀 앞쪽을 골라요. 그래서 형제가 넷 이상일 때만 골라지는 것이 생겨요. 줄이 많은 목록만 촘촘하게 꾸밀 때 써요.',
    pro: '뒤에서 세어 넷째부터 맨 앞까지예요. 셋 이하면 넷째가 없어 아무것도 골라지지 않고, 다섯이면 앞의 둘이 골라져요. 여기에 ~ 로 li 를 이은 것을 쉼표로 더하면 빠졌던 뒤의 셋까지 들어와서, 넷 이상인 목록의 모든 줄이 돼요. 무대가 그 꼴이에요. 목록을 통째로 고르려면 ul:has(> li:nth-child(4)) 로 적어요. 넷째가 있으면 넷 이상이에요. 명시도는 (0, 1, 1)이에요.',
    tips: ['셋 이하일 때만 고르려면 li:first-child:nth-last-child(-n + 3) 으로 첫째를 잡고 ~ 로 li 를 이어요.', '개수보다 자리가 모자란 것이 문제라면 flex-wrap 이나 컨테이너 쿼리가 더 잘 맞아요.'],
    sel: {
      html: `<h4>부산 준비물</h4>
<ul><li>우산</li><li>물병</li><li>지도</li></ul>
<h4>제주 준비물</h4>
<ul>
  <li>우산</li>
  <li>충전기</li>
  <li>물병</li>
  <li>지도</li>
  <li>모자</li>
</ul>`,
      pick: 'li:nth-last-child(n + 4), li:nth-last-child(n + 4) ~ li',
      decl: 'display: inline-block; margin: 2px; padding: 0 10px; background: #dbe1ff; border-radius: 99px',
    },
    see: ['nth-last-child', 'pick-quantity-three', 'pick-only-one', 'sel-sibling', 'idea-has-patterns', 'flex-wrap'],
    kw: '네 개 넘으면 4개 이상 많을 때 개수에 따라 다르게 수량 쿼리 quantity query 촘촘하게',
    mdn: 'Web/CSS/:nth-last-child',
  },
  {
    id: 'pick-heading-next', name: 'h2 + p', ko: '제목 바로 다음 문단', cat: 'pick', lv: 2, kind: 'sel',
    easy: '제목 바로 뒤에 붙은 문단 하나만 골라요. 글의 첫 문단을 조금 크고 진하게 해서 눈길을 끌 때 써요.',
    pro: '+ 는 같은 부모 안에서 바로 뒤에 붙은 형제 하나만 봐요. 사이에 그림이나 날짜처럼 다른 요소가 하나라도 끼면 맞지 않아요. 주석과 빈 줄은 요소가 아니라서 끼어도 괜찮아요. 제목을 header 로 감싸면 문단과 형제가 아니게 되니 header + p 로 바꿔 적어요. 제목이 여러 단계면 :is(h2, h3) + p 로 묶어요. 명시도는 태그 둘이라 (0, 0, 2)로 낮아요.',
    tips: ['사이에 그림이 끼기도 하는 글이라면 article > p:first-of-type 으로 첫 문단을 고르는 편이 튼튼해요.', '거꾸로 문단이 바로 따라오는 제목을 고르려면 h2:has(+ p) 로 적어요.'],
    sel: {
      html: `<article>
  <h2>제주 여행 첫날</h2>
  <p>아침 비행기로 떠났어요.</p>
  <p>바닷가를 오래 걸었어요.</p>
  <p>저녁에는 비가 왔어요.</p>
</article>`,
      pick: 'h2 + p',
      decl: 'font-size: 1.25em; font-weight: 700; color: #3451c6',
    },
    see: ['sel-next', 'is', 'first-of-type', 'has', 'vs-next-sibling', 'html:h1'],
    kw: '제목 아래 첫 문단 첫문단만 크게 리드문 도입부 바로 뒤 h2 다음 p',
    mdn: 'Web/CSS/Next-sibling_combinator',
  },
  {
    id: 'pick-no-class', name: 'p:not([class])', ko: 'class 없는 문단만', cat: 'pick', lv: 3, kind: 'sel',
    easy: 'class 를 하나도 붙이지 않은 문단만 골라요. 글쓰기 도구가 만든 본문에만 바탕 꾸밈을 주고, 내가 만든 부품은 건드리지 않을 때 써요.',
    pro: `class 속성이 아예 없는 요소만 맞아요. class="" 처럼 비어 있어도 속성은 있는 것이라 빠져요. JS 의 classList.remove() 로 이름을 모두 떼어도 빈 속성은 남아요. 다시 맞게 하려면 removeAttribute('class') 로 속성까지 지워요. 목록과 링크에도 ul:not([class]), a:not([class]) 로 같은 방법을 써요. 명시도는 태그와 속성을 더해 (0, 1, 1)이에요.`,
    tips: ['다른 규칙에 쉽게 덮이게 하려면 :where(p:not([class])) 로 감싸 명시도를 0으로 낮춰요.', 'id 나 data-city 같은 다른 속성이 붙어 있어도 class 만 없으면 골라져요.'],
    sel: {
      html: `<p>서울에서 기차를 탔어요.</p>
<p class="note"><code>.note</code> 표는 미리 사 둬요.</p>
<p>저녁에 부산에 닿았어요.</p>
<p class="tip"><code>.tip</code> 창가 자리가 좋아요.</p>
<p class=""><code>class=""</code> 바다가 보여요.</p>`,
      pick: 'p:not([class])',
    },
    see: ['not', 'sel-attr', 'where', 'idea-reset', 'idea-naming', 'js:class-list', 'pick-plain-link'],
    kw: '클래스 없는 것만 클래스 안 붙인 본문만 마크다운 에디터 게시글 기본 꾸밈',
    mdn: 'Web/CSS/:not',
  },
  {
    id: 'pick-external-link', name: 'a[href^="https://"]', ko: '바깥으로 가는 링크', cat: 'pick', lv: 2, kind: 'sel',
    easy: '주소가 https 로 시작하는 링크만 골라요. 사이트 안의 링크와 모양을 다르게 해서, 누르면 밖으로 나간다고 미리 알려 줄 때 써요.',
    pro: '^= 는 href 에 적힌 글자가 그 값으로 시작하는지만 봐요. 그래서 href="/jeju" 나 href="#rain" 처럼 짧게 적은 사이트 안의 링크는 빠져요. 우리 사이트라도 https 부터 다 적은 링크는 걸려요. 그때는 :not([href^="https://example.com"]) 처럼 우리 주소를 빼요. s 없이 http 로 시작하는 옛 주소까지 고르려면 a[href^="http"] 로 적어요. 명시도는 (0, 1, 1)이에요.',
    tips: ['바깥 링크 표시는 a[href^="https://"]::after 의 content 로 붙이면 HTML 을 고치지 않아도 돼요.', '새 창으로 여는 링크라면 그림만으로는 모르는 사람이 있으니, 글로도 새 창이라고 적어요.'],
    sel: {
      html: `<p>날씨 <a href="/jeju">/jeju</a></p>
<p>지도 <a href="https://example.com">https://example.com</a></p>
<p>목차 <a href="#rain">#rain</a></p>
<p>사진 <a href="/photo">/photo</a></p>`,
      pick: 'a[href^="https://"]',
      decl: 'padding: 2px 6px; background: #dbe1ff; outline: 2px solid #3451c6; border-radius: 4px',
    },
    see: ['sel-attr-value', 'pick-file-link', 'pick-attr-contains', 'before', 'html:attr-href', 'html:idea-link-safety', 'pick-http-link'],
    kw: '외부 링크 새창 링크 아이콘 붙이기 바깥 사이트 https 로 시작 href 시작 ^=',
    mdn: 'Web/CSS/Attribute_selectors',
  },
  {
    id: 'pick-file-link', name: 'a[href$=".pdf" i]', ko: 'PDF 파일 링크', cat: 'pick', lv: 2, kind: 'sel',
    easy: '주소가 .pdf 로 끝나는 링크만 골라요. 누르면 페이지가 아니라 파일이 열린다고 미리 알려 줄 때 써요.',
    pro: '$= 는 href 에 적힌 글자가 그 값으로 끝나는지 봐요. 주소는 대소문자를 가려서, 닫는 괄호 앞에 i 를 적어야 TICKET.PDF 처럼 대문자로 적힌 것까지 골라요. 끝만 보기 때문에 href="plan.pdf?v=2" 처럼 뒤에 무언가 붙은 주소는 빠져요. 이런 주소가 섞여 있으면 a[href*=".pdf" i] 로 넓혀요. 명시도는 i 가 있어도 (0, 1, 1) 그대로예요.',
    tips: ['파일의 종류와 크기는 ‘제주 지도 (PDF, 2MB)’ 처럼 링크 글에 적어 주는 것이 가장 친절해요.', '누르면 열지 않고 내려받게 하는 일은 CSS 가 아니라 HTML 의 download 속성이 해요.'],
    sel: {
      html: `<ul>
  <li><a href="map.pdf">map.pdf</a> 제주 지도</li>
  <li><a href="TICKET.PDF">TICKET.PDF</a> 비행기 표</li>
  <li><a href="sea.jpg">sea.jpg</a> 바다 사진</li>
  <li><a href="plan.pdf?v=2">plan.pdf?v=2</a> 일정표</li>
</ul>`,
      pick: 'a[href$=".pdf" i]',
      decl: 'padding: 2px 6px; background: #ffe8d9; color: #b3400a; font-weight: 700; border-radius: 4px',
    },
    see: ['sel-attr-value', 'pick-external-link', 'pick-attr-contains', 'before', 'html:attr-download', 'html:attr-href'],
    kw: '첨부파일 다운로드 링크 확장자로 끝나는 피디에프 hwp zip 대소문자 무시 $=',
    mdn: 'Web/CSS/Attribute_selectors',
  },
  {
    id: 'pick-attr-contains', name: '[href*="jeju"]', ko: '그 글자가 든 주소', cat: 'pick', lv: 2, kind: 'sel',
    easy: '주소 어디에든 jeju 라는 글자가 들어 있으면 골라요. 제주에 관한 링크만 한꺼번에 찾아 꾸미거나 살펴볼 때 써요.',
    pro: '*= 는 앞, 가운데, 끝을 가리지 않고 이어진 글자가 들어 있는지만 봐요. 낱말로 나눠 보지 않으니 [class*="col"] 은 col-2 와 함께 color 와 collapse 도 골라요. 앞이 정해져 있으면 ^=, 끝이면 $=, 띄어쓴 낱말이면 ~= 로 좁혀요. 대소문자를 가리니 Jeju 까지 찾으려면 닫는 괄호 앞에 i 를 적어요. 따옴표 안을 비우면 아무것도 고르지 않아요. 명시도는 (0, 1, 0)이에요.',
    tips: ['한글 주소는 %EC%A0%9C 처럼 바뀐 글자로 적혀 있기도 해서, 한글로 찾으면 빠질 수 있어요.', '이름의 일부로 고르는 규칙은 이름을 조금만 고쳐도 깨져요. 오래 둘 꾸밈이면 class 를 붙여요.'],
    sel: {
      html: `<p><a href="/jeju">/jeju</a></p>
<p><a href="/seoul">/seoul</a></p>
<p><a href="/weather?city=jeju">/weather?city=jeju</a></p>
<p><a href="/photo/jeju-sea.jpg">/photo/jeju-sea.jpg</a></p>
<p><a href="/busan/food">/busan/food</a></p>`,
      pick: '[href*="jeju"]',
      decl: 'background: #ffd65a; border-radius: 4px',
    },
    see: ['sel-attr-value', 'pick-attr-word', 'pick-external-link', 'pick-file-link', 'js:string-includes'],
    kw: '포함 들어있는 일부만 같은 부분 일치 어딘가에 주소에 특정 글자 href 찾기 *=',
    mdn: 'Web/CSS/Attribute_selectors',
  },
  {
    id: 'pick-attr-word', name: '[class~="hot"]', ko: '낱말 하나가 같은 것', cat: 'pick', lv: 3, kind: 'sel',
    easy: '띄어쓰기로 나눈 낱말 가운데 hot 과 꼭 같은 것이 있을 때만 골라요. hotel 처럼 일부만 같은 것은 빼고, 이름표 하나를 정확히 찾을 때 써요.',
    pro: '~= 는 값을 띄어쓰기로 나눠 낱말 하나하나를 통째로 견줘요. class 에 쓰면 .hot 과 고르는 것도 명시도도 같아서 보통은 짧은 .hot 을 써요. 쓸모가 있는 곳은 rel 이나 data-tags 처럼 낱말을 여럿 담는 다른 속성이에요. [rel~="nofollow"] 는 rel="nofollow noopener" 도 골라요. 찾는 값이 비었거나 띄어쓰기가 들어 있으면 아무것도 고르지 않아요. 명시도는 (0, 1, 0)이에요.',
    tips: ['쉼표로 나눈 data-tags="비,바람" 은 통째로 한 낱말이 돼요. 값은 띄어쓰기로 나눠 적어요.', '두 낱말이 다 있는 것만 고르려면 [class~="hot"][class~="new"] 처럼 붙여 써요.'],
    sel: {
      html: `<ul>
  <li class="hot"><code>hot</code> 제주</li>
  <li class="hot new"><code>hot new</code> 부산</li>
  <li class="hotel"><code>hotel</code> 숙소</li>
  <li class="hot-deal"><code>hot-deal</code> 할인 표</li>
  <li class="new hot"><code>new hot</code> 전주</li>
</ul>`,
      pick: '[class~="hot"]',
    },
    see: ['sel-attr-value', 'sel-class', 'pick-attr-contains', 'pick-attr-dash', 'html:attr-rel', 'html:attr-data'],
    kw: '띄어쓰기로 나눈 단어 일치 정확히 같은 여러 개 중 하나 태그 이름표 ~=',
    mdn: 'Web/CSS/Attribute_selectors',
  },
  {
    id: 'pick-attr-dash', name: '[lang|="ko"]', ko: '한국어 표시가 붙은 곳', cat: 'pick', lv: 3, kind: 'sel',
    easy: '한국어라고 표시해 둔 요소를 골라요. lang 이 ko 인 것과 함께, ko-KR 처럼 나라 이름이 덧붙은 것까지 한 번에 찾아 줘요. 여러 나라 말이 섞인 글에 써요.',
    pro: '|= 는 값이 꼭 같거나, 그 값 바로 뒤에 하이픈이 올 때 맞아요. 그래서 [lang^="ko"] 와 달리 콘칸어를 뜻하는 kok 는 골라지지 않아요. 속성이 직접 붙은 요소만 보니, 그 안에 든 b 나 a 는 빠져요. 물려받은 언어까지 따지려면 :lang(ko) 를 써요. hreflang 처럼 언어를 적는 다른 속성에도 쓸 수 있어요. 명시도는 (0, 1, 0)이에요.',
    tips: ['글꼴이나 따옴표를 언어에 맞춰 바꿀 때는 :lang() 이 더 알맞아요. 이쪽은 표시가 붙은 자리를 찾을 때 써요.', '[class|="btn"] 은 값의 맨 앞만 봐서, class="btn-big on" 은 맞고 class="on btn-big" 은 안 맞아요.'],
    sel: {
      html: `<p lang="ko">ko: 오늘은 맑아요.</p>
<p lang="ko-KR">ko-KR: 내일은 흐려요.</p>
<p lang="en">en: It is sunny today.</p>
<p lang="ja">ja: 今日は晴れです。</p>`,
      pick: '[lang|="ko"]',
    },
    see: ['sel-attr-value', 'lang', 'pick-lang', 'pick-attr-word', 'html:attr-lang', 'html:attr-hreflang'],
    kw: '언어 코드 지역 코드 하이픈 ko-KR en-US 한국어만 로 시작 파이프 |=',
    mdn: 'Web/CSS/Attribute_selectors',
  },
  {
    id: 'pick-no-alt', name: 'img:not([alt])', ko: '설명이 빠진 그림', cat: 'pick', lv: 2, kind: 'sel',
    easy: 'alt 를 적지 않은 그림만 골라요. 만드는 동안 굵은 테두리를 둘러서, 설명을 빠뜨린 그림을 눈으로 찾아낼 때 써요.',
    pro: 'alt 속성이 아예 없는 그림만 맞아요. 비워 둔 alt="" 는 꾸미는 그림이니 읽지 말라는 뜻이라 빠져요. 둘은 눈으로 보면 똑같지만 화면 낭독기에는 달라요. alt 가 없으면 파일 이름을 읽어 주기도 해요. 속성이 있는지만 보니, 적힌 설명이 알맞은지는 사람이 따로 읽어 봐야 해요. 명시도는 (0, 1, 1)이에요.',
    tips: ['찾은 뒤에는 HTML 에 alt 를 적어 고쳐요. 이 규칙은 사이트를 올릴 때 빼요.', "콘솔에 document.querySelectorAll('img:not([alt])').length 를 적으면 몇 개인지 바로 나와요.", '같은 방법으로 href 가 빠진 링크는 a:not([href]) 로 찾아요.'],
    sel: {
      html: `<p><img src="/ex/weather.svg" width="54" height="40"
  alt="해와 구름"> 설명을 적었어요.</p>
<p><img src="/ex/mountain.svg" width="64" height="40">
  alt 를 빠뜨렸어요.</p>
<p><img src="/ex/night.svg" width="29" height="40"
  alt=""> 꾸미는 그림이라 비웠어요.</p>`,
      pick: 'img:not([alt])',
      decl: 'outline: 4px solid #b3400a; outline-offset: -4px',
    },
    see: ['not', 'sel-attr', 'outline', 'html:attr-alt', 'html:idea-alt-text', 'js:query-selector-all', 'pick-alt-empty'],
    kw: '대체 텍스트 대체텍스트 없는 이미지 찾기 접근성 점검 검사 빠진 alt 안 적은',
    mdn: 'Web/CSS/:not',
  },
  {
    id: 'pick-empty-cell', name: 'td:empty', ko: '비어 있는 표 칸', cat: 'pick', lv: 2, kind: 'sel',
    easy: '아무것도 적지 않은 표 칸만 골라요. 빠진 자료를 색으로 드러내거나, 빈 칸마다 줄표를 넣어 보일 때 써요.',
    pro: "칸 안에 글자도 요소도 없어야 맞아요. 빈칸 하나만 있거나 &nbsp; 를 넣은 칸은 비지 않은 것이에요. 주석만 든 칸은 비었다고 봐요. td:empty::before 에 content: '-' 를 주면 HTML 은 그대로 두고 빈 칸마다 줄표가 보여요. 빈 칸의 테두리와 바탕을 감추는 empty-cells: hide 는 기준이 달라서, 빈칸만 든 칸도 비었다고 봐요. 명시도는 (0, 1, 1)이에요.",
    tips: ['JS 로 표를 만들 때 값의 앞뒤에 줄바꿈을 넣으면, 값이 없어도 :empty 가 안 먹혀요.', '0도와 자료 없음은 달라요. 빈 칸이 무슨 뜻인지 표 아래에 한 줄로 적어 줘요.'],
    sel: {
      html: `<table>
  <tr><th>도시</th><th>오전</th><th>오후</th></tr>
  <tr><td>서울</td><td>맑음</td><td></td></tr>
  <tr><td>부산</td><td></td><td>흐림</td></tr>
  <tr><td>제주</td><td>비</td><td>비</td></tr>
</table>`,
      pick: 'td:empty',
      decl: 'background: #ffd65a; border-radius: 4px',
    },
    see: ['empty', 'empty-cells', 'before', 'pick-zebra-table', 'html:td'],
    kw: '빈칸 빈 셀 값 없는 칸 공백 자료 없음 표시 줄표 하이픈 empty 안먹힘',
    mdn: 'Web/CSS/:empty',
  },
  {
    id: 'pick-zebra-table', name: 'tbody tr:nth-child(even)', ko: '줄무늬 표', cat: 'pick', lv: 2, kind: 'sel',
    easy: '표의 몸통에서 짝수 줄만 골라요. 옅게 칠해 두면 칸이 많은 표에서도 눈이 옆줄로 미끄러지지 않고 한 줄을 따라가요.',
    pro: '줄은 같은 부모 안에서만 세요. 머리 줄을 thead 에 따로 두면 tbody 의 첫 줄이 1이에요. tbody 를 적지 않은 표도 브라우저가 저절로 넣어 줘서 맞지만, 그때는 머리 줄이 1이 돼요. tbody 가 여럿이면 저마다 1부터 다시 세요. rowspan 으로 합친 칸은 시작한 줄의 색으로 끝까지 칠해져서 무늬가 끊겨 보여요. 명시도는 (0, 1, 2)예요.',
    tips: ['마우스를 올린 줄의 색이 짝수 줄에서만 안 바뀌면 명시도를 봐요. tr:hover 는 (0, 1, 1)이라 이 규칙에 져요.', '바탕색을 rgb(128 128 128 / 15%) 처럼 비치는 회색으로 주면 밝은 화면과 어두운 화면에 다 어울려요.', '종이에 찍을 때는 바탕색이 빠지기 쉬우니 줄 사이에 옅은 금도 함께 그어요.'],
    sel: {
      html: `<table>
  <thead>
    <tr><th>도시</th><th>날씨</th><th>기온</th></tr>
  </thead>
  <tbody>
    <tr><td>서울</td><td>흐림</td><td>3도</td></tr>
    <tr><td>부산</td><td>맑음</td><td>8도</td></tr>
    <tr><td>제주</td><td>비</td><td>12도</td></tr>
    <tr><td>강릉</td><td>눈</td><td>-1도</td></tr>
  </tbody>
</table>`,
      pick: 'tbody tr:nth-child(even)',
      decl: 'background: #dbe1ff',
    },
    see: ['nth-child', 'pick-even', 'pick-nth-of', 'border-collapse', 'html:tbody', 'make-table', 'pick-two-rows'],
    kw: '얼룩말 표 줄무늬 테이블 번갈아 색 한 줄씩 행 배경 zebra stripe',
    mdn: 'Web/CSS/:nth-child',
  },
  {
    id: 'pick-checked-label', name: 'input:checked + label', ko: '켜진 것의 이름표', cat: 'pick', lv: 2, kind: 'sel',
    easy: '켜진 체크 상자 바로 뒤의 이름(label)을 골라요. 챙긴 준비물에 줄을 긋거나, 고른 것의 색을 바꿀 때 써요.',
    pro: 'label 이 input 바로 뒤에 붙어 있어야 해요. 사이에 br 이나 span 이 끼거나 label 이 앞에 있으면 맞지 않아요. label 안에 input 을 넣은 꼴이면 label:has(:checked) 로 골라요. 누르는 즉시 JS 없이 바뀌고, HTML 에 checked 를 적어 두면 처음부터 골라져 있어요. 라디오 단추에도 똑같이 먹혀요. 명시도는 (0, 1, 2)예요.',
    tips: ['input 을 감추고 label 을 단추처럼 보이려면 display: none 말고 opacity: 0 으로 겹쳐 둬요. 그래야 키보드로도 골라요.', 'label 의 for 와 input 의 id 가 같아야 이름을 눌러도 켜져요. 이 선택자는 둘이 이어졌는지까지 보지 않아요.'],
    sel: {
      html: `<p><input type="checkbox" id="map" checked>
  <label for="map">지도</label></p>
<p><input type="checkbox" id="cup">
  <label for="cup">물병</label></p>
<p><input type="checkbox" id="hat" checked>
  <label for="hat">모자</label></p>
<p><input type="checkbox" id="bag">
  <label for="bag">충전기</label></p>`,
      pick: 'input:checked + label',
      decl: 'color: #4f7a5a; text-decoration: line-through',
    },
    see: ['checked', 'sel-next', 'has', 'pick-checked-panel', 'html:label', 'idea-custom-checkbox'],
    kw: '체크박스 체크하면 글자 바꾸기 선택한 항목 취소선 할 일 완료 라디오 체크드',
    mdn: 'Web/CSS/:checked',
  },
  {
    id: 'pick-checked-panel', name: '#tab-2:checked ~ #panel-2', ko: '켜진 탭의 내용', cat: 'pick', lv: 3, kind: 'sel',
    easy: '둘째 탭이 켜져 있을 때 그 뒤에 있는 둘째 내용을 골라요. 라디오 단추와 엮으면 JS 없이도 누른 탭의 내용만 보여 줄 수 있어요.',
    pro: '~ 는 떨어져 있어도 뒤에 오는 형제면 골라요. 그래서 라디오 단추와 내용이 같은 부모 안에 있고, 단추가 앞에 와야 해요. 탭만 nav 로 감싸면 형제가 아니게 돼서 끊겨요. 그때는 .tabs:has(#tab-2:checked) #panel-2 로 적어요. id 를 둘 써서 명시도가 (2, 1, 0)으로 아주 높아요. 여기에는 보이고 숨기는 것만 적고, 나머지 꾸밈은 class 에 맡겨요.',
    tips: ['이렇게 만든 탭은 화면 낭독기에 탭이 아니라 라디오 단추로 읽혀요. 제대로 된 탭은 role 과 JS 로 만들어요.', '탭을 하나 더할 때마다 선택자도 하나씩 늘어나요. 탭이 많으면 JS 쪽이 관리하기 쉬워요.'],
    html: `<div class="tabs">
  <input type="radio" name="city" id="tab-1">
  <label for="tab-1">서울</label>
  <input type="radio" name="city" id="tab-2" checked>
  <label for="tab-2">제주</label>
  <p class="panel" id="panel-1">흐리고 기온은 3도예요.</p>
  <p class="panel" id="panel-2">비가 오고 기온은 12도예요.</p>
</div>`,
    code: `.tabs input {
  position: absolute;
  opacity: 0;
}
.tabs label {
  display: inline-block;
  padding: 10px 18px;
  border-radius: 8px 8px 0 0;
}
input:checked + label {
  background: #dbe1ff;
  font-weight: 700;
}
input:focus-visible + label { outline: 2px solid #3451c6; }
.panel {
  display: none;
  margin: 0;
  padding: 16px;
  background: #dbe1ff;
}
#tab-1:checked ~ #panel-1,
#tab-2:checked ~ #panel-2 { display: block; }`,
    see: ['checked', 'sel-sibling', 'pick-checked-label', 'has', 'html:input-radio', 'js:make-tabs'],
    kw: 'CSS 만으로 탭 만들기 자바스크립트 없이 탭 메뉴 라디오 전환 내용 바꾸기',
    mdn: 'Web/CSS/Subsequent-sibling_combinator',
  },
  {
    id: 'pick-required-label', name: 'label:has(+ input:required)::after', ko: '꼭 적는 칸의 별표', cat: 'pick', lv: 2, kind: 'sel', since: 2023,
    easy: '바로 뒤의 입력 칸에 required 가 붙어 있으면, 그 이름 뒤에 별표를 달아요. HTML 에 별표를 하나하나 적지 않아도 돼요.',
    pro: ':has() 안의 + 는 바로 뒤의 형제를 봐요. 그래서 뒤의 칸을 보고 앞의 이름을 고를 수 있어요. 칸에서 required 를 빼면 별표도 같이 사라져서, 표시와 실제 규칙이 어긋나지 않아요. select 와 textarea 도 챙기려면 label:has(+ :required) 로 넓혀요. 칸이 label 안에 들어 있으면 label:has(:required) 로 적어요. 명시도는 괄호 안까지 더해 (0, 1, 3)이에요.',
    tips: ["content: ' *' / '' 처럼 빗금 뒤를 비우면 화면 낭독기가 별표를 읽지 않아요. 2024년 전의 브라우저를 위해 앞줄에 content: ' *' 도 적어 둬요.", '별표가 무슨 뜻인지 폼 맨 위에 한 번 적어 줘요. 모두가 아는 약속은 아니에요.'],
    sel: {
      html: `<p><label for="name">이름</label>
  <input id="name" required></p>
<p><label for="city">도시</label>
  <input id="city" required></p>
<p><label for="memo">메모</label>
  <input id="memo"></p>`,
      pick: 'label:has(+ input:required)::after',
      decl: "content: ' *'; color: #b3400a; font-weight: 700",
    },
    see: ['has', 'required', 'before', 'sel-next', 'html:label', 'html:attr-required'],
    kw: '필수 입력 표시 별 표시 빨간 별 꼭 적어야 하는 칸 필수항목 asterisk 리콰이어드',
    mdn: 'Web/CSS/:has',
  },
  {
    id: 'pick-invalid-form', name: 'form:has(:user-invalid)', ko: '잘못된 칸이 있는 폼', cat: 'pick', lv: 3, kind: 'sel', since: 2023,
    easy: '잘못 적은 칸이 하나라도 있으면 폼 전체를 골라요. 폼 위에 고칠 곳이 있다고 알리거나, 폼의 테두리 색을 바꿀 때 써요.',
    pro: 'form:invalid 도 폼을 고르지만, 비어 있는 필수 칸 때문에 처음 열 때부터 맞아요. :user-invalid 는 사용자가 적고 칸을 떠나거나 폼을 보내려 한 뒤에야 맞아요. 다만 입력 칸에만 붙는 것이라, 폼을 고르려면 :has() 로 안쪽을 보게 해요. 모두 고치면 바로 풀려요. 폼 안의 안내만 켜려면 form:has(:user-invalid) .help 처럼 뒤를 이어요. 명시도는 (0, 1, 1)이에요.',
    tips: ['고칠 칸이 있다고 보내기 단추를 disabled 로 막지는 않아요. 누르게 두고 무엇이 틀렸는지 알려 줘요.', '색만으로는 알아보기 어려우니 틀린 칸 옆에 고치는 법을 글로 적어요.'],
    sel: {
      html: `<form>
  <p>메일 칸에 jeju 처럼 적고 다른 곳을 눌러 보세요.</p>
  <p><label>메일 <input type="email" required></label></p>
  <p><label>도시 <input required></label></p>
</form>`,
      pick: 'form:has(:user-invalid)',
      decl: 'background: #ffe3dc; outline: 3px solid #b3400a',
    },
    see: ['user-invalid', 'has', 'valid', 'pick-required-label', 'pick-focused-field', 'html:idea-form-errors'],
    kw: '폼 오류 에러 표시 틀린 칸 검사 실패 유효성 빨간 테두리 잘못 입력 invalid',
    mdn: 'Web/CSS/:user-invalid',
  },
  {
    id: 'pick-focused-field', name: '.field:focus-within', ko: '적고 있는 칸의 묶음', cat: 'pick', lv: 2, kind: 'sel',
    easy: '지금 적고 있는 입력 칸을 감싼 묶음을 골라요. 이름과 칸, 도움말을 한 덩어리로 칠해서 어디를 적는 중인지 보여 줄 때 써요.',
    pro: '묶음 안의 어느 것이든 초점을 받으면 맞아요. 그래서 Tab 키로 칸에서 옆의 단추로 옮겨 가도 칠이 이어져요. :focus-within 만 적으면 form 과 body 까지 조상이 모두 걸리니, .field 를 앞에 적어 한 겹만 골라요. .field:focus-within .hint 처럼 뒤를 이으면 적는 동안에만 도움말을 보여 줄 수 있어요. 명시도는 (0, 2, 0)이에요.',
    tips: ['맥의 사파리는 단추를 눌러도 초점을 주지 않아요. 묶음 안의 단추를 마우스로 누르면 칠이 풀려요.', '칸 사이가 밀리지 않게, 테두리 두께나 여백 말고 바탕색이나 outline 을 바꿔요.'],
    sel: {
      html: `<p>칸을 눌러 보세요.</p>
<div class="field">
  <label for="from">출발</label> <input id="from">
  <small>예: 서울</small>
</div>
<div class="field">
  <label for="to">도착</label> <input id="to">
  <small>예: 제주</small>
</div>`,
      pick: '.field:focus-within',
      decl: 'background: #ffd65a; outline: 2px solid #b3400a',
    },
    see: ['focus-within', 'focus-visible', 'pick-invalid-form', 'has', 'html:label', 'make-input'],
    kw: '입력창 클릭하면 감싼 상자 강조 입력 중 포커스 필드 부모 칸 테두리 색',
    mdn: 'Web/CSS/:focus-within',
  },
  {
    id: 'pick-has-image', name: '.card:has(img)', ko: '그림이 있는 카드만', cat: 'pick', lv: 2, kind: 'sel', since: 2023,
    easy: '안에 그림이 든 카드만 골라요. 그림이 있으면 넓게, 글만 있으면 좁게 하는 식으로 같은 카드를 내용에 맞춰 바꿀 때 써요.',
    pro: '몇 겹 안에 있든 img 가 하나라도 있으면 맞아요. 바로 아래만 보려면 .card:has(> img) 로, 그림이 없는 쪽은 .card:not(:has(img)) 로 적어요. 태그가 있는지만 보기 때문에, 주소가 틀려 그림이 안 뜨거나 숨겨 두어도 맞아요. JS 로 나중에 그림을 넣으면 그때 저절로 골라져요. 명시도는 .card 에 괄호 안의 img 를 더한 (0, 1, 1)이에요.',
    tips: ['작은 아이콘으로 쓴 img 도 걸려요. 사진만 보려면 .card:has(.photo) 처럼 class 로 좁혀요.', ':has() 를 모르는 옛 브라우저는 규칙을 통째로 버려요. 없어도 읽을 수 있는 모습을 바탕으로 둬요.'],
    sel: {
      html: `<div class="card">
  <img src="/ex/mountain.svg" alt="" width="64" height="40">
  제주는 비가 와요.
</div>
<div class="card">부산은 맑아요.</div>
<div class="card">
  <img src="/ex/weather.svg" alt="" width="54" height="40">
  강릉은 흐려요.
</div>
<div class="card">전주는 눈이 와요.</div>`,
      pick: '.card:has(img)',
    },
    see: ['has', 'not', 'sel-child', 'idea-has-patterns', 'html:img', 'make-card', 'pick-has-caption'],
    kw: '이미지 있는 카드 사진 있을 때만 이미지 없을 때 부모 선택자 썸네일 해즈',
    mdn: 'Web/CSS/:has',
  },
  {
    id: 'pick-parent-hover', name: '.card:hover .title', ko: '올린 카드의 제목', cat: 'pick', lv: 2, kind: 'sel',
    easy: '카드 어디에든 마우스를 올리면 그 안의 제목을 골라요. 카드 전체가 눌리는 것처럼 보이게, 제목에 밑줄을 긋거나 색을 바꿀 때 써요.',
    pro: '마우스가 글이나 그림 위에 있어도 그것을 품은 카드까지 :hover 가 돼요. 뒤에 띄어쓴 .title 은 그 카드 안의 제목만 가리켜서, 다른 카드의 제목은 그대로예요. 거꾸로 제목에 올렸을 때 카드를 바꾸려면 .card:has(.title:hover) 로 적어요. 명시도는 (0, 3, 0)이라 .title 하나로 적은 규칙보다 세요.',
    tips: ['키보드로 다니는 사람도 같은 꾸밈을 보게 .card:focus-within .title 을 쉼표로 함께 적어요.', '카드 전체가 눌리는 것처럼 보이면 정말로 눌리게 해요. 제목 링크의 ::after 를 카드 크기로 펼치면 돼요.', '부드럽게 바꾸려면 transition 은 :hover 규칙이 아니라 .title 에 적어요. 그래야 뗄 때도 부드러워요.'],
    sel: {
      html: `<p>카드에 마우스를 올려 보세요.</p>
<div class="card">
  <h4 class="title">제주 여행</h4>
  <p>바다를 따라 걸어요.</p>
</div>
<div class="card">
  <h4 class="title">부산 여행</h4>
  <p>시장을 구경해요.</p>
</div>`,
      pick: '.card:hover .title',
      decl: 'color: #3451c6; text-decoration: underline',
    },
    see: ['hover', 'sel-descendant', 'pick-siblings-dim', 'focus-within', 'transition', 'mq-hover', 'pick-card-not-button'],
    kw: '부모 호버 자식 변경 카드 호버 마우스 올리면 안쪽 글자 바꾸기 부모에 올리면',
    mdn: 'Web/CSS/:hover',
  },
  {
    id: 'pick-siblings-dim', name: 'ul:hover li:not(:hover)', ko: '나머지 흐리게 하기', cat: 'pick', lv: 3, kind: 'sel',
    easy: '마우스를 올린 줄만 남기고 나머지 줄을 모두 골라요. 나머지를 흐리게 해서 지금 보는 것만 또렷하게 남길 때 써요.',
    pro: '앞의 ul:hover 는 마우스가 목록 안에 있는지를, 뒤의 li:not(:hover) 는 올리지 않은 줄인지를 봐요. 앞을 빼면 마우스가 밖에 있을 때도 모두 흐려요. 줄 사이가 벌어져 있으면 그 틈에서는 모든 줄이 흐려져서 깜빡이는 것처럼 보여요. 앞을 ul:has(li:hover) 로 바꾸면 줄 위에 있을 때만 흐려져요. 명시도는 (0, 2, 2)예요.',
    tips: ['너무 흐리면 나머지를 읽을 수 없어요. opacity 는 0.5쯤에서 시작해 글이 읽히는지 봐요.', '키보드로 다닐 때도 그렇게 하려면 ul:focus-within li:not(:focus-within) 을 쉼표로 함께 적어요.'],
    sel: {
      html: `<p>목록에 마우스를 올려 보세요.</p>
<ul>
  <li>서울은 흐리고 3도</li>
  <li>부산은 맑고 8도</li>
  <li>제주는 비가 오고 12도</li>
  <li>강릉은 눈이 오고 0도</li>
  <li>전주는 맑고 5도</li>
</ul>`,
      pick: 'ul:hover li:not(:hover)',
      decl: 'opacity: 0.35',
    },
    see: ['hover', 'not', 'opacity', 'pick-parent-hover', 'pick-previous', 'has'],
    kw: '형제 흐리게 하나만 강조 나머지 투명하게 호버한 것 빼고 포커스 효과 딤 dim',
    mdn: 'Web/CSS/:hover',
  },
  {
    id: 'pick-previous', name: 'li:has(+ li:hover)', ko: '바로 앞의 형제', cat: 'pick', lv: 3, kind: 'sel', since: 2023,
    easy: '마우스를 올린 것의 바로 앞 형제를 골라요. 나란히 놓은 그림에서 올린 것의 양옆을 살짝 비키게 할 때, 앞쪽을 맡아요.',
    pro: 'CSS 에는 앞의 형제를 바로 고르는 기호가 없어요. 그래서 바로 뒤에 마우스를 올린 li 가 있는 li 를 찾아요. + 를 ~ 로 바꾼 li:has(~ li:hover) 는 앞에 있는 형제를 모두 골라요. 별점에서 올린 별의 앞쪽까지 칠할 때 쓰는 꼴이에요. 두 칸 앞은 li:has(+ li + li:hover) 예요. 명시도는 괄호 안까지 더해 (0, 1, 2)예요.',
    tips: ['바로 뒤의 형제는 :has() 없이 li:hover + li 로 골라요.', '별점처럼 고른 것이 남아야 하면 :hover 로는 안 돼요. 라디오 단추와 :checked 로 만들어요.'],
    sel: {
      html: `<p>셋째 줄에 마우스를 올려 보세요.</p>
<ol>
  <li>서울 출발</li>
  <li>부산 구경</li>
  <li>제주 구경</li>
  <li>강릉 구경</li>
  <li>서울 도착</li>
</ol>`,
      pick: 'li:has(+ li:hover)',
      decl: 'background: #ffd65a; outline: 2px solid #b3400a',
    },
    see: ['has', 'sel-next', 'sel-sibling', 'hover', 'pick-siblings-dim', 'make-rating'],
    kw: '이전 형제 앞 형제 선택 앞에 있는 요소 previous sibling 별점 앞쪽 거꾸로 고르기',
    mdn: 'Web/CSS/:has',
  },
  {
    id: 'pick-data-state', name: '[data-state="open"]', ko: '상태 이름표로 고르기', cat: 'pick', lv: 2, kind: 'sel',
    easy: '지금 상태를 적어 둔 data-state 속성을 보고 골라요. JS 는 값만 바꾸고 모양은 CSS 가 맡도록 일을 나눌 때 써요.',
    pro: "JS 에서 gate.dataset.state = 'open' 으로 바꾸면 속성이 바뀌고, 이 규칙이 바로 먹혀요. class 와 달리 값이 하나뿐이라 열림과 닫힘이 함께 붙는 실수가 없어요. 상태가 늘면 값과 규칙을 하나씩 더하면 돼요. 값은 대소문자까지 똑같아야 맞아요. 명시도는 class 하나와 같은 (0, 1, 0)이에요.",
    tips: ['화면 낭독기는 이 값을 읽지 않아요. 여닫는 단추라면 aria-expanded 도 함께 바꿔요.', '속성 이름이 data-state 로 정해진 것은 아니에요. 다만 사이트 안에서는 하나로 맞춰 써요.'],
    sel: {
      html: `<ul>
  <li data-state="open"><code>open</code> 서울 매표소</li>
  <li data-state="closed"><code>closed</code> 부산 매표소</li>
  <li data-state="open"><code>open</code> 제주 매표소</li>
  <li data-state="soon"><code>soon</code> 강릉 매표소</li>
</ul>`,
      pick: '[data-state="open"]',
      decl: 'background: #dcefe1; outline: 2px solid #4f7a5a; border-radius: 4px',
    },
    see: ['sel-attr-value', 'pick-aria-state', 'sel-class', 'html:attr-data', 'js:dataset', 'js:idea-state-machine', 'pick-zero-count'],
    kw: '데이터 속성 상태별 꾸미기 data 속성 선택 열림 닫힘 켜짐 꺼짐 값에 따라',
    mdn: 'Web/CSS/Attribute_selectors',
  },
  {
    id: 'pick-aria-state', name: 'button[aria-expanded="true"]', ko: '낭독기용 상태로 고르기', cat: 'pick', lv: 2, kind: 'sel',
    easy: '화면 낭독기에 펼쳐졌다고 알리는 표시를 보고 단추를 골라요. 접고 펼치는 단추의 색이나 화살표 방향을 바꿀 때 써요.',
    pro: '눈에 보이는 모양과 낭독기가 읽는 말이 같은 값에서 나와서 서로 어긋나지 않아요. JS 가 값을 바꾸는 것을 잊으면 눈에도 티가 나서 금방 고쳐요. class 로 모양만 바꾸면 이 실수가 안 보여요. 값이 글자라서 [aria-expanded] 만 적으면 "false" 인 단추도 골라져요. 눌린 채로 있는 단추는 aria-pressed, 고른 탭은 aria-selected 로 같은 방법을 써요. 명시도는 (0, 1, 1)이에요.',
    tips: ['속성만 적는다고 펼쳐지지는 않아요. 여닫는 일은 JS 가 하고, 그때마다 이 값을 같이 바꿔요.', '꾸미려고 뜻에 맞지 않는 aria 속성을 붙이지 않아요. 꾸밈만을 위한 상태라면 data-state 를 써요.'],
    sel: {
      html: `<button type="button" aria-expanded="true">준비물</button>
<ul>
  <li>우산</li>
  <li>물병</li>
  <li>지도</li>
</ul>
<button type="button" aria-expanded="false">일정</button>`,
      pick: 'button[aria-expanded="true"]',
      decl: 'padding: 6px 14px; border: 2px solid #3451c6; border-radius: 8px; background: #dbe1ff; font-weight: 700',
    },
    see: ['sel-attr-value', 'pick-data-state', 'pick-current-link', 'html:aria-expanded', 'html:aria-pressed', 'js:make-accordion'],
    kw: '아리아 상태 펼침 접힘 아코디언 열린 단추 토글 켜진 버튼 접근성 aria 선택자',
    mdn: 'Web/CSS/Attribute_selectors',
  },
  {
    id: 'pick-current-link', name: 'nav a[aria-current="page"]', ko: '지금 보는 메뉴', cat: 'pick', lv: 2, kind: 'sel',
    easy: '메뉴에서 지금 보고 있는 페이지의 링크를 골라요. 밑줄을 긋거나 바탕을 칠해서, 내가 어디에 있는지 알려 줄 때 써요.',
    pro: 'CSS 는 링크의 주소가 지금 페이지와 같은지 스스로 알지 못해요. 서버나 JS 가 지금 페이지의 링크에 aria-current="page" 를 붙여 줘야 해요. class 로 표시해도 모양은 같지만, 이 속성을 쓰면 화면 낭독기도 지금 페이지라고 읽어 줘요. 단계 표시에는 step, 달력의 오늘에는 date 를 값으로 써요. 명시도는 (0, 1, 2)예요.',
    tips: ['글자색만 바꾸면 색을 가리기 어려운 사람이 놓쳐요. 밑줄이나 바탕처럼 모양이 달라지게 해요.', '굵게 하면 글자 너비가 달라져서 옆 메뉴가 밀려요. 밑줄과 바탕색은 자리가 그대로예요.', '페이지를 새로 받지 않고 옮겨 다니는 사이트라면, 옮길 때 앞의 링크에서 이 속성을 떼요.'],
    sel: {
      html: `<nav>
  <a href="/">홈</a>
  <a href="/seoul">서울</a>
  <a href="/jeju" aria-current="page">제주</a>
  <a href="/busan">부산</a>
</nav>`,
      pick: 'nav a[aria-current="page"]',
      decl: 'padding: 6px 10px; border-bottom: 3px solid #3451c6; background: #dbe1ff; text-decoration: none',
    },
    see: ['sel-attr-value', 'pick-aria-state', 'html:aria-current', 'html:nav', 'any-link', 'js:make-scroll-spy', 'pick-current-parent'],
    kw: '현재 페이지 메뉴 강조 활성 메뉴 active 메뉴 지금 위치 네비게이션 선택된 탭',
    mdn: 'Web/CSS/Attribute_selectors',
  },
  {
    id: 'pick-lang', name: ':lang(en)', ko: '영어로 된 부분', cat: 'pick', lv: 3, kind: 'sel',
    easy: '영어라고 표시해 둔 부분만 골라요. 한글로 쓴 글에 섞인 영어 문장에 다른 글꼴을 주거나, 기울여 보일 때 써요.',
    pro: '글자를 보고 알아내는 것이 아니라 lang="en" 표시를 보고 골라요. 안에 든 요소도 저마다 골라져서, font-size 를 em 으로 키우면 겹칠 때마다 더 커져요. rem 으로 적으면 그런 일이 없어요. 글꼴만 나누려면 표시 없이 font-family 맨 앞에 영어 글꼴을 적어도 돼요. 한글이 없는 글꼴이면 한글만 다음 글꼴로 넘어가요. 명시도는 (0, 1, 0)이에요.',
    tips: ['표시를 붙여 두면 꾸밈 말고도 좋아요. 화면 낭독기가 그 부분을 영어 발음으로 읽어 줘요.', '크롬은 159 판까지 :lang(en, fr) 처럼 쉼표로 잇는 것을 몰라요. :is(:lang(en), :lang(fr)) 로 적어요.'],
    sel: {
      html: `<p>공항에서 본 인사말이에요.</p>
<blockquote lang="en">Welcome to <b>Jeju</b>!</blockquote>
<p>지도에서 <span lang="en">Airport</span> 를 찾아요.</p>`,
      pick: ':lang(en)',
      decl: 'color: #3451c6; font-family: Georgia, serif; font-style: italic',
    },
    see: ['lang', 'pick-attr-dash', 'font-family', 'unicode-range', 'font-style', 'html:attr-lang'],
    kw: '영문만 영어만 다른 글꼴 한글 영어 폰트 따로 섞어 쓰기 외국어 표시 영문 폰트',
    mdn: 'Web/CSS/:lang',
  },
  {
    id: 'pick-group', name: ':is(h1, h2, h3) a', ko: '제목 안의 링크만', cat: 'pick', lv: 2, kind: 'sel', since: 2021,
    easy: '큰 제목이든 작은 제목이든, 제목 안에 든 링크를 한 번에 골라요. 본문의 링크는 그대로 두고 제목의 링크만 밑줄을 뺄 때 써요.',
    pro: 'h1 a, h2 a, h3 a 를 한 줄로 줄인 것이에요. 앞뒤로 이을수록 많이 줄어서, :is(article, section) :is(h2, h3) a 는 네 가지를 한 줄로 적은 셈이에요. 괄호 안이 모두 태그라 명시도는 풀어 쓴 것과 같은 (0, 0, 2)예요. 괄호에 #top 하나를 섞으면 h3 안의 링크까지 (1, 0, 1)이 되니, 힘이 다른 것끼리는 섞지 않아요.',
    tips: ['나중에 덮어쓰기 쉬워야 하는 바탕 꾸밈이라면 :is() 대신 :where() 로 묶어 명시도를 낮춰요.', '제목 여섯 단계를 한 번에 고르는 :heading 도 생겼지만, 크롬은 159 판까지 몰라요. 아직은 이렇게 적어요.'],
    sel: {
      html: `<h2><a href="#jeju">제주 여행</a></h2>
<p>바다가 가까워요. <a href="#sea">더 보기</a></p>
<h3><a href="#pack">준비물</a></h3>
<p>우산을 챙겨요. <a href="#list">목록 보기</a></p>`,
      pick: ':is(h1, h2, h3) a',
    },
    see: ['is', 'where', 'sel-list', 'sel-descendant', 'heading', 'nesting'],
    kw: '여러 개 한번에 묶어서 줄여 쓰기 제목 링크 밑줄 없애기 h1 h2 h3 한꺼번에',
    mdn: 'Web/CSS/:is',
  },
] satisfies CssEntry[]

// 헷갈리는 짝: 비슷해 보이는 태그와 속성을 나란히 견줘요. 표(vs)의 한 줄은 [견줄 것, 첫째는, 둘째는 …] 이에요
import type { HtmlEntry } from '../../types'

export default [
  {
    id: 'vs-strong-b', name: 'strong / b', ko: '중요한 글과 굵은 글', cat: 'vs', lv: 2, kind: 'vs',
    easy: '둘 다 굵게 보이지만 뜻이 달라요. 꼭 알아야 하는 중요한 말이면 strong, 눈에만 띄게 하려면 b 를 써요.',
    pro: 'strong 은 글의 중요함이나 급함을 뜻해요. 겹쳐 쓰면 더 중요하다는 뜻이 돼요. b 는 요약 속의 열쇠말이나 물건 이름처럼 뜻을 더하지 않고 눈길만 끄는 글에 써요. 브라우저의 기본 꾸밈은 둘 다 font-weight: bolder 로 같아요. 화면 낭독기는 대개 둘을 똑같이 읽어서, 정말 중요한 말은 문장으로도 드러나게 써요.',
    tips: ['굵게만 하고 싶으면 태그를 고르기 전에 CSS 의 font-weight 로 충분한지 먼저 봐요.', '제목은 굵은 글이 아니에요. b 로 감싸지 말고 h1 부터 h6 을 써요.'],
    code: `<p><strong>내일은 꼭 우산을 챙기세요.</strong></p>
<p><b>서울</b>은 맑고 <b>제주</b>는 비가 와요.</p>`,
    vs: {
      of: ['strong', 'b'],
      rows: [
        ['뜻', '중요하다, 급하다', '뜻 없이 눈에만 띄게'],
        ['기본 모습', '굵은 글자', '굵은 글자'],
        ['알맞은 곳', '주의할 점, 꼭 할 일', '열쇠말, 이름'],
        ['겹쳐 쓰면', '더 중요하다는 뜻', '달라지지 않아요'],
      ],
    },
    see: ['strong', 'b', 'vs-em-i', 'mark', 'css:font-weight'],
    kw: '굵게 볼드 강조 차이점 진하게 두껍게 중요 표시 스트롱 비',
  },
  {
    id: 'vs-em-i', name: 'em / i', ko: '힘준 말과 결이 다른 말', cat: 'vs', lv: 2, kind: 'vs',
    easy: '둘 다 기울어 보이지만 읽는 법이 달라요. 힘줘 읽을 낱말이면 em, 다른 나라 말이나 속으로 한 생각이면 i 를 써요.',
    pro: '‘비는 내일 와요’ 에서 em 을 ‘비는’ 으로 옮기면 눈이 아니라 비가 온다는 말이 돼요. 이렇게 em 은 감싼 자리에 따라 문장의 뜻이 달라져요. i 는 문장의 뜻을 바꾸지 않고, 그 말만 목소리가 다르다는 표시예요. 기본 꾸밈은 둘 다 font-style: italic 이에요. 한글 글꼴에는 기운 글자가 거의 없어서 브라우저가 곧은 글자를 눕혀 그려요.',
    tips: ['소리 내어 읽어 봐요. 그 낱말에 힘이 들어가면 em 이에요.', '눕힌 한글은 읽기 어려워요. 한국어 글에서는 em 을 굵게 하거나 text-emphasis 로 방점을 찍어 주기도 해요.'],
    code: `<p>비는 <em>내일</em> 와요. 오늘 말고요.</p>
<p>떠날 때 <i lang="fr">bon voyage</i> 라고 해요.</p>`,
    css: `em::after,
i::after {
  margin: 0 2px 0 5px;
  padding: 1px 6px;
  border-radius: 6px;
  font: 700 12px sans-serif;
}
em::after {
  content: 'em';
  background: #ffd65a;
}
i::after {
  content: 'i';
  background: #dbe1ff;
}`,
    vs: {
      of: ['em', 'i'],
      rows: [
        ['뜻', '힘줘 읽어요', '둘레의 글과 결이 달라요'],
        ['알맞은 곳', '다른 것과 견줘 콕 집는 말', '다른 나라 말, 학명, 속생각'],
        ['겹쳐 쓰면', '더 세게 힘준다는 뜻', '달라지지 않아요'],
        ['역할 (ARIA)', 'emphasis', '없어요'],
        ['기본 모습', '기운 글자', '기운 글자'],
      ],
    },
    see: ['em', 'i', 'vs-strong-b', 'cite', 'css:font-style', 'css:text-emphasis'],
    kw: '이탤릭 기울임 기울이기 강조 차이점 italic 엠 아이 태그',
  },
  {
    id: 'vs-del-s', name: 'del / s', ko: '지운 글과 철 지난 글', cat: 'vs', lv: 3, kind: 'vs',
    easy: '둘 다 줄이 그어져요. 글을 고친 흔적을 남기려면 del, 할인 전 값처럼 지나간 정보를 보여 주려면 s 를 써요.',
    pro: '지운 글을 왜 남겨 두는지 떠올려 봐요. 무엇을 고쳤는지 알리려는 것이면 del, 지난 값과 견줘 보라는 것이면 s 예요. 규칙이나 계약처럼 바뀐 날이 중요한 글은 del 과 ins 의 datetime 에 그날을 적어 둬요. 역할은 둘 다 deletion 이라 화면 낭독기로는 둘을 가를 수 없어요. 지웠다고 알려 주는 정도도 낭독기마다 달라요.',
    tips: ['끝낸 할 일에 줄을 그을 때는 del 이 맞아요. HTML 표준도 할 일 목록을 del 의 예로 들어요.', '할인 전 값에는 ‘정가’ 라는 말도 글로 적어요. 줄을 못 보는 사람에게는 값 두 개가 잇따라 들리기만 해요.'],
    code: `<p>출발 시각은 <del>9시</del> <ins>10시</ins>예요.</p>
<p>배표 <s>정가 12만 원</s> 이번 주 9만 원</p>`,
    css: `del::after,
s::after {
  display: inline-block;
  margin: 0 2px 0 5px;
  padding: 1px 6px;
  border-radius: 6px;
  font: 700 12px sans-serif;
}
del::after {
  content: 'del';
  background: #ffd65a;
}
s::after {
  content: 's';
  background: #dbe1ff;
}`,
    vs: {
      of: ['del', 's'],
      rows: [
        ['뜻', '문서를 고치며 지웠어요', '이제는 맞지 않아요'],
        ['짝', '새로 넣은 글은 ins', '없어요. 새 값을 옆에 적어요'],
        ['감싸는 것', '낱말도, 문단 여러 개도', '글 속의 낱말만'],
        ['속성', 'datetime 과 cite', '따로 없어요'],
        ['기본 모습', '가로줄', '가로줄'],
      ],
    },
    see: ['del', 's', 'ins', 'attr-datetime', 'old-strike', 'css:text-decoration-line'],
    kw: '취소선 가운데줄 긋기 할인 가격 삭제선 strike 차이',
  },
  {
    id: 'vs-section-div', name: 'section / div', ko: '주제 구역과 뜻 없는 상자', cat: 'vs', lv: 2, kind: 'vs',
    easy: '화면에는 똑같이 보여요. 제목을 달 만한 한 주제면 section, 배경이나 배치 때문에 감싸는 것이면 div 를 써요.',
    pro: 'section 은 문서의 목차에 한 줄로 올릴 만한 덩어리예요. aria-labelledby 로 제목과 이으면 역할이 region 이 돼요. 그러면 화면 낭독기가 영역으로 알려 주고 바로 찾아갈 수 있어요. 이름이 없으면 div 처럼 아무것도 알리지 않아요. section 안에 넣는다고 제목의 단계가 내려가지는 않으니 h2 와 h3 는 직접 골라요.',
    tips: ['class 를 걸 자리가 필요해서 감쌌다면 div 예요. 제목을 붙일 말이 안 떠오를 때도 그래요.', '영역의 이름은 큰 덩어리 몇 곳에만 붙여요. 모두 영역이 되면 골라서 찾아가는 뜻이 없어져요.'],
    code: `<section>
  <h2>오늘의 날씨</h2>
  <div class="row">
    <p>서울 18도</p>
    <p>제주 15도</p>
  </div>
</section>`,
    css: `section {
  padding: 4px 14px 14px;
  border: 2px solid #3451c6;
}
section::before {
  content: 'section';
  color: #3451c6;
  font-weight: 700;
}
h2 {
  margin: 0 0 6px;
  font-size: 18px;
}
.row {
  display: flex;
  gap: 16px;
  padding: 6px 12px;
  border: 2px dashed #b3400a;
}
.row::before {
  content: 'div';
  color: #b3400a;
  font-weight: 700;
}
p { margin: 0; }`,
    vs: {
      of: ['section', 'div'],
      rows: [
        ['뜻', '한 주제로 묶인 구역', '뜻 없이 묶는 상자'],
        ['제목', '거의 늘 있어요', '없어도 돼요'],
        ['화면 낭독기', '이름을 붙이면 영역으로 알려요', '아무것도 알리지 않아요'],
        ['알맞은 곳', '소개, 일정, 후기', '가로로 놓기, 배경, 여백'],
        ['기본 모습', '꾸밈이 없어요', '꾸밈이 없어요'],
      ],
    },
    see: ['section', 'div', 'vs-article-section', 'role-region', 'idea-landmarks', 'idea-semantic'],
    kw: '섹션 디브 차이 구역 나누기 div 대신 시맨틱 언제',
  },
  {
    id: 'vs-article-section', name: 'article / section', ko: '홀로 서는 글과 한 부분', cat: 'vs', lv: 2, kind: 'vs',
    easy: '그 덩어리만 떼어 다른 곳에 실어도 뜻이 통하면 article, 큰 글을 이루는 한 부분이면 section 을 써요.',
    pro: '서로 안에 넣을 수 있어요. 여행기 한 편을 날마다 나누면 article 안에 section 이 여럿 들어가요. ‘최근 글’ 구역에 글 여러 편을 늘어놓으면 section 안에 article 이 여럿 들어가요. 어느 쪽이어도 될 것 같으면 글쓴이와 날짜를 따로 붙일 만한지 봐요. 붙일 만하면 article 이에요.',
    tips: ['새 소식 알림에 이 덩어리만 실린다고 떠올려 봐요. 무슨 말인지 모르겠으면 section 이에요.', '둘 다 header 와 footer 를 안에 둘 수 있어요. 그때는 페이지가 아니라 그 글의 머리말과 꼬리말이에요.'],
    code: `<article>
  <h2>제주 여행기</h2>
  <section>
    <h3>첫째 날</h3>
    <p>비가 와서 쉬었어요.</p>
  </section>
  <section>
    <h3>둘째 날</h3>
    <p>바닷가를 걸었어요.</p>
  </section>
</article>`,
    css: `article {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  padding: 10px 12px 12px;
  border-radius: 12px;
  background: #dbe1ff;
}
h2 {
  grid-column: 1 / -1;
  margin: 0;
  font-size: 18px;
}
section {
  padding: 8px 10px;
  border-radius: 8px;
  background: #fff;
}
h3 {
  margin: 0;
  font-size: 15px;
}
p { margin: 0; }
h2::after {
  content: ' article';
  color: #1f2a5c;
}
h3::after {
  content: ' section';
  color: #b3400a;
}`,
    vs: {
      of: ['article', 'section'],
      rows: [
        ['기준', '떼어 내도 뜻이 통해요', '전체를 이루는 한 부분이에요'],
        ['예', '블로그 글, 기사, 댓글, 상품 카드', '글의 한 장, 첫 화면의 소개'],
        ['역할 (ARIA)', 'article', '이름을 붙이면 region'],
        ['서로 넣으면', '글을 section 으로 나눠요', '글 여러 편을 늘어놓아요'],
      ],
    },
    see: ['article', 'section', 'vs-section-div', 'aside', 'role-article', 'make-comments'],
    kw: '아티클 섹션 차이 블로그 글 카드 무슨 태그 시맨틱',
  },
  {
    id: 'vs-span-div', name: 'span / div', ko: '글 속 조각과 덩어리', cat: 'vs', lv: 2, kind: 'vs',
    easy: '둘 다 뜻 없이 묶기만 해요. 문장 속 몇 글자를 감쌀 때는 span, 여러 요소를 한 덩어리로 묶을 때는 div 를 써요.',
    pro: 'CSS 의 display 를 바꾸면 span 도 div 처럼, div 도 span 처럼 놓여요. 하지만 안에 넣을 수 있는 것은 태그마다 정해져 있어서 바뀌지 않아요. display: block 을 준 span 에도 div 나 p 를 넣지 않아요. p 안에 div 를 적으면 브라우저가 그 앞에서 p 를 닫아 버려서, 적은 것과 다른 모양이 만들어져요.',
    tips: ['button 과 label 안에는 div 대신 span 을 써요. 둘은 글자처럼 놓이는 것만 담을 수 있어요.', '플렉스나 그리드 상자의 바로 안에 든 span 은 블록처럼 놓여서 width 도 먹어요.'],
    code: `<p>오늘 <span>서울</span>과 <span>부산</span>은 맑아요.</p>
<div class="bar">제주는 비가 와요.</div>
<div class="bar">강릉은 눈이 와요.</div>`,
    css: `span { background: #ffd65a; }
.bar {
  margin-top: 8px;
  background: #dbe1ff;
}`,
    vs: {
      of: ['span', 'div'],
      rows: [
        ['놓이는 꼴', '글자처럼 줄 안에', '줄 하나를 통째로'],
        ['안에 넣는 것', '글자와 인라인 요소', '거의 무엇이든'],
        ['p 안에', '쓸 수 있어요', '쓸 수 없어요. p 가 먼저 닫혀요'],
        ['너비와 높이', '정해 줘도 먹지 않아요', '정해 준 대로 먹어요'],
        ['뜻', '없어요', '없어요'],
      ],
    },
    see: ['span', 'div', 'idea-block-inline', 'idea-nesting', 'css:display-inline', 'css:vs-block-inline'],
    kw: '스팬 디브 차이 인라인 블록 width 안먹힘 글자 일부만 묶기',
  },
  {
    id: 'vs-br-p', name: 'br / p', ko: '줄바꿈과 문단 나누기', cat: 'vs', lv: 2, kind: 'vs',
    easy: '주소나 시처럼 한 덩어리 안에서 줄만 바꾸면 br, 이야기가 바뀌어 글을 나누면 p 를 써요.',
    pro: 'p 는 글을 감싸는 상자라서 여백, 정렬, 배경을 CSS 로 줄 수 있어요. br 은 줄이 바뀌는 자리일 뿐이라 간격을 조절할 수 없어요. br 을 두 번 써서 띄우면 눈에는 문단 같아도 CSS 와 화면 낭독기에는 여전히 한 문단이에요. 문단 사이의 간격은 p 의 margin 으로 정해요.',
    tips: ['제목을 두 줄로 예쁘게 나누려고 br 을 넣으면 좁은 화면에서 엉뚱한 데가 끊겨요. text-wrap: balance 를 써 봐요.', '좁은 화면에서만 줄바꿈을 빼고 싶으면 그 br 에 display: none 을 줘요.'],
    code: `<p>제주시 바람길 12<br>
바다 숙소 2층</p>
<p>첫날은 비가 왔어요.</p>
<p>둘째 날은 맑게 개었어요.</p>`,
    css: `p {
  padding-left: 12px;
  border-left: 4px solid #3451c6;
}`,
    vs: {
      of: ['br', 'p'],
      rows: [
        ['하는 일', '그 자리에서 줄만 바꿔요', '글을 한 문단으로 묶어요'],
        ['적는 법', '닫는 태그 없이 하나만', '글을 앞뒤로 감싸요'],
        ['위아래 간격', '없어요', '1em 씩. margin 으로 바꿔요'],
        ['화면 낭독기', '앞뒤를 한 문단으로 알아요', '문단마다 따로 알아요'],
        ['알맞은 곳', '주소, 시, 노랫말', '이어지는 글'],
      ],
    },
    see: ['br', 'p', 'wbr', 'idea-whitespace', 'css:margin', 'css:wrap-balance'],
    kw: '줄바꿈 엔터 띄우기 한 줄 띄기 br 두번 문단 차이',
  },
  {
    id: 'vs-ul-ol-dl', name: 'ul / ol / dl', ko: '점, 번호, 짝으로 된 목록', cat: 'vs', lv: 2, kind: 'vs',
    easy: '차례를 바꿔도 되면 ul, 차례가 뜻을 가지면 ol, 이름과 설명이 짝을 이루면 dl 을 써요.',
    pro: '고르는 기준은 앞에 붙는 모양이 아니라 뜻이에요. 점과 번호는 CSS 의 list-style 로 없애거나 바꿀 수 있어요. ul 과 ol 은 바로 안에 li 만 두고, dl 은 dt 와 dd 를 두거나 그 짝을 div 로 감싸요. li 와 dd 안에는 목록을 또 넣을 수 있어요. ul 과 ol 은 화면 낭독기가 항목이 몇 개인지도 알려 줘요.',
    tips: ['‘기온 18도’ 처럼 이름과 값이 이어지는 짧은 정보는 표보다 dl 이 가벼워요.', '‘1.’ 을 글로 적은 ul 을 쓰지 않아요. 하나를 끼우면 뒤의 번호를 모두 고쳐야 해요.'],
    code: `<div class="three">
  <ul>
    <li>우산</li>
    <li>지도</li>
  </ul>
  <ol>
    <li>씻기</li>
    <li>짐 싸기</li>
  </ol>
  <dl>
    <dt>서울</dt>
    <dd>18도</dd>
  </dl>
</div>`,
    css: `.three {
  display: flex;
  gap: 22px;
}
ul,
ol,
dl {
  margin: 0;
  padding-left: 18px;
}
ul::before { content: 'ul'; }
ol::before { content: 'ol'; }
dl::before { content: 'dl'; }
ul::before,
ol::before,
dl::before {
  color: #3451c6;
  font-weight: 700;
}
dt { font-weight: 700; }
dd { margin-left: 14px; }`,
    vs: {
      of: ['ul', 'ol', 'dl'],
      rows: [
        ['뜻', '차례가 없는 목록', '차례가 있는 목록', '이름과 설명의 짝'],
        ['차례를 바꾸면', '뜻이 그대로예요', '뜻이 달라져요', '짝만 지키면 돼요'],
        ['항목', 'li', 'li', 'dt 와 dd'],
        ['앞에 붙는 것', '점', '번호', '없어요. dd 를 들여요'],
        ['알맞은 곳', '준비물, 메뉴', '하는 순서, 순위', '용어 풀이, 여행 정보'],
      ],
    },
    see: ['ul', 'ol', 'dl', 'li', 'dt', 'css:list-style'],
    kw: '목록 종류 차이 리스트 번호 매기기 순서 없는 있는 점 정의 목록',
  },
  {
    id: 'vs-quote', name: 'q / blockquote / cite', ko: '옮긴 말과 작품 이름', cat: 'vs', lv: 3, kind: 'vs',
    easy: '문장 속에 짧게 옮긴 말은 q, 따로 떼어 놓는 긴 글은 blockquote 로 감싸요. cite 는 책이나 영화의 제목에 써요.',
    pro: 'q 안에 또 q 를 넣으면 안쪽은 작은따옴표로 바뀌어요. 따옴표의 모양은 둘레 글의 lang 을 따라서, 프랑스어 글이면 « » 가 붙어요. blockquote 는 따로 놓이는 상자라 문단이나 목록도 담아요. cite 속성과 cite 태그는 이름만 같아요. 속성은 눈에 안 보이는 출처 주소이고, 태그는 화면에 적는 작품 이름이에요.',
    tips: ['문장에 섞여 읽히면 q, 그 글만 따로 읽히면 blockquote 예요.', '한국어 책 제목은 기운 글자보다 겹낫표가 익숙해요. cite 에 font-style: normal 을 주고 『 』 를 함께 적어요.'],
    code: `<p>봄은 <q>비 오는 바다도 좋아요</q> 라고 했어요.</p>
<blockquote>
  <p>비가 그친 바다는 조용했어요. 우산을 접고 걸었어요.</p>
</blockquote>
<p><cite>나의 여행 기록</cite> 에서 옮겼어요.</p>`,
    css: `blockquote {
  margin: 10px 0;
  padding: 4px 16px;
  border-left: 4px solid #ffd65a;
}
blockquote p { margin: 0; }`,
    vs: {
      of: ['q', 'blockquote', 'cite'],
      rows: [
        ['감싸는 것', '문장 속의 짧은 말', '따로 떼어 놓는 긴 글', '책, 영화, 노래의 제목'],
        ['놓이는 꼴', '줄 안에', '줄 전체', '줄 안에'],
        ['브라우저가', '따옴표를 붙여요', '양옆을 들여요', '글자를 기울여요'],
        ['사람 이름', '밖에 적어요', '밖에 적어요', '감싸지 않아요'],
        ['cite 속성', '출처 주소를 적어요', '출처 주소를 적어요', '없어요'],
      ],
    },
    see: ['q', 'blockquote', 'cite', 'attr-cite', 'figcaption', 'css:quotes'],
    kw: '인용문 따옴표 출처 명언 책 제목 쿼트 블록쿼트 차이',
  },
  {
    id: 'vs-id-class', name: 'id / class', ko: '하나뿐인 이름과 묶음 이름', cat: 'vs', lv: 2, kind: 'vs',
    easy: '문서에서 딱 하나를 콕 집을 때는 id, 같은 꾸밈을 여러 곳에 줄 때는 class 를 써요. 꾸밈은 거의 늘 class 로 해요.',
    pro: 'CSS 에서 id 하나는 class 가 몇 개든 이겨요. 그래서 id 로 꾸며 두면 나중에 class 로 덮어쓰기 어려워요. id 는 꾸미기보다 잇는 데 써요. #jeju 링크, label 의 for, aria-labelledby 가 모두 id 로 요소를 가리켜요. 한 요소에 둘을 같이 붙여도 되고, class 는 띄어쓰기로 여러 개를 적어요.',
    tips: ['똑같이 찍어 내는 카드나 줄 안에는 id 를 쓰지 않아요. 둘째 카드부터 이름이 겹쳐요.', 'id 에는 빈칸을 넣지 않아요. id="my card" 는 이름 둘이 아니라 빈칸이 든 이름 하나가 돼요.'],
    code: `<p class="city">서울</p>
<p class="city" id="here">부산</p>
<p class="city">제주</p>`,
    css: `.city {
  width: 190px;
  margin: 6px 0;
  padding: 4px 12px;
  border-radius: 8px;
  background: #dbe1ff;
}
#here { background: #ffd65a; }
.city::after {
  content: '.city';
  float: right;
  color: #1f2a5c;
}
#here::after { content: '.city #here'; }`,
    vs: {
      of: ['id', 'class'],
      rows: [
        ['붙이는 곳', '문서에 한 곳', '몇 곳이든'],
        ['한 요소에', '하나만', '띄어써서 여러 개'],
        ['CSS 선택자', '#here', '.city'],
        ['둘이 다투면', 'class 가 여럿이어도 이겨요', 'id 하나에도 져요'],
        ['그 밖의 쓰임', '#here 링크, label 의 for', 'JS 로 한꺼번에 고르기'],
      ],
    },
    see: ['attr-id', 'attr-class', 'css:sel-id', 'css:sel-class', 'css:idea-specificity', 'attr-for'],
    kw: '아이디 클래스 차이 선택자 우선순위 샵 점 이름 붙이기 중복',
  },
  {
    id: 'vs-img-background', name: 'img / background-image', ko: '내용 그림과 꾸밈 그림', cat: 'vs', lv: 2, kind: 'vs',
    easy: '사진이나 도표처럼 내용인 그림은 img 로 넣어요. 없어도 글을 읽는 데 탈이 없는 꾸밈은 CSS 의 background-image 로 깔아요.',
    pro: 'img 는 HTML 에 적힌 내용이라 alt 로 풀어 적을 수 있고 loading 과 srcset 도 써요. 배경 그림은 화면 낭독기가 모르고 지나가고, 브라우저도 CSS 를 읽은 뒤에야 받기 시작해요. 그래서 첫 화면의 큰 사진은 img 로 넣는 편이 빨리 떠요. 종이로 찍을 때 배경은 보통 빠져요.',
    tips: ['사진이 칸을 꽉 채워야 해도 img 로 돼요. object-fit: cover 가 background-size: cover 와 같은 일을 해요.', '글자가 든 그림은 배경으로 깔지 않아요. alt 를 적을 곳이 없어서 화면 낭독기가 그 글자를 알 수 없어요.'],
    code: `<img src="mountain.svg" alt="해가 뜬 산" width="136" height="85">
<p class="note">제주는 오늘 맑아요.</p>`,
    css: `.note {
  margin: 10px 0 0;
  padding: 12px 76px 12px 14px;
  border-radius: 10px;
  background: #dbe1ff url(weather.svg) no-repeat right 10px center / 56px;
}`,
    vs: {
      of: ['img', 'background-image'],
      rows: [
        ['맡은 일', '페이지의 내용', '상자의 꾸밈'],
        ['대신 읽는 글', 'alt 로 적어요', '적을 수 없어요'],
        ['상자의 크기', '그림의 크기를 따라요', '안의 글을 따라요'],
        ['받는 때', 'HTML 을 읽으면서', 'CSS 를 읽은 뒤'],
        ['종이로 찍으면', '나와요', '보통 빠져요'],
        ['알맞은 곳', '사진, 도표, 로고', '무늬, 글 뒤의 옅은 그림'],
      ],
    },
    see: ['img', 'attr-alt', 'css:background-image', 'css:fit-cover', 'css:bg-cover', 'idea-alt-text'],
    kw: '배경 이미지 그림 넣기 차이 img 태그 배경으로 사진 꽉 채우기',
  },
  {
    id: 'vs-picture-srcset', name: 'picture / srcset', ko: '그림 바꾸기와 크기 고르기', cat: 'vs', lv: 3, kind: 'vs',
    easy: 'srcset 은 같은 그림을 크기별로 늘어놓고 브라우저가 고르게 해요. 좁은 화면에 다른 그림을 보이거나 새 파일 꼴을 먼저 주려면 picture 를 써요.',
    pro: 'srcset 에 적은 것은 후보예요. 브라우저가 화면의 픽셀 밀도와 너비, 이미 받아 둔 파일을 보고 하나를 골라요. picture 의 media 와 type 은 명령에 가까워요. 조건이 맞는 첫 source 를 꼭 써요. 둘은 함께 쓸 수 있어서, source 의 srcset 에도 1x, 2x 나 480w 를 적어요.',
    tips: ['창을 줄이며 시험하면 헷갈려요. 크롬과 사파리는 받아 둔 큰 파일을 그대로 쓰니, 좁은 창에서 새로 열어 봐요.', 'AVIF 를 먼저 주려면 source 에 type="image/avif" 를 적어요. img 에는 누구나 볼 수 있는 JPEG 를 둬요.'],
    code: `<figure>
  <picture>
    <source srcset="mountain-tall.jpg" media="(max-width: 480px)">
    <img src="mountain-wide.jpg" alt="해가 뜬 산">
  </picture>
  <figcaption>picture: 좁으면 다른 그림</figcaption>
</figure>
<figure>
  <img src="weather.jpg" srcset="weather.jpg 1x, weather-2x.jpg 2x"
    alt="해와 구름">
  <figcaption>srcset: 같은 그림의 큰 파일</figcaption>
</figure>`,
    view: `<figure>
  <img src="night.svg" alt="" style="width: 40px; height: 56px">
  <img src="mountain.svg" alt="" style="width: 72px; height: 45px">
  <figcaption>picture<br>다른 그림</figcaption>
</figure>
<figure>
  <img src="weather.svg" alt="" style="width: 32px; height: 24px">
  <img src="weather.svg" alt="" style="width: 72px; height: 54px">
  <figcaption>srcset<br>다른 크기</figcaption>
</figure>`,
    css: `figure {
  display: inline-block;
  margin: 0 10px 0 0;
}
img { height: 90px; }`,
    vs: {
      of: ['picture', 'srcset'],
      rows: [
        ['하는 일', '조건에 맞는 그림으로 바꿔요', '같은 그림의 크기를 골라요'],
        ['고르는 쪽', '내가 적은 조건', '브라우저'],
        ['그림의 내용', '서로 달라도 돼요', '모두 같아야 해요'],
        ['적는 곳', 'source 여러 개와 img', 'img 의 속성'],
        ['적는 것', 'media, type', '1x, 2x 나 480w 와 sizes'],
        ['알맞은 곳', '좁은 화면의 세로 사진, AVIF', '화면마다 알맞은 용량'],
      ],
    },
    see: ['picture', 'attr-srcset', 'source', 'attr-sizes', 'idea-responsive-images', 'idea-image-formats'],
    kw: '반응형 이미지 모바일 이미지 다르게 레티나 2x webp avif 차이',
  },
  {
    id: 'vs-svg-canvas', name: 'svg / canvas', ko: '선 그림과 점 그림', cat: 'vs', lv: 2, kind: 'vs',
    easy: '아이콘이나 지도처럼 키워도 또렷해야 하면 svg, 게임처럼 많은 것을 쉬지 않고 다시 그려야 하면 canvas 를 써요.',
    pro: 'svg 는 도형마다 태그가 남아요. 그래서 CSS 로 색을 바꾸고 도형 하나하나에 click 을 걸 수 있지만, 수천 개가 넘으면 느려져요. canvas 는 그리고 나면 점만 남아요. 하나를 옮기려 해도 지우고 다시 그려야 하는 대신, 아무리 많이 그려도 요소는 하나예요. 그림판의 점 수보다 크게 보이면 흐려져요.',
    tips: ['그래프는 svg 로 시작해요. 글자를 골라 복사할 수 있고, 도형마다 title 을 달 수 있어요.', '사진을 자르거나 색을 바꾸는 일은 canvas 의 몫이에요. 고친 그림을 toBlob() 으로 파일로 만들 수 있어요.'],
    code: `<svg viewBox="0 0 24 24">
  <circle cx="12" cy="12" r="10" fill="#3451c6" />
</svg>
<canvas width="24" height="24"></canvas>
<script>
  const ctx = document.querySelector('canvas').getContext('2d');
  ctx.fillStyle = '#3451c6';
  ctx.arc(12, 12, 10, 0, Math.PI * 2);
  ctx.fill();
</script>`,
    css: `svg,
canvas {
  width: 120px;
  height: 120px;
}`,
    view: `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#3451c6" /></svg>
<svg viewBox="0 0 24 24" style="filter: blur(2.5px)"><circle cx="12" cy="12" r="10" fill="#3451c6" /></svg>`,
    vs: {
      of: ['svg', 'canvas'],
      rows: [
        ['그리는 법', '태그로 적어요', 'JS 로 그려요'],
        ['크게 키우면', '또렷해요', '흐려져요'],
        ['그린 것 하나', '요소로 남아서 따로 고쳐요', '점으로 남아서 다시 그려요'],
        ['눌린 곳 알기', '도형마다 click 을 걸어요', '누른 자리의 좌표를 셈해요'],
        ['수천 개면', '느려져요', '잘 견뎌요'],
        ['알맞은 곳', '아이콘, 로고, 그래프', '게임, 사진 다듬기, 그림판'],
      ],
    },
    see: ['svg', 'canvas', 'js:canvas-2d', 'js:canvas-loop', 'svg-viewbox', 'idea-image-formats'],
    kw: '벡터 비트맵 차이 그래프 차트 게임 그리기 흐려요 깨져요',
  },
  {
    id: 'vs-alt-figcaption', name: 'alt / figcaption', ko: '대신하는 글과 덧붙이는 글', cat: 'vs', lv: 2, kind: 'vs',
    easy: 'alt 는 그림을 못 보는 사람에게 그림을 대신하는 글이라 거의 늘 적어요. figcaption 은 보는 사람에게도 덧붙일 말이 있을 때만 적어요.',
    pro: 'alt 에는 그림에 보이는 것을, figcaption 에는 봐도 모르는 것을 적어요. 찍은 날과 곳, 출처, 이 그림을 넣은 까닭 같은 것이에요. alt 는 속성이라 글자만 들어가고, figcaption 은 태그라서 링크나 굵은 글씨도 넣어요. 설명이 길게 필요한 도표라면 alt 는 짧게 두고 자세한 글을 figcaption 에 적어요.',
    tips: ['둘을 소리 내어 이어 읽어 봐요. 같은 말이 두 번 나오면 figcaption 을 덧붙일 말로 고쳐요.', 'src 를 일부러 틀리게 적어 보면 alt 만으로 뜻이 통하는지 볼 수 있어요.'],
    code: `<figure>
  <img src="mountain.svg" alt="해가 뜬 산" width="112" height="70">
  <figcaption>강릉, 첫날 아침</figcaption>
</figure>
<figure>
  <img src="missing.png" alt="해가 뜬 산" width="112" height="70">
  <figcaption>강릉, 첫날 아침</figcaption>
</figure>`,
    css: `figure {
  display: inline-block;
  margin: 0 10px 0 0;
}
img {
  display: block;
  background: #dbe1ff;
  color: #1f2a5c;
  font-weight: 700;
}
figcaption { color: #b3400a; }`,
    vs: {
      of: ['alt', 'figcaption'],
      rows: [
        ['보이는 때', '그림을 못 볼 때만', '늘'],
        ['적는 것', '그림에 보이는 것', '때, 곳, 출처 같은 덧붙임'],
        ['적는 곳', 'img 의 속성', 'figure 안의 태그'],
        ['넣는 것', '글자만', '링크나 굵은 글씨도'],
        ['그림마다', '꼭 적어요. 꾸밈이면 alt=""', '덧붙일 말이 있을 때만'],
      ],
    },
    see: ['attr-alt', 'figcaption', 'figure', 'img', 'idea-alt-text', 'vs-title-aria-label'],
    kw: '이미지 설명 대체 텍스트 캡션 사진 설명 차이 그림 설명 alt 안보임',
  },
  {
    id: 'vs-title-aria-label', name: 'title / aria-label', ko: '뜨는 풍선과 읽는 이름', cat: 'vs', lv: 2, kind: 'vs',
    easy: '그림뿐인 단추에 이름을 붙일 때는 aria-label 을 써요. title 은 마우스를 올려야 뜨는 덧붙임이라 없어도 되는 말만 적어요.',
    pro: '화면 낭독기가 읽을 이름은 찾는 차례가 있어요. aria-labelledby, aria-label, label 이나 안의 글, title 이에요. 그래서 × 단추에 title="닫기" 만 적으면 이름은 여전히 × 이고, ‘닫기’ 는 덧붙는 설명이 돼요. aria-label 은 안의 글보다 앞서니 이름이 ‘닫기’ 로 바뀌어요. title 이 이름 노릇을 잘하는 곳은 iframe 이에요.',
    tips: ['보이는 글과 다른 aria-label 을 붙이지 않아요. 말로 조종하는 사람은 보이는 글을 불러서 단추를 눌러요.', 'label 이 있는 칸에 aria-label 을 또 적지 않아요. aria-label 이 앞서서 화면에 보이는 이름이 묻혀요.'],
    code: `<p>
  <button type="button" title="닫기">×</button>
  title: 이름은 그대로 × 예요.
</p>
<p>
  <button type="button" aria-label="닫기">×</button>
  aria-label: 이름이 ‘닫기’ 예요.
</p>`,
    view: `<p>
  <button type="button">×</button>
  <span style="padding: 3px 9px; border-radius: 5px; background: #ffd65a">닫기</span>
  title: 떠요
</p>
<p>
  <button type="button">×</button>
  <span style="color: #b3400a">“닫기, 단추”</span>
  aria-label: 들려요
</p>`,
    css: `button {
  width: 40px;
  height: 40px;
  border: 0;
  border-radius: 10px;
  background: #dbe1ff;
  font-size: 22px;
}`,
    vs: {
      of: ['title', 'aria-label'],
      rows: [
        ['눈으로는', '마우스를 올리면 떠요', '보이지 않아요'],
        ['화면 낭독기', '다른 이름이 없을 때만 이름이 돼요', '안의 글 대신 읽는 이름이 돼요'],
        ['휴대폰에서', '거의 볼 수 없어요', '낭독기가 읽어 줘요'],
        ['div, span 에', '붙일 수 있어요', '역할이 없으면 붙이지 않아요'],
        ['알맞은 곳', 'iframe, 줄임말 abbr', '그림뿐인 단추, 여러 개인 nav'],
      ],
    },
    see: ['attr-title', 'aria-label', 'attr-aria', 'abbr', 'iframe', 'css:idea-tooltip'],
    kw: '툴팁 풍선 도움말 아이콘 버튼 이름 접근성 차이 낭독기 안읽음',
  },
  {
    id: 'vs-iframe-embed', name: 'iframe / embed / object', ko: '바깥 것을 끼우는 셋', cat: 'vs', lv: 3, kind: 'vs',
    easy: '다른 페이지를 끼울 때는 iframe 을 써요. embed 와 object 는 플러그인이 있던 때의 태그라서 새로 만들 때 고를 일이 거의 없어요.',
    pro: '할 일을 막는 sandbox, 기능을 허락하는 allow, 늦게 받는 loading 은 셋 가운데 iframe 에만 있어요. object 는 파일을 못 보여 줄 때 태그 사이의 내용을 대신 보여 줘요. PDF 를 넣고 안에 내려받기 링크를 둘 때 쓸 만해요. 그림은 img, 소리와 영상은 audio 와 video 가 더 알맞아요.',
    tips: ['iframe 의 태그 사이에 적은 글은 보이지 않아요. 안 열릴 때를 챙기려면 링크를 iframe 밖에 따로 둬요.', '지도나 영상 사이트는 끼우기용 주소를 따로 줘요. 주소창의 주소를 그대로 넣으면 막힐 때가 많아요.'],
    code: `<figure>
  <iframe srcdoc="<b>제주</b><br>맑음, 18도" title="제주 날씨"></iframe>
  <figcaption>iframe: 페이지</figcaption>
</figure>
<figure>
  <embed src="weather.svg" type="image/svg+xml" title="날씨 그림">
  <figcaption>embed: 파일</figcaption>
</figure>
<figure>
  <object data="weather.svg" type="image/svg+xml" aria-label="날씨 그림">
    <a href="weather.svg">날씨 그림 열기</a>
  </object>
  <figcaption>object: 파일</figcaption>
</figure>`,
    view: `<figure>
  <iframe srcdoc="<b>제주</b><br>18도" style="width: 78px; height: 58px"></iframe>
  <figcaption>iframe</figcaption>
</figure>
<figure>
  <img src="weather.svg" alt="" style="display: block; width: 78px; height: 58px">
  <figcaption>embed</figcaption>
</figure>
<figure>
  <a href="weather.svg"><img src="weather.svg" alt=""
    style="display: block; width: 78px; height: 58px"></a>
  <figcaption>object</figcaption>
</figure>`,
    css: `figure {
  display: inline-block;
  margin: 0 4px 0 0;
}
iframe,
embed,
object {
  display: block;
  box-sizing: border-box;
  width: 120px;
  height: 90px;
  border: 0;
}
iframe { border: 2px solid #3451c6; }`,
    vs: {
      of: ['iframe', 'embed', 'object'],
      rows: [
        ['넣는 것', '다른 웹 페이지', '브라우저가 보여 줄 수 있는 파일', '파일과, 안 될 때 보일 내용'],
        ['안 보일 때', '빈 창이나 오류 화면', '대신할 내용을 적을 수 없어요', '태그 사이의 내용'],
        ['주소 적기', 'src', 'src', 'data'],
        ['할 일 막기', 'sandbox, allow', '없어요', '없어요'],
        ['닫는 태그', '있어요', '없어요', '있어요'],
        ['지금 쓰는 곳', '지도, 영상, 결제 창', '거의 없어요', 'PDF 와 내려받기 링크'],
      ],
    },
    see: ['iframe', 'embed', 'object', 'idea-iframe-safety', 'attr-sandbox', 'video'],
    kw: 'pdf 넣기 페이지 안에 페이지 지도 영상 삽입 임베드 차이 안보임',
  },
  {
    id: 'vs-button-input', name: 'button / input type="button"', ko: '단추를 만드는 두 태그', cat: 'vs', lv: 2, kind: 'vs',
    easy: '새로 만들 때는 button 을 써요. 안에 그림이나 굵은 글씨를 넣을 수 있어요. input 은 value 에 적은 글자만 보여 줘요.',
    pro: '키보드로 누르는 법과 화면 낭독기에 알리는 역할은 같아요. 다른 것은 속이에요. button 은 태그를 담는 상자라서 그림도 들어가고 ::before 도 붙어요. input 은 빈 태그라서 value 의 글자가 전부예요. type 을 빼먹었을 때도 달라요. button 은 폼을 보내는 단추가 되고, input 은 글자 칸이 돼요.',
    tips: ['button 은 보이는 글과 보내는 값을 따로 둘 수 있어요. value 에는 보낼 값을, 태그 사이에는 보일 글을 적어요.', '옛 코드의 input 단추를 서둘러 바꾸지 않아도 돼요. 그림을 넣을 일이 생기면 그때 button 으로 바꿔요.'],
    code: `<button type="button">
  <img src="weather.svg" alt="" width="40" height="30">
  <strong>날씨</strong> 보기
</button>
<input type="button" value="<strong>날씨</strong> 보기">`,
    css: `button,
input {
  display: flex;
  align-items: center;
  gap: 6px;
  min-height: 44px;
  margin-bottom: 10px;
  padding: 0 14px;
  border: 0;
  border-radius: 10px;
  background: #dbe1ff;
  color: #1f2a5c;
  font-size: 16px;
}`,
    vs: {
      of: ['button', 'input type="button"'],
      rows: [
        ['글을 적는 곳', '태그 사이', 'value 속성'],
        ['그림과 태그', '안에 넣을 수 있어요', '글자로 그대로 보여요'],
        ['type 을 빼면', '보내기 단추 (submit)', '글자 칸 (text)'],
        ['::before', '붙어요', '붙지 않아요'],
        ['닫는 태그', '있어요', '없어요'],
      ],
    },
    see: ['button', 'input-button', 'input-submit', 'attr-value', 'idea-buttons-vs-links', 'css:make-btn-icon'],
    kw: '버튼 만들기 인풋 버튼 차이 아이콘 넣기 input button 태그',
  },
  {
    id: 'vs-input-textarea', name: 'input / textarea', ko: '한 줄 칸과 여러 줄 칸', cat: 'vs', lv: 2, kind: 'vs',
    easy: '한 줄로 끝나는 이름이나 제목이면 input, 줄을 바꿔 가며 길게 쓰는 후기면 textarea 를 써요. Enter 를 눌렀을 때 하는 일이 달라요.',
    pro: '처음 값을 적는 자리가 달라요. input 은 value 속성에, textarea 는 태그 사이에 적어요. JS 로 읽고 바꿀 때는 둘 다 value 를 써요. 폼 안의 input 에서 Enter 를 누르면 폼이 보내지고, textarea 에서는 줄이 바뀌어요. required 와 maxlength 는 둘 다 되지만 type 과 pattern 은 input 에만 있어요.',
    tips: ['서버에서 글자 수를 셀 때 조심해요. 폼은 줄바꿈 하나를 \\r\\n 두 글자로 보내서, 화면에서 센 수보다 많아져요.', '적는 만큼 칸이 자라게 하려면 textarea 에 CSS 로 field-sizing: content 를 줘요.'],
    code: `<label>
  제목 (input)
  <input name="title" value="비 오는 제주">
</label>
<label>
  후기 (textarea)
  <textarea name="review" rows="3">아침에는 비가 왔어요.
오후에는 맑게 개었어요.</textarea>
</label>`,
    css: `label {
  display: block;
  width: 230px;
  margin-bottom: 10px;
}
input,
textarea {
  box-sizing: border-box;
  width: 100%;
  padding: 8px 10px;
  border: 2px solid #3451c6;
  border-radius: 8px;
  font: inherit;
}`,
    vs: {
      of: ['input', 'textarea'],
      rows: [
        ['줄', '한 줄', '여러 줄'],
        ['Enter 를 누르면', '폼을 보내요', '줄이 바뀌어요'],
        ['처음 값', 'value 속성', '태그 사이의 글'],
        ['꼴 검사', 'type 과 pattern 으로', '글자 수만 볼 수 있어요'],
        ['칸의 크기', 'size 나 CSS 의 width', 'rows 와 cols, 끌어서도 바꿔요'],
        ['닫는 태그', '없어요', '꼭 적어요'],
      ],
    },
    see: ['input-text', 'textarea', 'attr-maxlength', 'attr-pattern', 'css:field-sizing', 'css:resize'],
    kw: '인풋 텍스트에어리어 차이 긴 글 입력 줄바꿈 안됨 여러 줄 입력창',
  },
  {
    id: 'vs-checkbox-radio', name: 'checkbox / radio', ko: '여럿 고르기와 하나 고르기', cat: 'vs', lv: 2, kind: 'vs',
    easy: '마음에 드는 만큼 고르면 checkbox, 여럿 가운데 하나만 고르면 radio 를 써요. 하나를 켜고 끄기만 할 때도 checkbox 예요.',
    pro: 'radio 는 name 이 같은 것끼리 서로를 꺼요. checkbox 는 name 이 같아도 저마다 따로 켜져요. 그래서 required 의 뜻도 달라요. radio 는 묶음에서 하나만 고르면 돼요. checkbox 는 required 를 적은 바로 그 상자를 켜야 해요. ‘하나 이상 고르기’ 를 검사하는 속성은 없어서 JS 와 서버에서 봐요.',
    tips: ['checkbox 로 하나만 고르게 JS 로 막지 않아요. 네모는 여럿, 동그라미는 하나라는 약속이 깨져요.', '하나뿐인 radio 는 한번 켜면 끌 수 없어요. 동의처럼 켜고 끄는 것은 checkbox 로 둬요.'],
    code: `<fieldset>
  <legend>챙길 것</legend>
  <label><input type="checkbox" name="pack" value="hat" checked> 모자</label>
  <label><input type="checkbox" name="pack" value="map" checked> 지도</label>
  <label><input type="checkbox" name="pack" value="cup"> 물병</label>
</fieldset>
<fieldset>
  <legend>가는 방법</legend>
  <label><input type="radio" name="way" value="train" checked> 기차</label>
  <label><input type="radio" name="way" value="bus"> 버스</label>
  <label><input type="radio" name="way" value="ship"> 배</label>
</fieldset>`,
    css: `fieldset {
  display: inline-block;
  margin: 0 6px 0 0;
  border: 2px solid #9aa5e8;
  border-radius: 10px;
}
label {
  display: block;
  padding: 2px 14px 2px 0;
}`,
    vs: {
      of: ['checkbox', 'radio'],
      rows: [
        ['고르는 수', '안 고르기부터 모두까지', '하나만'],
        ['모양', '네모', '동그라미'],
        ['다시 누르면', '꺼져요', '그대로예요'],
        ['name', '따로여도 돼요', '묶음끼리 꼭 같아야 해요'],
        ['키보드', 'Tab 으로 옮기고 Space 로 켜요', 'Tab 은 한 번, 화살표로 골라요'],
        ['required', '그 상자를 켜야 해요', '묶음에서 하나면 돼요'],
      ],
    },
    see: ['input-checkbox', 'input-radio', 'vs-select-radio', 'fieldset', 'attr-required', 'css:accent-color'],
    kw: '체크박스 라디오 버튼 차이 하나만 선택 여러개 선택 중복 선택 네모 동그라미',
  },
  {
    id: 'vs-select-radio', name: 'select / radio', ko: '접어 두기와 펼쳐 두기', cat: 'vs', lv: 2, kind: 'vs',
    easy: '고를 것이 대여섯 개 안쪽이면 한눈에 보이는 radio, 많아서 자리가 모자라면 접어 두는 select 를 써요.',
    pro: 'select 는 고르지 않아도 첫 option 이 보내져요. 정말 고른 것인지 알려면 value="" 인 첫 option 과 required 가 있어야 해요. radio 는 아무것도 고르지 않은 채로 시작할 수 있어서 빠뜨린 것이 눈에 띄어요. 대신 묶음의 질문을 fieldset 과 legend 로 따로 적어야 해요. 보내는 꼴은 둘 다 이름=값 하나예요.',
    tips: ['예와 아니요 둘뿐인 것을 select 로 접지 않아요. 누르는 수만 늘어요.', '고를 것이 수백 개면 둘 다 힘들어요. 적으면서 찾는 datalist 를 봐요.'],
    code: `<p>
  <label for="city">여행할 도시</label>
  <select id="city" name="city">
    <option>서울</option>
    <option>부산</option>
    <option>제주</option>
  </select>
</p>
<fieldset>
  <legend>여행할 도시</legend>
  <label><input type="radio" name="place" value="seoul"> 서울</label>
  <label><input type="radio" name="place" value="busan"> 부산</label>
  <label><input type="radio" name="place" value="jeju"> 제주</label>
</fieldset>`,
    css: `select {
  padding: 8px 10px;
  border: 2px solid #3451c6;
  border-radius: 8px;
  background: #fff;
  color: inherit;
  font: inherit;
}
fieldset {
  border: 2px solid #9aa5e8;
  border-radius: 10px;
}`,
    vs: {
      of: ['select', 'radio'],
      rows: [
        ['보이는 것', '고른 것 하나', '고를 것 모두'],
        ['누르는 수', '펼치고 골라서 두 번', '한 번'],
        ['차지하는 자리', '늘 한 줄', '고를 것이 늘수록 길게'],
        ['처음 상태', '첫 번째가 골라져 있어요', '비워 둘 수 있어요'],
        ['알맞은 곳', '나라, 태어난 해', '가는 방법, 방 종류'],
      ],
    },
    see: ['select', 'input-radio', 'vs-checkbox-radio', 'vs-datalist-select', 'fieldset', 'make-radio-cards'],
    kw: '셀렉트 박스 드롭다운 라디오 버튼 차이 콤보박스 언제 목록 고르기',
  },
  {
    id: 'vs-datalist-select', name: 'datalist / select', ko: '추천 목록과 고르는 목록', cat: 'vs', lv: 2, kind: 'vs',
    easy: '목록에 없는 것도 적을 수 있어야 하면 datalist, 목록 안에서만 골라야 하면 select 를 써요.',
    pro: 'datalist 는 귀띔일 뿐이에요. 무엇을 적든 칸의 글자가 그대로 보내져요. 추천을 고르는 것은 그 value 를 손으로 적은 것과 같아요. 그래서 ‘강릉’ 을 보이고 gangneung 을 보내는 일은 select 만 할 수 있어요. 다만 select 로 받은 값도 보내기 전에 고칠 수 있어요. 어느 쪽이든 서버에서 목록에 있는 값인지 다시 봐요.',
    tips: ['datalist 로 받으면 ‘제주’, ‘제주도’, ‘jeju’ 가 섞여 들어와요. 모아서 셀 값이면 select 가 나아요.', '찾으면서 목록 안에서만 고르게 하려면 둘 다 모자라요. 그때는 JS 로 자동 완성 칸을 만들어요.'],
    code: `<p>
  <label for="town">적어도 돼요 (datalist)</label>
  <input id="town" name="town" list="towns" value="속초">
  <datalist id="towns">
    <option value="서울"></option>
    <option value="강릉"></option>
  </datalist>
</p>
<p>
  <label for="city">골라야 해요 (select)</label>
  <select id="city" name="city">
    <option value="seoul">서울</option>
    <option value="gangneung">강릉</option>
  </select>
</p>`,
    css: `label { display: block; }
input,
select {
  box-sizing: border-box;
  width: 190px;
  padding: 8px 10px;
  border: 2px solid #3451c6;
  border-radius: 8px;
  background: #fff;
  color: inherit;
  font: inherit;
}`,
    vs: {
      of: ['datalist', 'select'],
      rows: [
        ['목록 밖의 값', '적을 수 있어요', '고를 수 없어요'],
        ['보내는 값', '칸에 적힌 글자', '고른 option 의 value'],
        ['적어서 거르기', '맞는 것만 떠요', '안 돼요'],
        ['쓰는 태그', 'input 의 list 로 이어요', 'select 하나면 돼요'],
        ['목록 꾸미기', '할 수 없어요', '크롬과 사파리에서 돼요'],
      ],
    },
    see: ['datalist', 'select', 'attr-list', 'option', 'js:make-autocomplete', 'css:picker-select'],
    kw: '자동 완성 드롭다운 직접 입력 검색되는 셀렉트 차이 콤보박스 추천어',
  },
  {
    id: 'vs-number-tel', name: 'number / tel / inputmode', ko: '셈하는 수와 번호', cat: 'vs', lv: 2, kind: 'vs',
    easy: '더하고 견주는 수면 number, 전화번호면 tel 을 써요. 인증 번호처럼 셈하지 않는 번호는 글자 칸에 inputmode="numeric" 을 적어요.',
    pro: '두 값을 더했을 때 뜻이 있으면 수, 없으면 번호예요. number 는 010-1234 를 값으로 담지 못하고, 0612 에서 화살표를 누르면 613 이 돼요. tel 과 글자 칸은 적은 그대로 보내는 대신 무엇이든 받으니 pattern 으로 꼴을 봐요. inputmode 는 화면 자판만 바꾸는 속성이라 어느 type 에나 함께 적을 수 있어요.',
    tips: ['아이폰은 number 칸에 기호가 섞인 자판을 띄워요. 사람 수 같은 정수면 inputmode="numeric" 을 같이 적어요.', '번호를 빈칸이나 하이픈으로 끊어 적는 사람이 많아요. 막지 말고 받아서 서버에서 숫자만 남겨요.'],
    code: `<label>
  사람 수 (number)
  <input type="number" name="people" value="2" min="1">
</label>
<label>
  전화번호 (tel)
  <input type="tel" name="phone" value="010-0000-0612">
</label>
<label>
  인증 번호 (inputmode)
  <input inputmode="numeric" name="code" value="061200">
</label>`,
    css: `label {
  display: block;
  margin-bottom: 8px;
}
input {
  display: block;
  box-sizing: border-box;
  width: 200px;
  padding: 6px 10px;
  border: 2px solid #3451c6;
  border-radius: 8px;
  font: inherit;
}
input::-webkit-inner-spin-button { opacity: 1; }`,
    vs: {
      of: ['type="number"', 'type="tel"', 'inputmode="numeric"'],
      rows: [
        ['알맞은 값', '사람 수, 값, 온도', '전화번호', '우편번호, 인증 번호'],
        ['맨 앞의 0', '셈하면 사라져요', '남아요', '남아요'],
        ['하이픈 적기', '안 돼요', '돼요', '돼요'],
        ['옆의 화살표', '있어요', '없어요', '없어요'],
        ['휴대폰 자판', '숫자와 기호', '전화 거는 숫자판', '숫자판'],
        ['꼴 검사', 'min, max, step', 'pattern', 'pattern'],
      ],
    },
    see: ['input-number', 'input-tel', 'attr-inputmode', 'attr-pattern', 'auto-tel', 'make-otp'],
    kw: '숫자만 입력 휴대폰 번호 앞자리 0 사라짐 숫자 키패드 주민번호 카드 번호',
  },
  {
    id: 'vs-placeholder-label', name: 'placeholder / label', ko: '본보기 글과 칸의 이름', cat: 'vs', lv: 2, kind: 'vs',
    easy: '칸의 이름은 늘 보이는 label 에 적어요. placeholder 는 어떻게 적는지 보여 주는 본보기라서 글자를 적으면 사라져요.',
    pro: 'label 은 칸과 이어져요. 글을 눌러도 칸에 커서가 들어가고, 화면 낭독기는 칸에 올 때마다 그 글을 읽어요. placeholder 는 이름이 하나도 없을 때만 낭독기가 이름 대신 읽어요. 흐린 글자라 이미 적힌 값으로 잘못 보기도 해요. 둘은 하나를 고르는 짝이 아니라 함께 쓰는 짝이에요.',
    tips: ['다 적은 폼을 훑어볼 때를 떠올려 봐요. placeholder 뿐이면 무엇을 적은 칸인지 알 수 없어요.', '자리가 좁아 label 을 감추고 싶으면 지우지 말고 눈에서만 감춰요. 그러면 낭독기에는 이름이 남아요.'],
    code: `<p>placeholder 뿐이면</p>
<input placeholder="떠나는 곳">
<input placeholder="떠나는 곳" value="부산">
<p>label 이 있으면</p>
<label>떠나는 곳 <input placeholder="예: 서울"></label>
<label>떠나는 곳 <input placeholder="예: 서울" value="부산"></label>`,
    css: `p {
  margin: 12px 0 4px;
  color: #3451c6;
  font-weight: 700;
}
label { display: inline-block; }
input {
  box-sizing: border-box;
  width: 122px;
  padding: 6px 10px;
  border: 2px solid #9aa5e8;
  border-radius: 8px;
  font: inherit;
}
label input { display: block; }`,
    vs: {
      of: ['placeholder', 'label'],
      rows: [
        ['하는 일', '적는 꼴을 보여 줘요', '칸의 이름을 알려 줘요'],
        ['글자를 적으면', '사라져요', '그대로 있어요'],
        ['꼭 필요한지', '없어도 돼요', '칸마다 있어야 해요'],
        ['화면 낭독기', '이름이 없을 때만 이름으로', '늘 칸의 이름으로'],
        ['적는 곳', 'input 의 속성', '따로 있는 태그'],
      ],
    },
    see: ['attr-placeholder', 'label', 'attr-for', 'css:placeholder', 'css:make-floating-label', 'css:idea-hide'],
    kw: '플레이스홀더 라벨 차이 입력창 안내 문구 회색 글씨 힌트 이름표 없이',
  },
  {
    id: 'vs-readonly-disabled', name: 'readonly / disabled', ko: '읽기만 하는 칸과 막은 칸', cat: 'vs', lv: 2, kind: 'vs',
    easy: '고치지는 못해도 값은 보내야 하면 readonly, 지금 쓸 수 없어서 값도 빼야 하면 disabled 를 써요.',
    pro: 'readonly 는 글자, 숫자, 날짜를 적는 칸에만 들어요. disabled 는 단추와 select, 체크 상자에도 돼요. fieldset 에 적으면 안의 칸이 한꺼번에 막혀요. 브라우저는 disabled 만 흐리게 그리고 readonly 는 보통 칸과 똑같이 그려요. 어느 쪽이든 required 와 pattern 검사는 받지 않아서, 칸이 비어 있어도 폼이 보내져요.',
    tips: ['select 를 막으면서 값은 보내야 할 때가 있어요. disabled 로 막고, 같은 name 의 hidden 칸을 하나 더 둬요.', 'readonly 는 눌러 봐야 못 고치는 줄 알아요. input[readonly] 로 바탕색을 달리 줘서 미리 알려요.'],
    code: `<form action="#" method="post">
  <label>
    예약 번호 (readonly)
    <input name="no" value="A-102" readonly>
  </label>
  <label>
    쿠폰 (disabled)
    <input name="coupon" value="봄 할인" disabled>
  </label>
  <button type="submit">무엇이 가는지 보내 보기</button>
</form>`,
    css: `label {
  display: block;
  margin-bottom: 10px;
}
input {
  display: block;
  box-sizing: border-box;
  width: 210px;
  padding: 6px 10px;
  border: 2px solid #9aa5e8;
  border-radius: 8px;
  font: inherit;
}
button {
  min-height: 40px;
  padding: 0 14px;
  border: 0;
  border-radius: 8px;
  background: #3451c6;
  color: #fff;
  font: inherit;
}`,
    vs: {
      of: ['readonly', 'disabled'],
      rows: [
        ['폼을 보내면', '값이 같이 가요', '값이 빠져요'],
        ['Tab 으로', '갈 수 있어요', '건너뛰어요'],
        ['기본 모습', '보통 칸과 같아요', '흐려져요'],
        ['쓸 수 있는 곳', '글자, 날짜 칸과 textarea', '단추, select, fieldset 까지'],
        ['required 검사', '받지 않아요', '받지 않아요'],
      ],
    },
    see: ['attr-readonly', 'attr-disabled', 'input-hidden', 'aria-disabled', 'css:disabled', 'css:read-only'],
    kw: '수정 못하게 입력 막기 비활성화 값이 안넘어가요 전송 안됨 읽기 전용 차이',
  },
  {
    id: 'vs-progress-meter', name: 'progress / meter', ko: '진행 막대와 잰 값 막대', cat: 'vs', lv: 2, kind: 'vs',
    easy: '끝까지 가는 일이 얼마나 됐는지는 progress, 배터리나 저장 공간처럼 지금 재어 본 값은 meter 로 보여 줘요.',
    pro: 'progress 는 늘 0 에서 시작하고 막대의 색이 하나예요. meter 는 min 으로 시작을 정해요. low, high, optimum 을 적으면 값이 좋은지 나쁜지에 따라 색이 달라져요. value 를 빼먹으면 progress 는 끝을 모르는 막대로 움직이고, meter 는 0 으로 그려요. 그래서 얼마나 걸릴지 모르는 일에는 progress 를 value 없이 써요.',
    tips: ['값이 도로 줄어들 수 있으면 meter 예요. progress 는 끝을 향해 가는 일에만 써요.', '별점의 평균이나 비밀번호의 세기처럼 만점이 있는 점수에도 meter 가 맞아요.'],
    code: `<label>
  사진 올리는 중 70%
  <progress value="70" max="100">70%</progress>
</label>
<label>
  배터리 85%
  <meter value="85" max="100" low="20" high="60" optimum="100">85%</meter>
</label>
<label>
  배터리 15%
  <meter value="15" max="100" low="20" high="60" optimum="100">15%</meter>
</label>`,
    css: `label {
  display: block;
  margin-bottom: 10px;
}
progress,
meter {
  display: block;
  width: 220px;
  height: 20px;
}`,
    vs: {
      of: ['progress', 'meter'],
      rows: [
        ['보여 주는 것', '일이 얼마나 됐는지', '지금 잰 값이 얼마인지'],
        ['막대의 색', '한 가지', '좋고 나쁨에 따라 셋'],
        ['시작하는 값', '늘 0', 'min 으로 정해요'],
        ['value 를 빼면', '끝을 모르는 막대로 움직여요', '0 으로 봐요'],
        ['accent-color', '막대 색이 바뀌어요', '안 바뀌어요'],
        ['알맞은 곳', '파일 올리기, 설문의 남은 쪽', '배터리, 저장 공간, 점수'],
      ],
    },
    see: ['progress', 'meter', 'attr-high-low', 'css:accent-color', 'css:meter-value', 'js:make-password-strength'],
    kw: '진행률 바 게이지 로딩 바 퍼센트 막대 배터리 표시 차이 프로그레스 미터',
  },
  {
    id: 'vs-dialog-popover', name: 'dialog / popover', ko: '막는 창과 가벼운 창', cat: 'vs', lv: 2, kind: 'vs',
    easy: '답을 받을 때까지 뒤를 막아야 하면 dialog 를 써요. 메뉴나 도움말처럼 바깥을 누르면 닫혀도 되는 것은 popover 로 띄워요.',
    pro: 'dialog 는 태그이고 popover 는 아무 태그에나 붙이는 속성이에요. 표의 dialog 는 showModal() 이나 command="show-modal" 로 열었을 때예요. 그때만 뒤가 막히고 초점이 창 안으로 옮겨 가요. popover 를 열면 초점은 누른 단추에 그대로 있고 뒤쪽도 계속 쓸 수 있어요. 둘 다 맨 위층에 떠서 z-index 를 다투지 않아요.',
    tips: ['지우기나 결제처럼 되돌리기 어려운 물음은 popover 로 띄우지 않아요. 바깥을 잘못 누르면 그냥 닫혀요.', 'dialog 도 closedby="any" 를 적으면 바깥을 눌러 닫혀요. 사파리는 27.3(2026년 12월)부터 돼요.'],
    code: `<button type="button" commandfor="ask" command="show-modal">기록 지우기</button>
<dialog id="ask" aria-label="기록 지우기">
  <p>정말 지울까요?</p>
  <form method="dialog">
    <button value="yes">지우기</button>
    <button value="no">그만두기</button>
  </form>
</dialog>
<button type="button" popovertarget="tip">도움말</button>
<p id="tip" popover>지운 기록은 되살릴 수 없어요.</p>`,
    view: `<div style="display: flex; gap: 12px">
  <div style="width: 122px; background: #7b8194">
    <p style="margin: 0; padding: 4px 10px; color: #fff">dialog</p>
    <div style="margin: 8px 10px 16px; padding: 8px; background: #fff">
      정말 지울까요?<br><button style="margin-top: 4px">지우기</button>
    </div>
  </div>
  <div style="width: 122px; background: #dbe1ff">
    <p style="margin: 0; padding: 4px 10px">popover</p>
    <button style="margin-left: 10px">도움말</button>
    <div style="margin: 4px 10px 16px; padding: 4px 8px; background: #fff;
      border: 1px solid #3451c6">되살릴 수 없어요.</div>
  </div>
</div>`,
    vs: {
      of: ['dialog', 'popover'],
      rows: [
        ['뒤쪽 페이지', '막혀요', '그대로 쓸 수 있어요'],
        ['바깥을 누르면', '그대로 있어요', '닫혀요'],
        ['Esc 를 누르면', '닫혀요', '닫혀요'],
        ['적는 법', '태그로 적어요', '아무 태그에 속성으로'],
        ['JS 없이 열기', 'command="show-modal"', 'popovertarget'],
        ['알맞은 곳', '지울지 묻기, 로그인', '메뉴, 도움말, 짧은 알림'],
      ],
    },
    see: ['dialog', 'attr-popover', 'attr-command', 'attr-closedby', 'js:dialog-show-modal', 'make-modal', 'role-dialog'],
    kw: '모달 팝업 레이어 팝업 차이 바깥 누르면 닫기 툴팁 메뉴 팝오버',
  },
  {
    id: 'vs-hidden', name: 'hidden / display: none / aria-hidden', ko: '눈과 낭독기에서 숨기기', cat: 'vs', lv: 2, kind: 'vs',
    easy: '모두에게 숨기려면 hidden 이나 display: none 을 써요. 눈에는 보이고 화면 낭독기에만 숨기려면 aria-hidden 을 써요.',
    pro: 'hidden 과 display: none 은 하는 일이 같고 적는 자리가 달라요. 지금은 보일 때가 아니라는 뜻이면 HTML 의 hidden 을 적어요. 화면 너비나 상태에 따라 감추는 꾸밈이면 CSS 로 적어요. aria-hidden 은 화면을 조금도 바꾸지 않아요. 자리도 그대로이고 초점도 가니, 단추가 든 상자에는 쓰지 않아요.',
    tips: ['거꾸로 글을 눈에서만 숨기는 속성은 없어요. 1px 상자에 잘라 감추는 CSS 를 써요.', '별 다섯 개처럼 그림 여럿을 글 하나로 읽히고 싶으면, 그림에는 aria-hidden 을 주고 글을 따로 둬요.'],
    code: `<p>hidden: <b hidden>우산</b> 낭독기도 몰라요.</p>
<p>display: none: <b class="off">우산</b> 낭독기도 몰라요.</p>
<p>aria-hidden: <b aria-hidden="true">우산</b> 낭독기만 몰라요.</p>`,
    css: `b {
  padding: 2px 10px;
  border-radius: 8px;
  background: #ffd65a;
}
.off { display: none; }`,
    vs: {
      of: ['hidden', 'display: none', 'aria-hidden="true"'],
      rows: [
        ['눈', '안 보여요', '안 보여요', '보여요'],
        ['화면 낭독기', '안 읽어요', '안 읽어요', '안 읽어요'],
        ['Tab 으로', '못 가요', '못 가요', '갈 수 있어요'],
        ['적는 곳', 'HTML 속성', 'CSS', 'HTML 속성'],
        ['알맞은 곳', '아직 때가 아닌 안내', '좁은 화면에서 감출 것', '글과 겹치는 아이콘'],
      ],
    },
    see: ['attr-hidden', 'aria-hidden', 'css:display-none', 'css:vs-hide', 'css:idea-hide', 'attr-inert'],
    kw: '숨기기 안보이게 감추기 차이 스크린리더 무시 접근성 히든 hidden 안먹힘',
  },
  {
    id: 'vs-get-post', name: 'get / post', ko: '주소에 싣기와 속에 싣기', cat: 'vs', lv: 2, kind: 'vs',
    easy: '몇 번을 보내도 달라지는 것이 없으면 get, 보낼 때마다 무언가 생기거나 바뀌면 post 를 써요. get 으로 보낸 값은 주소에 그대로 보여요.',
    pro: 'get 주소는 누가 몇 번을 열어도 괜찮아야 해요. 검색 로봇이 따라가 보기도 하고, 브라우저가 누르기 전에 미리 받아 두기도 해요. 그래서 지우기나 결제를 get 에 걸어 두면 아무도 안 눌렀는데 일어나기도 해요. 주소에 실은 값은 방문 기록과 서버 기록에도 남아요. post 는 값을 요청의 속에 실어서 긴 글과 파일도 보낼 수 있어요.',
    tips: ['로그인 폼에서 method 를 빼먹지 않아요. 안 적으면 get 이라서 비밀번호가 주소창에 찍혀요.', '거르기와 쪽 번호는 get 으로 둬요. 그래야 뒤로 가기와 주소 나누기가 저절로 돼요.'],
    code: `<form action="/search" method="get">
  <input name="city" value="제주" aria-label="도시">
  <button type="submit">찾기</button>
  <p>주소 /search<b>?city=제주</b></p>
</form>
<form action="/diary" method="post">
  <input name="city" value="제주" aria-label="도시">
  <button type="submit">쓰기</button>
  <p>주소 /diary</p>
  <p>속에 <b>city=제주</b></p>
</form>`,
    css: `form { margin-bottom: 16px; }
input,
button {
  width: 110px;
  padding: 6px 10px;
  font: inherit;
}
button { width: auto; }
p {
  width: fit-content;
  margin: 6px 0 0;
  padding: 2px 12px;
  border-radius: 99px;
  background: #e8ecff;
}
b { color: #b3400a; }`,
    vs: {
      of: ['get', 'post'],
      rows: [
        ['값이 가는 곳', '주소 뒤의 ?이름=값', '요청의 속 (본문)'],
        ['주소로 남기', '즐겨찾기하고 보낼 수 있어요', '남지 않아요'],
        ['새로 고치면', '그대로 다시 열려요', '다시 보낼지 물어요'],
        ['파일 보내기', '이름만 가요', 'enctype 을 적으면 내용까지 가요'],
        ['안 적으면', '이쪽이 돼요', '꼭 적어야 해요'],
        ['알맞은 곳', '찾기, 거르기, 쪽 넘기기', '로그인, 예약, 글쓰기'],
      ],
    },
    see: ['attr-method', 'form', 'attr-action', 'attr-enctype', 'js:fetch-options', 'js:idea-http-methods'],
    kw: '겟 포스트 차이 폼 전송 방식 쿼리 스트링 주소창에 값 보임 method',
  },
  {
    id: 'vs-defer-async', name: 'defer / async', ko: '차례대로와 오는 대로', cat: 'vs', lv: 2, kind: 'vs',
    easy: '화면을 다루거나 서로 기대는 파일은 defer, 방문 통계처럼 혼자 도는 파일은 async 를 붙여요.',
    pro: '둘 다 파일을 받는 동안에는 HTML 읽기를 멈추지 않아요. 다른 것은 도는 때예요. defer 는 문서를 끝까지 읽은 뒤 적힌 차례대로 돌아요. async 는 받자마자 끼어들어서, 도는 동안 HTML 읽기가 멈추고 어느 파일이 먼저 돌지도 알 수 없어요. DOMContentLoaded 이벤트도 defer 는 기다려 주고 async 는 기다리지 않아요.',
    tips: ['어느 쪽인지 모르겠으면 defer 를 써요. async 는 파일이 빨리 온 날에만 나는 오류를 만들어요.', 'script 를 body 맨 끝에 두는 것보다 head 에 defer 로 두는 편이 나아요. 파일을 더 일찍 받기 시작해요.'],
    code: `<!-- count.js 는 도는 순간까지 생긴 li 를 세어 적어요 -->
<script defer src="count.js" data-who="defer"></script>
<script async src="count.js" data-who="async"></script>
<ul>
  <li>우산</li>
  <li>충전기</li>
</ul>`,
    view: `<script src="count.js"></script>
<script src="count.js"></script>
<svg viewBox="0 0 250 130" width="250" height="130" font-size="14">
  <text x="0" y="22" font-weight="700">defer</text>
  <text x="0" y="78" font-weight="700">async</text>
  <path d="M50 17h140M50 73h50M134 73h106" stroke="#3451c6" stroke-width="12" />
  <path d="M50 33h50M50 89h50" stroke="#ffc83d" stroke-width="12" />
  <path d="M190 33h34M100 89h34" stroke="#b3400a" stroke-width="12" />
  <path d="M50 113h14" stroke="#3451c6" stroke-width="12" />
  <path d="M130 113h14" stroke="#ffc83d" stroke-width="12" />
  <path d="M190 113h14" stroke="#b3400a" stroke-width="12" />
  <text x="68" y="118">HTML</text>
  <text x="148" y="118">받기</text>
  <text x="208" y="118">돌기</text>
</svg>`,
    vs: {
      of: ['defer', 'async'],
      rows: [
        ['도는 때', 'HTML 을 다 읽은 뒤', '받자마자'],
        ['도는 차례', '적힌 차례대로', '먼저 온 것부터'],
        ['HTML 읽기', '멈추지 않아요', '도는 동안 멈춰요'],
        ['body 의 요소', '모두 있어요', '아직 없을 수 있어요'],
        ['알맞은 곳', '화면을 다루는 코드', '통계, 광고'],
      ],
    },
    see: ['attr-defer', 'attr-async', 'script', 'vs-script-module', 'js:event-dom-content-loaded', 'attr-blocking'],
    kw: '스크립트 위치 head body 끝 비동기 로딩 느려요 null 나와요 순서 차이',
  },
  {
    id: 'vs-script-module', name: 'script / script type="module"', ko: '보통 스크립트와 모듈', cat: 'vs', lv: 3, kind: 'vs',
    easy: '파일을 나눠 import 로 이어 쓰려면 type="module" 을 붙여요. 파일 하나로 끝나는 짧은 코드면 보통 script 로도 충분해요.',
    pro: '보통 script 들은 맨 바깥 변수를 같이 써요. 두 곳에서 const city 를 만들면 뒤의 script 가 SyntaxError 로 통째로 안 돌아요. 모듈은 저마다 따로라서 이름이 부딪치지 않아요. 대신 import 하지 않은 것은 서로 볼 수 없어요. 모듈은 HTML 을 다 읽고 나서 돌기 때문에, 먼저 적은 모듈보다 뒤에 적은 보통 script 가 먼저 돌아요.',
    tips: ['모듈 안에서 만든 함수는 콘솔에서 이름으로 부를 수 없어요. 살펴볼 때만 window.load = load 처럼 붙여 둬요.', '옛 라이브러리를 모듈로 부르면 전역 변수를 못 만들어 멈추기도 해요. 그런 파일은 보통 script 로 둬요.'],
    code: `<p id="log">먼저 돈 것:</p>
<script type="module">
  const city = '제주';
  document.querySelector('#log').append(\` 모듈(\${city})\`);
</script>
<script>
  const city = '서울';
  document.querySelector('#log').append(\` 보통 script(\${city})\`);
</script>`,
    view: `<p>적은 차례: <mark style="background: #ffd65a">모듈</mark>, 보통 script</p>
<p>도는 차례: 보통 script, <mark style="background: #ffd65a">모듈</mark></p>`,
    vs: {
      of: ['script', 'type="module"'],
      rows: [
        ['import, export', '쓸 수 없어요. import() 만 돼요', '쓸 수 있어요'],
        ['맨 바깥 변수', '모든 script 가 같이 써요', '그 모듈 안에서만 보여요'],
        ['도는 때', '만나자마자', 'HTML 을 다 읽은 뒤'],
        ['맨 바깥 await', '쓸 수 없어요', '쓸 수 있어요'],
        ['같은 파일 두 번', '두 번 돌아요', '한 번만 돌아요'],
        ['다른 출처 파일', '그냥 받아요', 'CORS 허락이 있어야 해요'],
      ],
    },
    see: ['script', 'js:module-script', 'js:import', 'js:strict-mode', 'vs-defer-async', 'attr-nomodule'],
    kw: '모듈 스크립트 차이 import 안됨 외부 파일 나누기 전역 변수 cors file',
  },
] satisfies HtmlEntry[]

// 함수 넷째 묶음: 들어가는 만큼 칸 만들기, 조건으로 고르기, 무작위, 속성 값 읽기, 나머지
import type { CssEntry } from '../../types'

// 도시 둘만 든 그리드 (.box 가 그리드 상자). 넷이 들어갈 자리라서 남는 칸을 어떻게 하는지 보여요
const TWO = '<div class="box"><div>서울</div><div>제주</div></div>'
const TWO_CSS = '.box { width: 250px; gap: 4px; padding: 4px; background: #eef0ff; outline: 1px dashed #9aa5e8; }\n.box > div { padding: 14px 0; background: #3451c6; color: #fff; border-radius: 6px; }'

export default [
  {
    id: 'grid-auto-fill', name: 'repeat(auto-fill, …)', ko: '빈 칸도 남기며 채우기', cat: 'fn', lv: 2, kind: 'fn',
    easy: '한 줄에 들어가는 만큼 칸을 만들고, 넣을 것이 모자라면 빈 칸을 그대로 남겨요. 카드가 몇 장이든 너비가 같아야 할 때 써요.',
    pro: '칸 수는 상자의 너비를 칸의 가장 작은 크기와 간격으로 나눠서 정해요. minmax(160px, 220px) 처럼 가장 큰 크기도 정해져 있으면 큰 쪽으로 나눠요. 그래서 minmax(160px, 1fr) 처럼 크기가 정해진 값이 하나는 있어야 하고, repeat(auto-fill, 1fr) 은 틀린 값이에요. 남는 너비는 빈 칸까지 똑같이 나눠 가져요. 한 줄에 auto-fill 이나 auto-fit 은 한 번만 쓸 수 있고, 앞뒤에 200px 같은 고정 칸은 더 적을 수 있어요.',
    tips: ['좁은 화면에서 칸이 넘치면 minmax(min(100%, 240px), 1fr) 로 적어요. 240px 보다 좁은 자리에서는 꽉 찬 한 칸이 돼요.', '다섯 칸보다 많아지지 않게 하려면 간격이 없을 때 minmax(max(160px, 20%), 1fr) 로 적어요.', '목록이 위아래로 여럿이면 auto-fill 이 좋아요. 장 수가 달라도 칸의 줄이 맞아요.'],
    demo: { html: TWO, css: TWO_CSS, base: 'display: grid', prop: 'grid-template-columns', vals: [['repeat(auto-fill, minmax(56px, 1fr))', '네 칸을 만들고 두 칸은 비워 둬요'], ['repeat(auto-fit, minmax(56px, 1fr))', '견주기: 빈 칸을 접고 둘이 나눠 가져요'], ['repeat(auto-fill, 56px)', '늘어나지 않는 56픽셀 칸'], ['60px repeat(auto-fill, minmax(80px, 1fr))', '첫 칸은 고정, 나머지만 들어가는 만큼']] },
    see: ['grid-auto-fit', 'fn-repeat', 'fn-minmax', 'grid-template-columns', 'idea-card-grid', 'mq-breakpoints'],
    kw: '반응형 그리드 자동 칸 수 미디어쿼리 없이 카드 목록 갤러리 열 개수 자동 오토필 autofill auto-fit 차이',
    mdn: 'Web/CSS/repeat',
  },
  {
    id: 'grid-auto-fit', name: 'repeat(auto-fit, …)', ko: '남는 자리까지 늘리기', cat: 'fn', lv: 2, kind: 'fn',
    easy: '한 줄에 들어가는 만큼 칸을 만들되, 남은 빈 칸은 접어서 있는 것들이 줄을 꽉 채우게 해요. 안내 칸 두세 개를 화면 너비에 맞출 때 좋아요.',
    pro: '칸을 만드는 셈은 auto-fill 과 같고, 다 놓은 뒤에 비어 있는 칸만 너비 0 으로 접어요. 접힌 칸의 간격도 함께 사라져요. 그래서 내용이 한 줄을 넘칠 만큼 많으면 둘은 똑같아 보이고, 한 줄도 못 채울 때만 달라요. 칸의 가장 큰 크기가 1fr 이 아니라 200px 처럼 정해져 있으면, 접고 나서도 늘어나지 않고 남은 자리가 생겨요.',
    tips: ['한 장만 남으면 그 한 장이 화면 끝까지 늘어나요. 검색 결과처럼 수가 바뀌는 목록에는 auto-fill 이 나아요.', '몇 장만 있을 때 가운데로 모으려면 minmax(160px, 220px) 로 끝을 정하고 justify-content: center 를 줘요.'],
    demo: { html: TWO, css: TWO_CSS, base: 'display: grid', prop: 'grid-template-columns', vals: [['repeat(auto-fit, minmax(56px, 1fr))', '빈 칸을 접고 둘이 줄을 꽉 채워요'], ['repeat(auto-fill, minmax(56px, 1fr))', '견주기: 빈 칸 둘을 남겨요'], ['repeat(auto-fit, minmax(56px, 80px))', '80픽셀까지만 늘어나요'], ['repeat(auto-fit, minmax(160px, 1fr))', '둘이 나란히 못 들어가서 위아래로']] },
    see: ['grid-auto-fill', 'fn-repeat', 'fn-minmax', 'justify-center', 'grid-template-columns', 'idea-card-grid'],
    kw: '그리드 꽉 채우기 빈 칸 없애기 늘리기 반응형 자동 오토핏 autofit auto-fill 차이 카드 두 개 넓게',
    mdn: 'Web/CSS/repeat',
  },
  {
    id: 'fn-calc-size', name: 'calc-size()', ko: '내용 크기로 셈하기', cat: 'fn', lv: 3, kind: 'fn',
    easy: 'auto 나 max-content 처럼 내용이 정하는 크기를 식에 넣어 셈해요. 글 길이에 따라 정해진 너비에 조금 더하거나, 60px 단위로 맞출 수 있어요.',
    pro: '첫째 값은 바탕이 될 크기, 둘째 값은 식이에요. 식 안의 size 가 바탕 크기예요. calc(auto + 20px) 은 틀린 값이지만 calc-size(auto, size + 20px) 은 돼요. 높이를 0 에서 calc-size(auto, size) 까지 transition 으로 이어서, 접었다 펴는 움직임도 만들 수 있어요. 지금은 크롬과 엣지(129부터)에서만 돼요.',
    tips: ['접었다 펴는 움직임만 필요하면 :root 에 interpolate-size: allow-keywords 를 주고 auto 를 그대로 쓰는 편이 간단해요.', '모르는 브라우저는 그 선언을 버려요. 바로 위에 width: max-content 를 적어 두면 그 값이 남아요.'],
    code: `.step {
  width: max-content;
  width: calc-size(max-content, round(up, size, 60px));
  margin-bottom: 6px;
  background: #ffd65a;
}

@supports (width: calc-size(auto, size)) {
  .no { display: none; }
}

@supports not (width: calc-size(auto, size)) {
  .yes { display: none; }
}`,
    html: `<div class="step">비</div>
<div class="step">구름 많음</div>
<div class="step">맑다가 오후부터 흐려져요</div>
<p class="yes">글 길이가 달라도 너비가 60px 단위로 맞아요.</p>
<p class="no">calc-size() 를 몰라서 너비가 제각각이에요.</p>`,
    see: ['interpolate-size', 'fn-calc', 'val-min-content', 'fn-round', 'transition', 'details-content'],
    kw: 'height auto 애니메이션 높이 자동 펼치기 아코디언 auto 계산 칼크사이즈 max-content 더하기 내용에 맞춘 너비',
    mdn: 'Web/CSS/calc-size',
  },
  {
    id: 'fn-var-fallback', name: 'var(--색, 대신할 값)', ko: '변수가 없을 때의 값', cat: 'fn', lv: 2, kind: 'fn',
    easy: '변수가 정해져 있지 않을 때 대신 쓸 값을 쉼표 뒤에 적어요. 부품에 기본 색을 주고, 필요한 곳에서만 변수로 바꾸게 할 때 써요.',
    pro: '첫 쉼표 뒤가 모두 대신할 값이라서 var(--font, Arial, sans-serif) 처럼 쉼표가 든 값도 돼요. var(--a, var(--b, #3451c6)) 처럼 겹치면 앞에서부터 있는 것을 써요. 변수는 있는데 그 자리에 안 맞는 값이면(색 자리에 20px) 대신할 값을 쓰지 않고, 물려받은 값이나 초깃값이 나와요. --btn: initial 로 적으면 변수가 없는 것과 같아져서 대신할 값이 다시 나와요.',
    tips: ['대신할 값은 그 자리에서만 써요. 다른 줄의 var(--btn) 에도 필요하면 거기에 또 적어요.', 'var( ) 를 모르는 옛 브라우저를 챙기는 값이 아니에요. 그런 브라우저는 선언을 통째로 버려요.', '같은 기본값을 여러 번 적게 되면, 부품의 맨 바깥에서 변수 하나에 담아 두고 써요.'],
    code: `.btn {
  background: var(--btn, #3451c6);
  color: #fff;
  padding: 10px 16px;
  border: 0;
  border-radius: 8px;
}

.warm { --btn: #b3400a; }
.green { --btn: #4f7a5a; }`,
    html: `<button class="btn">--btn 이 없어요</button>
<button class="btn warm">--btn: #b3400a</button>
<button class="btn green">--btn: #4f7a5a</button>`,
    see: ['fn-var', 'idea-custom-property', 'at-property', 'fn-if', 'at-supports-not', 'idea-inheritance'],
    kw: '기본값 폴백 fallback 대체값 변수 없으면 디폴트 default CSS 변수 안먹힘 부품 테마 색 바꾸기 custom property',
    mdn: 'Web/CSS/var',
  },
  {
    id: 'fn-if', name: 'if()', ko: '조건으로 값 고르기', cat: 'fn', lv: 3, kind: 'fn',
    easy: '조건에 따라 값 하나를 골라 줘요. 비 오는 날이면 파랑, 아니면 노랑처럼 속성 한 줄 안에서 값을 나눌 수 있어요.',
    pro: '조건: 값 의 짝을 쌍반점(;)으로 늘어놓으면 앞에서부터 보고 처음 맞는 값을 써요. 조건에는 변수 값을 묻는 style( ), 화면을 묻는 media( ), 지원을 묻는 supports( ) 를 써요. style( ) 은 부모가 아니라 그 요소의 변수를 봐요. 맞는 조건도 else 도 없으면 위에 적어 둔 값으로 돌아가지 않고, 물려받은 값이나 초깃값이 나와요. 크롬 137부터 되고, 사파리는 27.3(2026년 12월)부터 돼요. 파이어폭스는 아직 몰라요.',
    tips: ['if 와 여는 괄호 사이를 띄우면 틀린 값이 돼요.', '여러 속성을 한꺼번에 바꿀 때는 속성마다 if( ) 를 쓰기보다 @container style( ) 이나 class 로 나눠요.', '모르는 브라우저는 그 선언을 버리니, 바로 위에 보통 값을 한 줄 적어 둬요. 안에 var( ) 가 있으면 버리지 않으니 그때는 @supports 로 나눠요.'],
    code: `.card {
  background: #eef0ff;
  background: if(
    style(--weather: rain): #a9b9ff;
    style(--weather: snow): #ffffff;
    else: #ffd65a
  );
  margin-bottom: 6px;
  padding: 10px 12px;
  border: 1px solid #9aa5e8;
}

.rain { --weather: rain; }
.snow { --weather: snow; }`,
    html: `<div class="card rain">부산, 비</div>
<div class="card snow">강릉, 눈</div>
<div class="card">제주, 맑음</div>
세 칸의 색이 같으면 아직 if() 를 모르는 브라우저예요.`,
    see: ['at-container-style', 'idea-custom-property', 'fn-var-fallback', 'at-function', 'fn-light-dark', 'at-supports'],
    kw: 'css 조건문 if문 else 삼항 변수에 따라 값 바꾸기 조건부 스타일 media supports style 쿼리',
    mdn: 'Web/CSS/if',
  },
  {
    id: 'fn-progress', name: 'progress()', ko: '둘 사이의 어디쯤', cat: 'fn', lv: 3, kind: 'fn',
    easy: '값이 시작과 끝 사이의 어디쯤인지를 0 에서 1 사이의 숫자로 알려 줘요. 0도에서 20도 사이의 15도는 0.75 예요. 길이나 투명도에 곱해서 써요.',
    pro: 'progress(지금, 시작, 끝) 은 (지금 - 시작) / (끝 - 시작) 과 같고, 0 보다 작거나 1 보다 크면 0 과 1 에서 멈춰요. 세 값의 단위는 종류가 같아야 하고 결과에는 단위가 없어요. progress(100vw, 400px, 1200px) 에 1rem 을 곱해 더하면, 화면이 400px 에서 1200px 로 넓어지는 동안 글자가 1rem 만큼 부드럽게 커져요.',
    tips: ['결과는 숫자예요. 길이 자리에 쓰려면 calc(progress(…) * 100px) 처럼 단위를 곱해요.', '글자 크기를 화면에만 맞추면 확대해도 잘 안 커져요. 바탕을 1rem 으로 두고 거기에 더해요.'],
    demo: {
      html: '<div class="wrap"><div class="box">기온</div></div>',
      css: '.wrap { width: 240px; background: #eef0ff; outline: 1px dashed #9aa5e8; text-align: left; }\n.box { overflow: hidden; padding: 18px 0; background: #ffd65a; text-indent: 10px; white-space: nowrap; }',
      prop: 'width', vals: [['calc(progress(15, 0, 20) * 100%)', '0도에서 20도 사이의 15도. 75%'], ['calc(progress(5, 0, 20) * 100%)', '5도는 25%'], ['calc(progress(30, 0, 20) * 100%)', '끝을 넘으면 100% 에서 멈춰요'], ['calc(progress(100vw, 320px, 1920px) * 100%)', '지금 화면의 너비는 320px 과 1920px 사이의 어디쯤']],
    },
    since: 2026,
    see: ['fn-calc', 'fn-clamp', 'fn-round', 'idea-fluid-type', 'unit-vw', 'fn-scroll-view'],
    kw: '비율 구하기 퍼센트로 바꾸기 화면 폭에 따라 글자 크기 부드럽게 유동 타이포 보간 정규화 진행률',
    mdn: 'Web/CSS/progress',
  },
  {
    id: 'fn-random', name: 'random()', ko: '저마다 다른 값', cat: 'fn', lv: 3, kind: 'fn',
    easy: '두 값 사이에서 아무 값이나 골라요. 별이나 눈송이처럼 여러 개를 흩뿌릴 때, JS 없이도 하나하나 다른 자리와 크기를 줄 수 있어요.',
    pro: '요소마다, 속성마다 따로 골라요. 맨 앞에 --dot 같은 이름을 적으면 그 이름을 쓴 곳이 모두 같은 값을 나눠 써요. element-scoped 를 적으면 한 요소 안에서만 같은 값을 써서, 너비와 높이를 똑같이 무작위로 줄 수 있어요. 맨 끝에 값을 하나 더 적으면 간격이라 random(0px, 90px, 30px) 은 0, 30, 60, 90 가운데 하나예요. 고른 값은 페이지를 다시 열 때까지 그대로예요.',
    tips: ['크롬 156, 사파리 26.2, 파이어폭스 161 부터 돼요. 아직 새것이라 모르는 브라우저에서도 보기 괜찮은지 봐요.', '추첨이나 문제 섞기처럼 결과가 중요한 일에는 쓰지 않아요. 고른 값을 JS 로 정해야 기록하고 확인할 수 있어요.'],
    demo: {
      html: `<div class="sky">${'<i class="box"></i>'.repeat(18)}</div>`,
      css: '.sky { position: relative; width: 250px; height: 130px; background: #16205e; border-radius: 8px; }\n.box { width: 8px; height: 8px; background: #ffd65a; border-radius: 50%; }',
      base: 'position: absolute; top: random(2%, 92%)', prop: 'left', vals: [['random(2%, 96%)', '별마다 다른 자리'], ['random(10%, 90%, 20%)', '20% 간격의 자리 가운데 하나'], ['random(--line, 2%, 96%)', '이름을 붙이면 모두 같은 값'], ['50%', '견주기: 모두 가운데']],
    },
    since: 2026,
    see: ['fn-sibling-index', 'fn-calc', 'animation-delay', 'fn-round', 'js:math-random', 'at-supports-not', 'fn-random-item'],
    kw: '랜덤 무작위 난수 흩뿌리기 별 눈 파티클 제각각 아무 값 크기 다르게 css random',
    mdn: 'Web/CSS/Reference/Values/random',
  },
  {
    id: 'fn-attr-type', name: 'attr(data-w type(…))', ko: '속성 값을 숫자로 읽기', cat: 'fn', lv: 3, since: 2026, kind: 'fn',
    easy: 'HTML 속성에 적은 값을 글자가 아니라 숫자나 길이, 색으로 읽어 와요. data-temp="18" 을 그대로 막대의 길이로 바꿀 수 있어요.',
    pro: 'attr(이름 type(<number>), 대신할 값) 꼴로 적어요. < > 안에는 number, length, color, percentage 같은 종류를 적고, 종류 대신 px 을 적으면 숫자에 px 을 붙인 길이가 돼요. 속성이 없거나 종류에 맞지 않으면 쉼표 뒤의 값을 써요. 이렇게 읽은 값으로는 url( ) 을 만들 수 없어요. 크롬 133, 파이어폭스 155 부터 되고, 사파리는 27.3(2026년 12월)부터 돼요.',
    tips: ['모르는 브라우저를 챙기려면 같은 값을 변수로도 적어요. style="--temp: 18" 과 var(--temp) 는 어디서나 돼요.', '막대의 길이만으로는 값을 읽을 수 없어요. 숫자를 글로도 적어 둬요.'],
    demo: {
      html: '<div class="box" data-temp="12">서울 12도</div><div class="box" data-temp="18">부산 18도</div><div class="box" data-temp="23">제주 23도</div>',
      css: '.box { margin: 4px 0; padding: 7px 0; background: #ffd65a; text-align: left; text-indent: 8px; white-space: nowrap; }',
      prop: 'width', vals: [['calc(attr(data-temp type(<number>)) * 10px)', '1도를 10픽셀로 쳐서 막대로'], ['attr(data-temp %)', '숫자에 % 를 붙여서'], ['attr(data-wind type(<length>), 80px)', '없는 속성이라 대신할 값 80픽셀'], ['200px', '견주기: 모두 같은 길이']],
    },
    see: ['fn-attr', 'html:attr-data', 'fn-var-fallback', 'at-property', 'fn-calc', 'js:dataset'],
    kw: 'data 속성으로 너비 막대그래프 차트 html 값 css 로 숫자 길이 색 attr width 안먹힘 타입 지정',
    mdn: 'Web/CSS/attr',
  },
  {
    id: 'fn-mod', name: 'mod() · rem()', ko: '나눈 나머지', cat: 'fn', lv: 3, kind: 'fn',
    easy: '나누고 남은 나머지를 구해요. mod(7, 3) 은 1 이에요. 셋마다 처음으로 돌아가는 자리나 색을 만들 때 써요.',
    pro: '둘은 음수에서만 달라요. mod( ) 는 나누는 값의 부호를, rem( ) 은 나뉘는 값의 부호를 따라서 mod(-18px, 5px) 은 2px 이고 rem(-18px, 5px) 은 -3px 이에요. JS 의 % 는 rem( ) 과 같아요. 두 값은 단위의 종류가 같아야 하고, 나머지도 그 단위예요.',
    tips: ['글자 크기의 단위 rem 과 이름이 같아요. 뒤에 괄호가 있으면 함수예요.', '값을 간격에 맞추려면 나머지를 빼기보다 round( ) 가 간단해요.', '각도를 한 바퀴 안으로 줄일 때도 써요. mod(450deg, 360deg) 은 90deg 예요.'],
    demo: {
      html: '<div class="wrap"><i class="box">0</i><i class="box">1</i><i class="box">2</i><i class="box">3</i><i class="box">4</i><i class="box">5</i></div>',
      css: `.wrap { width: 240px; }\n.box { display: block; width: 50px; background: #3451c6; color: #fff; font-style: normal; line-height: 22px; }\n${[0, 1, 2, 3, 4, 5].map((n) => `.box:nth-child(${n + 1}) { --n: ${n}; }`).join('\n')}`,
      prop: 'margin-left', vals: [['calc(mod(var(--n), 3) * 60px)', '--n 은 칸에 적힌 번호예요. 셋마다 처음 자리로 돌아가요'], ['calc(mod(var(--n), 2) * 60px)', '둘씩 번갈아서'], ['calc(var(--n) * 38px)', '견주기: 나머지를 안 구하면 끝없이 밀려요']],
    },
    since: 2024,
    see: ['fn-round', 'fn-calc', 'fn-sibling-index', 'nth-child', 'unit-rem', 'js:op-arithmetic'],
    kw: '나머지 연산 모듈로 짝수 홀수 번갈아 반복 되풀이 자리 % 나누기 지그재그 remainder',
    mdn: 'Web/CSS/mod',
  },
] satisfies CssEntry[]

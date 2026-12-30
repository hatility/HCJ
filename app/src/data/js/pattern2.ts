// JS 항목: 짜는 법 둘째 (상태와 화면, 버그 잡기, 오류 다루기, 화면을 나누고 그리는 생각, JS 가 걸어온 길)
import type { JsEntry } from '../../types'

export default [
  {
    id: 'idea-state-view', name: '상태와 화면', ko: '값을 보고 그린 화면', cat: 'pattern', lv: 2, kind: 'idea',
    easy: '화면에 보일 것을 변수 하나에 모아 두고, 화면은 늘 그 변수만 보고 그려요. 그 변수를 상태라고 불러요. 값을 바꾸고 다시 그리면 화면의 글자끼리 어긋날 일이 없어요.',
    pro: '화면은 상태를 넣으면 나오는 결과로 봐요. 단추를 누르면 상태만 바꾸고, 그리는 일은 함수 하나가 맡아요. 화면에 적힌 글자를 도로 읽어 셈하면 글자 꼴을 바꾼 날 셈이 깨져요. 합계나 남은 개수처럼 셈해서 나오는 것은 담아 두지 말고 그릴 때마다 셈해요. 다시 그리는 일이 느려지면 그때 바뀐 곳만 고치는 쪽으로 옮겨요. React 와 Vue 도 이 생각 위에 서 있어요.',
    tips: ['글을 적는 입력 칸까지 통째로 다시 그리면 적던 글과 커서가 사라져요. 입력 칸은 두고 그 둘레만 다시 그려요.', '같은 뜻의 값을 두 곳에 두지 않아요. 챙긴 개수와 남은 개수를 따로 담으면 언젠가 한쪽만 바뀌어요.', '새로 고쳐도 남아야 하는 상태는 localStorage 나 주소에 적어 두고, 처음 그릴 때 읽어 와요.'],
    code: `const state = { items: ['우산', '지도'], packed: ['지도'] };

function view({ items, packed }) {
  const mark = (item) => (packed.includes(item) ? '✓ ' : '· ') + item;
  return [...items.map(mark), \`남은 것 \${items.length - packed.length}개\`];
}

console.log(view(state));

// 누른 일은 새 상태를 만드는 데서 끝나고, 그리기는 view 가 맡아요
const pack = (now, item) => ({ ...now, packed: [...now.packed, item] });
console.log(view(pack(state, '우산')));`,
    see: ['idea-framework', 'idea-virtual-dom', 'idea-signal', 'idea-immutability', 'idea-declarative', 'local-storage', 'idea-optimistic-update'],
    kw: '상태 관리 state 스테이트 렌더링 render 화면 다시 그리기 값 바뀌면 화면 바꾸기 화면이 안 바뀜 단방향 데이터 흐름',
  },
  {
    id: 'idea-code-style', name: '코드 모양 맞추기', ko: '들여쓰기와 따옴표 약속', cat: 'pattern', lv: 2, kind: 'idea',
    easy: '들여쓰기, 따옴표, 세미콜론, 줄 길이를 한 가지로 맞추는 약속이에요. 코드가 하는 일은 그대로고 읽기만 쉬워져요. 어느 쪽이 맞는지보다 하나로 정해 두는 것이 중요해요.',
    pro: '손으로 맞추지 않고 포매터라는 도구에 맡겨요. JS 에서는 Prettier 를 많이 써요. 저장할 때마다 돌게 해 두면 모양을 두고 다툴 일이 없고, 바뀐 줄을 견줄 때 정말 고친 곳만 보여요. 모양만 고치는 줄 알았는데 뜻이 바뀌는 곳도 있어요. JSON 은 큰따옴표만 되고, return 바로 뒤에서 줄을 바꾸면 undefined 가 나와요. 도구를 처음 들일 때는 모양만 바꾼 커밋을 따로 남겨요.',
    tips: ['남의 파일을 고칠 때는 그 파일의 모양을 따라요. 내 취향으로 통째로 바꾸면 무엇을 고쳤는지 안 보여요.', '탭과 빈칸을 섞으면 편집기마다 줄이 어긋나 보여요. .editorconfig 파일에 적어 두면 편집기가 맞춰 줘요. VS Code 에는 확장을 깔아야 해요.', '포매터는 모양만 맞추고, 실수는 린터가 찾아요. 둘은 함께 써요.'],
    code: `const messy = 'const city="제주";let temp=18';

function format(line) {
  return line
    .replaceAll('"', "'")
    .replace(/\\s*=\\s*/g, ' = ')
    .split(';')
    .map((part) => \`\${part.trim()};\`);
}

console.log(format(messy));

const changed = (before, after) =>
  after.filter((line) => !before.includes(line)).length;

// 마지막 줄에도 쉼표를 찍어 두면, 한 줄을 더할 때 앞줄은 안 바뀌어요
console.log('쉼표 없이', changed(["'우산'"], ["'우산',", "'지도'"]));
console.log('쉼표까지', changed(["'우산',"], ["'우산',", "'지도',"]));`,
    see: ['comment', 'naming', 'semicolon', 'idea-linter', 'idea-git', 'html:idea-indent'],
    kw: '코드 스타일 코딩 컨벤션 convention 포매터 formatter 프리티어 Prettier 자동 정렬 들여쓰기 맞추기 따옴표 통일 줄 맞춤',
    mdn: 'MDN/Writing_guidelines/Code_style_guide/JavaScript',
  },
  {
    id: 'idea-good-comment', name: '좋은 주석', ko: '까닭을 적은 메모', cat: 'pattern', lv: 2, kind: 'idea',
    easy: '코드만 읽어서는 알 수 없는 까닭을 적은 주석이 좋은 주석이에요. 코드를 말로 되풀이한 주석은 지워도 잃는 것이 없어요.',
    pro: '적어 둘 만한 까닭은 이런 것이에요. 이 수를 고른 이유, 일부러 이상하게 짠 이유, 해 봤다가 버린 방법, 바꾸면 안 되는 차례, 참고한 문서의 주소예요. 주석은 돌려 볼 수 없어서 틀려도 아무도 알려 주지 않아요. 코드만 고치고 주석을 두면 거짓말이 돼요. 설명이 길어지면 주석보다 이름부터 고쳐 봐요. 함수를 쓰는 법은 /** */ 로 적어 두면 편집기가 그 함수에 마우스를 올릴 때 보여 줘요.',
    tips: ['코드 한 덩어리를 설명하는 주석이 붙었다면, 그 말을 이름으로 삼아 함수로 떼어 봐요.', 'TODO 만 적지 말고 무엇이 되면 지워도 되는지까지 적어요. 그래야 나중에 지울 수 있어요.', '안 쓰게 된 코드는 주석으로 남기지 말고 지워요. 필요하면 Git 기록에서 다시 찾아요.'],
    code: `const line = 'const pay = price * 0.9;';
const comments = ['price 에 0.9 를 곱해요', '청소년은 10% 깎아요'];

// 코드에 이미 있는 낱말뿐이면 되풀이한 주석이에요
function judge(text) {
  const words = text.match(/[\\w.]+/g);
  const repeats = words.every((word) => line.includes(word));
  return repeats ? '지워요' : '남겨요';
}

console.log(comments.map(judge));

// 매표소가 10원 단위로만 받아서 끝자리를 버려요
function teenPrice(price) {
  return Math.floor((price * 0.9) / 10) * 10;
}

console.log(teenPrice(59850));`,
    see: ['comment', 'naming', 'idea-code-style', 'idea-early-return', 'idea-git'],
    kw: '주석 다는 법 주석 쓰는 법 코멘트 comment TODO JSDoc 설명 적기 코드 설명 깨끗한 코드 클린 코드',
  },
  {
    id: 'idea-debugging', name: '버그 잡는 차례', ko: '반씩 좁혀 찾기', cat: 'pattern', lv: 2, kind: 'idea',
    easy: '버그를 짐작으로 고치지 않고, 어디서부터 틀렸는지 좁혀 가는 방법이에요. 늘 똑같이 나게 만들고, 가운데 값을 찍어 보고, 틀린 쪽 절반만 다시 봐요.',
    pro: '먼저 언제 해도 버그가 나는 가장 짧은 방법을 찾아요. 그다음 가운데쯤의 값을 찍어요. 맞으면 그 뒤, 틀리면 그 앞에 까닭이 있어요. 이렇게 반씩 줄이면 천 줄도 열 번쯤이면 찾아요. 까닭을 한 문장으로 말할 수 있을 때 한 곳만 고치고, 처음 방법을 다시 해 봐요. 어제는 됐는데 오늘 안 된다면 git bisect 가 커밋을 반씩 좁혀 줘요. 고친 뒤에는 같은 버그를 잡아 줄 테스트를 하나 남겨요.',
    tips: ['한 번에 하나만 바꿔요. 세 군데를 함께 고치면 무엇 때문에 나았는지 몰라요.', '고쳤는데 그대로라면 그 파일이 정말 도는지부터 봐요. 저장을 안 했거나 브라우저가 옛 파일을 쓰고 있을 때가 많아요.', '나와야 할 값과 정말 나온 값을 나란히 적어 봐요. 적다가 까닭이 보이기도 해요.'],
    code: `// 도시마다 기온을 하나씩 더해 간 값이에요
const sums = [18, 39, 55, 80, '8021', '802119'];

// 가운데가 멀쩡하면 뒤쪽, 이상하면 앞쪽만 다시 봐요
function wrongIndex(list) {
  let low = 0;
  let high = list.length - 1;
  while (low < high) {
    const middle = Math.floor((low + high) / 2);
    console.log(\`\${middle}번 칸\`, typeof list[middle]);
    if (typeof list[middle] === 'number') low = middle + 1;
    else high = middle;
  }
  return low;
}

console.log(wrongIndex(sums));
console.log(80 + '21', 80 + Number('21'));`,
    see: ['idea-breakpoint', 'idea-read-error', 'idea-devtools', 'console-log', 'idea-unit-test', 'idea-git'],
    kw: '디버깅 debugging 디버그 버그 찾기 원인 찾기 왜 안 되지 이분 탐색 git bisect 값 찍어 보기 고치는 순서',
    mdn: 'Learn_web_development/Core/Scripting/Debugging_JavaScript',
  },
  {
    id: 'idea-breakpoint', name: '중단점의 종류', ko: '때를 골라 멈추기', cat: 'pattern', lv: 2, kind: 'idea',
    easy: '중단점은 개발자 도구에서 코드를 멈추는 자리예요. 늘 멈추게 할 수도 있고, 값이 이상할 때나 요소가 바뀌는 순간처럼 보고 싶은 때만 골라 멈출 수도 있어요.',
    pro: '백 번 도는 반복문에서는 조건을 달아 이상한 값일 때만 멈춰요. 멈추지 않고 값만 찍는 로그 지점도 있어요. 누가 화면을 바꾸는지 모를 때는 요소 탭에서 그 요소에 걸어요. 글자나 속성, 자식이 바뀌는 순간 바꾼 줄에서 멈춰요. 단추를 누르면 도는 코드를 못 찾을 때는 click 이벤트에 걸어요. 멈춘 뒤에는 이어서 돌기(F8), 한 줄 가기(F10), 함수 안으로 들어가기(F11)로 움직여요. 이 키는 크롬과 파이어폭스 기준이에요.',
    tips: ['멈춘 동안 콘솔에 변수 이름을 치면 그 자리의 값이 나와요. 값을 바꾼 뒤 이어서 돌려 봐도 돼요.', '멈춰 있으면 화면이 굳고 단추도 안 눌려요. 고장이 아니라 이어서 돌기를 기다리는 중이에요.', '마우스를 떼면 사라지는 메뉴는 콘솔에 setTimeout(() => { debugger; }, 3000) 을 치고 3초 안에 띄워요.'],
    code: `const temps = [18, 21, 99, 25];
const strange = (temp) => temp > 50;

console.log(temps.findIndex(strange));

let total = 0;
for (const temp of temps) {
  // 개발자 도구를 열어 두면 99 를 만났을 때만 여기서 멈춰요
  if (strange(temp)) debugger;
  total += temp;
}
console.log('평균', total / temps.length);`,
    see: ['idea-devtools', 'debugger', 'idea-debugging', 'idea-call-stack', 'console-log', 'html:idea-devtools-elements'],
    kw: '브레이크포인트 breakpoint 조건부 중단점 로그포인트 logpoint DOM 중단점 이벤트 리스너 중단점 스텝 오버 step 멈춰 보기',
  },
  {
    id: 'idea-read-error', name: '오류 글 읽는 법', ko: '종류, 까닭, 자리 보기', cat: 'pattern', lv: 2, kind: 'idea',
    easy: '콘솔의 빨간 글은 세 가지를 알려 줘요. 오류의 종류, 난 까닭, 그리고 파일과 줄 번호예요. 이 세 가지만 골라 읽으면 어디부터 볼지 알 수 있어요.',
    pro: 'Uncaught 는 아무도 잡지 않은 오류라는 뜻이에요. trip.js:12:3 은 12줄의 세 번째 글자예요. 그 아래에는 여기까지 부른 함수들이 나오고, 위에 있을수록 나중에 불린 것이에요. 남의 라이브러리 파일은 건너뛰고 내가 쓴 첫 파일부터 봐요. 오류가 난 줄과 잘못 쓴 줄은 다를 수 있어요. 빈 값을 읽다가 났다면 그 값을 넣은 곳까지 거슬러 가요. 여러 개가 떴으면 맨 처음 것부터 고쳐요. 뒤의 것은 따라 난 것일 때가 많아요.',
    tips: ['이 사전의 찾는 칸에 오류 글을 통째로 붙여 넣어 봐요. 같은 오류의 까닭과 고친 코드가 나와요.', '같은 잘못이라도 까닭을 적은 글은 브라우저마다 달라요. 종류와 줄 번호는 거의 같으니 그것부터 봐요.', 'Failed to load resource 는 코드가 틀린 것이 아니라 파일을 못 받은 거예요. 파일 이름과 경로를 봐요.'],
    code: `const red = \`TypeError: pack is not a function
    at start (trip.js:12:3)\`;

function read(text) {
  const [, kind, why] = text.match(/^(\\w+): (.+)/);
  const [, file, line] = text.match(/\\((.+):(\\d+):\\d+\\)/);
  return { 종류: kind, 까닭: why, 자리: \`\${file} \${line}줄\` };
}

console.log(read(red));

const city = null;
try {
  console.log(city.name);
} catch (error) {
  console.log(error.name);
  console.log(error.message);
}`,
    see: ['error-types', 'error-stack', 'idea-debugging', 'idea-source-map', 'msg-read-null', 'msg-not-function'],
    kw: '에러 메시지 읽기 오류 메시지 해석 콘솔 빨간 글씨 Uncaught TypeError 스택 트레이스 stack trace 줄 번호 무슨 뜻',
    mdn: 'Learn_web_development/Core/Scripting/What_went_wrong',
  },
  {
    id: 'idea-error-handling', name: '오류 다루기', ko: '잡을 곳과 넘길 곳', cat: 'pattern', lv: 2, kind: 'idea',
    easy: '오류를 어디서 잡을지 정하는 일이에요. 잡아서 할 일이 있는 곳에서만 잡고, 없으면 그대로 위로 넘겨요. 잡아 놓고 아무것도 안 하면 고장이 숨어 버려요.',
    pro: '잡아서 할 일은 네 가지쯤이에요. 다시 해 보기, 대신할 값 쓰기, 까닭을 붙여 다시 던지기, 사용자에게 알리기예요. 안쪽 함수는 던지기만 하고, 화면을 맡은 바깥쪽이 잡아서 알맞은 말로 바꿔요. 잘못 적은 입력처럼 흔히 있는 일은 던지지 않고 값으로 돌려줘도 돼요. 반대로 코드를 잘못 짜서 난 오류는 감추지 말고 콘솔에 드러나게 둬요. 놓친 것은 맨 바깥의 error 와 unhandledrejection 이벤트에서 모아요.',
    tips: ['try 안에는 실패할 수 있는 줄만 둬요. 통째로 감싸면 엉뚱한 오류까지 같은 말로 덮여요.', 'catch 에서 콘솔에 찍기만 하면 그 뒤의 코드는 잘된 줄 알고 이어서 돌아요. 멈추거나 대신할 값을 줘요.', '서버가 준 오류 글을 그대로 보여 주지 않아요. 사용자에게는 무엇을 하면 되는지를 적어요.'],
    code: `function readTemp(text) {
  const temp = Number(text);
  if (Number.isNaN(temp)) throw new RangeError(\`숫자가 아님: \${text}\`);
  return temp;
}

const average = (texts) =>
  texts.map(readTemp).reduce((a, b) => a + b) / texts.length;

// 화면에 알릴 수 있는 여기서만 잡고, 모르는 오류는 다시 던져요
function show(texts) {
  try {
    return \`평균 \${average(texts)}도\`;
  } catch (error) {
    if (!(error instanceof RangeError)) throw error;
    return '기온을 숫자로 적어 주세요';
  }
}

const typed = ['18', '맑음'];
console.log(show(typed));
console.log(show(['18', '22']));`,
    see: ['try-catch', 'throw', 'custom-error', 'error-cause', 'global-error', 'event-unhandledrejection'],
    kw: '에러 핸들링 error handling 예외 처리 try catch 어디에 오류 잡기 오류 무시 다시 던지기 사용자에게 오류 알리기',
    mdn: 'Web/JavaScript/Guide/Control_flow_and_error_handling',
  },
  {
    id: 'idea-null-safety', name: '없을지도 모르는 값', ko: '받는 자리에서 채우기', cat: 'pattern', lv: 2, kind: 'idea',
    easy: '값이 비어 있을 수 있는 자리를 미리 챙기는 버릇이에요. 값을 받은 바로 그 자리에서 빈 곳을 채워 두면, 뒤의 코드는 걱정 없이 쓸 수 있어요.',
    pro: '못 찾았을 때 querySelector 와 localStorage.getItem 은 null 을, find 와 Map 의 get 은 undefined 를 줘요. 받은 자리에서 셋 중 하나를 골라요. ?? 로 채우거나, 바로 돌려보내거나, 꼭 있어야 하는 값이면 오류를 던져요. ?. 을 여기저기 붙이면 오류는 안 나지만 어디서부터 비었는지 찾기 어려워요. 타입스크립트에서 strict 를 켜면 비어 있을 수 있는 값을 그냥 쓴 줄을 미리 짚어 줘요.',
    tips: ['|| 는 0 과 빈 문자열도 없는 값으로 쳐요. 정말 없을 때만 채우려면 ?? 를 써요.', '요소를 못 찾아 null 이 나왔다면 ?. 부터 붙이지 말고 선택자의 철자와 스크립트의 자리를 봐요.', '목록은 빈 배열로 채워 두면 map 과 for 가 그냥 지나가요. 비었을 때 보일 말도 함께 정해요.'],
    code: `const answer = { city: '제주', temp: 0, sky: null };

// 서버에서 받은 바로 그 자리에서 빈 곳을 채워요
function fill({ city, temp, sky, items }) {
  return {
    city,
    temp: temp ?? '모름',
    sky: sky ?? '모름',
    items: items ?? [],
  };
}

console.log(fill(answer));

const trip = fill(answer);
console.log('챙길 것', trip.items.length, '하늘', trip.sky);
console.log(answer.temp || '모름', answer.temp ?? '모름');`,
    see: ['op-nullish', 'op-optional-chaining', 'vs-null-undefined', 'vs-nullish-or', 'idea-early-return', 'msg-read-null'],
    kw: 'null 처리 널 체크 null check undefined 처리 빈 값 처리 기본값 채우기 cannot read properties of null 널 안전 strictNullChecks',
  },
  {
    id: 'idea-race-condition', name: '경쟁 상태', ko: '늦게 온 옛 답', cat: 'pattern', lv: 3, kind: 'idea',
    easy: '먼저 보낸 요청의 답이 나중에 와서, 새 화면을 옛 답으로 덮는 버그예요. 보낸 차례대로 답이 온다고 믿으면 생겨요. 가끔만 나서 찾기 어려워요.',
    pro: '글자를 칠 때마다 서버에 묻는 검색 칸에서 자주 나요. 앞서 친 글자의 답이 더 늦게 오면 화면에는 옛 결과가 남아요. 요청마다 번호를 매겨 마지막 것이 아니면 버리거나, 새로 보내기 전에 AbortController 로 앞 요청을 끊어요. JS 는 한 번에 한 조각만 돌지만 await 에서 쉬는 사이에 다른 코드가 끼어들어요. 그래서 await 뒤에서는 앞에서 읽어 둔 값이 그대로라고 믿지 않아요.',
    tips: ['단추를 빠르게 두 번 누르는 것도 비슷한 버그를 만들어요. 보내는 동안 단추를 꺼 두면 막을 수 있어요.', '네트워크 탭에서 통신을 느리게 바꿔 두고 빠르게 눌러 봐요. 숨어 있던 것이 드러나요.', '잔액이나 남은 자리를 줄이는 일은 브라우저가 지킬 수 없어요. 서버의 데이터베이스가 한 번에 처리하게 해요.'],
    code: `const delay = { 제: 300, 제주: 100 };
const asked = ['제', '제주'];
const byArrival = (words) => words.toSorted((a, b) => delay[a] - delay[b]);
console.log(byArrival(asked));

const ask = (word) =>
  new Promise((done) => setTimeout(done, delay[word], \`\${word} 의 결과\`));

let last = 0;
let shown = '';

async function search(word, careful) {
  last += 1;
  const turn = last;
  const answer = await ask(word);
  // 기다리는 사이에 새로 찾았으면 이 답은 버려요
  if (careful && turn !== last) return;
  shown = answer;
}

async function type(careful) {
  await Promise.all(asked.map((word) => search(word, careful)));
  console.log(careful ? '번호를 보면' : '그냥 두면', shown);
}

type(false).then(() => type(true));`,
    see: ['abort-controller', 'promise-race', 'debounce', 'event-loop', 'idea-idempotent', 'web-locks'],
    kw: '레이스 컨디션 race condition 경합 순서 꼬임 응답 순서 뒤바뀜 검색 결과가 이전 것으로 비동기 버그 가끔 틀림 두 번 클릭',
  },
  {
    id: 'idea-idempotent', name: '멱등성', ko: '여러 번 해도 같은 결과', cat: 'pattern', lv: 3, kind: 'idea',
    easy: '같은 일을 한 번 하든 열 번 하든 결과가 같은 성질이에요. 불을 켜라는 말은 여러 번 해도 켜진 채지만, 스위치를 뒤집으라는 말은 할 때마다 달라져요. 앞의 것이 멱등해요.',
    pro: '요청을 보냈는데 답이 안 오면 서버에 닿았는지 알 수 없어요. 멱등한 요청이라면 마음 놓고 다시 보내면 돼요. HTTP 에서 GET, PUT, DELETE 는 멱등하게 만들기로 약속했고 POST 는 아니에요. 결제나 예약처럼 POST 로 보내는 일에는 겹치지 않는 열쇠를 함께 보내요. 서버는 본 적 있는 열쇠면 새로 하지 않고 지난번 답을 그대로 돌려줘요.',
    tips: ['열쇠는 누를 때마다 만들지 말고 예약 하나에 한 번만 만들어요. 누를 때마다 새로 만들면 두 번 누른 것을 못 걸러요.', '1을 더하라고 보내지 말고 3으로 바꾸라고 보내요. 두 번 닿아도 3이에요.', "classList.toggle('on') 은 부를 때마다 뒤집혀요. classList.toggle('on', true) 는 몇 번을 불러도 켜진 채예요."],
    code: `const tickets = new Map();

// 본 적 있는 열쇠면 지난번 표를 그대로 돌려줘요
function buy(key) {
  if (!tickets.has(key)) tickets.set(key, \`표 \${tickets.size + 1}번\`);
  return tickets.get(key);
}

const keys = ['a1', 'a1', 'b2'];
console.log(keys.map(buy));

const cart = { ticket: 1 };
cart.ticket = 3;
cart.ticket = 3;
console.log('3으로 바꾸기를 두 번', cart.ticket);

cart.ticket += 1;
cart.ticket += 1;
console.log('1 더하기를 두 번', cart.ticket);`,
    see: ['idea-http-methods', 'idea-backoff', 'crypto-random-uuid', 'idea-side-effect', 'fetch-retry', 'idea-race-condition'],
    kw: 'idempotent 멱등 멱등키 idempotency key 중복 요청 두 번 결제 중복 결제 막기 다시 보내도 괜찮은 요청 PUT POST 차이',
    mdn: 'Glossary/Idempotent',
  },
  {
    id: 'idea-component', name: '컴포넌트', ko: '다시 쓰는 화면 부품', cat: 'pattern', lv: 2, kind: 'idea',
    easy: '화면의 한 조각에 이름을 붙여 만들어 두고 여러 번 쓰는 것이에요. 카드 하나를 잘 만들어 두면 도시가 열 곳이든 백 곳이든 같은 카드를 불러 써요.',
    pro: '가장 작은 꼴은 값을 받아 화면을 돌려주는 함수예요. 밖에서 받는 값은 props, 안에서 스스로 바꾸는 값은 state 라고 불러요. 값은 부모가 아래로 내려 주고, 누른 일은 자식이 위로 알려요. 이 흐름을 지키면 누가 값을 바꿨는지 찾기 쉬워요. React, Vue, Svelte 가 이 방식이고, 브라우저만으로도 사용자 정의 요소로 만들 수 있어요. 처음부터 잘게 나누지 말고 두 번째 쓸 일이 생겼을 때 떼어 내도 늦지 않아요.',
    tips: ['부품이 바깥 여백을 스스로 갖지 않게 해요. 여백은 놓는 쪽에서 정해야 어디에 놓아도 맞아요.', '받는 값이 열 개를 넘으면 한 부품이 여러 일을 하는 거예요. 둘로 나눠 봐요.', '이름은 생김새보다 하는 일로 지어요. BlueBox 는 색을 바꾸는 날 틀린 이름이 돼요.'],
    code: `const skies = { 제주: '비', 부산: '맑음' };

const Badge = (text) => \`<b>\${text}</b>\`;
const Card = ([city, sky]) => \`<li>\${city} \${Badge(sky)}</li>\`;

const cards = (data) => Object.entries(data).map(Card);
console.log(cards(skies));

// 부품을 모아 더 큰 부품을 만들어요
const List = (data) => \`<ul>\${cards(data).join('')}</ul>\`;
console.log(List(skies));
console.log(List({ 강릉: '흐림' }));`,
    see: ['idea-framework', 'custom-elements', 'html:idea-web-components', 'idea-state-view', 'idea-jsx', 'idea-dry', 'idea-mvc'],
    kw: 'component 컴포넌트 나누기 화면 조각 재사용 props 프롭스 부모 자식 컴포넌트 UI 부품 카드 여러 번 쓰기',
  },
  {
    id: 'idea-virtual-dom', name: '가상 DOM', ko: '바뀐 곳만 고치기', cat: 'pattern', lv: 3, kind: 'idea', tok: [],
    easy: '화면을 곧바로 고치지 않고, 화면의 모양을 적은 가벼운 객체를 먼저 만들어요. 앞의 것과 견줘서 달라진 곳만 진짜 화면에 고쳐요. React 와 Vue 가 이렇게 일해요.',
    pro: '상태가 바뀌면 객체로 된 나무를 새로 만들고, 앞 나무와 견줘(diff), 다른 곳만 DOM 에 옮겨 적어요(patch). 바뀐 곳을 손으로 딱 하나 고치는 것보다 빠르지는 않아요. 화면을 통째로 다시 적는 편한 방식을 쓰면서도 느려지지 않게 하려는 방법이에요. 목록은 key 라는 이름표로 짝을 찾아요. key 가 없으면 자리끼리 견줘서, 맨 앞에 하나만 넣어도 모두 바뀐 것으로 봐요. 나무를 견주지 않고 그 값을 쓴 곳만 고치는 시그널 방식도 있어요.',
    tips: ['개발자 도구의 요소 탭에서 반짝이는 곳이 정말 고쳐진 곳이에요. 함수가 다시 불렸다고 DOM 이 바뀐 것은 아니에요.', 'key 에 배열의 번호를 쓰면 자리로 견주는 것과 같아요. 차례가 바뀌는 목록에는 자료의 id 를 써요.', 'innerHTML 로 통째로 갈아 끼우면 적던 글과 초점, 스크롤한 자리가 사라져요. 바뀐 곳만 고치면 그대로 남아요.'],
    code: `const before = { h2: '제주', p: '18도', button: '저장' };
const after = { h2: '제주', p: '21도', button: '저장' };

function diff(a, b) {
  const parts = Object.entries(b).filter(([tag, text]) => a[tag] !== text);
  return Object.fromEntries(parts);
}

console.log(diff(before, after));

// 목록 맨 앞에 제주를 넣었을 때 고쳐야 할 줄
const old = ['부산', '강릉'];
const now = ['제주', '부산', '강릉'];
console.log('자리로 견주면', now.filter((city, i) => city !== old[i]));
console.log('이름표로 견주면', now.filter((city) => !old.includes(city)));`,
    see: ['idea-component', 'idea-signal', 'idea-state-view', 'idea-reflow', 'replace-children', 'idea-framework'],
    kw: 'virtual dom vdom 버추얼 돔 가상 돔 diff 디프 재조정 reconciliation key 경고 리액트 렌더링 바뀐 부분만 업데이트',
  },
  {
    id: 'idea-signal', name: '시그널', ko: '바뀌면 따라오는 값', cat: 'pattern', lv: 3, kind: 'idea',
    easy: '값을 담은 상자인데, 그 값을 쓴 곳을 기억해 둬요. 값을 바꾸면 기억해 둔 곳만 저절로 다시 셈해요. 표에서 칸 하나를 고치면 합계 칸이 따라 바뀌는 것과 같아요.',
    pro: '읽을 때 지금 읽는 함수를 적어 두고, 바꿀 때 적어 둔 함수만 다시 불러요. 다른 값으로 셈해 나오는 값은 computed, 값이 바뀔 때마다 하는 일은 effect 라고 많이 불러요. 화면 전체를 다시 적어 견주는 가상 DOM 과 달리, 바뀐 값을 쓴 자리로 바로 가요. Vue, Solid, Svelte, Angular 가 저마다 이런 것을 갖고 있어요. JS 표준에 넣자는 제안도 나와 있어요. 요청을 끊는 AbortSignal 과는 이름만 비슷해요.',
    tips: ['읽는 순간에 이어져요. if 에서 건너뛰어 읽지 않은 값은 바뀌어도 따라오지 않아요.', '값이 바뀔 때 도는 함수 안에서 그 값을 또 바꾸면 스스로를 끝없이 부를 수 있어요.', '꺼낸 값을 변수에 담아 두면 그때 값에 머물러요. 쓰는 자리에서 그때그때 읽어요.'],
    code: `let reader;
let label;

function signal(value) {
  const readers = new Set();
  const read = () => {
    // 지금 읽는 함수를 적어 뒀다가 값이 바뀌면 다시 불러요
    readers.add(reader);
    return value;
  };
  const write = (next) => {
    value = next;
    readers.forEach((run) => run());
  };
  return [read, write];
}

const [temp, setTemp] = signal(18);
reader = () => (label = temp() > 25 ? '반소매' : '긴소매');
reader();

const temps = [12, 21, 28];
function follow(next) {
  setTemp(next);
  return label;
}
console.log(temps.map(follow));`,
    see: ['idea-observer', 'idea-virtual-dom', 'idea-state-view', 'closure', 'proxy', 'idea-framework'],
    kw: 'signal signals 신호 반응형 reactive 리액티브 computed effect ref 값 바뀌면 자동 업데이트 상태 관리 구독',
  },
  {
    id: 'idea-mvc', name: 'MVC', ko: '자료, 화면, 일 나누기', cat: 'pattern', lv: 3, kind: 'idea', tok: [],
    easy: '코드를 셋으로 나눠 맡기는 방법이에요. 자료와 셈은 모델(Model), 보이는 글은 뷰(View), 누른 일을 받아 둘을 잇는 것은 컨트롤러(Controller)가 맡아요.',
    pro: '나누는 까닭은 바뀌는 때가 서로 달라서예요. 화면은 자주 바뀌지만 셈하는 규칙은 오래 가요. 모델이 화면을 모르게 해 두면 화면 없이도 셈을 시험할 수 있어요. 서버 프레임워크에서 오래 써 온 방법이고, 브라우저 쪽에는 MVVM 처럼 조금 다르게 나눈 것도 많아요. 요즘 컴포넌트는 화면과 그 화면의 일을 한 파일에 두고 셈만 따로 떼어 내요. 작은 페이지라면 파일을 셋으로 나눌 것 없이 함수만 나눠도 넉넉해요.',
    tips: ['셈하는 함수에 document 가 나오면 섞인 거예요. 셈한 값을 돌려주게 하고, 화면에 적는 일은 밖에서 해요.', '뷰에서는 셈하지 않아요. 이미 셈한 값을 받아 글의 꼴만 다듬어요.', '컨트롤러가 자꾸 길어지면 모델이 할 일을 대신하고 있지 않은지 봐요.'],
    code: `// 모델: 자료와 셈만 알아요
const costs = [59800, 120000];
const total = (list) => list.reduce((sum, cost) => sum + cost, 0);

// 뷰: 받은 값을 글로 바꿔요
const view = (won) => \`모두 \${won.toLocaleString('ko-KR')}원\`;

console.log(view(total(costs)));

// 컨트롤러: 누른 일을 받아 둘을 이어요
function pressAdd(cost) {
  costs.push(cost);
  console.log(view(total(costs)));
}

pressAdd(15000);`,
    see: ['idea-component', 'idea-state-view', 'idea-observer', 'idea-dependency-injection', 'idea-backend'],
    kw: '모델 뷰 컨트롤러 model view controller 엠브이씨 MVVM 코드 나누기 역할 나누기 관심사 분리 폴더 구조 설계',
    mdn: 'Glossary/MVC',
  },
  {
    id: 'idea-optimistic-update', name: '낙관적 업데이트', ko: '먼저 바꾸고 나중에 확인', cat: 'pattern', lv: 3, kind: 'idea',
    easy: '서버의 답을 기다리지 않고 화면부터 바꾸는 방법이에요. 하트를 누르면 바로 색이 차고, 서버에는 그 뒤에 알려요. 실패했다는 답이 오면 원래대로 되돌려요.',
    pro: '앞 상태를 따로 남겨 두고, 화면을 먼저 바꾸고, 요청이 실패하면 남겨 둔 상태로 되돌리면서 알려요. 거의 늘 성공하고 되돌려도 큰일이 아닌 일에 써요. 하트 누르기, 읽음 표시, 차례 바꾸기가 그래요. 결제나 예약처럼 되돌리면 곤란한 일에는 쓰지 않아요. 빠르게 여러 번 누르면 앞 요청의 실패가 뒤에 누른 것까지 되돌릴 수 있어요. 마지막에 누른 것만 보내거나, 끝난 뒤 서버의 값을 다시 받아 맞춰요.',
    tips: ['되돌릴 때는 말없이 되돌리지 않아요. 저장하지 못했다고 알리고 다시 누를 길을 줘요.', '아직 확인되지 않은 것은 살짝 흐리게 두거나 보내는 중이라고 적어요.', '새로 쓴 글에는 서버가 번호를 주기 전까지 임시 id 를 붙여 두고, 답이 오면 바꿔요.'],
    code: `const state = { likes: 3, mine: false };
const press = (now) => ({ likes: now.likes + 1, mine: true });

console.log(press(state));

const save = (ok) =>
  new Promise((done, fail) => setTimeout(ok ? done : fail, 200));

async function like(ok) {
  let shown = press(state);
  console.log('누르자마자', shown.likes);
  try {
    await save(ok);
  } catch {
    // 앞 상태를 남겨 뒀으니 그대로 되돌리면 돼요
    shown = state;
  }
  console.log(ok ? '저장됨' : '실패해서 되돌림', shown.likes);
}

like(true).then(() => like(false));`,
    see: ['idea-state-view', 'idea-race-condition', 'idea-idempotent', 'try-catch', 'idea-immutability', 'fetch-error'],
    kw: 'optimistic update optimistic UI 옵티미스틱 좋아요 바로 반영 빠르게 보이게 롤백 되돌리기 누르면 늦게 바뀜 버튼 반응 느림',
  },
  {
    id: 'idea-dom-batch', name: '모아서 그리기', ko: '화면은 한꺼번에 바꾸기', cat: 'pattern', lv: 3, kind: 'idea',
    easy: '값이 세 번 바뀌어도 화면은 마지막에 한 번만 그리는 방법이에요. 바뀔 때마다 그리면 아무도 못 볼 화면을 두 번 더 그리는 셈이에요.',
    pro: '브라우저도 JS 한 조각이 끝난 뒤에 화면을 한 번 그려요. 그래서 DOM 을 연달아 고쳐도 중간 모습은 보이지 않아요. 느려지는 것은 내가 짠 그리기 함수가 바뀔 때마다 통째로 도는 때예요. 그릴 일이 생겼다고 표시만 해 두고, 진짜 그리기는 queueMicrotask 나 requestAnimationFrame 에 한 번만 맡겨요. 요소를 여러 개 넣을 때는 배열로 만들어 replaceChildren(...items) 로 펼쳐서 한꺼번에 넘겨요. React 와 Vue 도 이렇게 모아서 그려요.',
    tips: ['모아서 그리면 값을 바꾼 바로 다음 줄에서는 화면이 아직 옛것이에요. 바뀐 크기는 그린 다음에 재요.', '불러오는 중이라고 적고 곧바로 긴 셈을 하면 그 글이 보이지 않아요. requestAnimationFrame 안에서 setTimeout 을 불러, 글이 그려진 뒤에 셈해요.', '줄이 수천 개면 모아서 그려도 느려요. 보이는 만큼만 그려요.'],
    code: `const changes = [{ city: '제주' }, { temp: 21 }, { temp: 24 }];
const merge = (list) => Object.assign({}, ...list);
console.log(merge(changes));

const state = {};
let waiting = false;

function draw() {
  waiting = false;
  console.log('그려요', state);
}

function change(part) {
  Object.assign(state, part);
  // 이미 그리기로 했으면 또 맡기지 않아요
  if (waiting) return;
  waiting = true;
  queueMicrotask(draw);
}

changes.forEach(change);
console.log('세 번 바꿨고 아직 안 그렸어요');`,
    see: ['idea-reflow', 'queue-microtask', 'request-animation-frame', 'replace-children', 'document-fragment', 'idea-virtual-dom'],
    kw: 'batch 배치 업데이트 배칭 batching 한꺼번에 그리기 렌더링 줄이기 너무 자주 그림 화면 느림 버벅임 여러 번 렌더링',
  },
  {
    id: 'idea-js-history', name: 'JS 가 걸어온 길', ko: '1995년부터 지금까지', cat: 'pattern', lv: 2, kind: 'idea', tok: [],
    easy: 'JS 는 1995년에 넷스케이프 브라우저에 넣으려고 만든 말이에요. 처음에는 적은 글을 검사하거나 단추를 누르면 글이 바뀌는 정도였어요. 지금은 지도와 문서 편집기, 서버까지 JS 로 만들어요.',
    pro: '첫 판은 열흘 만에 나왔어요. 그때 인기 있던 Java 에서 이름을 따고 적는 꼴도 닮게 했지만 서로 다른 말이에요. 브라우저마다 달라지지 않게 1997년에 표준이 나왔고, 표준의 이름이 ECMAScript 예요. 2009년에 Node.js 가 나와 브라우저 밖에서도 널리 쓰이게 됐어요. 2015년의 ES6 에서 let, 화살표 함수, class, 모듈, Promise 가 한꺼번에 들어왔고, 그 뒤로는 해마다 조금씩 더해요. 옛 페이지가 깨지지 않게, 한번 넣은 것은 거의 빼지 않아요.',
    tips: ["typeof null 이 'object' 인 것은 첫 판의 실수예요. 고치면 깨지는 페이지가 있어서 그대로 뒀어요.", '찾은 예시에 var 와 콜백만 잔뜩 나오면 옛 글이에요. 같은 일을 하는 요즘 방법이 있는지 먼저 봐요.', 'Java 와 JavaScript 는 다른 말이에요. 책과 강의를 고를 때 이름을 끝까지 봐요.'],
    code: `const born = { var: 1995, JSON: 2009, let: 2015, await: 2017, '?.': 2020 };

const modern = (words) =>
  Object.keys(words).filter((word) => words[word] >= 2015);
console.log(modern(born));

// 옛 글에서 보는 꼴
var temps = [18, 24, 21];
var warm = [];
for (var i = 0; i < temps.length; i++) {
  if (temps[i] > 20) warm.push(temps[i]);
}
console.log(warm);

// 요즘 꼴로 적은 같은 일
console.log(temps.filter((temp) => temp > 20));`,
    see: ['idea-ecmascript', 'idea-js-engine', 'var', 'typeof', 'idea-polyfill', 'idea-node-js'],
    kw: '자바스크립트 역사 history 넷스케이프 Netscape 자바 자바스크립트 차이 Java 언제 만들어졌나 ES6 나온 해 옛날 문법',
    mdn: 'Glossary/JavaScript',
  },
  {
    id: 'idea-js-engine', name: 'JS 엔진', ko: '코드를 돌리는 프로그램', cat: 'pattern', lv: 3, kind: 'idea', tok: [],
    easy: '내가 적은 JS 를 읽고 컴퓨터가 할 수 있는 일로 바꿔 돌리는 프로그램이에요. 브라우저마다 하나씩 들어 있어요. 크롬은 V8, 사파리는 JavaScriptCore, 파이어폭스는 SpiderMonkey 예요.',
    pro: '먼저 글을 읽어 문법 나무로 만들고, 엔진이 알아듣는 짧은 명령(바이트코드)으로 바꿔 돌리기 시작해요. 자주 도는 함수는 돌리는 동안 기계어로 다시 옮겨 더 빨리 돌려요. 이것을 JIT 라고 해요. 늘 숫자만 오던 자리에 문자열이 오면 짐작이 틀려 느린 길로 되돌아가요. 엔진은 JS 만 알아요. document 와 setTimeout 은 엔진이 아니라 브라우저가 빌려주는 것이에요. Node.js 는 V8 에 파일과 네트워크를 다루는 것을 붙인 거예요.',
    tips: ['엣지도 V8 을 써서 크롬과 거의 같게 돌아요. 사파리와 파이어폭스는 엔진이 다르니 따로 열어 봐요.', '문법이 한 곳이라도 틀리면 읽는 단계에서 멈춰요. 그래서 첫 줄의 console.log 도 찍히지 않아요.', '빠르게 하려고 반복문의 꼴부터 바꾸지 않아요. 엔진이 알아서 해 주는 것이 많으니 느린 곳부터 재요.'],
    code: `const code = '18 + 3 + 4';

// 적은 글을 짧은 명령으로 바꿔요
function compile(text) {
  const [first, ...rest] = text.split(' + ');
  return [\`넣기 \${first}\`, ...rest.map((part) => \`더하기 \${part}\`)];
}

console.log(compile(code));

// 바꾼 명령을 하나씩 돌려요
function run(steps) {
  let value = 0;
  for (const step of steps) {
    const [name, number] = step.split(' ');
    value = name === '넣기' ? Number(number) : value + Number(number);
  }
  return value;
}

console.log(run(compile(code)));`,
    see: ['idea-node-js', 'idea-ecmascript', 'idea-garbage-collection', 'event-loop', 'webassembly', 'idea-browser-render'],
    kw: '자바스크립트 엔진 engine V8 브이에잇 SpiderMonkey JavaScriptCore JIT 컴파일 인터프리터 바이트코드 어떻게 실행되나',
    mdn: 'Glossary/Engine/JavaScript',
  },
  {
    id: 'idea-ecmascript', name: 'ECMAScript', ko: 'JS 표준의 판 번호', cat: 'pattern', lv: 2, kind: 'idea', tok: [],
    easy: 'JS 가 어떻게 움직여야 하는지 적은 표준 문서의 이름이에요. 줄여서 ES 라고 불러요. ES6 나 ES2020 처럼 뒤에 붙은 수는 그 문서의 몇 번째 판인지, 몇 년 판인지를 뜻해요.',
    pro: 'TC39 라는 모임이 고치고, 2015년부터는 해마다 새 판이 나와요. 새 기능은 제안으로 시작해 단계를 하나씩 밟고, 마지막 단계에 닿으면 다음 판에 실려요. 브라우저는 판을 통째로 넣지 않고 기능마다 따로 넣어요. 그래서 ES2023 이 되는지보다 toSorted 가 되는지를 봐요. 빌드 도구의 target 에 es2022 라고 적으면 그보다 새로운 문법을 옛 문법으로 바꿔 줘요. document 나 fetch 는 이 문서가 아니라 웹 표준에 들어 있어요.',
    tips: ['ES6 와 ES2015 는 같은 판이에요. 그 뒤로는 해로 부를 때가 많아요.', '새 메서드를 쓸 때는 이 사전의 이름 옆에 적힌 해를 봐요. 주요 브라우저에서 모두 쓸 수 있게 된 해예요.', '변환 도구는 문법만 바꿔 줘요. 옛 브라우저에 없는 메서드는 폴리필로 채워요.'],
    code: `const years = [2015, 2020, 2025];

// 2015년 판이 여섯 번째라서 2009를 빼면 번호가 나와요
const edition = (year) => \`ES\${year - 2009}\`;
console.log(years.map(edition));

// 브라우저는 판이 아니라 기능마다 넣으니 하나씩 봐요
const has = {
  at: 'at' in Array.prototype,
  toSorted: 'toSorted' in Array.prototype,
  union: 'union' in Set.prototype,
};
console.log(has);`,
    see: ['idea-js-history', 'idea-js-engine', 'idea-transpile', 'idea-polyfill', 'idea-typescript'],
    kw: '에크마스크립트 ES6 ES2015 ES2020 ES 버전 자바스크립트 버전 TC39 표준 최신 문법 몇 년 문법 ESNext 차이',
    mdn: 'Glossary/ECMAScript',
  },
] satisfies JsEntry[]

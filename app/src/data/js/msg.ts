// 오류 글 사전: 콘솔에 뜨는 빨간 글을 그대로 찾아보는 곳. bad 는 그 오류가 나는 코드, code 는 고친 코드예요.
// says 는 같은 오류를 [크롬 · 엣지, 사파리, 파이어폭스] 가 저마다 하는 말이고, err 는 그 셋을 모두 알아보는 정규식이에요
import type { JsEntry } from '../../types'

export default [
  {
    id: 'msg-read-undefined', name: 'Cannot read properties of undefined', ko: '없는 값에서 꺼냄', cat: 'msg', lv: 2, kind: 'msg',
    easy: '값이 없는(undefined) 것에 점을 찍어 무언가를 꺼내려 했어요. 점 바로 앞에 있는 것이 비어 있다는 뜻이에요.',
    pro: '괄호 안의 reading 뒤에 꺼내려던 이름이 나와요. 잘못은 그 이름이 아니라 바로 앞의 값에 있어요. 배열의 끝을 넘은 자리, 객체에 없는 이름, 아직 안 온 자료, return 을 빠뜨린 함수가 흔한 까닭이에요. 없어도 되는 값이면 ?. 로 건너뛰고, 있어야 하는 값이면 왜 비었는지부터 찾아요.',
    tips: ['오류가 난 줄 바로 앞에서 점 앞의 값을 console.log 로 찍어 봐요.', '?. 를 아무 데나 붙이면 오류만 사라지고 빈 화면이 남아요. 정말 없어도 되는 값에만 써요.'],
    bad: `const trips = [{ city: '제주' }, { city: '부산' }];

const third = trips[2];
console.log(third.city);`,
    code: `const trips = [{ city: '제주' }, { city: '부산' }];

const third = trips[2];
console.log(third?.city ?? '셋째 여행은 아직 없어요');`,
    says: ["TypeError: Cannot read properties of undefined (reading 'city')", "TypeError: undefined is not an object (evaluating 'third.city')", `TypeError: can't access property "city", third is undefined`],
    err: "Cannot read propert(y|ies) .*of undefined|undefined is not an object \\(evaluating '(?!(?:Object|Promise)\\.|\\[[^\\]]*\\]'|[^'.(]* of |.* = )|can't access property (?!Symbol\\.iterator).* is undefined",
    see: ['op-optional-chaining', 'op-nullish', 'undefined', 'msg-read-null', 'msg-destructure', 'error-types'],
    kw: '언디파인드 읽을 수 없음 프로퍼티 읽기 오류 에러 TypeError reading 타입에러 값이 없음',
    mdn: 'Web/JavaScript/Reference/Errors/Unexpected_type',
  },
  {
    id: 'msg-read-null', name: 'Cannot read properties of null', ko: '못 찾은 요소에서 꺼냄', cat: 'msg', lv: 2, kind: 'msg',
    easy: 'null 에 점을 찍어 무언가를 꺼내려 했어요. 화면에서 찾으려던 요소가 없을 때 가장 자주 만나요.',
    pro: 'reading 뒤의 addEventListener 는 잘못이 없어요. 그 앞의 more 가 null 이라서 꺼낼 것이 없는 거예요. null 은 찾아봤지만 없었다는 답이에요. querySelector() 와 match(), localStorage.getItem() 은 못 찾으면 null 을 줘요. 요소를 못 찾은 까닭은 대개 둘이에요. 선택자가 HTML 과 다르거나, 스크립트가 요소보다 먼저 돌았어요.',
    tips: ['개발자 도구의 요소 창에서 Ctrl+F(맥은 ⌘F)를 누르고 선택자를 넣어 봐요. 맞는 요소가 몇 개인지 나와요.', '선택자가 맞는데도 null 이면 대개 스크립트가 먼저 돈 거예요. src 로 부르는 script 에 defer 를 붙여요.', '그 요소가 없는 페이지에서도 쓰는 스크립트라면 more?.addEventListener(…) 로 건너뛰어요.'],
    html: `<button id="more" type="button">날씨 더 보기</button>`,
    bad: `const more = document.querySelector('.more');

more.addEventListener('click', () => {
  more.textContent = '내일은 비가 와요.';
});
console.log('단추를 눌러 봐요');`,
    code: `const more = document.querySelector('#more');

more.addEventListener('click', () => {
  more.textContent = '내일은 비가 와요.';
});
console.log('단추를 눌러 봐요');`,
    says: ["TypeError: Cannot read properties of null (reading 'addEventListener')", "TypeError: null is not an object (evaluating 'more.addEventListener')", `TypeError: can't access property "addEventListener", more is null`],
    err: "Cannot read propert(y|ies) .*of null|null is not an object \\(evaluating '(?!(?:Object|Promise)\\.|\\[[^\\]]*\\]'|[^'.(]* of |.* = )|can't access property (?!Symbol\\.iterator|\"(?:textContent|innerHTML|innerText)\").* is null",
    see: ['query-selector', 'null', 'msg-set-null', 'msg-read-undefined', 'html:vs-defer-async', 'vs-load-dom-ready'],
    kw: '널 읽을 수 없음 요소를 못 찾음 addEventListener 안됨 클릭 안먹힘 reading 타입에러 스크립트 먼저',
    mdn: 'Web/JavaScript/Reference/Errors/Unexpected_type',
  },
  {
    id: 'msg-set-null', name: 'Cannot set properties of null', ko: '없는 요소에 넣음', cat: 'msg', lv: 2, kind: 'msg',
    easy: '화면에서 찾지 못한 요소에 글이나 값을 넣으려 했어요. 찾은 결과가 null 이라서 넣을 곳이 없어요.',
    pro: 'querySelector() 와 getElementById() 는 못 찾으면 오류 대신 null 을 돌려줘요. 그래서 찾는 줄이 아니라 그다음 줄에서 오류가 나요. 선택자의 # 이나 . 을 빠뜨렸거나 이름이 다르거나, 스크립트가 요소보다 먼저 돌았을 때 생겨요. 스크립트를 body 끝에 두거나 defer 를 붙이면 요소가 다 만들어진 뒤에 돌아요.',
    tips: ['괄호 안의 setting 뒤에 넣으려던 이름이 나와요. 잘못은 점 앞의 요소를 못 찾은 데 있어요.', 'HTML 의 id 와 선택자를 복사해 붙여 견줘 봐요. 대문자 하나만 달라도 못 찾아요.', 'of undefined 라고 나오면 요소가 아니라 객체가 빈 거예요. trip.today.temp 에 넣으려면 trip.today = {} 부터 있어야 해요.'],
    html: `<p id="weather">불러오는 중</p>`,
    bad: `const weather = document.querySelector('weather');
weather.textContent = '맑음, 18도';`,
    code: `const weather = document.querySelector('#weather');
weather.textContent = '맑음, 18도';`,
    says: ["TypeError: Cannot set properties of null (setting 'textContent')", "TypeError: null is not an object (evaluating 'weather.textContent = '맑음, 18도'')", `TypeError: can't access property "textContent", weather is null`],
    err: "Cannot set propert(y|ies) .*of (?:null|undefined)|(?:null|undefined) is not an object \\(evaluating '.* = |can't access property \"(?:textContent|innerHTML|innerText)\".* is null",
    see: ['query-selector', 'get-element-by-id', 'msg-read-null', 'null', 'event-dom-content-loaded', 'html:vs-defer-async'],
    kw: '널 요소를 못 찾음 텍스트 넣기 안됨 setting textContent innerHTML 에러 오류 id 틀림',
    mdn: 'Web/JavaScript/Reference/Errors/Unexpected_type',
  },
  {
    id: 'msg-not-defined', name: 'x is not defined', ko: '만들지 않은 이름', cat: 'msg', lv: 2, kind: 'msg',
    easy: '코드에 적은 이름을 브라우저가 찾지 못했어요. 철자가 틀렸거나, 글자를 따옴표로 감싸지 않았을 때 나와요.',
    pro: 'is not defined 앞의 낱말이 못 찾은 이름이에요. undefined 와는 다른 말이에요. undefined 는 이름은 있는데 값이 빈 것이고, 이 오류는 이름조차 없는 거예요. 철자가 맞는데도 나오면 만든 자리를 봐요. let 과 const 로 만든 이름은 그 { } 안에서만 쓸 수 있어요. 모듈에서는 let 을 빠뜨리고 temp = 18 만 적어도 나와요. 보통 스크립트라면 오류 없이 전역 변수가 생겨요.',
    tips: ['오류 글의 이름을 복사해 코드에서 찾아봐요. 한 군데에만 나오면 오타이거나, 만들거나 불러온 적이 없는 이름이에요.', '$ is not defined 면 $ 를 만드는 라이브러리를 못 찾은 거예요. 그 script 를 내 script 보다 위에 적어요.', 'require is not defined 는 Node 에서 쓰던 코드를 브라우저로 옮겼을 때 나와요. import 로 바꿔요.'],
    bad: `const temp = 18;

console.log(\`제주는 지금 \${tmep}도예요.\`);`,
    code: `const temp = 18;

console.log(\`제주는 지금 \${temp}도예요.\`);`,
    says: ['ReferenceError: tmep is not defined', "ReferenceError: Can't find variable: tmep", 'ReferenceError: tmep is not defined'],
    err: "(?:^|[\\s:'\"])(?!await )\\S+ is not defined|Can't find variable: (?!await\\b)|assignment to undeclared variable",
    see: ['scope', 'let', 'string-literal', 'undefined', 'msg-before-init', 'strict-mode'],
    kw: '정의되지 않음 낫디파인드 변수 못 찾음 선언 안함 오타 따옴표 빠짐 레퍼런스에러 ReferenceError',
    mdn: 'Web/JavaScript/Reference/Errors/Not_defined',
  },
  {
    id: 'msg-not-function', name: 'x is not a function', ko: '함수가 아닌 것을 부름', cat: 'msg', lv: 2, kind: 'msg',
    easy: '이름 뒤에 ( ) 를 붙여 불렀는데, 거기에 든 것이 함수가 아니에요. 메서드 이름의 철자를 틀렸을 때 자주 나와요.',
    pro: 'is not a function 바로 앞의 이름을 봐요. cities.foreach 라면 cities 는 잘 있고, 거기에 foreach 라는 메서드가 없는 거예요. 이름은 대소문자까지 같아야 해요. length 처럼 값인 속성에 ( ) 를 붙이거나, 함수를 담은 이름에 다른 값을 넣어 버렸을 때도 나와요. 콜백 자리에 show 대신 show() 를 적으면 함수가 아니라 그 결과가 넘어가요. 그러면 forEach() 는 undefined is not a function 이라고 하고, setTimeout() 과 addEventListener() 는 오류도 없이 넘어가요.',
    tips: ['부르기 전에 console.log(typeof cities.foreach) 로 봐요. function 이 아니면 이름부터 살펴요.', 'querySelectorAll() 이 준 목록에는 map() 과 filter() 가 없어요. [...items] 처럼 배열로 펼쳐서 써요.', '윗줄 끝에 세미콜론이 없고 다음 줄이 ( 로 시작하면, 두 줄이 이어져 함수를 부른 것이 돼요.'],
    bad: `const cities = ['서울', '부산', '제주'];

cities.foreach((city) => console.log(city));`,
    code: `const cities = ['서울', '부산', '제주'];

cities.forEach((city) => console.log(city));`,
    says: ['TypeError: cities.foreach is not a function', "TypeError: cities.foreach is not a function. (In 'cities.foreach((city) => console.log(city))', 'cities.foreach' is undefined)", 'TypeError: cities.foreach is not a function'],
    err: "is not a function(?! or its return| \\(near '\\.\\.\\.[^']* of )|callback must be a function",
    see: ['array-for-each', 'callback', 'typeof', 'vs-node-list-array', 'semicolon', 'msg-read-undefined'],
    kw: '함수가 아님 낫어펑션 map 안됨 forEach 안됨 호출 안됨 메서드 없음 타입에러',
    mdn: 'Web/JavaScript/Reference/Errors/Not_a_function',
  },
  {
    id: 'msg-const-assign', name: 'Assignment to constant variable.', ko: 'const 에 다시 넣음', cat: 'msg', lv: 2, kind: 'msg',
    easy: 'const 로 만든 이름에 값을 또 넣으려 했어요. 합계나 개수처럼 바뀌는 값을 const 로 만들었을 때 나와요.',
    pro: 'const 에는 만들 때 딱 한 번만 값을 넣을 수 있어요. = 뿐 아니라 += 와 ++ 도 값을 다시 넣는 일이라 막혀요. 막히는 것은 이름에 다른 값을 넣는 일뿐이에요. const 로 만든 배열에 push() 하거나 객체의 속성을 고치는 것은 돼요. 사파리의 readonly property 는 읽기만 되는 속성이라는 뜻이에요. 얼린 객체를 고치려 할 때도 똑같이 말하니, 사파리에서는 = 왼쪽이 이름인지 속성인지부터 봐요.',
    tips: ['새로 셈한 값이라면 let 으로 바꾸지 말고, 새 이름의 const 를 하나 더 만들어요.', 'for 에서 const i = 0 으로 세면 한 번 돌고 i++ 에서 멈춰요. 세는 변수는 let 으로 만들어요.'],
    bad: `const costs = [30000, 18000, 52000];
const total = 0;

for (const cost of costs) {
  total += cost;
}
console.log(\`여행 경비 \${total}원\`);`,
    code: `const costs = [30000, 18000, 52000];
let total = 0;

for (const cost of costs) {
  total += cost;
}
console.log(\`여행 경비 \${total}원\`);`,
    says: ['TypeError: Assignment to constant variable.', 'TypeError: Attempted to assign to readonly property.', "TypeError: invalid assignment to const 'total'"],
    err: 'Assignment to constant variable|Attempted to assign to readonly property|invalid assignment to const',
    see: ['const', 'let', 'vs-let-const-var', 'op-assign', 'object-freeze', 'msg-missing-initializer', 'msg-read-only'],
    kw: '상수 콘스트 재할당 재대입 값 변경 안됨 더하기 안됨 readonly',
    mdn: 'Web/JavaScript/Reference/Errors/Invalid_const_assignment',
  },
  {
    id: 'msg-before-init', name: "Cannot access 'x' before initialization", ko: '만들기 전에 먼저 씀', cat: 'msg', lv: 2, kind: 'msg',
    easy: 'let 이나 const 로 만드는 줄보다 먼저 그 이름을 썼어요. 만드는 줄을 위로 올리거나, 쓰는 줄을 아래로 내려요.',
    pro: '따옴표 안의 이름이 코드에 있기는 해요. 만드는 줄이 아직 돌지 않았을 뿐이에요. function 으로 만든 함수는 그보다 윗줄에서도 부를 수 있어요. const 에 담은 화살표 함수와 class 는 만드는 줄이 지나야 써요. 바깥에 같은 이름이 있어도 안쪽 { } 에서 새로 만들면 그 { } 안에서는 바깥 것이 가려져요. 그래서 const temp = temp + 2 는 바깥 temp 를 못 읽고 이 오류가 나요.',
    tips: ['바깥 값으로 새 값을 만들 때는 이름을 다르게 지어요. temp 로 nextTemp 를 만드는 식으로요.', '차례가 맞아 보이는데 나오면 import 를 봐요. 두 모듈이 서로를 부르면 한쪽이 아직 안 만들어졌을 수 있어요.'],
    bad: `showWeather('제주');

const showWeather = (city) => {
  console.log(\`\${city} 날씨는 맑음이에요.\`);
};`,
    code: `const showWeather = (city) => {
  console.log(\`\${city} 날씨는 맑음이에요.\`);
};

showWeather('제주');`,
    says: ["ReferenceError: Cannot access 'showWeather' before initialization", "ReferenceError: Cannot access 'showWeather' before initialization.", "ReferenceError: can't access lexical declaration 'showWeather' before initialization"],
    err: "Cannot access '.*' before initialization|can't access lexical declaration|Cannot access uninitialized variable",
    see: ['tdz', 'hoisting', 'vs-function-arrow', 'const', 'msg-not-defined', 'module-cycles'],
    kw: '초기화 전 선언 전 호이스팅 함수 먼저 부름 순서 이니셜라이제이션 레퍼런스에러',
    mdn: 'Web/JavaScript/Reference/Errors/Cant_access_lexical_declaration_before_init',
  },
  {
    id: 'msg-already-declared', name: "Identifier 'x' has already been declared", ko: '같은 이름을 두 번 만듦', cat: 'msg', lv: 2, kind: 'msg',
    easy: '이미 있는 이름을 let 이나 const 로 또 만들었어요. 값만 바꾸려던 것이면 두 번째 줄에서 let 을 빼요.',
    pro: '따옴표 안이 겹친 이름이에요. 코드를 돌리기 전에 글을 읽다가 걸린 오류예요. 그래서 위쪽의 console.log(city) 도 안 찍혀요. 겹쳤는지는 같은 { } 안에서만 따져요. 안쪽 { } 에서 같은 이름을 새로 만드는 것은 괜찮아요. 함수가 받는 이름을 함수 안에서 let 으로 또 만들면 겹친 거예요. 모듈이 아닌 스크립트는 파일이 달라도 맨 바깥의 이름을 같이 써요. 그래서 다른 파일과 겹치기도 해요.',
    tips: ['보통 스크립트의 맨 바깥에 let location 이나 let document 를 적어도 나와요. 브라우저가 먼저 쓰고 있는 이름이에요.', 'switch 의 case 들은 한 { } 를 같이 써요. case 마다 같은 이름을 만들려면 저마다 { } 로 감싸요.'],
    bad: `let city = '서울';
console.log(city);

let city = '부산';
console.log(city);`,
    code: `let city = '서울';
console.log(city);

city = '부산';
console.log(city);`,
    says: ["SyntaxError: Identifier 'city' has already been declared", "SyntaxError: Cannot declare a let variable twice: 'city'.", 'SyntaxError: redeclaration of let city'],
    err: "has already been declared|Cannot declare an? [^']*(?:twice|shadows)|redeclaration of|Can't create duplicate variable",
    see: ['let', 'scope', 'block', 'switch', 'vs-let-const-var', 'module-script'],
    kw: '이미 선언 중복 선언 같은 이름 변수 두번 재선언 겹침 location',
    mdn: 'Web/JavaScript/Reference/Errors/Redeclared_parameter',
  },
  {
    id: 'msg-missing-initializer', name: 'Missing initializer in const declaration', ko: 'const 에 값이 빠짐', cat: 'msg', lv: 2, kind: 'msg',
    easy: 'const 로 이름만 만들고 값을 안 넣었어요. const 는 만드는 그 줄에서 값까지 넣어야 해요.',
    pro: 'initializer 는 만들면서 넣는 첫 값, 곧 = 와 그 오른쪽을 말해요. 조건에 따라 나중에 넣을 값이면 let 으로 만들어요. 둘 중 하나를 고르는 값이면 ? 와 : 로 한 줄에 적고 const 를 그대로 둘 수도 있어요. 코드가 시작도 못 하고 멈추는 문법 오류라서, 콘솔에는 이 글 하나만 보여요. for...of 의 const 는 돌 때마다 값이 저절로 들어가니 = 가 없어도 돼요.',
    tips: ["값을 넣었는데도 나오면 이름을 봐요. const my city = '제주' 처럼 빈칸이 들면 my 까지만 이름으로 읽어요."],
    bad: `const sky = '맑음';
const item;

if (sky === '맑음') {
  item = '모자';
} else {
  item = '우산';
}
console.log(item);`,
    code: `const sky = '맑음';
let item;

if (sky === '맑음') {
  item = '모자';
} else {
  item = '우산';
}
console.log(item);`,
    says: ['SyntaxError: Missing initializer in const declaration', "SyntaxError: Unexpected token ';'. const declared variable 'item' must have an initializer.", 'SyntaxError: missing = in const declaration'],
    err: 'Missing initializer in|const declared variable|Expected an initializer in destructuring|missing = in (?:const|destructuring|using)',
    see: ['const', 'let', 'op-ternary', 'msg-const-assign', 'vs-let-const-var', 'for-of'],
    kw: '상수 초기값 없음 빈 const 선언만 이니셜라이저 나중에 넣기',
    mdn: 'Web/JavaScript/Reference/Errors/Missing_initializer_in_const',
  },
  {
    id: 'msg-unexpected-token', name: "Unexpected token '}'", ko: '엉뚱한 자리의 기호', cat: 'msg', lv: 2, kind: 'msg',
    easy: '그 자리에 올 수 없는 기호가 나왔어요. 괄호의 짝이 안 맞거나, 쉼표나 값이 빠졌을 때예요. 코드는 한 줄도 돌지 않아요.',
    pro: '따옴표 안은 브라우저가 코드를 읽다가 걸린 기호예요. 잘못은 그 기호나 바로 앞에 있어요. } 가 나오면 닫는 중괄호가 하나 많거나, { temp: } 처럼 값을 안 적은 거예요. { 가 나오면 if 의 조건을 ) 로 안 닫았는지, ; 가 나오면 배열을 ] 로 안 닫았는지 봐요. 사파리는 어느 기호인지 알려 주지 않을 때도 있어요.',
    tips: ['편집기에서 괄호 옆에 커서를 두면 짝이 되는 괄호가 표시돼요. 짝이 엉뚱하거나 없는 것을 찾아요.', '따옴표 안이 < 면 대개 JS 대신 HTML 이 온 거예요. script 의 src 에 적은 주소가 맞는지 봐요.'],
    bad: `const weather = { city: '제주', temp: 18 }};

console.log(weather.city, weather.temp);`,
    code: `const weather = { city: '제주', temp: 18 };

console.log(weather.city, weather.temp);`,
    says: ["SyntaxError: Unexpected token '}'", 'SyntaxError: Parser error', "SyntaxError: expected expression, got '}'"],
    err: "^(?![^]*(?:JSON|const declared|an argument list|import call|rest element|Rest parameter|in template literal|end of script|'export'|Invalid regular expression))[^]*(?:Cannot use the keyword|catch without try|Unexpected (?:token|keyword) '|Parser error|expected .*, got|unexpected token: (?!identifier)|missing (?:(?!\\) after argument list|\\] after element list)[()\\]:;\\{] |name after|variable name|formal parameter|while after))",
    see: ['block', 'if', 'object-literal', 'msg-unexpected-end', 'msg-unexpected-identifier', 'msg-json-token'],
    kw: '언익스펙티드 토큰 예상치 못한 토큰 괄호 짝 중괄호 하나 더 문법 오류 신택스에러',
    mdn: 'Web/JavaScript/Reference/Errors/Unexpected_token',
  },
  {
    id: 'msg-unexpected-end', name: 'Unexpected end of input', ko: '안 닫고 끝난 코드', cat: 'msg', lv: 2, kind: 'msg',
    easy: '닫아야 할 것이 남았는데 코드가 끝나 버렸어요. 대개 닫는 중괄호 } 가 모자라요. 콘솔에는 이 글만 뜨고 아무것도 안 찍혀요.',
    pro: '브라우저는 끝까지 읽고 나서야 모자란 것을 알아요. 그래서 늘 파일의 마지막 줄을 가리켜요. 정작 빠진 자리는 한참 위일 수 있어요. 위에서부터 { 와 } 를 짝지으며 들여쓰기가 처음 어긋나는 곳을 찾아요. 크롬은 백틱(`)을 안 닫아도 이렇게 말해요. 파이어폭스는 } 가 모자란다고 말하고, 짝이 없는 { 가 몇째 줄에서 열렸는지도 콘솔에 덧붙여 줘요.',
    tips: ['여는 괄호를 적을 때 닫는 괄호까지 먼저 적고 그 사이를 채워요.', '못 찾겠으면 함수를 하나씩 주석으로 막아 봐요. 막았을 때 오류가 사라지는 함수 안에 있어요.', "res.json() 에서 이 글이 나오면 괄호 탓이 아니에요. 대개 fetch 에 적은 mode: 'no-cors' 때문에 답을 못 읽는 거예요."],
    bad: `const sky = '비';

if (sky === '비') { console.log('우산을 챙겨요');`,
    code: `const sky = '비';

if (sky === '비') { console.log('우산을 챙겨요'); }`,
    says: ['SyntaxError: Unexpected end of input', 'SyntaxError: Unexpected end of script', 'SyntaxError: missing } in compound statement'],
    err: 'Unexpected end of (?:input|script)|missing \\} (?:after (?!property list)|in compound)|got end of script',
    see: ['block', 'function', 'msg-unexpected-token', 'msg-missing-paren', 'msg-unterminated-template', 'msg-json-end'],
    kw: '언익스펙티드 엔드 닫는 괄호 빠짐 중괄호 안닫음 괄호 모자람 마지막 줄 no-cors',
    mdn: 'Web/JavaScript/Reference/Errors/Missing_curly_after_function_body',
  },
  {
    id: 'msg-missing-paren', name: 'missing ) after argument list', ko: '( ) 안의 쉼표 빠짐', cat: 'msg', lv: 2, kind: 'msg',
    easy: '( ) 안의 값을 읽다가 쉼표도 닫는 괄호도 아닌 것이 나왔어요. 값 사이의 쉼표를 빠뜨리면 이렇게 돼요.',
    pro: 'argument list 는 함수를 부를 때 ( ) 안에 넣는 값들이에요. ) 를 정말 빠뜨렸을 때도 나오지만, ) 가 멀쩡히 있어도 나와요. 값 하나가 끝났는데 다음 값이 쉼표 없이 이어져서, 거기에 ) 가 와야 했다는 뜻이에요. 문자열 안에 같은 따옴표가 또 있어도 나와요. 둘째 따옴표에서 문자열이 끝나고 그 뒤는 남는 글자가 돼요. 콜백의 끝을 }) 가 아니라 } 로만 닫았을 때도 봐요.',
    tips: ["글 안에 작은따옴표가 있으면 바깥을 큰따옴표로 감싸요. '내일은 '비'가 와요' 는 두 조각으로 끊겨요.", '글과 값을 여럿 이어 찍을 때는 템플릿 리터럴 하나로 적어요. 쉼표를 셀 일이 없어져요.', '윗줄이 맞는데도 콘솔이 비어 있는 것은 당연해요. 문법 오류가 하나라도 있으면 코드가 시작되지 않아요.'],
    bad: `const city = '제주';
const temp = 18;

console.log(city, '기온' temp);`,
    code: `const city = '제주';
const temp = 18;

console.log(city, '기온', temp);`,
    says: ['SyntaxError: missing ) after argument list', "SyntaxError: Unexpected identifier 'temp'. Expected ')' to end an argument list.", 'SyntaxError: missing ) after argument list'],
    err: "missing \\) after argument list|Expected '\\)' to end an argument list",
    see: ['callback', 'string-literal', 'string-escape', 'template-literal', 'msg-unexpected-identifier', 'msg-unexpected-token'],
    kw: '괄호 빠짐 닫는 괄호 쉼표 빠뜨림 콤마 인수 따옴표 안 따옴표',
    mdn: 'Web/JavaScript/Reference/Errors/Missing_parenthesis_after_argument_list',
  },
  {
    id: 'msg-invalid-token', name: 'Invalid or unexpected token', ko: '쓸 수 없는 글자', cat: 'msg', lv: 2, kind: 'msg',
    easy: '코드에 쓸 수 없는 글자를 만나 읽기를 멈췄어요. 문서나 웹에서 복사한 굽은 따옴표, 닫지 않은 따옴표가 흔한 까닭이에요.',
    pro: '글자 하나 때문에 파일 전체가 돌지 않아요. 크롬은 어느 글자인지 말해 주지 않는데, 눈으로는 비슷한 글자가 많아요. ‘ ’ 와 “ ” 같은 굽은 따옴표, 전각 쉼표와 괄호, 폭이 없어 안 보이는 글자가 그래요. 사파리와 파이어폭스는 U+2018 처럼 그 글자의 번호를 알려 줘요. 따옴표나 /* 주석을 안 닫거나, 100px 처럼 숫자에 글자를 붙여 적어도 크롬은 똑같이 말해요.',
    tips: ['복사해 온 코드라면 따옴표부터 지우고 자판으로 다시 쳐요.', '멀쩡해 보이는 줄에서 나면 그 줄을 통째로 지우고 손으로 다시 적어요. 안 보이는 글자도 같이 사라져요.', '여러 줄로 된 글은 작은따옴표로 감쌀 수 없어요. 백틱으로 감싸요.'],
    bad: `const city = ‘제주’;

console.log(\`\${city} 여행을 떠나요.\`);`,
    code: `const city = '제주';

console.log(\`\${city} 여행을 떠나요.\`);`,
    says: ['SyntaxError: Invalid or unexpected token', "SyntaxError: Invalid character '\\u2018'", 'SyntaxError: illegal character U+2018'],
    err: "Invalid or unexpected token|Invalid character|Invalid escape in identifier|invalid escape sequence|not followed by identifier|illegal character|contains an unescaped line break|after numeric literal|unterminated comment|Multiline comment was not closed|['\"]{2} literal not terminated|^(?:Uncaught )?(?:SyntaxError: )?Unexpected EOF",
    see: ['string-literal', 'string-escape', 'template-literal', 'number-literals', 'msg-unexpected-token', 'msg-unterminated-template'],
    kw: '굽은 따옴표 스마트 따옴표 복사 붙여넣기 안됨 전각 안 보이는 글자 특수문자 따옴표 안닫음',
    mdn: 'Web/JavaScript/Reference/Errors/Illegal_character',
  },
  {
    id: 'msg-unexpected-identifier', name: "Unexpected identifier 'x'", ko: '엉뚱한 자리의 이름', cat: 'msg', lv: 2, kind: 'msg',
    easy: '기호가 와야 할 자리에 이름이 나왔어요. 바로 앞의 낱말을 잘못 적었거나, 쉼표나 점을 빠뜨렸을 때예요.',
    pro: '따옴표 안의 이름은 대개 맞고 그 앞이 틀렸어요. const 를 cosnt 로 적으면 브라우저는 그것을 이름으로 읽어요. 이름 뒤에 이름이 또 오니, 맞게 적은 temp 가 엉뚱한 것이 돼요. console log 처럼 점을 빠뜨려도, 객체에서 값 뒤의 쉼표를 빠뜨려도 같아요. 이름 대신 문자열이나 숫자가 나오면 identifier 자리에 string 이나 number 라고 적혀요. 이 글이 뜨면 다른 줄이 다 맞아도 코드는 돌지 않아요.',
    tips: ['가리킨 줄이 멀쩡하면 바로 윗줄의 끝을 봐요. 여러 줄로 적은 객체는 빠진 쉼표가 거기 있어요.', 'const 나 function 이 편집기에서 다른 키워드와 같은 색이 아니면 철자가 틀린 거예요.'],
    bad: `cosnt temp = 18;

console.log(\`오늘 기온은 \${temp}도예요.\`);`,
    code: `const temp = 18;

console.log(\`오늘 기온은 \${temp}도예요.\`);`,
    says: ["SyntaxError: Unexpected identifier 'temp'", "SyntaxError: Unexpected identifier 'temp'", 'SyntaxError: unexpected token: identifier'],
    err: "^(?![^]*(?:JSON|an argument list|const declared|Try statements|import call|template literal|'fetch'\\. Expected ';' after))[^]*(?:Unexpected (?:identifier|string|number)(?!\\w)|unexpected token: identifier|missing (?:\\} after property list|\\] after element list))",
    see: ['reserved-words', 'const', 'object-literal', 'naming', 'msg-unexpected-token', 'msg-missing-paren'],
    kw: '아이덴티파이어 키워드 오타 철자 점 빠짐 쉼표 빠뜨림 콤마 cosnt funtion',
    mdn: 'Web/JavaScript/Reference/Errors/Unexpected_token',
  },
  {
    id: 'msg-unterminated-template', name: 'Missing } in template expression', ko: '안 닫은 템플릿 리터럴', cat: 'msg', lv: 2, kind: 'msg',
    easy: '백틱으로 감싼 글에서 ${ } 의 닫는 } 를 빠뜨렸어요. 그 뒤의 글까지 코드로 읽다가 막혔어요.',
    pro: "백틱 안에서는 ${ } 사이만 코드예요. 닫지 않으면 뒤에 오는 우리말까지 코드로 읽어요. 사파리가 '여행' 을 이름이라고 부르는 까닭이에요. 백틱(`)을 안 닫은 것은 조금 달라요. 그 뒤가 파일 끝까지 모두 글이 되어서, 크롬은 'Unexpected end of input' 이라고 해요. 코드 편집기에는 두 경우 모두 'Unterminated template literal' 이라고 뜨기도 해요. 어느 쪽이든 콘솔에는 오류만 남아요.",
    tips: ['편집기의 색을 봐요. ${ } 밖의 글과 안의 코드는 색이 달라서, 색이 어긋나기 시작한 곳이 안 닫은 곳이에요.', '${ } 안에 긴 식을 적으면 짝을 놓치기 쉬워요. 값을 먼저 변수에 담고 이름만 넣어요.'],
    bad: `const city = '제주';
const days = 3;

console.log(\`\${city 여행 \${days}일\`);`,
    code: `const city = '제주';
const days = 3;

console.log(\`\${city} 여행 \${days}일\`);`,
    says: ['SyntaxError: Missing } in template expression', "SyntaxError: Unexpected identifier '여행'. Expected a closing '}' following an expression in template literal.", 'SyntaxError: missing } in template string'],
    err: 'Unterminated template|missing \\} in template|following an expression in template literal|`` literal not terminated',
    see: ['template-literal', 'string-literal', 'msg-unexpected-end', 'msg-invalid-token', 'msg-unexpected-identifier'],
    kw: '백틱 안닫음 Unterminated template literal 템플릿 리터럴 달러 중괄호 역따옴표 문자열 변수 넣기 안됨',
    mdn: 'Web/JavaScript/Reference/Template_literals',
  },
  {
    id: 'msg-try-without-catch', name: 'Missing catch or finally after try', ko: 'catch 가 없는 try', cat: 'msg', lv: 2, kind: 'msg',
    easy: 'try { } 뒤에 catch 도 finally 도 없어요. 둘 중 하나가 바로 이어지지 않으면 코드가 시작되지 않아요.',
    pro: 'try 는 홀로 쓸 수 없는 문법이에요. 오류를 받아서 처리하려면 catch 를 적어요. 오류가 나든 안 나든 할 뒷정리가 있으면 finally 를 적어요. finally 만 적으면 오류는 잡히지 않고 그대로 밖으로 나가요. 오류 객체를 쓰지 않으면 catch 뒤의 ( ) 는 빼도 돼요. 사파리는 } 다음에 나온 console 을 먼저 탓하고, 진짜 까닭을 그 뒤에 덧붙여요.',
    tips: ['try 의 } 와 catch 사이에 다른 줄이 끼어도 나와요. 둘은 바로 이어져야 해요.', '오류만 없애려고 catch { } 를 비워 두지 않아요. 무엇이 잘못됐는지 아무도 모르게 돼요.'],
    bad: `const text = '맑음 18도';

try { console.log(JSON.parse(text)); }

console.log('읽기 끝');`,
    code: `const text = '맑음 18도';

try { console.log(JSON.parse(text)); }
catch { console.log('날씨 자료를 읽지 못했어요.'); }

console.log('읽기 끝');`,
    says: ['SyntaxError: Missing catch or finally after try', "SyntaxError: Unexpected identifier 'console'. Try statements must have at least a catch or finally block.", 'SyntaxError: missing catch or finally after try'],
    err: 'missing catch or finally|Try statements must have',
    see: ['try-catch', 'throw', 'error-types', 'json-parse', 'msg-json-token', 'msg-unexpected-token'],
    kw: '트라이 캐치 빠뜨림 예외 처리 파이널리 try 만 오류 잡기 안됨',
    mdn: 'Web/JavaScript/Reference/Statements/try...catch',
  },
  {
    id: 'msg-rest-last', name: 'Rest parameter must be last formal parameter', ko: '맨 뒤가 아닌 나머지', cat: 'msg', lv: 3, kind: 'msg',
    easy: '...items 처럼 남은 값을 모두 받는 이름 뒤에 다른 이름을 또 적었어요. 모두 받는 이름은 맨 뒤에 하나만 와요.',
    pro: 'rest parameter 는 점 셋을 붙여 나머지 값을 배열로 받는 이름이에요. 앞에서 다 받아 가면 뒤의 이름은 받을 것이 없으니 문법으로 막아 두었어요. 그래서 함수를 한 번도 부르지 않아도 나오고, 다른 줄도 돌지 않아요. 배열을 나눠 담는 const [...items, last] 도 안 돼요. 이때 크롬은 parameter 대신 element 라고 말해요.',
    tips: ['마지막 값만 따로 쓰고 싶으면 모두 받은 다음 items.at(-1) 로 꺼내요.', '부를 때 펼치는 점 셋은 어디에 와도 돼요. pack(...items, hat) 은 맞는 코드예요.', '나머지 이름 뒤에는 끝 쉼표도 못 찍어요. 줄을 나눠 적을 때 조심해요.'],
    bad: `function pack(...items, owner) {
  console.log(\`\${owner}의 준비물: \${items.join(', ')}\`);
}

pack('봄', '우산', '충전기');`,
    code: `function pack(owner, ...items) {
  console.log(\`\${owner}의 준비물: \${items.join(', ')}\`);
}

pack('봄', '우산', '충전기');`,
    says: ['SyntaxError: Rest parameter must be last formal parameter', "SyntaxError: Unexpected token ','. Rest parameter should be the last parameter in a function declaration.", 'SyntaxError: parameter after rest parameter'],
    err: 'Rest (?:parameter|element) must be last|Rest parameter should be the last|parameter after rest parameter|following a rest element|rest element may not have',
    see: ['op-rest', 'vs-spread-rest', 'function', 'arguments', 'array-at', 'destructuring-array'],
    kw: '나머지 매개변수 레스트 파라미터 점 세개 순서 맨 뒤 인수 여러개 받기',
    mdn: 'Web/JavaScript/Reference/Errors/Parameter_after_rest_parameter',
  },
  {
    id: 'msg-invalid-left', name: 'Invalid left-hand side in assignment', ko: '= 왼쪽이 틀림', cat: 'msg', lv: 2, kind: 'msg',
    easy: '= 의 왼쪽에 값을 담을 수 없는 것이 왔어요. 견주려던 자리에 === 대신 = 를 하나만 적었을 때 자주 나와요.',
    pro: 'left-hand side 는 = 의 왼쪽이에요. 거기에는 변수나 속성처럼 값을 담을 곳이 와야 해요. && 는 = 보다 먼저 묶여요. 그래서 이 코드는 앞의 조건 전체에 0 을 넣으라는 말이 되고, 시작도 하기 전에 막혀요. 조건이 temp = 0 하나뿐이고 temp 를 let 으로 만들었으면, 오류도 없이 0 이 들어가요. 더 찾기 어려운 실수예요. ?. 로 찾은 자리에도 값을 넣을 수 없어서 trip?.days = 3 도 이렇게 말해요.',
    tips: ['조건 안에 = 가 하나만 있는 곳을 찾아요. 견줄 때는 늘 === 를 써요.', "querySelector('#temp') = 18 도 안 돼요. 요소의 글을 바꾸려면 .textContent 에 넣어요."],
    bad: `const sky = '비';
const temp = 0;

if (sky === '비' && temp = 0) {
  console.log('길이 얼 수 있어요.');
}`,
    code: `const sky = '비';
const temp = 0;

if (sky === '비' && temp === 0) {
  console.log('길이 얼 수 있어요.');
}`,
    says: ['SyntaxError: Invalid left-hand side in assignment', "SyntaxError: Left hand side of operator '=' must be a reference.", 'SyntaxError: invalid assignment left-hand side'],
    err: 'Invalid left-hand side|invalid assignment left-hand side|Left (?:hand )?side of .* (?:is not|must be) a reference|that is not a reference|cannot assign to function call|invalid (?:increment/decrement operand|for-in/of left|destructuring (?:assignment )?target)',
    see: ['op-assign', 'op-equality', 'vs-equality', 'if', 'op-precedence', 'op-optional-chaining'],
    kw: '등호 하나 같다 비교 안됨 대입 왼쪽 조건문 오류 이퀄 두개 세개',
    mdn: 'Web/JavaScript/Reference/Errors/Invalid_assignment_left-hand_side',
  },
  {
    id: 'msg-return-outside', name: 'Illegal return statement', ko: '함수 밖의 return', cat: 'msg', lv: 2, kind: 'msg',
    easy: 'return 이 함수 밖에 있어요. 함수의 } 를 너무 일찍 닫아서 return 만 밖에 남았을 때 많이 봐요.',
    pro: 'return 은 함수를 끝내고 값을 돌려주는 말이라 함수 안에서만 써요. if 나 for 의 { } 는 함수가 아니에요. 그래서 그 안에 있어도, 바깥에 함수가 없으면 오류예요. 위에 있는 함수가 멀쩡해도 파일 전체가 같이 멈춰요. Node 의 require 를 쓰는 파일은 통째로 함수에 싸여 있어서 맨 바깥의 return 도 돼요. 그 코드를 브라우저로 옮기면 이 오류가 나요.',
    tips: ['맨 왼쪽에 붙어 있는 return 을 찾아요. 그 바로 위의 } 가 하나 많거나 너무 일찍 닫힌 거예요.', '코드를 도중에 멈추려던 것이라면 전체를 함수에 넣어요. 그 안에서는 return 으로 끝낼 수 있어요.'],
    bad: `function pickItem(sky) {
  if (sky === '맑음') return '모자';
}
return '우산';

console.log(pickItem('비'));`,
    code: `function pickItem(sky) {
  if (sky === '맑음') return '모자';
  return '우산';
}

console.log(pickItem('비'));`,
    says: ['SyntaxError: Illegal return statement', 'SyntaxError: Return statements are only valid inside functions.', 'SyntaxError: return not in function'],
    err: 'Illegal return statement|Return statements are only valid inside|return not in function',
    see: ['return', 'function', 'block', 'iife', 'msg-break-outside', 'msg-unexpected-token'],
    kw: '리턴 함수 바깥 중괄호 일찍 닫음 일리걸 리턴 안됨 코드 중단',
    mdn: 'Web/JavaScript/Reference/Errors/Bad_return',
  },
  {
    id: 'msg-break-outside', name: 'Illegal break statement', ko: '반복문 밖의 break', cat: 'msg', lv: 2, kind: 'msg',
    easy: 'break 를 감싼 반복문이나 switch 가 없어요. forEach() 는 반복문이 아니라 함수를 부르는 것이라서 그 안에서는 못 써요.',
    pro: 'break 는 자기가 든 함수 안에서만 반복문을 찾아요. forEach() 에 넘긴 화살표 함수는 새 함수라서, 바깥에 for 가 있어도 넘어가지 못해요. continue 도 같은 까닭으로 막혀요. 도중에 멈출 일이 있으면 for...of 로 바꿔요. 맞는 것 하나를 찾는 일이면 find(), 있는지만 알면 되면 some() 이 나아요. 둘 다 찾자마자 멈춰요.',
    tips: ['forEach() 안의 return 은 이번 차례만 끝내요. continue 처럼 일할 뿐, 나머지는 계속 돌아요.', '오류 글은 배열을 한 번도 돌기 전에 나와요. 첫 도시조차 안 찍혔다고 배열을 의심하지 않아요.'],
    bad: `const cities = ['서울', '부산', '제주'];

cities.forEach((city) => {
  if (city === '부산') break;
  console.log(city);
});`,
    code: `const cities = ['서울', '부산', '제주'];

for (const city of cities) {
  if (city === '부산') break;
  console.log(city);
}`,
    says: ['SyntaxError: Illegal break statement', "SyntaxError: 'break' is only valid inside a switch or loop statement.", 'SyntaxError: unlabeled break must be inside loop or switch'],
    err: "Illegal (?:break|continue) statement|'(?:break|continue)' is only valid inside|(?:unlabeled break|continue) must be inside|Undefined label|undeclared label|label not found",
    see: ['break', 'continue', 'for-of', 'array-for-each', 'vs-for-foreach', 'array-some'],
    kw: '브레이크 forEach 멈추기 반복 중단 continue 안됨 도중에 빠져나가기 일리걸',
    mdn: 'Web/JavaScript/Reference/Errors/Bad_break',
  },
  {
    id: 'msg-await-outside', name: 'await is only valid in async functions and the top level bodies of modules', ko: 'async 빠진 await', cat: 'msg', lv: 2, kind: 'msg',
    easy: 'await 는 async 를 붙인 함수 안에서만 쓸 수 있어요. 함수 앞에 async 를 빠뜨렸을 때 나와요.',
    pro: 'await 를 바로 감싼 함수에 async 가 있어야 해요. 그보다 바깥의 함수에만 있으면 소용없어요. map() 이나 forEach() 에 넘긴 콜백 안에서 자주 놓쳐요. 글의 뒷부분은 모듈이면 함수 밖 맨 바깥에서도 된다는 뜻이에요. 사파리는 await 를 이름으로 읽고 그 뒤의 fetch 가 엉뚱하다고만 해서 까닭이 안 보여요. 코드가 시작도 못 했으니 네트워크 창에도 그 요청은 없어요.',
    tips: ['맨 바깥에서 쓰려면 script 에 type="module" 을 적어요. 모듈이 아니면 async 함수로 감싸요.', 'async 를 붙인 함수는 값이 아니라 프로미스를 돌려줘요. 그 결과를 쓰는 쪽도 await 로 기다려야 해요.'],
    bad: `const url = 'data:application/json,{"city":"제주","temp":18}';

function showWeather() {
  const res = await fetch(url);
  const weather = await res.json();
  console.log(weather.city, weather.temp);
}

showWeather();`,
    code: `const url = 'data:application/json,{"city":"제주","temp":18}';

async function showWeather() {
  const res = await fetch(url);
  const weather = await res.json();
  console.log(weather.city, weather.temp);
}

showWeather();`,
    says: ['SyntaxError: await is only valid in async functions and the top level bodies of modules', "SyntaxError: Unexpected identifier 'fetch'. Expected ';' after variable declaration.", 'SyntaxError: await is only valid in async functions, async generators and modules'],
    err: "await is only valid|for.await.* (?:can only be used|is only valid) in|Unexpected identifier 'fetch'\\. Expected ';' after variable declaration|Unexpected reserved word|Cannot use 'await' as an identifier|await is a reserved identifier|await is not defined|Can't find variable: await(?!\\w)",
    see: ['await', 'async-function', 'module-script', 'async-in-loops', 'fetch', 'msg-import-outside'],
    kw: '어웨이트 어싱크 빠뜨림 기다리기 안됨 fetch 안됨 비동기 reserved word',
    mdn: 'Web/JavaScript/Reference/Errors/Bad_await',
  },
  {
    id: 'msg-import-outside', name: 'Cannot use import statement outside a module', ko: '모듈이 아닌 import', cat: 'msg', lv: 2, kind: 'msg',
    easy: 'import 는 모듈로 부른 파일에서만 쓸 수 있어요. script 태그에 type="module" 을 적지 않았을 때 나와요.',
    pro: `script 태그로 부른 파일은 따로 말하지 않으면 모듈이 아니에요. type="module" 은 HTML 이 처음 부르는 파일에만 적으면 돼요. 거기서 import 한 파일은 저절로 모듈이 돼요. export 를 쓴 파일을 보통 스크립트로 불러도 비슷한 오류가 나요. 크롬은 그때 "Unexpected token 'export'" 라고 해요. 어느 쪽이든 그 파일은 한 줄도 돌지 않아요. 보통 스크립트에서도 import() 처럼 괄호를 붙인 꼴은 쓸 수 있어요.`,
    tips: ['type="module" 을 적은 다음에는 파일을 두 번 눌러 열지 말고 개발 서버로 열어요. 파일로 열면 모듈을 못 불러와요.', 'Node 에서 나면 파일 이름의 끝을 .mjs 로 바꿔요. package.json 에 "type": "module" 을 적어도 돼요.'],
    norun: true,
    bad: `// index.html: <script src="main.js"></script>

// main.js
import { total } from './cost.js';`,
    code: `// index.html: <script type="module" src="main.js"></script>

// main.js
import { total } from './cost.js';`,
    says: ['SyntaxError: Cannot use import statement outside a module', "SyntaxError: Unexpected token '{'. import call expects one or two arguments.", 'SyntaxError: import declarations may only appear at top level of a module'],
    err: "Cannot use (?:import statement|'import\\.meta') outside a module|import call expects|(?:import|export) declarations may only appear|import\\.meta (?:is only valid|may only appear)|Unexpected (?:token|keyword) 'export'",
    see: ['module-script', 'import', 'export', 'import-dynamic', 'html:vs-script-module', 'msg-await-outside'],
    kw: '임포트 안됨 모듈 설정 type module 익스포트 export 안됨 불러오기 노드 node',
    mdn: 'Web/JavaScript/Reference/Errors/import_decl_module_top_level',
  },
  {
    id: 'msg-json-end', name: 'Unexpected end of JSON input', ko: '빈 글을 JSON 으로 읽음', cat: 'msg', lv: 2, kind: 'msg',
    easy: 'JSON 으로 읽을 글이 비어 있어요. 아무것도 안 적은 입력 칸이나, 서버가 내용 없이 보낸 답을 읽었을 때 나와요.',
    pro: "코드의 괄호가 아니라 JSON.parse() 에 넣은 글이 끝나 버렸다는 뜻이에요. 빈 문자열은 빈 배열도 null 도 아니라서 읽을 수 없어요. 글이 [ 나 : 뒤처럼 값이 올 자리에서 끊겨도 나와요. 다른 데서 끊기면 크롬은 'Unterminated string' 처럼 다르게 말해요. res.json() 에서 나면 답의 본문이 빈 거예요. 이때 사파리는 JSON 이라는 말 없이 글의 꼴이 맞지 않는다고만 해요.",
    tips: ['읽기 바로 전에 글의 length 를 찍어 봐요. 0 이면 JSON 문법이 아니라 글을 가져온 곳을 살펴요.', 'localStorage 에 없는 이름이면 빈 글이 아니라 null 이 와요. JSON.parse(null) 은 오류 없이 null 이에요.', '답이 비어 올 수 있으면 res.text() 로 받고, 글이 있을 때만 JSON.parse() 해요.'],
    bad: `const saved = '';

const items = JSON.parse(saved);
console.log(\`준비물 \${items.length}개\`);`,
    code: `const saved = '';

const items = JSON.parse(saved || '[]');
console.log(\`준비물 \${items.length}개\`);`,
    says: ['SyntaxError: Unexpected end of JSON input', 'SyntaxError: JSON Parse error: Unexpected EOF', 'SyntaxError: JSON.parse: unexpected end of data at line 1 column 1 of the JSON data'],
    err: 'end of JSON input|JSON Parse error: (?:Unexpected EOF|Unterminated string)|Unterminated string in JSON|JSON\\.parse: (?:unexpected end of data|end of data|unterminated string)',
    see: ['json-parse', 'json-stringify', 'local-storage', 'response-json', 'op-logical', 'msg-json-token'],
    kw: '제이슨 파싱 빈 문자열 빈 응답 저장한 값 없음 JSON.parse 안됨 204 res.json',
    mdn: 'Web/JavaScript/Reference/Errors/JSON_bad_parse',
  },
  {
    id: 'msg-json-token', name: 'Unexpected token … is not valid JSON', ko: '꼴이 틀린 JSON', cat: 'msg', lv: 2, kind: 'msg',
    easy: 'JSON 으로 읽은 글의 꼴이 맞지 않아요. 끝 쉼표, 작은따옴표, 주석은 JS 에서는 되지만 JSON 에서는 안 돼요.',
    pro: "token 뒤의 글자가 걸린 글자이고, 그 뒤의 긴 글이 읽던 글이에요. ] 에서 걸렸으면 바로 앞의 쉼표를 지워요. 객체의 끝 쉼표면 크롬은 'Expected double-quoted property name' 이라고 해요. < 에서 걸렸으면 JSON 이 아니라 HTML 이 온 거예요. 주소가 틀려서 404 페이지를 받았을 때가 많아요. 글에 undefined 나 [object Object] 가 보이면 JSON 글이 아닌 값을 넣은 거예요. 이미 객체라면 JSON.parse() 가 필요 없어요. 파이어폭스는 걸린 자리를 line 과 column 으로 알려 줘요.",
    tips: ['JSON 글은 손으로 잇지 말고, 객체를 만들어 JSON.stringify() 로 바꿔요. 꼴이 틀릴 일이 없어요.', 'res.json() 에서 나면 먼저 res.ok 를 봐요. 실제로 온 글은 개발자 도구의 네트워크 창에서 볼 수 있어요.'],
    bad: `const saved = '["우산", "충전기", "물병",]';

const items = JSON.parse(saved);
console.log(items);`,
    code: `const saved = '["우산", "충전기", "물병"]';

const items = JSON.parse(saved);
console.log(items);`,
    says: [`SyntaxError: Unexpected token ']', "["우산", "충전기", "물병",]" is not valid JSON`, 'SyntaxError: JSON Parse error: Unexpected comma at the end of array expression', 'SyntaxError: JSON.parse: unexpected character at line 1 column 20 of the JSON data'],
    err: 'is not valid JSON|(?:in|after) JSON at position|JSON Parse error: (?!Unexpected EOF|Unterminated string)|JSON\\.parse: (?!unexpected end|end of data|unterminated string)',
    see: ['json-parse', 'json-stringify', 'try-catch', 'response-json', 'msg-json-end', 'object-literal'],
    kw: '제이슨 파싱 오류 JSON.parse 안됨 끝 쉼표 작은따옴표 HTML 이 옴 object Object doctype',
    mdn: 'Web/JavaScript/Reference/Errors/JSON_bad_parse',
  },
  {
    id: 'msg-json-circular', name: 'Converting circular structure to JSON', ko: '돌고 도는 객체', cat: 'msg', lv: 2, kind: 'msg',
    easy: '객체 둘이 서로를 담고 있어서 JSON 글로 적을 수 없어요. 속을 따라가면 처음 객체로 돌아와서 끝이 나지 않아요.',
    pro: '크롬은 글 아래에 돌아온 길을 그려 줘요. starting at 이 출발한 객체예요. 맨 아래 closes the circle 이 붙은 속성에서 처음으로 되돌아와요. 그 속성에 객체 대신 이름이나 번호를 담으면 풀려요. 여러 객체를 거쳐 멀리 돌아와도 마찬가지예요. window 처럼 안에 자기 자신이 든 큰 객체를 통째로 넣었을 때도 나와요.',
    tips: ["보낼 것만 고르면 돼요. JSON.stringify(trip, ['city', 'days']) 처럼 둘째 자리에 속성 이름을 적어요.", '똑같은 객체를 하나 더 만들려던 것이라면 structuredClone() 을 써요. 돌고 도는 객체도 그대로 복사해요.'],
    bad: `const trip = { city: '제주' };
const hotel = { name: '바다 숙소', trip };
trip.hotel = hotel;

console.log(JSON.stringify(trip));`,
    code: `const trip = { city: '제주' };
const hotel = { name: '바다 숙소', trip: trip.city };
trip.hotel = hotel;

console.log(JSON.stringify(trip));`,
    says: ['TypeError: Converting circular structure to JSON', 'TypeError: JSON.stringify cannot serialize cyclic structures.', 'TypeError: cyclic object value'],
    err: 'Converting circular structure to JSON|cannot serialize cyclic structures|cyclic object value',
    see: ['json-stringify', 'object-reference', 'structured-clone', 'weak-set', 'msg-json-token', 'recursion'],
    kw: '순환 참조 서큘러 서로 참조 JSON.stringify 안됨 제이슨 변환 무한 cyclic',
    mdn: 'Web/JavaScript/Reference/Errors/Cyclic_object_value',
  },
  {
    id: 'msg-not-iterable', name: 'x is not iterable', ko: '하나씩 못 꺼내는 값', cat: 'msg', lv: 2, kind: 'msg',
    easy: 'for...of 로 하나씩 꺼내려 했는데, 그럴 수 있는 값이 아니에요. 배열인 줄 알고 객체를 넣었을 때 자주 봐요.',
    pro: 'iterable 은 값을 하나씩 차례로 내주는 것을 말해요. 배열, 문자열, Map, Set 이 그래요. { } 로 만든 객체는 아니에요. 객체는 Object.values() 로 값을 뽑아서 돌아요. 이름도 필요하면 Object.entries() 를 써요. 값이 undefined 여도 크롬은 똑같이 말해요. 그때는 객체가 아니라 아직 안 온 자료예요. [...temps] 로 펼치거나 [ ] 로 나눠 담는 것도 하나씩 꺼내는 일이라 같은 오류가 나요.',
    tips: ['서버에서 받은 답이면 통째로 찍어 봐요. 배열이 바로 오지 않고 items 같은 속성 안에 들어 있을 때가 많아요.', '{ ...temps } 처럼 객체 안에 펼치는 것은 돼요. [ ] 나 함수의 ( ) 안에 펼칠 때만 걸려요.'],
    bad: `const temps = { 서울: 18, 부산: 21, 제주: 23 };

for (const temp of temps) {
  console.log(\`\${temp}도\`);
}`,
    code: `const temps = { 서울: 18, 부산: 21, 제주: 23 };

for (const temp of Object.values(temps)) {
  console.log(\`\${temp}도\`);
}`,
    says: ['TypeError: temps is not iterable', 'TypeError: {} is not iterable', 'TypeError: temps is not iterable'],
    err: "is not (?:async )?iterable|Spread syntax requires|is not an object \\(evaluating '(?:Promise\\.|\\[[^\\]]*\\]'|[^'.(]* of )|should have an iterator symbol|Array\\.from requires|can't access property Symbol\\.iterator|is not a function or its return value",
    see: ['for-of', 'object-values', 'object-entries', 'vs-for-of-in', 'op-spread', 'symbol-iterator'],
    kw: '이터러블 반복 안됨 객체 반복 for of 안됨 전개 펼치기 안됨 돌릴 수 없음',
    mdn: 'Web/JavaScript/Reference/Errors/is_not_iterable',
  },
  {
    id: 'msg-destructure', name: "Cannot destructure property 'x' of 'y' as it is undefined.", ko: '빈 값에서 나눠 담기', cat: 'msg', lv: 2, kind: 'msg',
    easy: '{ } 로 속성을 나눠 담으려 했는데 = 오른쪽이 비어 있어요. 꺼낼 객체가 undefined 나 null 이에요.',
    pro: 'property 뒤는 꺼내려던 속성이고, 비어 있는 것은 of 뒤의 값이에요. 그러니 속성이 아니라 of 뒤를 고쳐요. 없을 수도 있으면 ?? 뒤에 대신 쓸 객체를 적어요. 함수의 ( ) 안에서 바로 나눠 담는데 값을 안 넣고 불러도 나와요. 그때는 function show({ city } = {}) 처럼 기본값을 적어요. 기본값은 undefined 에만 쓰여요. null 을 넣으면 그대로 오류예요. 객체는 있고 속성만 없으면 오류 없이 undefined 가 담겨요.',
    tips: ['of 뒤에 적힌 것을 나눠 담기 바로 윗줄에서 찍어 봐요. 그 값이 언제 비는지 보면 까닭이 나와요.', '빈 객체 {} 로 오류만 막으면 화면에 undefined 라고 적힐 수 있어요. 보여 줄 값까지 함께 적어요.'],
    bad: `const trips = [{ city: '제주', days: 3 }];

const { city, days } = trips[1];
console.log(\`\${city} \${days}일\`);`,
    code: `const trips = [{ city: '제주', days: 3 }];

const { city, days } = trips[1] ?? { city: '미정', days: 0 };
console.log(\`\${city} \${days}일\`);`,
    says: ["TypeError: Cannot destructure property 'city' of 'trips[1]' as it is undefined.", "TypeError: Cannot destructure property 'city' from null or undefined value", 'TypeError: trips[1] is undefined'],
    err: "Cannot destructure|cannot be destructured|(?:null|undefined) has no properties|TypeError: (?!can't )[^:]+ is (?:null|undefined)(?:$|\\s)",
    see: ['destructuring-object', 'default-parameters', 'op-nullish', 'msg-read-undefined', 'msg-not-iterable', 'undefined'],
    kw: '구조 분해 할당 비구조화 디스트럭처링 props undefined 기본값 나눠 담기 안됨',
    mdn: 'Web/JavaScript/Reference/Errors/No_properties',
  },
  {
    id: 'msg-null-to-object', name: 'Cannot convert undefined or null to object', ko: '빈 값을 객체로 씀', cat: 'msg', lv: 2, kind: 'msg',
    easy: 'Object.entries() 같은 함수에 객체 대신 null 이나 undefined 를 넣었어요. 넣은 자료가 비어 있다는 뜻이에요.',
    pro: '이 함수들은 넣은 값을 먼저 객체로 바꿔서 살펴요. 숫자나 문자열은 바꿀 수 있지만 null 과 undefined 만은 안 돼요. 크롬과 파이어폭스는 어느 변수인지 알려 주지 않으니 괄호 안에 넣은 것을 직접 봐야 해요. 비어 있어도 괜찮은 자료면 ?? {} 를 붙여 빈 객체를 대신 넣어요. 돌 것이 없으니 조용히 지나가요. Object.assign() 은 첫째 자리만 비면 안 돼요. 그 뒤의 null 은 건너뛰어요.',
    tips: ["typeof null 은 'object' 라서 typeof 로 거르면 null 이 새어 들어와요. 값이 null 인지 따로 봐요.", '서버가 자료가 없을 때 {} 대신 null 을 보내기도 해요. 늘 객체가 온다고 믿지 않아요.'],
    bad: `const weather = { city: '제주', temps: null };

const days = Object.entries(weather.temps);
console.log(\`기온 기록 \${days.length}일\`);`,
    code: `const weather = { city: '제주', temps: null };

const days = Object.entries(weather.temps ?? {});
console.log(\`기온 기록 \${days.length}일\`);`,
    says: ['TypeError: Cannot convert undefined or null to object', 'TypeError: Object.entries requires that input parameter not be null or undefined', "TypeError: can't convert null to object"],
    err: "convert undefined or null to object|can't convert (?:undefined|null) to object|requires that input parameter not be null or undefined|is not an object \\(evaluating 'Object\\.",
    see: ['object-entries', 'object-keys', 'op-nullish', 'vs-null-undefined', 'msg-read-null', 'msg-destructure'],
    kw: '널을 객체로 Object.keys 안됨 Object.entries 안됨 빈 객체 변환 안됨 서버 null',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Object/entries',
  },
  {
    id: 'msg-call-stack', name: 'Maximum call stack size exceeded', ko: '끝없이 부르는 함수', cat: 'msg', lv: 2, kind: 'msg',
    easy: '함수가 자기 자신을 멈추지 않고 불렀어요. 멈추는 조건이 없거나, 있어도 거기에 닿지 못할 때 나와요.',
    pro: '함수를 부를 때마다 돌아올 자리가 하나씩 쌓여요. 이것을 콜 스택이라고 해요. 쌓을 자리가 다 차면 브라우저가 멈춰 세워요. 몇 번까지 되는지는 브라우저와 함수마다 달라요. 같은 코드도 크롬은 만 번 안팎, 사파리는 몇만 번까지 가요. 함수 둘이 서로를 불러도 쌓여요. get city() 안에서 this.city 를 읽는 것도 자기를 다시 부르는 일이에요. 파이어폭스는 RangeError 대신 InternalError 로 알려요.',
    tips: ['오류 옆의 세모를 눌러 펼치면 같은 함수 이름이 줄줄이 나와요. 그 함수의 멈추는 줄부터 봐요.', '멈추는 조건은 days === 0 보다 days <= 0 이 안전해요. 2.5 를 넣으면 0 을 지나쳐서 끝없이 내려가요.'],
    bad: `const totalCost = (days) => 40000 + totalCost(days - 1);

console.log(totalCost(3));`,
    code: `const totalCost = (days) => (days <= 0 ? 0 : 40000 + totalCost(days - 1));

console.log(totalCost(3));`,
    says: ['RangeError: Maximum call stack size exceeded', 'RangeError: Maximum call stack size exceeded.', 'InternalError: too much recursion'],
    err: 'Maximum call stack size exceeded|too much recursion',
    see: ['recursion', 'return', 'getter-setter', 'error-types', 'msg-json-circular', 'while'],
    kw: '스택 오버플로 스택 초과 재귀 무한 반복 무한 호출 콜스택 맥시멈',
    mdn: 'Web/JavaScript/Reference/Errors/Too_much_recursion',
  },
  {
    id: 'msg-array-length', name: 'Invalid array length', ko: '만들 수 없는 칸 수', cat: 'msg', lv: 3, kind: 'msg',
    easy: '배열의 칸 수로 음수나 소수를 넣었어요. 나누기나 빼기로 셈한 수를 new Array() 에 그대로 넣었을 때 나와요.',
    pro: '칸 수는 0 이상의 정수여야 하고, 4294967295 를 넘을 수 없어요. length 에 -1 을 넣어 칸을 줄이려 해도 같은 오류예요. 남는 것도 한 칸이 있어야 하면 Math.ceil() 로 올려요. 버려도 되면 Math.floor() 로 내려요. 숫자가 아닌 것을 넣으면 오류 대신 뜻이 달라져요. new Array(3) 은 빈 칸 셋이지만, 글자로 된 3 을 넣으면 그 글자 하나가 든 배열이 돼요.',
    tips: ['Array.from({ length: n }) 은 소수를 내리고 음수는 빈 배열로 만들어요. 오류가 안 나는 만큼 틀린 셈을 놓치기 쉬워요.'],
    bad: `const people = 5;
const rooms = new Array(people / 2).fill('2인실');

console.log(rooms);`,
    code: `const people = 5;
const rooms = new Array(Math.ceil(people / 2)).fill('2인실');

console.log(rooms);`,
    says: ['RangeError: Invalid array length', 'RangeError: Array length must be a positive integer of safe magnitude.', 'RangeError: invalid array length'],
    err: 'Invalid (?:typed )?array (?:buffer )?length|Array length must be a positive integer|Array size is not a small|length cannot be negative',
    see: ['array-fill', 'array-from', 'array-literal', 'math-ceil', 'array-holes', 'msg-repeat-count'],
    kw: '배열 길이 크기 음수 소수 new Array 안됨 칸 수 범위 초과',
    mdn: 'Web/JavaScript/Reference/Errors/Invalid_array_length',
  },
  {
    id: 'msg-digits-range', name: 'toFixed() digits argument must be between 0 and 100', ko: '범위를 벗어난 자릿수', cat: 'msg', lv: 3, kind: 'msg',
    easy: 'toFixed() 에 넣는 자릿수는 0 에서 100 까지예요. 천 단위로 반올림하려고 음수를 넣으면 이렇게 막혀요.',
    pro: 'digits argument 는 소수점 아래에 남길 자릿수예요. 음수를 넣어도 소수점 위쪽을 다듬어 주지 않아요. 그럴 때는 1000 으로 나눠 반올림하고 다시 1000 을 곱해요. 형제 메서드도 범위가 있어요. toPrecision() 은 1 에서 100, toExponential() 은 0 에서 100 이에요. 파이어폭스는 메서드 이름 없이 precision 이라고만 해서 어느 쪽인지 그 줄을 봐야 알아요.',
    tips: ['자릿수 자리에 NaN 이 들어가면 오류도 없이 0 으로 쳐요. 소수점 아래가 모두 사라졌다면 넣은 값을 봐요.', '사용자가 고른 자릿수는 Math.min() 과 Math.max() 로 0 에서 100 사이에 먼저 가둬요.'],
    bad: `const budget = 123456;

console.log(budget.toFixed(-3));`,
    code: `const budget = 123456;

console.log(Math.round(budget / 1000) * 1000);`,
    says: ['RangeError: toFixed() digits argument must be between 0 and 100', 'RangeError: toFixed() argument must be between 0 and 100', 'RangeError: precision -3 out of range'],
    err: 'to(?:Fixed|Precision|Exponential)\\(\\) (?:digits )?argument must be between|precision -?\\d+ out of range|FractionDigits (?:value )?is out of range|invalid digits value',
    see: ['to-fixed', 'to-precision', 'math-round', 'vs-rounding', 'to-locale-string', 'msg-repeat-count'],
    kw: '소수 자릿수 투픽스드 toPrecision 반올림 천 단위 음수 자리 범위 오류',
    mdn: 'Web/JavaScript/Reference/Errors/Precision_range',
  },
  {
    id: 'msg-repeat-count', name: 'Invalid count value: -1', ko: '0 보다 작은 횟수', cat: 'msg', lv: 3, kind: 'msg',
    easy: 'repeat() 에 음수를 넣었어요. 남은 칸을 빼기로 셈했는데 이미 다 채우고 넘쳤을 때 나와요.',
    pro: 'count value 뒤의 수가 정말로 넣은 횟수예요. 0 은 괜찮아요. 빈 문자열이 나와요. 소수는 내려서 쓰고, NaN 은 0 으로 쳐요. 안 되는 횟수는 음수와 Infinity 예요. 사파리와 파이어폭스는 넣은 수를 알려 주지 않으니, 셈한 값을 먼저 변수에 담아 찍어 봐요. 횟수가 맞아도 만들 글이 너무 길면 오류가 나요. 그때 크롬은 문자열의 길이가 잘못됐다고 말해요.',
    tips: ['빼기로 얻은 횟수는 늘 Math.max(0, …) 로 감싸요. 넘친 날에도 빈 문자열이 되어 지나가요.', '글자 수를 맞추려던 것이라면 padEnd() 를 써요. 이미 길면 그대로 두니 음수 걱정이 없어요.'],
    bad: `const goal = 5;
const visited = 6;

console.log('●'.repeat(visited) + '○'.repeat(goal - visited));`,
    code: `const goal = 5;
const visited = 6;

console.log('●'.repeat(visited) + '○'.repeat(Math.max(0, goal - visited)));`,
    says: ['RangeError: Invalid count value: -1', 'RangeError: String.prototype.repeat argument must be greater than or equal to 0 and not be Infinity', 'RangeError: repeat count must be non-negative'],
    err: 'Invalid count value|repeat argument must be|repeat count must be',
    see: ['string-repeat', 'string-pad-start', 'math-max', 'infinity', 'msg-array-length', 'msg-digits-range'],
    kw: '리피트 반복 횟수 음수 별점 동그라미 진행 막대 글자 되풀이 안됨',
    mdn: 'Web/JavaScript/Reference/Errors/Negative_repetition_count',
  },
  {
    id: 'msg-invalid-date', name: 'Invalid time value', ko: '읽지 못한 날짜', cat: 'msg', lv: 2, kind: 'msg',
    easy: '날짜로 읽을 수 없는 글을 new Date() 에 넣었어요. 만들 때는 조용히 지나가고, 그 날짜를 쓰려는 순간 오류가 나요.',
    pro: "오류를 내는 것은 new Date() 가 아니라 그 뒤의 toISOString() 이에요. Intl.DateTimeFormat 으로 꾸밀 때도 나와요. toLocaleDateString() 은 오류도 내지 않아요. 대신 'Invalid Date' 라는 글자를 돌려줘서 화면에 그대로 찍혀요. 어느 브라우저나 읽는 꼴은 2026-12-24 와 2026-12-24T10:00 이에요. 2026.12.24 는 크롬이 읽어도 사파리는 못 읽어요.",
    tips: ['날짜를 만든 바로 다음에 Number.isNaN(date.getTime()) 을 봐요. true 면 못 읽은 날짜예요.', '내 컴퓨터에서는 되고 아이폰에서만 안 된다면 날짜를 적은 꼴부터 의심해요.', '연, 월, 일을 따로 받았다면 new Date(2026, 11, 24) 로 만들어요. 달은 0 부터 세서 11 이 12월이에요.'],
    bad: `const start = new Date('2026년 12월 24일').toISOString();

console.log(start);`,
    code: `const start = new Date('2026-12-24').toISOString();

console.log(start);`,
    says: ['RangeError: Invalid time value', 'RangeError: Invalid Date', 'RangeError: invalid date'],
    err: '(?:^|RangeError: )Invalid (?:time value|date)(?!\\w)|date value is not finite|Passed date is out of range',
    see: ['date-new', 'date-parse', 'date-to-iso-string', 'intl-date-time-format', 'number-is-nan', 'html:input-date'],
    kw: '인밸리드 데이트 Invalid Date 날짜 변환 안됨 사파리 날짜 아이폰 날짜 NaN 시간 오류',
    mdn: 'Web/JavaScript/Reference/Errors/Invalid_date',
  },
  {
    id: 'msg-reduce-empty', name: 'Reduce of empty array with no initial value', ko: '빈 배열의 reduce', cat: 'msg', lv: 2, kind: 'msg',
    easy: '빈 배열에 reduce() 를 썼는데 처음 값을 적지 않았어요. 더할 것이 하나도 없어서 돌려줄 값을 정하지 못해요.',
    pro: 'initial value 는 reduce() 의 둘째 자리에 적는 처음 값이에요. 안 적으면 배열의 첫 칸을 대신 쓰는데, 빈 배열에는 그 칸이 없어요. 0 을 적어 두면 빈 배열일 때 0 이 그대로 결과가 돼요. 값이 하나라도 있으면 안 적어도 잘 되니 시험할 때는 모르고 지나가요. filter() 로 걸러서 하나도 안 남은 날에야 나타나요.',
    tips: ['처음 값은 모으려는 것과 같은 종류로 적어요. 합계는 0, 글은 빈 문자열, 객체는 {} 예요.', '가장 높은 기온을 찾을 때 0 을 적으면 모두 영하인 날 0 이 나와요. 이때는 -Infinity 를 적어요.'],
    bad: `const costs = [];
const total = costs.reduce((sum, cost) => sum + cost);

console.log(\`오늘 쓴 돈 \${total}원\`);`,
    code: `const costs = [];
const total = costs.reduce((sum, cost) => sum + cost, 0);

console.log(\`오늘 쓴 돈 \${total}원\`);`,
    says: ['TypeError: Reduce of empty array with no initial value', 'TypeError: reduce of empty array with no initial value', 'TypeError: reduce of empty array with no initial value'],
    err: 'reduce(?:Right)? of (?:empty|a done)|requires an initial value',
    see: ['array-reduce', 'array-filter', 'infinity', 'math-max', 'array-literal', 'msg-read-undefined'],
    kw: '리듀스 초깃값 초기값 합계 더하기 빈 배열 안됨 누적',
    mdn: 'Web/JavaScript/Reference/Errors/Reduce_of_empty_array_with_no_initial_value',
  },
  {
    id: 'msg-bigint-mix', name: 'Cannot mix BigInt and other types, use explicit conversions', ko: 'BigInt 와 숫자 섞기', cat: 'msg', lv: 3, kind: 'msg',
    easy: '끝에 n 이 붙은 큰 정수(BigInt)를 보통 숫자와 함께 셈했어요. 둘은 종류가 달라서 한쪽에 맞춰야 해요.',
    pro: 'explicit conversions 는 저절로 바꿔 주지 않으니 직접 바꾸라는 말이에요. 저절로 바꾸면 큰 수의 끝자리나 소수점 아래가 사라질 수 있어서예요. 작은 수에 n 을 붙이거나 BigInt() 로 감싸요. 거꾸로 Number() 로 바꾸면 9007199254740991 을 넘는 수는 끝자리가 달라질 수 있어요. 셈이 아닌 일은 섞어도 돼요. 1n < 2 는 견줄 수 있고, 글에 이어 붙이는 것도 괜찮아요.',
    tips: ['Math.max() 같은 Math 함수는 BigInt 를 받지 않아요. 오류 글도 조금 달라서 숫자로 못 바꾼다고 해요.', '앞에 + 를 붙여 숫자로 바꾸는 것도 안 돼요. Number(1n) 으로 적어요.', 'JSON.stringify() 도 BigInt 를 못 적어요. 보내기 전에 String() 으로 글로 바꿔요.'],
    bad: `const steps = 9007199254740993n;

console.log(steps + 1);`,
    code: `const steps = 9007199254740993n;

console.log(steps + 1n);`,
    says: ['TypeError: Cannot mix BigInt and other types, use explicit conversions', 'TypeError: Invalid mix of BigInt and other type in addition.', "TypeError: can't convert BigInt to number"],
    err: "Cannot mix BigInt|Invalid mix of BigInt|can't convert BigInt to number|convert a BigInt value to a number|from 'BigInt' to 'number'",
    see: ['bigint', 'number-type', 'type-conversion', 'op-arithmetic', 'json-stringify', 'msg-symbol-string'],
    kw: '빅인트 큰 정수 더하기 안됨 n 붙은 숫자 타입 섞기 변환',
    mdn: 'Web/JavaScript/Reference/Errors/Cant_convert_BigInt_to_number',
  },
  {
    id: 'msg-symbol-string', name: 'Cannot convert a Symbol value to a string', ko: '글이 못 되는 심볼', cat: 'msg', lv: 3, kind: 'msg',
    easy: '심볼을 글에 이어 붙이려 했어요. 심볼은 서로 겹치지 않는 이름표라서, 저절로 글로 바뀌지 않아요.',
    pro: '템플릿 리터럴과 + 는 숫자나 배열을 알아서 글로 바꿔요. 심볼만은 일부러 막아 두었어요. 글이 되어 버리면 겹치지 않는다는 뜻이 사라져서예요. 만들 때 적은 설명이 필요하면 description 을 읽어요. String(id) 처럼 직접 바꾸는 것은 막지 않아요. 이때는 설명뿐 아니라 Symbol( ) 이라는 겉모양까지 나와요. console.log(id) 로 따로 찍는 것도 괜찮아요.',
    tips: ['Reflect.ownKeys() 로 꺼낸 이름에는 심볼도 섞여 있어요. 글에 넣기 전에 String() 으로 감싸요.', '배열에 든 심볼은 join() 에서 걸려요. 글에 이은 적이 없는데 나오면 배열을 봐요.'],
    bad: `const id = Symbol('제주');

console.log(\`이름표: \${id}\`);`,
    code: `const id = Symbol('제주');

console.log(\`이름표: \${id.description}\`);`,
    says: ['TypeError: Cannot convert a Symbol value to a string', 'TypeError: Cannot convert a symbol to a string', "TypeError: can't convert symbol to string"],
    err: "convert a Symbol(?: value)? to a (?:string|number)|can't convert symbol to",
    see: ['symbol', 'symbol-for', 'template-literal', 'string-convert', 'reflect', 'msg-bigint-mix'],
    kw: '심볼 문자열 변환 안됨 이름표 템플릿 문자열 symbol toString',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Symbol',
  },
] satisfies JsEntry[]

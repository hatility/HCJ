// 헷갈리는 짝: 비슷한 문법 · 메서드를 나란히 견줘요. 표(vs)의 한 줄은 [견줄 것, 첫째는, 둘째는 …] 이에요
import type { JsEntry } from '../../types'

export default [
  {
    id: 'vs-equality', name: '== / ===', ko: '바꿔서, 그대로 견주기', cat: 'vs', lv: 2, kind: 'vs',
    easy: '둘 다 두 값이 같은지 견줘요. === 는 종류까지 같아야 같다고 하고, == 는 종류가 다르면 한쪽을 바꿔서 견줘요. 답을 짐작하기 쉬운 === 를 늘 써요.',
    pro: "== 가 바꾸는 규칙은 정해져 있어요. 문자열과 숫자가 만나면 문자열을 숫자로, 참과 거짓은 먼저 1 과 0 으로 바꿔요. 그래서 true == '1' 은 참인데 true == 'true' 는 거짓이에요. 배열은 문자열이 되어서 [1, 2] == '1,2' 도 참이에요. null 과 undefined 는 서로하고만 같아서 null == 0 은 거짓이에요. 종류가 같은 두 값은 == 로 견줘도 === 와 답이 같아요.",
    tips: ['입력 칸의 값은 늘 문자열이라 input.value === 3 은 언제나 거짓이에요. Number() 로 바꾼 뒤 견줘요.', "switch 의 case 와 배열의 indexOf 도 === 로 봐요. 그래서 '3' 은 3 에 안 걸려요."],
    code: `console.log(3 == '3');
console.log(3 === '3');

console.log(0 == '');
console.log(0 == '0', '' == '0');
console.log(true == 1, true == '1', true == 'true');
console.log(null == 0, null == undefined);`,
    vs: {
      of: ['==', '==='],
      rows: [
        ['종류가 다르면', '한쪽을 바꿔서 견줘요', '바로 거짓이에요'],
        ["3 과 '3'", '같아요', '달라요'],
        ['빈 값끼리', 'null 과 undefined 가 같아요', 'null 과 undefined 가 달라요'],
        ['NaN 끼리', '달라요', '달라요'],
        ['뒤집은 것', '!=', '!=='],
        ['알맞은 곳', '빈 값 거를 때, value == null', '그 밖의 모든 곳'],
      ],
    },
    see: ['op-equality', 'type-conversion', 'object-is', 'vs-null-undefined', 'vs-index-of-includes', 'switch'],
    kw: '이퀄 두 개 세 개 차이 등호 두개 세개 느슨한 비교 엄격한 비교 동등 일치 연산자 같은데 false',
  },
  {
    id: 'vs-let-const-var', name: 'let / const / var', ko: '다시 넣기, 사는 곳', cat: 'vs', lv: 2, kind: 'vs',
    easy: '셋 다 값에 이름을 붙여요. 먼저 const 로 만들고, 나중에 다른 값을 넣어야 하면 let 으로 바꿔요. var 는 옛 방식이라 새 코드에는 쓰지 않아요.',
    pro: 'const 가 막는 것은 이름에 다른 값을 넣는 일뿐이에요. 배열에 push 하거나 객체의 속성을 고치는 일은 돼요. var 는 if 나 for 의 { } 를 벽으로 여기지 않아서 안에서 만든 것이 밖에서도 보여요. 같은 이름을 두 번 만들어도 var 는 조용히 넘어가고, let 과 const 는 코드가 돌기도 전에 SyntaxError 로 알려 줘요.',
    tips: ['for 문에서 단추마다 이벤트를 걸 때 var 를 쓰면 모두 반복이 끝난 뒤의 번호를 봐요. let 은 돌 때마다 새로 생겨요.', 'let 으로 만들고 한 번도 안 바꿨다면 const 로 고쳐요. 그러면 바뀌는 값만 눈여겨보면 돼요.'],
    code: `let temp = 18;
temp = 21;

const city = '서울';
var sky = '맑음';

if (true) {
  var rain = 10;
  let wind = 3;
}
try {
  city = '부산';
} catch (e) {
  console.log(e.name, city);
}
try {
  console.log(rain, wind);
} catch (e) {
  console.log(e.name, rain);
}
console.log(temp, city, sky);`,
    vs: {
      of: ['let', 'const', 'var'],
      rows: [
        ['다른 값 넣기', '돼요', '못 해요', '돼요'],
        ['사는 곳', '만든 { } 안', '만든 { } 안', '함수 전체'],
        ['처음 값', '나중에 넣어도 돼요', '꼭 바로 넣어요', '나중에 넣어도 돼요'],
        ['두 번 만들면', '오류가 나요', '오류가 나요', '조용히 넘어가요'],
        ['먼저 읽으면', '오류가 나요', '오류가 나요', 'undefined'],
        ['알맞은 곳', '세는 수, 바뀌는 상태', '그 밖의 거의 모든 값', '옛 코드를 읽을 때만'],
      ],
    },
    see: ['let', 'const', 'var', 'scope', 'hoisting', 'msg-const-assign'],
    kw: '렛 콘스트 바 차이 변수 선언 언제 뭘 쓰나 재할당 상수 블록 스코프 함수 스코프 옛날 변수',
  },
  {
    id: 'vs-null-undefined', name: 'null / undefined', ko: '비워 둔 것, 없는 것', cat: 'vs', lv: 2, kind: 'vs',
    easy: '둘 다 값이 없다는 뜻이에요. undefined 는 아직 아무것도 안 넣어서 저절로 생기고, null 은 비었다고 사람이 적어 두는 거예요. 일부러 비울 때는 null 을 넣어요.',
    pro: '찾는 함수마다 못 찾았을 때 주는 값이 달라요. querySelector, match, localStorage.getItem 은 null 을 주고, 배열의 find 와 Map 의 get, 없는 속성을 읽은 결과는 undefined 예요. 어느 쪽인지 가리지 않고 빈 값으로 다루려면 ?? 와 ?. 를 써요. 둘은 null 과 undefined 를 똑같이 봐요.',
    tips: ['속성에 undefined 를 넣으면 값만 비고 이름은 남아요. 이름까지 없애려면 delete 를 써요.', '서버에서 온 JSON 에는 undefined 가 없어요. 빈 값은 null 로 오거나 이름째 빠져서 와요.'],
    code: `const trip = { city: '제주', memo: null };

console.log(trip.memo);
console.log(trip.days);
console.log(null == undefined);

console.log(typeof null, typeof undefined);
console.log(null + 1, undefined + 1);
console.log(JSON.stringify({ memo: null, days: undefined }));

const show = (days = 2) => days;
console.log(show(null), show(undefined));`,
    vs: {
      of: ['null', 'undefined'],
      rows: [
        ['뜻', '비었다고 적어 둔 것', '아직 아무것도 안 넣은 것'],
        ['어떻게 생기나', '누가 일부러 넣어요', '안 넣으면 저절로 생겨요'],
        ['typeof', "'object'", "'undefined'"],
        ['숫자로 바꾸면', '0', 'NaN'],
        ['기본값이 있으면', 'null 이 그대로 들어가요', '기본값이 쓰여요'],
        ['JSON 으로 바꾸면', 'null 로 남아요', '이름째 빠져요'],
      ],
    },
    see: ['null', 'undefined', 'op-nullish', 'op-optional-chaining', 'vs-nullish-or', 'msg-read-undefined'],
    kw: '널 언디파인드 차이 빈 값 없음 정의되지 않음 비어 있는지 확인 못 찾았을 때 nil',
  },
  {
    id: 'vs-nullish-or', name: '?? / ||', ko: '0 과 빈 글자 살리기', cat: 'vs', lv: 2, kind: 'vs',
    easy: "왼쪽이 비었을 때 오른쪽 기본값을 써요. ?? 는 null 과 undefined 만 비었다고 보고, || 는 0 과 '' 과 false 까지 비었다고 봐요. 기본값을 줄 때는 ?? 를 써요.",
    pro: '|| 는 본디 ‘또는’ 이라 왼쪽이 참 같은 값인지만 봐요. 그래서 기온 0도, 남은 자리 0개, 꺼 둔 설정 false 가 조용히 기본값으로 바뀌어요. 오류가 안 나니 늦게 알게 돼요. 뒤에 = 를 붙이면 변수에 바로 넣는 꼴이 돼요. a ??= b 는 a 가 null 이나 undefined 일 때만 b 를 넣어요.',
    tips: ["입력 칸을 비워 둔 '' 대신 ‘손님’ 을 넣으려면 || 가 맞아요. ?? 는 '' 을 그대로 둬요.", 'Number(text) ?? 10 은 안 통해요. 못 읽으면 NaN 인데 ?? 는 NaN 도 값으로 봐요. Number.isNaN() 으로 걸러요.'],
    code: `const temp = 0;

console.log(temp ?? 20);
console.log(temp || 20);

const saved = { name: '', sound: false, memo: null };
console.log([saved.name ?? '손님', saved.name || '손님']);
console.log([saved.sound ?? true, saved.sound || true]);
console.log([saved.memo ?? '없음', saved.memo || '없음']);`,
    vs: {
      of: ['??', '||'],
      rows: [
        ['기본값 쓰는 때', 'null 이나 undefined 일 때만', '거짓 같은 값이면 모두'],
        ['왼쪽이 0', '0 을 살려요', '기본값이 돼요'],
        ['왼쪽이 빈 글자', "'' 을 살려요", '기본값이 돼요'],
        ['왼쪽이 false', 'false 를 살려요', '기본값이 돼요'],
        ['&& 와 섞기', '괄호로 묶어야 해요', '괄호 없이도 돼요'],
        ['알맞은 곳', '개수, 기온, 켜고 끄는 설정', '빈 글자도 채울 이름, 조건 묶기'],
      ],
    },
    see: ['op-nullish', 'op-logical', 'op-logical-assign', 'truthy-falsy', 'vs-null-undefined', 'default-parameters'],
    kw: '물음표 두 개 차이 기본값 널 병합 또는 연산자 0 이 사라짐 빈 문자열 기본값 디폴트 false 무시됨',
  },
  {
    id: 'vs-prefix-postfix', name: '++i / i++', ko: '먼저, 나중에 더하기', cat: 'vs', lv: 2, kind: 'vs',
    easy: '둘 다 변수를 1 늘려요. ++i 는 늘린 다음의 값을, i++ 는 늘리기 전의 값을 내놓아요. 한 줄에 따로 쓸 때는 똑같으니 흔히 쓰는 i++ 로 적어요.',
    pro: '늘어나는 것은 같고 식이 내놓는 값만 달라요. for 문의 셋째 자리처럼 그 값을 아무도 안 쓰는 곳에서는 차이가 없어요. 값을 바로 쓰는 곳에서는 갈려요. cities[i++] 는 지금 칸을 읽고 나서 넘어가고, cities[++i] 는 먼저 넘어간 뒤에 읽어요. i = i++ 는 늘리기 전의 값을 도로 넣는 셈이라 아무리 돌려도 그대로예요. -- 도 앞뒤가 똑같이 달라요.',
    tips: ['앞인지 뒤인지 헷갈리면 i += 1 을 한 줄로 따로 적어요. 읽는 사람도 안 헷갈려요.', '한 줄에 i++ 를 두 번 넣지 않아요. 어느 값이 먼저 쓰이는지 쓴 사람도 다시 봐야 해요.'],
    code: `let a = 5;
let b = 5;

console.log(++a);
console.log(b++);
console.log(a, b);

const cities = ['서울', '부산', '제주'];
let i = 0;
console.log(cities[i++], i);
console.log(cities[++i], i);`,
    vs: {
      of: ['++i', 'i++'],
      rows: [
        ['내놓는 값', '늘린 다음의 값', '늘리기 전의 값'],
        ['i 가 5 였다면', '6 을 내놓아요', '5 를 내놓아요'],
        ['끝난 뒤의 i', '6', '6'],
        ['배열을 읽을 때', '다음 칸, cities[++i]', '지금 칸, cities[i++]'],
        ['알맞은 곳', '새 번호를 바로 쓸 때', '세는 줄, for 문의 셋째 자리'],
      ],
    },
    see: ['op-increment', 'op-assign', 'for', 'array-index', 'vs-statement-expression'],
    kw: '증감 연산자 전위 후위 차이 플러스플러스 앞에 뒤에 붙이기 1 증가 반복문 i++ 값이 안 늘어요',
  },
  {
    id: 'vs-spread-rest', name: '...펼치기 / ...모으기', ko: '풀기와 모으기', cat: 'vs', lv: 2, kind: 'vs',
    easy: '생김새가 같은 점 셋이에요. 값을 주는 자리에 있으면 안의 것을 낱낱이 풀어 놓고, 값을 받는 자리에 있으면 남은 것을 하나로 모아요.',
    pro: '자리를 보면 가려져요. 함수를 부르는 괄호, 등호의 오른쪽, 새 [ ] 와 { } 안이면 펼치기예요. 함수를 만드는 괄호와 등호의 왼쪽이면 모으기예요. 펼치기는 어디에나 몇 번이든 쓰지만, 모으기는 맨 끝에 하나만 둘 수 있어요. 둘을 이어 쓰면 받은 것을 그대로 넘겨요. function pass(...args) { fn(...args) } 꼴이에요.',
    tips: ['객체에서 하나만 빼고 베낄 때는 const { memo, ...rest } = trip 으로 모아요. 원본에는 memo 가 그대로 있어요.', '모으기 뒤에는 쉼표만 더 적어도 SyntaxError 가 나요.'],
    code: `function pack(owner, ...items) {
  console.log(owner, items);
}

const bag = ['우산', '지도'];
pack('봄', ...bag);
pack('여름', ...bag, '모자');

const cities = ['서울', '부산', '제주'];
const [first, ...others] = cities;
const more = [...others, '강릉'];
console.log(first, others, more);`,
    vs: {
      of: ['...펼치기', '...모으기'],
      rows: [
        ['하는 일', '하나를 낱낱이 풀어요', '낱낱을 하나로 모아요'],
        ['놓인 자리', '값을 주는 쪽', '값을 받는 쪽'],
        ['함수에서', '부를 때의 괄호 안', '만들 때의 괄호 안'],
        ['등호에서', '오른쪽', '왼쪽'],
        ['쓰는 횟수', '어디에나 몇 번이든', '맨 끝에 한 번'],
      ],
    },
    see: ['op-spread', 'op-rest', 'destructuring-array', 'destructuring-object', 'parameters', 'vs-shallow-deep'],
    kw: '점 세 개 차이 스프레드 레스트 전개 연산자 나머지 매개변수 spread rest 구조 분해 점점점',
  },
  {
    id: 'vs-statement-expression', name: '문 / 식', ko: '할 일, 값이 되는 것', cat: 'vs', lv: 2, kind: 'vs',
    easy: '식은 셈하면 값 하나가 되고, 문은 할 일을 시킬 뿐 값이 안 돼요. 변수에 넣거나 함수에 넘길 자리에는 식을, 여러 일을 차례로 시킬 때는 문을 써요.',
    pro: '같은 일을 하는 짝이 많아요. if 문은 삼항 연산자와, for 문은 map() 과, function 선언은 화살표 함수와 짝이에요. 화살표 함수의 몸통도 둘 중 하나예요. { } 를 쓰면 안에 문을 적는 것이라 return 이 있어야 하고, { } 를 빼면 식 하나가 그대로 돌려주는 값이 돼요. 꼭 여러 문을 거쳐 값을 만들어야 하면 함수로 묶어서 불러요. 부르는 것은 식이에요.',
    tips: ['가리기 어려우면 console.log( ) 안에 넣어 봐요. 돌아가면 식, SyntaxError 가 나면 문이에요. 다만 function 과 class 는 괄호 안에서 식으로 읽혀서 이렇게 못 가려요.', 'JSX 의 { } 안에도 식만 들어가요. 그래서 React 코드에는 if 대신 삼항 연산자와 && 가 많아요.'],
    code: `const rain = true;

let place;
if (rain) place = '집';
else place = '산';
const spot = rain ? '집' : '산';

const pick = (sky) => {
  if (sky === '비') return '실내';
  return '바다';
};
const memo = \`내일은 \${rain ? '비' : '맑음'}, \${pick('비')}로 가요\`;

console.log(place, spot, memo);`,
    vs: {
      of: ['문', '식'],
      rows: [
        ['값', '안 돼요', '하나가 돼요'],
        ['조건을 볼 때', 'if, switch', '삼항 연산자'],
        ['되풀이할 때', 'for, while', 'map(), filter()'],
        ['함수를 만들 때', 'function 선언', '화살표 함수'],
        ['${ } 와 괄호 안', '못 넣어요', '넣어요'],
        ['알맞은 곳', '일이 여럿이고 차례가 있을 때', '값 하나를 고르거나 셈할 때'],
      ],
    },
    see: ['expression-statement', 'op-ternary', 'if', 'arrow-function', 'iife', 'idea-jsx'],
    kw: '구문 표현식 차이 statement expression 삼항 연산자 if 를 값으로 중괄호 return 화살표 함수 JSX 안에서 if',
  },
  {
    id: 'vs-map-foreach', name: 'map() / forEach()', ko: '새 배열, 하기만', cat: 'vs', lv: 2, kind: 'vs',
    easy: '둘 다 배열을 하나씩 돌아요. 바꾼 값을 모은 새 배열이 필요하면 map 을 쓰고, 화면에 찍거나 저장하는 것처럼 일만 시킬 때는 forEach 를 써요.',
    pro: 'map 은 콜백이 돌려준 값을 제자리에 담아서 길이가 같은 배열을 줘요. forEach 는 콜백이 무엇을 돌려주든 버려요. 그래서 map 뒤에는 filter 나 join 을 이어 쓸 수 있고 forEach 는 거기서 끝나요. async 콜백을 넣었을 때도 갈려요. map 은 프로미스가 든 배열을 주니 Promise.all 로 기다릴 수 있지만, forEach 는 프로미스를 버려서 기다릴 길이 없어요.',
    tips: ['forEach 안에서 빈 배열에 push 만 하고 있다면 그 자리가 바로 map 이에요.', 'map 이 준 배열을 아무 데도 안 쓴다면 forEach 로 바꿔요. 읽는 사람이 새 배열을 어디에 쓰는지 찾게 돼요.'],
    code: `const temps = [18, 21];
const up = (t) => t + 2;

console.log(temps.map(up));
console.log(temps.forEach(up));

temps.forEach((t, i) => {
  console.log(\`\${i + 1}일째 \${t}도\`);
});`,
    vs: {
      of: ['map()', 'forEach()'],
      rows: [
        ['돌려주는 값', '길이가 같은 새 배열', '없어요 (undefined)'],
        ['콜백의 return', '새 배열의 한 칸이 돼요', '버려져요'],
        ['뒤에 이어 쓰기', '.filter(), .join() 이 돼요', '못 해요'],
        ['중간에 멈추기', '못 해요', '못 해요'],
        ['async 콜백', '기다릴 수 있어요. Promise.all', '기다릴 수 없어요'],
        ['알맞은 곳', '값 바꾸기, 화면 조각 만들기', '찍기, 저장하기, 이벤트 걸기'],
      ],
    },
    see: ['array-map', 'array-for-each', 'vs-for-foreach', 'for-of', 'promise-all', 'async-in-loops'],
    kw: '맵 포이치 차이 반복 새 배열 undefined 나와요 return 안됨 언제 쓰나 배열 돌기 리액트 map',
  },
  {
    id: 'vs-find-filter', name: 'find() / filter()', ko: '하나 찾기, 다 고르기', cat: 'vs', lv: 2, kind: 'vs',
    easy: '둘 다 조건에 맞는 값을 찾아요. 맨 처음 것 하나만 있으면 되면 find, 맞는 것을 모두 모으려면 filter 를 써요.',
    pro: '못 찾았을 때가 가장 달라요. find 는 undefined 를 줘서 바로 .city 를 읽으면 오류가 나고, filter 는 빈 배열을 줘서 그대로 forEach 를 돌려도 탈이 없어요. 대신 빈 배열은 참으로 쳐서, list.filter(fn) 을 if 에 그대로 넣으면 늘 지나가요. 있는지만 알고 싶으면 some 을 써요. 찾은 객체는 둘 다 사본이 아니라 원본에 든 그것이에요.',
    tips: ["찾은 값이 0 이나 '' 이면 if 에서 거짓이 돼요. 못 찾은 것인지는 found === undefined 로 봐요.", '목록에서 하나를 지울 때는 filter 에 남길 조건을 적어요. item.id !== id 면 그 하나만 빠져요.'],
    code: `const temps = [12, 18, 21];
const warm = (t) => t > 15;

console.log(temps.find(warm));
console.log(temps.filter(warm));

const hot = (t) => t > 30;
console.log(temps.find(hot));
console.log(temps.filter(hot));`,
    vs: {
      of: ['find()', 'filter()'],
      rows: [
        ['돌려주는 값', '맞는 첫 값 하나', '맞는 것을 모두 담은 새 배열'],
        ['못 찾으면', 'undefined', '빈 배열 []'],
        ['도는 만큼', '찾는 순간 멈춰요', '끝까지 돌아요'],
        ['이어 쓰기', '?. 로 속성을 읽어요', '.map(), .length 가 바로 돼요'],
        ['알맞은 곳', '번호(id)로 하나 찾기', '검색 결과, 지우고 남기기'],
      ],
    },
    see: ['array-find', 'array-filter', 'array-some', 'array-find-index', 'op-optional-chaining', 'make-remove-item'],
    kw: '파인드 필터 차이 찾기 거르기 검색 하나만 여러 개 조건 빈 배열 undefined id 로 찾기 배열에서 삭제',
  },
  {
    id: 'vs-some-every', name: 'some() / every()', ko: '하나라도, 모두', cat: 'vs', lv: 2, kind: 'vs',
    easy: '배열이 조건에 맞는지 true 나 false 로 알려 줘요. 하나라도 맞으면 되면 some, 모두 맞아야 하면 every 를 써요.',
    pro: '‘하나도 없다’ 는 !list.some(fn), ‘모두는 아니다’ 는 !list.every(fn) 이에요. 둘 다 답이 정해지면 나머지를 안 봐요. some 은 처음 맞은 곳에서, every 는 처음 틀린 곳에서 멈춰요. 빈 배열이면 some 은 거짓, every 는 참이에요. 틀린 것이 하나도 없으니 모두 맞다고 보는 거예요.',
    tips: ['준비물이 하나도 없는데 ‘다 챙겼어요’ 가 떴다면 빈 배열에 every 를 쓴 거예요. length > 0 도 함께 봐요.', '콜백에 { } 를 쓰고 return 을 빼먹으면, 값이 든 배열에서는 둘 다 거짓만 나와요.'],
    code: `const week = ['맑음', '비', '흐림'];
const isRain = (sky) => sky === '비';

console.log(week.some(isRain));
console.log(week.every(isRain));
console.log([].every(isRain));

const form = { name: '봄', city: '', date: '12-24' };
const filled = Object.values(form).every((text) => text !== '');
console.log(filled ? '보내요' : '빈 칸이 있어요');`,
    vs: {
      of: ['some()', 'every()'],
      rows: [
        ['참이 되는 때', '하나라도 맞을 때', '모두 맞을 때'],
        ['멈추는 곳', '처음 맞은 값', '처음 틀린 값'],
        ['빈 배열이면', 'false', 'true'],
        ['앞에 ! 를 붙이면', '하나도 안 맞아요', '안 맞는 것이 있어요'],
        ['알맞은 곳', '하나라도 비었나, 품절이 있나', '다 채웠나, 다 챙겼나'],
      ],
    },
    see: ['array-some', 'array-every', 'array-includes', 'vs-find-filter', 'op-logical', 'make-validate'],
    kw: '썸 에브리 차이 하나라도 있는지 전부 맞는지 모두 확인 조건 검사 any all 빈 배열 true',
  },
  {
    id: 'vs-slice-splice', name: 'slice() / splice()', ko: '베끼기와 고치기', cat: 'vs', lv: 2, kind: 'vs',
    easy: '이름은 한 글자 차이지만 하는 일이 달라요. slice 는 잘라 낸 조각을 새로 주고, splice 는 원본 배열에서 빼거나 끼워 넣어요.',
    pro: '둘째 값의 뜻도 달라요. slice(1, 3) 의 3 은 끝나는 자리(그 앞까지)이고, splice(1, 3) 의 3 은 빼낼 개수예요. splice 는 빼낸 것들을 배열로 돌려주고, 셋째 값부터는 그 자리에 끼워 넣어요. 원본을 그대로 두면서 splice 처럼 쓰려면 toSpliced() 를 써요.',
    tips: ['화면을 그리는 자료처럼 원본이 바뀌면 안 되는 배열에는 slice 나 toSpliced 를 써요.', 'slice 는 문자열에도 있지만 splice 는 배열에만 있어요.'],
    code: `const cities = ['서울', '부산', '제주', '강릉'];

console.log(cities.slice(1, 3));
console.log(cities);

console.log(cities.splice(1, 2));
console.log(cities);`,
    vs: {
      of: ['slice()', 'splice()'],
      rows: [
        ['하는 일', '일부를 베껴 새 배열로', '그 자리에서 빼고 끼워 넣기'],
        ['원본', '그대로예요', '바뀌어요'],
        ['둘째 값', '끝나는 자리 (그 앞까지)', '빼낼 개수'],
        ['돌려주는 값', '베낀 조각', '빼낸 것들'],
      ],
    },
    see: ['array-slice', 'array-splice', 'array-to-spliced', 'string-slice', 'vs-sort-to-sorted', 'idea-immutability'],
    kw: '슬라이스 스플라이스 차이 배열 자르기 삭제 원본 변경',
  },
  {
    id: 'vs-push-concat', name: 'push() / concat()', ko: '원본에, 새 배열로', cat: 'vs', lv: 2, kind: 'vs',
    easy: '둘 다 배열에 값을 더해요. 그 배열에 바로 붙이려면 push, 원본은 두고 합친 새 배열을 받으려면 concat 을 써요.',
    pro: '배열을 넣었을 때도 달라요. push 는 그 배열을 통째로 한 칸에 넣고, concat 은 한 겹 풀어서 이어 붙여요. push 로 낱낱이 넣으려면 push(...more) 로 펼쳐요. 되풀이하며 하나씩 모을 때는 push 가 훨씬 가벼워요. concat 은 부를 때마다 처음부터 다 베끼거든요. React 처럼 새 배열이어야 바뀐 줄 아는 곳에서는 concat 이나 [...list, item] 을 써요.',
    tips: ['list = list.push(item) 으로 적으면 list 가 배열이 아니라 길이가 돼요. 그다음 push 에서 오류가 나요.', 'concat 은 결과를 안 받으면 아무 일도 안 한 것과 같아요. list = list.concat(item) 으로 받아요.'],
    code: `const a = [18];
const b = [18];

console.log(a.push(21));
console.log(b.concat(21));
console.log(b);
console.log(a);

a.push([15, 9]);
console.log(a);
console.log(b.concat([15, 9]));`,
    vs: {
      of: ['push()', 'concat()'],
      rows: [
        ['원본', '바뀌어요', '그대로예요'],
        ['돌려주는 값', '늘어난 길이', '합친 새 배열'],
        ['배열을 넣으면', '한 칸에 통째로 들어가요', '한 겹 풀려서 들어가요'],
        ['수없이 되풀이하면', '가벼워요', '매번 다 베껴서 느려요'],
        ['알맞은 곳', '내가 만든 배열에 모을 때', '남이 준 배열, 화면의 상태'],
      ],
    },
    see: ['array-push', 'array-concat', 'op-spread', 'vs-sort-to-sorted', 'idea-immutability', 'array-flat'],
    kw: '푸시 콘캣 차이 배열 추가 합치기 이어 붙이기 원본 변경 불변 push is not a function 리액트 상태',
  },
  {
    id: 'vs-sort-to-sorted', name: 'sort() / toSorted()', ko: '그 자리에서, 사본으로', cat: 'vs', lv: 2, kind: 'vs',
    easy: '줄 세우는 법은 같아요. sort 는 원본의 차례를 바꾸고, toSorted 는 원본은 두고 줄 세운 새 배열을 줘요. 원본을 다른 곳에서도 쓰면 toSorted 예요.',
    pro: 'sort 가 돌려주는 것은 새 배열이 아니라 줄 세운 원본이에요. const sorted = temps.sort() 로 따로 받아도 temps 까지 같이 바뀌어요. 함수가 넘겨받은 배열을 sort 하면 부른 쪽의 차례까지 흐트러져요. toSorted 는 사본을 만든 다음 그것을 줄 세워요. 옛 브라우저까지 챙길 때 [...temps].sort() 로 적는 것과 같은 일이에요. 칸 하나를 바꾼 사본은 with 로 만들어요.',
    tips: ['비교 함수를 빼먹으면 둘 다 문자열로 견줘요. [9, 18, 100] 이 [100, 18, 9] 가 돼요.', '‘처음 차례로’ 단추를 만들 거면 꼭 toSorted 를 써요. sort 를 하고 나면 처음 차례를 알 길이 없어요.'],
    code: `const a = [21, 9, 18];
const b = [15, 3, 12];
const up = (x, y) => x - y;

console.log(a.sort(up));
console.log(b.toSorted(up));
console.log(b);

const same = a.sort(up);
const copy = b.toSorted(up);
console.log('원본인가요', same === a, copy === b);`,
    vs: {
      of: ['sort()', 'toSorted()'],
      rows: [
        ['원본', '차례가 바뀌어요', '그대로예요'],
        ['돌려주는 값', '줄 세운 원본', '줄 세운 새 배열'],
        ['같은 식구', 'reverse(), splice()', 'toReversed(), toSpliced()'],
        ['쓸 수 있는 때', '늘', '2023년부터'],
        ['알맞은 곳', '방금 만든 배열, 나만 쓰는 배열', '받은 배열, 화면의 상태'],
      ],
    },
    see: ['array-sort', 'array-to-sorted', 'array-to-reversed', 'array-with', 'idea-immutability', 'make-sort-by'],
    kw: '정렬 차이 소트 원본 변경 원본 유지 순서가 바뀌어요 불변 정렬 되돌리기 투소티드 리액트 정렬',
  },
  {
    id: 'vs-index-of-includes', name: 'indexOf() / includes()', ko: '몇 번째인지, 있는지', cat: 'vs', lv: 2, kind: 'vs',
    easy: '배열이나 문자열에서 값을 찾아요. 있는지만 알면 되면 includes 로 true 나 false 를 받고, 몇 번째인지가 필요하면 indexOf 로 번호를 받아요.',
    pro: 'if 에 indexOf 를 그대로 넣으면 거꾸로 움직여요. 맨 앞에 있으면 0 이라 거짓이 되고, 없으면 -1 이라 참이 돼요. 옛 코드에 list.indexOf(x) !== -1 이 많은 까닭이에요. 내용이 같은 다른 객체는 둘 다 못 찾으니 some 과 findIndex 에 조건을 적어 찾아요. 문자열에도 둘 다 있어서 글 속에 낱말이 있는지 볼 때 똑같이 써요.',
    tips: ['indexOf 의 답을 splice 에 바로 넣지 않아요. 못 찾아서 -1 이면 맨 끝의 값이 지워져요.', 'NaN 은 includes 만 찾아요. 셈이 잘못된 값이 섞였는지 볼 때 temps.includes(NaN) 이 편해요.'],
    code: `const temps = [18, 21, 15];

console.log(temps.indexOf(15));
console.log(temps.includes(15));
console.log(temps.indexOf(9));

const cities = ['서울', '부산', '제주'];
const at = cities.indexOf('서울');
console.log(at, at ? '참' : '거짓');

console.log([18, NaN].indexOf(NaN), [18, NaN].includes(NaN));
console.log('내일은 비가 와요'.includes('비'));`,
    vs: {
      of: ['indexOf()', 'includes()'],
      rows: [
        ['돌려주는 값', '자리 번호', 'true 나 false'],
        ['없으면', '-1', 'false'],
        ['맨 앞에 있으면', '0 이라 if 에서 거짓이에요', 'true'],
        ['NaN 찾기', '못 찾아요', '찾아요'],
        ['알맞은 곳', '그 자리를 고치거나 뺄 때', 'if 로 있는지 물을 때'],
      ],
    },
    see: ['array-index-of', 'array-includes', 'string-includes', 'array-find-index', 'vs-some-every', 'vs-equality'],
    kw: '인덱스오브 인클루드 차이 포함 여부 있는지 확인 위치 찾기 -1 if 안됨 문자열 포함 배열 포함',
  },
  {
    id: 'vs-array-set', name: 'Array / Set', ko: '겹쳐도 되나, 하나씩만', cat: 'vs', lv: 2, kind: 'vs',
    easy: '둘 다 여러 값을 담아요. 몇 번째인지가 필요하고 같은 값이 또 있어도 되면 배열, 같은 값은 하나만 두고 있는지를 자주 물을 거면 Set 을 써요.',
    pro: 'Set 에는 자리 번호가 없고 map 이나 filter 도 없어요. 그럴 때는 [...set] 으로 배열을 만들어 써요. 넣은 차례는 지켜서 for...of 로 돌면 넣은 대로 나와요. includes 는 앞에서부터 하나씩 견주고 has 는 바로 찾아가요. 그래서 값이 수천 개이고 여러 번 물을수록 차이가 벌어져요. 몇십 개라면 배열로도 충분해요.',
    tips: ['Set 을 JSON.stringify 에 넣으면 {} 만 남아요. 저장하거나 보낼 때는 [...set] 으로 바꿔요.', '내용이 같은 객체 둘은 Set 에 둘 다 들어가요. 객체 대신 번호(id)를 담으면 하나로 걸러져요.'],
    code: `const list = ['비', '맑음', '비'];
const set = new Set(list);

console.log(list.length);
console.log(set.size);
console.log([...set]);

console.log(list[0], set[0]);
console.log(list.includes('눈'), set.has('눈'));
console.log(JSON.stringify(list), JSON.stringify(set));`,
    vs: {
      of: ['Array', 'Set'],
      rows: [
        ['같은 값', '몇 번이든 담아요', '하나만 남아요'],
        ['번호로 읽기', 'list[0]', '못 해요'],
        ['개수', 'length', 'size'],
        ['있는지 묻기', 'includes(), 많으면 느려요', 'has(), 많아도 빨라요'],
        ['넣고 빼기', 'push(), splice()', 'add(), delete()'],
        ['알맞은 곳', '차례가 있는 목록, 화면에 그릴 것', '고른 것들, 이미 본 것들'],
      ],
    },
    see: ['set', 'array-literal', 'array-includes', 'set-operations', 'make-unique', 'map-vs-object'],
    kw: '배열 셋 세트 차이 중복 제거 겹치는 값 빼기 has 빠르기 순서 인덱스 없음 new Set',
  },
  {
    id: 'vs-for-of-in', name: 'for...of / for...in', ko: '값 꺼내기, 이름 꺼내기', cat: 'vs', lv: 2, kind: 'vs',
    easy: '하나씩 꺼내는 것이 달라요. for...of 는 안에 든 값을, for...in 은 속성의 이름을 꺼내요. 배열은 of 로 돌고, 객체는 in 이나 Object.entries 로 돌아요.',
    pro: "배열에 for...in 을 쓰면 번호가 숫자가 아니라 문자열로 나와요. i + 1 이 1 이 아니라 '01' 이 되는 까닭이에요. 배열에 따로 붙인 속성과 물려받은 속성까지 섞여 나오기도 해요. 거꾸로 객체에 for...of 를 쓰면 TypeError 가 나요. 객체의 이름과 값을 함께 꺼낼 때는 for (const [key, value] of Object.entries(trip)) 로 적어요.",
    tips: ['in 은 index 의 in 이라고 외우면 쉬워요. 값이 아니라 번호나 이름이 나와요.', '배열의 번호도 필요하면 for (const [i, city] of cities.entries()) 로 적어요. 이때 i 는 숫자예요.'],
    code: `const list = ['맑음', '비'];
for (const sky of list) {
  console.log(sky);
}
for (const i in list) {
  console.log(i, typeof i);
}

const trip = { city: '제주', days: 3 };
for (const key in trip) {
  console.log(key, trip[key]);
}
try {
  for (const value of trip) console.log(value);
} catch (e) {
  console.log(e.name);
}`,
    vs: {
      of: ['for...of', 'for...in'],
      rows: [
        ['꺼내는 것', '안에 든 값', '속성의 이름'],
        ['배열에 쓰면', '값이 차례로', "'0', '1' 같은 문자열"],
        ['객체에 쓰면', 'TypeError 가 나요', '이름이 차례로'],
        ['문자열에 쓰면', '글자가 하나씩', "'0', '1' 같은 문자열"],
        ['알맞은 곳', '배열, 문자열, Map, Set', '객체의 속성 훑기'],
      ],
    },
    see: ['for-of', 'for-in', 'object-entries', 'array-entries', 'vs-for-foreach', 'msg-not-iterable'],
    kw: '포오브 포인 차이 반복문 배열 돌기 객체 돌기 키 값 인덱스가 문자열 01 is not iterable',
  },
  {
    id: 'vs-for-foreach', name: 'for / forEach()', ko: '멈출 수 있는지', cat: 'vs', lv: 2, kind: 'vs',
    easy: '둘 다 되풀이해요. 중간에 멈추거나, 건너뛰거나, 하나씩 기다려야 하면 for 를 써요. 배열을 끝까지 돌며 같은 일을 시킬 때는 forEach 가 짧아요.',
    pro: 'forEach 의 콜백은 따로 떼어 놓은 함수예요. 그래서 안에서 return 해도 이번 차례만 끝나고, break 를 적으면 SyntaxError 가 나요. await 도 콜백 안에서만 기다려서 forEach 는 곧바로 다음 값으로 넘어가요. for 와 for...of 의 몸통은 바깥 함수의 일부예요. return 이면 함수가 통째로 끝나고, await 를 쓰면 하나가 끝난 뒤에 다음으로 가요.',
    tips: ['찾으면 멈추려고 forEach 안에 return true 를 적어도 끝까지 돌아요. some 이나 find 로 바꿔요.', '배열을 그냥 돌 때는 번호를 세는 for 보다 for...of 가 짧고, 끝을 하나 넘기는 실수도 없어요.'],
    code: `const temps = [12, 18, 21];

function useFor() {
  for (const t of temps) {
    if (t > 15) return t;
  }
}
function useForEach() {
  temps.forEach((t) => {
    if (t > 15) return t;
  });
}
console.log(useFor());
console.log(useForEach());

for (let i = 0; i < temps.length; i += 2) {
  console.log(i, temps[i]);
}`,
    vs: {
      of: ['for', 'forEach()'],
      rows: [
        ['중간에 멈추기', 'break 로 돼요', '못 해요'],
        ['안에서 return', '함수가 통째로 끝나요', '이번 차례만 끝나요'],
        ['await', '하나씩 기다려요', '안 기다리고 지나가요'],
        ['건너뛰며 돌기', 'i += 2 처럼 돼요', '못 해요'],
        ['알맞은 곳', '찾으면 멈출 때, 차례로 기다릴 때', '끝까지 같은 일을 시킬 때'],
      ],
    },
    see: ['for', 'for-of', 'array-for-each', 'break', 'async-in-loops', 'vs-map-foreach'],
    kw: '포문 포이치 차이 중간에 멈추기 break 안됨 return 안먹힘 await 안 기다림 반복문 성능 건너뛰기',
  },
  {
    id: 'vs-function-arrow', name: 'function / =>', ko: 'this 와 끌어올리기', cat: 'vs', lv: 2, kind: 'vs',
    easy: '둘 다 함수를 만들어요. 콜백처럼 그 자리에서 짧게 넘길 때는 => 를 써요. this 로 부른 쪽을 봐야 하거나 적은 줄보다 위에서 부를 때는 function 이에요.',
    pro: '=> 는 자기 this 가 없어서 만든 곳의 것을 그대로 봐요. 그래서 객체의 메서드를 => 로 적으면 this 가 그 객체가 아니에요. 메서드는 show() { } 로 짧게 적어요. 거꾸로 메서드 안의 콜백은 => 라야 this 를 안 잃어요. function 선언은 통째로 끌어올려져서 아래에 적어도 되지만, 변수에 담은 => 는 그 줄을 지나야 부를 수 있어요. => 로는 new 로 부르는 함수나 제너레이터를 못 만들어요.',
    tips: ['이벤트 콜백을 => 로 적었으면 this 대신 event.currentTarget 을 써요. this 는 누른 단추가 아니에요.', "메서드 이름만 넘기면 save 안의 this 가 바뀌어요. addEventListener('click', this.save) 대신 화살표 함수로 감싸서 this.save() 를 불러요."],
    code: `const trip = {
  city: '제주',
  byFunction: function () {
    return this.city;
  },
  byArrow: () => this.city,
};
console.log(trip.byFunction());
console.log(trip.byArrow());

console.log(\`먼저 불러요: \${hello()}\`);
try {
  bye();
} catch (e) {
  console.log(\`아직 못 불러요: \${e.name}\`);
}
function hello() {
  return '안녕하세요';
}
const bye = () => '잘 가요';`,
    vs: {
      of: ['function', '=>'],
      rows: [
        ['this', '부른 쪽을 따라 달라져요', '만든 곳의 것을 그대로 써요'],
        ['위에서 먼저 부르기', '선언이면 돼요', '못 해요'],
        ['식 하나일 때', '{ } 와 return 을 적어요', '둘 다 빼도 돼요'],
        ['arguments', '있어요', '없어요. ...args 로 받아요'],
        ['new 로 부르기', '돼요', 'TypeError 가 나요'],
        ['알맞은 곳', '이름 붙인 큰 일, 먼저 부를 일', '콜백, 짧은 셈'],
      ],
    },
    see: ['function', 'arrow-function', 'this', 'hoisting', 'event-target', 'vs-call-apply-bind'],
    kw: '화살표 함수 차이 펑션 애로우 this 가 undefined 호이스팅 일반 함수 언제 쓰나 메서드 콜백',
  },
  {
    id: 'vs-call-apply-bind', name: 'call() / apply() / bind()', ko: '지금 부르기, 묶어 두기', cat: 'vs', lv: 3, kind: 'vs',
    easy: '셋 다 함수 안의 this 를 정해 줘요. call 은 값을 하나씩, apply 는 배열로 넘기면서 바로 불러요. bind 는 부르지 않고 this 를 묶은 새 함수를 줘요.',
    pro: '새 코드에서는 다른 꼴로 많이 바뀌었어요. apply 는 fn(...list) 로 적고, bind 대신 화살표 함수로 감싸요. call 은 남의 메서드를 빌릴 때 아직 보여요. Array.prototype.map.call(links, fn) 은 배열이 아닌 것에 map 을 쓰는 꼴이에요. bind 는 this 말고도 앞쪽에 넣을 값까지 묶어 둘 수 있어요. 화살표 함수는 자기 this 가 없어서 셋 다 this 를 못 바꿔요.',
    tips: ['이벤트에 걸 때 trip.show.call(trip) 으로 적으면 누르기도 전에 불려요. 나중에 불릴 자리에는 bind 로 묶은 함수를 넘겨요.', '한 번 bind 한 함수는 다시 bind 해도 처음 묶은 this 그대로예요.'],
    code: `// 교통비 3만 원에 방값과 밥값을 더해요
function pay(room, food) {
  return this.fare + room + food;
}
const me = { fare: 3 };

console.log(pay.call(me, 5, 2));
console.log(pay.apply(me, [6, 3]));
console.log(pay.bind(me)(8, 4));

// 방값 5만 원은 미리 묶어 두고 밥값만 나중에 넣어요
const later = pay.bind(me, 5);
console.log(later(1), later(6));`,
    vs: {
      of: ['call()', 'apply()', 'bind()'],
      rows: [
        ['부르는 때', '그 자리에서', '그 자리에서', '나중에, 내가 부를 때'],
        ['값을 넣는 법', '하나씩', '배열 하나로', '하나씩, 미리 묶어 둬요'],
        ['돌려주는 것', '함수의 결과', '함수의 결과', 'this 를 묶은 새 함수'],
        ['새 코드에서는', '메서드를 빌릴 때', '...list 로 펼쳐 넣어요', '화살표 함수로 감싸요'],
      ],
    },
    see: ['call-apply', 'bind', 'this', 'op-spread', 'vs-function-arrow', 'idea-partial-application'],
    kw: '콜 어플라이 바인드 차이 this 고정 this 바꾸기 배열로 넘기기 쉼표 나중에 부르기 부분 적용',
  },
  {
    id: 'vs-parameter-argument', name: '매개변수 / 인수', ko: '받는 이름, 넘긴 값', cat: 'vs', lv: 2, kind: 'vs',
    easy: '함수를 만들 때 괄호에 적는 이름이 매개변수, 부를 때 괄호에 넣는 진짜 값이 인수예요. 빈 상자에 붙인 이름표와 그 상자에 넣는 물건처럼 달라요.',
    pro: '콜백에서 많이 헷갈려요. cities.forEach((name, i) => …) 의 name 은 내가 지은 매개변수이고, 거기에 넣을 인수는 forEach 가 골라서 넘겨요. 그래서 이름은 마음대로 지어도 되지만, 값이 먼저이고 번호가 다음이라는 차례는 못 바꿔요. 오류 글에 나오는 argument 도 인수예요. argument 가 모자란다고 하면 부를 때 괄호에 값을 덜 넣은 거예요.',
    tips: ['plan 은 함수 그 자체, plan() 은 부른 결과예요. 콜백 자리에 괄호까지 적으면 결과가 넘어가요.', '안 쓰는 매개변수는 _ 로 적어 두기도 해요. 번호만 필요할 때 값이 올 첫 자리를 _ 로 채우는 식이에요.'],
    code: `// city 와 days 가 매개변수예요
function plan(city, days) {
  console.log(city, days);
}
// '부산' 과 2 가 인수예요
plan('부산', 2);
plan('제주');
plan('전주', 1, '비빔밥');

const cities = ['서울', '강릉'];
cities.forEach((name, i) => {
  console.log(i, name);
});`,
    vs: {
      of: ['매개변수', '인수'],
      rows: [
        ['적는 때', '함수를 만들 때', '함수를 부를 때'],
        ['무엇인가', '받을 값에 붙인 이름', '넘기는 진짜 값'],
        ['보기', 'plan(city, days)', "plan('부산', 2)"],
        ['수가 안 맞으면', '남은 이름은 undefined 예요', '남은 값은 버려져요'],
        ['영어로', 'parameter', 'argument'],
      ],
    },
    see: ['parameters', 'default-parameters', 'op-rest', 'callback', 'vs-spread-rest', 'idea-options-object'],
    kw: '파라미터 아규먼트 차이 인자 전달 인자 parameter argument 함수 괄호 안 콜백 이름 어디서 왔나',
  },
  {
    id: 'vs-return-log', name: 'return / console.log()', ko: '돌려주기, 보여 주기', cat: 'vs', lv: 2, kind: 'vs',
    easy: 'return 은 값을 부른 곳에 건네고 함수를 끝내요. console.log 는 사람이 보라고 콘솔에 찍기만 해요. 그 값으로 다른 일을 이어 하려면 return 이 있어야 해요.',
    pro: '개발자 도구의 콘솔에 직접 칠 때는 둘이 비슷해 보여요. 부른 함수가 돌려준 값을 콘솔이 저절로 적어 주기 때문이에요. 파일에 적은 코드는 돌려받은 값을 어딘가에 쓰지 않으면 아무것도 안 보여요. console.log 도 함수라서 undefined 를 돌려줘요. 콘솔에서 console.log 를 부르면 찍힌 글 아래에 undefined 가 따라 나오는 까닭이에요.',
    tips: ['셈이 NaN 이나 undefined 로 나오면 함수에 return 이 있는지 봐요. 안에서 잘 찍혀도 값은 안 나와요.', 'return 아래에 적은 console.log 는 돌지 않아요. 값을 살펴볼 때는 return 위에 적어요.'],
    code: `function add(a, b) {
  return a + b;
}
function show(a, b) {
  console.log(a + b);
}

console.log(add(3, 5));
console.log(show(4, 6));
console.log(add(3, 5) * 2);
console.log(show(4, 6) * 2);`,
    vs: {
      of: ['return', 'console.log()'],
      rows: [
        ['하는 일', '부른 곳에 값을 건네요', '콘솔에 글로 찍어요'],
        ['받는 쪽', '코드', '사람'],
        ['그다음 줄', '안 돌아요', '이어서 돌아요'],
        ['변수에 담기', '돼요', 'undefined 가 담겨요'],
        ['다 만든 뒤', '그대로 둬요', '지워요'],
      ],
    },
    see: ['return', 'console-log', 'function', 'pure-function', 'undefined', 'idea-side-effect'],
    kw: '리턴 콘솔로그 차이 값이 안 나와요 undefined 출력 반환 돌려주는 값 함수 결과 쓰기 NaN',
  },
  {
    id: 'vs-shallow-deep', name: '얕은 복사 / 깊은 복사', ko: '바깥만, 안쪽까지', cat: 'vs', lv: 2, kind: 'vs',
    easy: '객체의 사본을 만드는 두 가지예요. 바깥의 값만 바꿀 거면 얕은 복사, 안에 든 배열이나 객체까지 마음대로 고칠 거면 깊은 복사를 해요.',
    pro: '안에 든 값이 모두 문자열과 숫자라면 얕은 복사로 충분해요. 탈이 나는 것은 안에 배열이나 객체가 있을 때예요. 얕은 사본은 그 안쪽을 원본과 같이 쓰기 때문에, 사본의 배열에 push 하면 원본에도 들어가요. 깊은 복사는 끝까지 새로 만드는 만큼 무겁고, 함수나 화면의 요소가 들어 있으면 structuredClone 이 DataCloneError 를 내요.',
    tips: ['사본을 고쳤는데 원본까지 바뀌면 copy.bag === trip.bag 을 찍어 봐요. 참이면 안쪽을 같이 쓰는 거예요.', '안쪽 배열 하나만 고칠 때는 { ...trip, bag: [...trip.bag] } 으로 그 칸만 새로 만들면 가벼워요.'],
    code: `const bag = ['우산'];
const trip = { city: '제주', bag };
const copy = { ...trip };
const deep = structuredClone(trip);

console.log(copy.bag === bag);
console.log(deep.bag === bag);

copy.city = '부산';
copy.bag.push('지도');
deep.bag.push('모자');
console.log(trip);
console.log(copy);
console.log(deep);`,
    vs: {
      of: ['얕은 복사', '깊은 복사'],
      rows: [
        ['새로 만드는 것', '바깥 한 겹', '안쪽까지 모두'],
        ['안쪽을 고치면', '원본도 바뀌어요', '원본은 그대로예요'],
        ['적는 법', '{ ...obj }, [...arr]', 'structuredClone(obj)'],
        ['함수가 들어 있으면', '같이 옮겨요', '오류가 나요'],
        ['무게', '가벼워요', '클수록 무거워요'],
        ['알맞은 곳', '이름이나 수를 바꿀 때', '겹겹이 든 자료를 따로 고칠 때'],
      ],
    },
    see: ['object-copy', 'structured-clone', 'op-spread', 'object-reference', 'array-copy', 'idea-immutability', 'make-deep-equal'],
    kw: '얕은복사 깊은복사 차이 원본도 바뀌어요 같이 바뀜 스프레드 중첩 객체 복제 clone shallow deep',
  },
  {
    id: 'vs-substring-slice', name: 'slice() / substring()', ko: '음수를 넣었을 때', cat: 'vs', lv: 2, kind: 'vs',
    easy: '문자열에서 한 토막을 잘라 줘요. 앞에서부터 세면 둘이 거의 같고, 뒤에서부터 세려고 음수를 넣을 때는 slice 를 써요.',
    pro: 'substring 은 음수를 0 으로 보고, 시작이 끝보다 크면 둘을 바꿔요. 이 두 규칙이 겹치면 엉뚱한 답이 나와요. substring(1, -1) 은 앞뒤를 하나씩 떼는 것이 아니라 substring(0, 1) 이 돼서 맨 앞 한 글자만 줘요. slice 는 배열에도 같은 규칙으로 있어서, 하나만 익혀 두면 두 곳에 다 써요.',
    tips: [
      '자를 자리를 indexOf 로 찾을 때 조심해요. 못 찾아서 -1 이 오면 slice(0, -1) 은 맨 끝 글자만 떼고, substring(0, -1) 은 빈 글자를 줘요.',
    ],
    code: `const trip = '제주 여행';

console.log(trip.slice(-2));
console.log(trip.substring(-2));
console.log(trip.slice(1, -1));
console.log(trip.substring(1, -1));

console.log([trip.slice(2, 0), trip.substring(2, 0)]);`,
    vs: {
      of: ['slice()', 'substring()'],
      rows: [
        ['음수를 넣으면', '뒤에서부터 세요', '0 으로 봐요'],
        ['시작이 끝보다 크면', '빈 글자를 줘요', '둘을 서로 바꿔요'],
        ['(1, -1) 을 넣으면', '앞뒤 한 글자씩 떼요', '맨 앞 한 글자만 줘요'],
        ['배열에도 있나', '있어요', '없어요'],
        ['알맞은 곳', '새로 적는 코드 어디나', '옛 코드를 읽을 때'],
      ],
    },
    see: ['string-slice', 'string-substring', 'string-index-of', 'array-slice', 'vs-slice-splice'],
    kw: '글자 자르기 뒤에서 세기 음수 끝에서 두 글자 substr 차이 부분 문자열',
  },
  {
    id: 'vs-parse-int-number', name: 'parseInt() / Number()', ko: '단위가 붙은 숫자 읽기', cat: 'vs', lv: 2, kind: 'vs',
    easy: "글자를 숫자로 바꿔요. '12px' 처럼 뒤에 단위가 붙은 글자에서 숫자만 꺼내려면 parseInt, 글자 전체가 숫자여야 하면 Number 를 써요.",
    pro: "parseInt 는 읽을 수 있는 데까지만 읽고 나머지는 말없이 버려요. '1,200' 이 1 이 되고 '1e3' 도 1 이 되는데, 오류가 안 나니 틀린 줄 모르고 지나가요. Number 는 하나라도 이상하면 NaN 을 줘서 잘못 적은 값을 걸러 내기 좋아요. 대신 빈 글자는 0 으로 보니 비었는지는 따로 물어요.",
    tips: [
      'list.map(parseInt) 는 피해요. map 이 넘기는 번호가 둘째 인수인 진법이 돼 버려요. list.map(Number) 는 괜찮아요.',
      "getComputedStyle 이 주는 길이는 '18.5px' 처럼 소수일 때가 많아요. parseInt 는 .5 를 버리니 parseFloat 로 읽어요.",
    ],
    code: `console.log(parseInt('12px'));
console.log(Number('12px'));
console.log(parseInt('18.5'));
console.log(Number('18.5'));

console.log(parseInt(''), Number(''));
console.log(parseInt('1e3'), Number('1e3'));

const list = ['5', '6', '7'];
console.log(list.map(parseInt));
console.log(list.map(Number));`,
    vs: {
      of: ['parseInt()', 'Number()'],
      rows: [
        ['글자가 섞이면', '앞의 숫자까지만 읽어요', 'NaN'],
        ["'18.5'", '18', '18.5'],
        ['빈 글자', 'NaN', '0'],
        ['진법', '둘째 인수로 정해요', '앞에 붙은 0x, 0b, 0o 로 알아봐요'],
        ['알맞은 곳', "'12px' 에서 12 꺼내기", '입력 칸에 적은 수로 셈하기'],
      ],
    },
    see: ['parse-int', 'number-convert', 'parse-float', 'number-is-nan', 'type-conversion', 'vs-is-nan'],
    kw: '문자열 숫자로 바꾸기 px 단위 떼기 형변환 정수 변환 차이',
  },
  {
    id: 'vs-is-nan', name: 'isNaN() / Number.isNaN()', ko: '글자를 넣었을 때', cat: 'vs', lv: 2, kind: 'vs',
    easy: 'NaN 인지 물어봐요. isNaN 은 숫자로 바꿔 본 다음에 묻고, Number.isNaN 은 있는 그대로 물어요. 셈한 값을 볼 때는 Number.isNaN 을 써요.',
    pro: "묻는 말이 서로 달라요. isNaN 은 ‘숫자로 바꾸면 NaN 이 되나요’ 이고, Number.isNaN 은 ‘이 값이 바로 NaN 인가요’ 예요. 그래서 '맑음' 은 NaN 이 아닌데도 isNaN 은 true 를 줘요. BigInt 를 넣으면 isNaN 은 TypeError 를 내고 Number.isNaN 은 false 를 줘요.",
    tips: [
      "isNaN 으로 입력 칸을 거르면 빈칸이 그냥 지나가요. '' 은 0 으로 바뀌어서 NaN 이 아니에요.",
      '날짜가 제대로 됐는지는 Number.isNaN(day.getTime()) 으로 물어요. 날짜 객체를 그대로 넣으면 늘 false 예요.',
    ],
    code: `console.log(isNaN('맑음'));
console.log(Number.isNaN('맑음'));

const temp = Number('맑음');
console.log(Number.isNaN(temp));

console.log(isNaN(''), Number.isNaN(''));

const day = new Date('내일');
console.log(isNaN(day), Number.isNaN(day));
console.log(day.getTime());`,
    vs: {
      of: ['isNaN()', 'Number.isNaN()'],
      rows: [
        ['묻기 전에', '숫자로 바꿔요', '그대로 둬요'],
        ["'맑음'", 'true', 'false'],
        ['undefined', 'true', 'false'],
        ['잘못된 날짜', 'true', 'false'],
        ['알맞은 곳', '숫자로 읽히는 글자인지 볼 때', '셈한 값이 잘못됐는지 볼 때'],
      ],
    },
    see: ['number-is-nan', 'number-convert', 'vs-parse-int-number', 'type-conversion', 'msg-invalid-date'],
    kw: 'NaN 확인 숫자가 아님 검사 isNaN 차이 날짜 확인',
  },
  {
    id: 'vs-rounding', name: 'round() / floor() / ceil() / trunc()', ko: '소수 떼는 네 가지', cat: 'vs', lv: 2, kind: 'vs',
    easy: '소수를 정수로 바꿔요. 가까운 정수는 round, 아래쪽은 floor, 위쪽은 ceil 이고, 소수만 떼려면 trunc 예요. 음수에서 답이 갈려요.',
    pro: "floor 는 늘 작은 쪽, ceil 은 늘 큰 쪽, trunc 는 늘 0 쪽으로 가요. 그래서 trunc 는 양수에서는 floor 와, 음수에서는 ceil 과 답이 같아요. round 는 가까운 쪽으로 가다가 딱 가운데면 큰 쪽을 골라요. toFixed 는 딱 가운데일 때 0 에서 먼 쪽을 골라서, -2.5 를 round 하면 -2 인데 toFixed(0) 은 '-3' 이에요.",
    tips: [
      "-0.4 를 round, ceil, trunc 로 바꾸면 모두 -0 이 돼요. toLocaleString() 은 이것을 '-0' 으로 보여 주니 0 을 더해서 없애요.",
      '배열에서 하나를 무작위로 고를 때는 floor 를 써요. round 나 ceil 은 배열 끝을 넘는 번호를 줄 수 있어요.',
    ],
    code: `function four(n) {
  return {
    round: Math.round(n),
    floor: Math.floor(n),
    ceil: Math.ceil(n),
    trunc: Math.trunc(n),
  };
}

console.log(four(-2.5));
console.log(four(2.5));
console.log(four(-2.6));`,
    vs: {
      of: ['round()', 'floor()', 'ceil()', 'trunc()'],
      rows: [
        ['가는 쪽', '가까운 쪽', '작은 쪽', '큰 쪽', '0 쪽'],
        ['2.5', '3', '2', '3', '2'],
        ['-2.5', '-2', '-3', '-2', '-2'],
        ['-2.6', '-3', '-3', '-2', '-2'],
        ['알맞은 곳', '기온 보여 주기', '한 사람 몫', '필요한 차의 수', '시간과 분 나누기'],
      ],
    },
    see: ['math-round', 'math-floor', 'math-ceil', 'math-trunc', 'to-fixed', 'math-random'],
    kw: '반올림 내림 올림 버림 소수점 정수로 음수 차이',
  },
  {
    id: 'vs-callback-promise', name: '콜백 / 프로미스 / async', ko: '같은 일 세 가지로', cat: 'vs', lv: 2, kind: 'vs',
    easy: '시간이 걸리는 일의 결과를 받는 세 가지 꼴이에요. 새로 적을 때는 async 와 await 를 쓰고, 여러 번 불릴 일은 콜백으로 받아요.',
    pro: '프로미스는 한 번만 끝나요. 그래서 누르기나 타이머처럼 되풀이되는 일은 지금도 콜백으로 받아요. async 함수가 돌려주는 것도 프로미스라서 둘은 섞어 써도 돼요. async 함수를 then 으로 이어도 되고, 프로미스를 돌려주는 보통 함수를 await 해도 돼요. 콜백은 이미 끝난 뒤에 걸면 놓치지만, 프로미스는 끝난 뒤에 then 을 걸어도 결과를 줘요.',
    tips: [
      '콜백만 받는 함수는 예시의 askSky 처럼 new Promise 로 한 번 감싸 두면 await 로 기다릴 수 있어요.',
      '콜백 안에서 return 한 값은 바깥에서 못 받아요. 결과를 쓸 일은 콜백 안에 적거나 await 로 바꿔요.',
    ],
    code: `// 콜백, 프로미스, async 차례예요
getSky('서울', show);
askSky('부산').then(show);
async function main() {
  show(await askSky('제주'));
}
main();

function getSky(city, done) {
  setTimeout(() => done(\`\${city} 맑음\`), 300);
}

function askSky(city) {
  return new Promise((resolve) => getSky(city, resolve));
}

function show(sky) {
  console.log(sky);
}`,
    vs: {
      of: ['콜백', '프로미스', 'async'],
      rows: [
        ['결과가 오는 곳', '넘긴 함수의 매개변수', 'then 에 넘긴 함수', 'await 의 값'],
        ['오류가 오는 곳', '함수마다 달라요', 'catch()', 'try 와 catch'],
        ['이어서 할 때', '안으로 깊어져요', '아래로 이어져요', '보통 코드처럼 적어요'],
        ['몇 번 오나', '부르는 만큼', '한 번', '한 번'],
        ['알맞은 곳', '누르기, 되풀이 타이머', '여럿을 함께 기다리기', '차례로 하는 일'],
      ],
    },
    see: ['callback', 'promise', 'async-function', 'await', 'vs-then-await', 'msg-uncaught-promise'],
    kw: '비동기 콜백 지옥 비교 프로미스로 바꾸기 감싸기 promisify',
  },
  {
    id: 'vs-then-await', name: '.then() / await', ko: '다음 줄이 도는 때', cat: 'vs', lv: 2, kind: 'vs', module: true,
    easy: '둘 다 프로미스의 결과를 꺼내요. 여러 일을 차례로 할 때는 await 가 읽기 쉽고, 받아서 한 줄로 끝날 일이면 then 이 짧아요.',
    pro: 'then 은 할 일을 맡겨만 두고 다음 줄로 가요. await 는 그 함수를 거기서 멈춰 두고, 결과가 온 뒤에 다음 줄로 가요. 그래서 받은 값이 사는 곳도 달라요. then 은 콜백 안에서만 쓰고, await 는 그 아래 어디서나 써요. 앞에서 받은 값 둘을 함께 써야 하면 await 쪽이 훨씬 편해요.',
    tips: [
      'then 안에서 바깥 변수에 값을 담고 바로 다음 줄에서 쓰면 아직 비어 있어요. 쓸 일은 then 안에 적어요.',
      'async 함수 안에서 then 만 걸어 두면 함수가 먼저 끝나 버려요. 부른 쪽도 기다려 주지 않으니 await 를 붙여요.',
    ],
    code: `getSky('서울').then((sky) => {
  console.log(sky);
});
console.log('then 다음 줄');

const sky = await getSky('제주');
console.log(sky);
console.log('await 다음 줄');

function getSky(city) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(\`\${city} 맑음\`), 500);
  });
}`,
    vs: {
      of: ['.then()', 'await'],
      rows: [
        ['다음 줄', '기다리지 않고 바로 돌아요', '결과가 온 뒤에 돌아요'],
        ['쓸 수 있는 곳', '어디서나', 'async 함수 안, 모듈의 맨 바깥'],
        ['오류 잡기', 'catch() 를 이어 붙여요', 'try 와 catch 로 감싸요'],
        ['받은 값을 쓰는 곳', '그 콜백 안에서만', '그 아래 어디서나'],
        ['알맞은 곳', '받아서 한 줄로 끝날 때', '여러 단계를 차례로 할 때'],
      ],
    },
    see: ['promise-then', 'await', 'async-function', 'async-error', 'vs-callback-promise', 'msg-await-outside'],
    kw: '기다리기 차이 비동기 순서 then await 바꾸기 undefined 가 나와요',
  },
  {
    id: 'vs-promise-combinators', name: 'all() / allSettled() / race() / any()', ko: '여럿을 기다리는 법', cat: 'vs', lv: 3, kind: 'vs', async: true,
    easy: '프로미스 여럿을 기다리는 네 가지 법이에요. 버스로 치면 다 와야 떠나는 것이 all, 온 것과 고장 난 것을 다 적는 것이 allSettled, 처음 온 소식이 race, 처음 온 버스가 any 예요.',
    pro: 'all 은 첫 실패에서, any 는 첫 성공에서 끝나니 서로 뒤집힌 짝이에요. race 는 성공이든 실패든 처음 것에서 끝나고, allSettled 는 마지막 것까지 다 보고 끝나요. 넷 다 일을 시작시키는 것은 아니에요. 프로미스는 만들 때 이미 출발했고, 여기서는 언제까지 기다릴지만 정해요. 그래서 예시처럼 같은 배열을 넷에 넣어도 일은 한 번씩만 돌아요.',
    tips: [
      '화면을 그릴 자료를 all 로 받으면 하나만 실패해도 모두 못 그려요. 된 것이라도 보여 주려면 allSettled 로 받아요.',
      'all, race, any 는 실패로 끝날 수 있으니 catch 나 try 를 꼭 붙여요. allSettled 는 실패로 끝나지 않아요.',
    ],
    code: `const buses = [bus(300), broken(100), bus(200)];

show('all', Promise.all(buses));
show('allSettled', Promise.allSettled(buses));
show('race', Promise.race(buses));
show('any', Promise.any(buses));

function bus(ms) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(\`\${ms}번 도착\`), ms);
  });
}

function broken(ms) {
  return new Promise((resolve, reject) => {
    setTimeout(() => reject(new Error(\`\${ms}번 고장\`)), ms);
  });
}

function show(name, promise) {
  promise.then(
    (value) => console.log(name, '성공', value),
    (err) => console.log(name, '실패', err.message),
  );
}`,
    vs: {
      of: ['all()', 'allSettled()', 'race()', 'any()'],
      rows: [
        ['성공하는 때', '모두 성공하면', '모두 끝나면', '처음 끝난 것이 성공이면', '하나라도 성공하면'],
        ['실패하는 때', '하나라도 실패하면', '없어요', '처음 끝난 것이 실패면', '모두 실패하면'],
        ['받는 값', '값의 배열', '상태와 값의 배열', '그 하나의 값', '그 하나의 값'],
        ['빈 배열을 주면', '빈 배열로 성공', '빈 배열로 성공', '영영 안 끝나요', '바로 실패'],
        ['알맞은 곳', '다 있어야 할 때', '된 것만 쓸 때', '시간 제한 걸 때', '여러 곳에 물을 때'],
      ],
    },
    see: ['promise-all', 'promise-all-settled', 'promise-race', 'promise-any', 'vs-sequential-parallel'],
    kw: '여러 프로미스 동시에 기다리기 차이 하나만 성공 모두 성공 먼저 끝난 것',
  },
  {
    id: 'vs-sequential-parallel', name: '하나씩 await / Promise.all()', ko: '걸리는 시간', cat: 'vs', lv: 2, kind: 'vs', module: true,
    easy: '앞의 결과가 있어야 다음 일을 할 수 있으면 하나씩 await 하고, 서로 관계없는 일이면 Promise.all 로 한꺼번에 기다려요.',
    pro: 'Promise.all 이 일을 빠르게 해 주는 것은 아니에요. 프로미스는 만드는 순간 출발하니, 배열에 나란히 적은 일이 함께 출발했을 뿐이에요. 미리 만들어 두고 하나씩 await 해도 걸리는 시간은 같아요. 다만 앞의 것을 기다리는 동안 뒤의 것이 실패하면 받아 줄 곳이 없어서 콘솔에 오류가 떠요. 함께 출발한 일은 Promise.all 로 묶어요.',
    tips: [
      '꼭 앞의 답이 있어야 하는 것만 차례로 두고 나머지는 묶어요. 여행을 먼저 받고, 그 여행의 사진과 날씨는 함께 받는 식이에요.',
    ],
    code: `console.time('하나씩');
await wait(300);
await wait(300);
console.timeEnd('하나씩');
console.time('한꺼번에');
await Promise.all([wait(300), wait(300)]);
console.timeEnd('한꺼번에');

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}`,
    vs: {
      of: ['하나씩 await', 'Promise.all()'],
      rows: [
        ['걸리는 시간', '모두 더한 만큼', '가장 긴 것만큼'],
        ['출발하는 때', '앞의 것이 끝난 뒤', '모두 함께'],
        ['하나가 실패하면', '뒤의 것은 출발도 안 해요', '나머지는 돌지만 결과는 못 받아요'],
        ['서버에 가는 짐', '한 번에 하나씩', '한꺼번에 몰려요'],
        ['알맞은 곳', '앞의 답이 있어야 할 때', '서로 관계없을 때'],
      ],
    },
    see: ['await', 'promise-all', 'async-in-loops', 'console-time', 'vs-promise-combinators', 'msg-uncaught-promise'],
    kw: '병렬 순차 동시에 요청 느려요 빠르게 await 여러 개 걸린 시간',
  },
  {
    id: 'vs-micro-macro', name: '프로미스 / setTimeout', ko: '누가 먼저 도나', cat: 'vs', lv: 3, kind: 'vs', async: true,
    easy: '둘 다 지금 코드가 끝난 뒤에 돌아요. 이미 끝난 프로미스의 then 이 먼저이고 setTimeout 은 0 을 적어도 그다음이에요. 화면이 그려질 틈을 주려면 setTimeout 으로 미뤄요.',
    pro: '기다리는 줄이 둘이에요. then 과 await 다음 줄은 먼저 비우는 줄에, setTimeout 은 그다음 줄에 서요. 먼저 비우는 줄이 다 빌 때까지는 화면도 못 그려요. 그래서 긴 일을 await 로만 잘게 나누면 페이지는 그대로 멈춰 있어요. 사이사이 setTimeout 같은 것으로 쉬어야 그려져요. 다만 0 을 적어도 잇달아 겹쳐 걸면 4밀리초쯤씩 쉬어요.',
    tips: [
      '차례를 맞추려고 setTimeout(fn, 0) 을 쓰지 않아요. 앞의 일을 await 로 기다리면 차례가 분명하고, 느린 기기에서도 안 바뀌어요.',
    ],
    code: `setTimeout(() => {
  console.log('타이머');
}, 0);
Promise.resolve().then(() => {
  console.log('프로미스');
});

async function pack() {
  console.log('await 앞');
  await null;
  console.log('await 다음 줄');
}
pack();

console.log('지금 코드 끝');`,
    vs: {
      of: ['프로미스', 'setTimeout'],
      rows: [
        ['도는 차례', '먼저', '그다음'],
        ['밀려 있으면', '다 비우고 넘어가요', '하나 돌고 프로미스부터 다시 봐요'],
        ['그사이 화면', '못 그려요', '그릴 수 있어요'],
        ['쉬는 시간', '못 정해요', '밀리초로 정해요'],
        ['알맞은 곳', '결과를 받자마자 할 일', '나중에 할 일, 긴 일 나누기'],
      ],
    },
    see: ['event-loop', 'microtask', 'set-timeout', 'promise-then', 'await', 'request-animation-frame'],
    kw: '실행 순서 마이크로태스크 태스크 큐 이벤트 루프 먼저 실행 매크로태스크',
  },
  {
    id: 'vs-timeout-raf', name: 'setInterval() / requestAnimationFrame()', ko: '움직임을 그릴 때', cat: 'vs', lv: 3, kind: 'vs', async: true,
    easy: '정한 시간마다 할 일은 setInterval, 화면에서 무언가를 움직이는 일은 requestAnimationFrame 으로 걸어요. 화면을 그릴 때마다 불려서 매끄러워요.',
    pro: 'setInterval(fn, 16) 처럼 촘촘히 걸어도 화면이 그려지는 때와 꼭 맞지 않아요. 한 장면에 두 번 움직이거나 한 번도 안 움직인 장면이 섞여서 끊겨 보여요. requestAnimationFrame 은 한 장면에 한 번만 불려요. 예시는 차이가 보이게 setInterval 을 0.2초로 걸었어요. 둘 다 불린 횟수가 아니라 지난 시간으로 자리를 정해서 같은 때에 끝에 닿아요.',
    tips: [
      '1초마다 줄어드는 숫자나 시계는 setInterval 로 충분해요. 화면에 맞춰 1초에 60번씩 셀 까닭이 없어요.',
      '다른 탭으로 옮겨 가면 requestAnimationFrame 은 대개 멈춰요. 뒤에서도 이어져야 할 일은 여기에 넣지 않아요.',
    ],
    html: `<p>setInterval</p>
<div class="road"><div id="a"></div></div>
<p>requestAnimationFrame</p>
<div class="road"><div id="b"></div></div>`,
    css: `p {
  margin: 0 0 4px;
}
.road {
  margin-bottom: 12px;
  border-radius: 8px;
  background: #dbe1ff;
}
#a, #b {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background: #3451c6;
}`,
    code: `const count = { a: 0, b: 0 };

function byTimer(start) {
  const timer = setInterval(() => {
    if (!move('a', start)) clearInterval(timer);
  }, 200);
}

function byFrame(start) {
  if (move('b', start)) requestAnimationFrame(() => byFrame(start));
  else console.log(\`setInterval \${count.a}번, 화면 \${count.b}번\`);
}

// 지난 시간만큼 옮겨요. 2초 뒤 끝에 닿으면 false 예요
function move(id, start) {
  const box = document.getElementById(id);
  const far = box.parentElement.clientWidth - 32;
  const part = Math.min((performance.now() - start) / 2000, 1);
  box.style.translate = \`\${part * far}px\`;
  count[id] += 1;
  return part < 1;
}

// 화면에 보이기 시작하면 둘이 함께 출발해요
requestAnimationFrame((start) => {
  byTimer(start);
  byFrame(start);
});`,
    vs: {
      of: ['setInterval()', 'requestAnimationFrame()'],
      rows: [
        ['불리는 때', '적어 둔 시간마다', '화면을 그리기 바로 전마다'],
        ['되풀이', '한 번 걸면 이어져요', '부를 때마다 다시 걸어요'],
        ['1초에 몇 번', '내가 정해요', '화면이 정해요. 60번이나 120번쯤'],
        ['탭이 가려지면', '느려져도 돌아요', '대개 멈춰요'],
        ['멈추기', 'clearInterval(id)', 'cancelAnimationFrame(id)'],
        ['알맞은 곳', '시계, 남은 시간', '움직이는 그림, 캔버스, 놀이'],
      ],
    },
    see: ['set-interval', 'request-animation-frame', 'clear-timeout', 'performance-now', 'element-animate', 'css:vs-transition-animation'],
    kw: '애니메이션 부드럽게 끊겨요 타이머 프레임 60fps 움직이기 raf',
  },
  {
    id: 'vs-inner-html-text-content', name: 'innerHTML / textContent', ko: '태그로, 글자로', cat: 'vs', lv: 2, kind: 'vs',
    easy: '요소 안의 내용을 읽고 바꿔요. 글자만 다룰 때는 textContent 를 쓰고, 태그까지 진짜 요소로 넣을 때만 innerHTML 을 써요.',
    pro: "넣을 때만 다른 것이 아니라 읽을 때도 달라요. innerHTML 은 안의 내용을 HTML 로 다시 적어 주는 것이라 태그가 함께 나오고, 글자 속의 '&' 와 '<' 는 '&amp;' 와 '&lt;' 로 바뀌어 나와요. 글자를 견주거나 저장하려고 읽을 때는 textContent 가 맞아요. 넣을 때는 둘 다 안에 있던 자식을 모두 지우고 새로 채워요.",
    tips: [
      '글자만 넣는 자리에는 습관처럼 textContent 를 써요. innerHTML 로 적어 두면 나중에 사용자의 글이 들어오는 날 그 줄이 구멍이 돼요.',
    ],
    html: `<p id="sky"><b>맑음</b></p>
<p id="tag"></p>
<p id="plain"></p>`,
    code: `const sky = document.querySelector('#sky');
console.log(sky.innerHTML);
console.log(sky.textContent);

const text = '<b>비</b> & 바람';
const tag = document.querySelector('#tag');
const plain = document.querySelector('#plain');
tag.innerHTML = text;
plain.textContent = text;

console.log(\`태그로 넣은 요소 \${tag.children.length}개\`);
console.log(\`글자로 넣은 요소 \${plain.children.length}개\`);
console.log(tag.innerHTML);`,
    vs: {
      of: ['innerHTML', 'textContent'],
      rows: [
        ['태그를 넣으면', '진짜 요소가 돼요', '글자 그대로 보여요'],
        ['읽으면', '태그까지 나와요', '글자만 나와요'],
        ["글자 '&' 를 읽으면", "'&amp;'", "'&'"],
        ['사용자가 적은 글', '위험해요. 코드가 끼어들 수 있어요', '안전해요'],
        ['알맞은 곳', '내가 적은 태그를 넣을 때', '글자를 읽고 쓰는 모든 때'],
      ],
    },
    see: ['inner-html', 'text-content', 'inner-text', 'insert-adjacent-html', 'append', 'vs-value-text-content'],
    kw: '글자 바꾸기 태그 넣기 XSS 보안 요소 내용 바꾸기 차이 innerText',
  },
  {
    id: 'vs-value-text-content', name: 'value / textContent', ko: '적는 칸, 보통 요소', cat: 'vs', lv: 2, kind: 'vs',
    easy: '사용자가 적거나 고르는 칸의 글자는 value 로, 문단이나 제목 같은 보통 요소의 글자는 textContent 로 읽고 바꿔요.',
    pro: 'input 은 안에 글자를 담지 않는 태그라서 textContent 가 늘 빈 글자예요. 거꾸로 p 에는 value 가 없어서 undefined 가 나와요. textarea 는 둘 다 있지만 뜻이 달라요. textContent 는 처음에 적어 둔 글이고, 사용자가 고친 글은 value 에만 있어요. select 의 value 는 고른 option 의 value 라서, 보이는 글자가 필요하면 고른 option 의 textContent 를 봐요.',
    tips: [
      'p 에 value 를 넣어도 오류가 안 나고 화면만 그대로예요. 글자가 안 바뀌면 이것부터 봐요.',
      'button 에 보이는 글자는 textContent 예요. button 의 value 는 폼을 보낼 때 따라가는 값이라 화면에 안 보여요.',
    ],
    html: `<h3 id="title">여행할 곳</h3>
<label>도시 <input id="city" value="제주"></label>
<label>떠나는 날
  <select id="day">
    <option value="sat">토요일</option>
    <option value="sun">일요일</option>
  </select>
</label>
<label>메모 <textarea id="memo">우산</textarea></label>`,
    code: `const title = document.querySelector('#title');
const city = document.querySelector('#city');
console.log(city.value);
console.log(city.textContent);
console.log(title.textContent);
console.log(title.value);

const day = document.querySelector('#day');
console.log(day.value, day.selectedOptions[0].textContent);

const memo = document.querySelector('#memo');
memo.value = '우산, 지도, 모자';
console.log(memo.value, '/', memo.textContent);`,
    vs: {
      of: ['value', 'textContent'],
      rows: [
        ['읽는 것', '칸에 지금 적힌 글자', '태그 사이에 든 글자'],
        ['input 에서', '적은 글자', '늘 빈 글자'],
        ['p, h1 에서', 'undefined', '보이는 글자'],
        ['textarea 에서', '지금 적힌 글', '처음에 적어 둔 글'],
        ['알맞은 곳', 'input, textarea, select', 'p, h1, li, button'],
      ],
    },
    see: ['input-value', 'text-content', 'select-options', 'html:textarea', 'vs-inner-html-text-content', 'vs-attribute-property'],
    kw: '입력 칸 글자 읽기 빈 글자가 나와요 undefined 가 나와요 input 값 가져오기',
  },
  {
    id: 'vs-children-child-nodes', name: 'children / childNodes', ko: '빈칸까지 세나', cat: 'vs', lv: 2, kind: 'vs',
    easy: '요소 안의 자식을 모두 봐요. 요소만 필요하면 children, 태그 사이의 글자와 주석까지 훑어야 하면 childNodes 를 써요.',
    pro: 'HTML 을 줄 바꿔 적으면 그 줄바꿈과 들여쓰기가 글자 노드로 남아요. 그래서 li 가 둘인 목록의 childNodes 는 다섯이에요. 같은 짝이 더 있어요. firstElementChild 와 firstChild, nextElementSibling 과 nextSibling 이고, 이름에 Element 가 든 쪽이 요소만 봐요. 둘 다 살아 있는 목록이라 자식을 더하거나 빼면 바로 따라 바뀌어요.',
    tips: [
      'children 에는 forEach 가 없어서 바로 부르면 오류가 나요. for...of 로 돌거나 [...ul.children] 으로 바꿔요.',
      'firstChild 를 꾸미려다 오류가 나면 줄바꿈을 집은 거예요. firstElementChild 로 바꿔요.',
    ],
    html: `<ul id="cities">
  <li>서울</li>
  <li>부산</li>
</ul>`,
    code: `const ul = document.querySelector('#cities');
const { children, childNodes } = ul;

console.log(children.length);
console.log(childNodes.length);

console.log([...childNodes].map((node) => node.nodeName));
console.log(ul.firstElementChild);
console.log(ul.firstChild.nodeName);

console.log(typeof children.forEach);
console.log(typeof childNodes.forEach);`,
    vs: {
      of: ['children', 'childNodes'],
      rows: [
        ['담는 것', '요소만', '요소, 글자, 주석 모두'],
        ['줄바꿈과 빈칸', '안 세요', '글자 노드로 세요'],
        ['forEach', '없어요', '있어요'],
        ['첫 자식', 'firstElementChild', 'firstChild'],
        ['알맞은 곳', '목록의 칸이나 카드 다루기', '글자까지 하나하나 훑기'],
      ],
    },
    see: ['parent-element', 'node-type', 'sibling', 'node-list', 'create-text-node', 'vs-node-list-array'],
    kw: '자식 요소 개수가 달라요 text 노드 공백 줄바꿈 firstChild firstElementChild HTMLCollection',
  },
  {
    id: 'vs-query-selector-get-element', name: 'querySelector() / getElementById()', ko: '선택자로, id 로', cat: 'vs', lv: 2, kind: 'vs',
    easy: '화면에서 요소 하나를 찾아요. 선택자로 무엇이든 찾으려면 querySelector, id 하나만 찾으면 될 때는 getElementById 를 써요.',
    pro: "querySelector 는 넣은 글자를 선택자로 풀고, getElementById 는 이름 그대로 견줘요. 그래서 id 에 점이나 쌍점이 들면 갈려요. 'day.1' 을 찾으려고 '#day.1' 을 넣으면 점을 class 로 읽어서 SyntaxError 가 나는데, getElementById 는 그냥 찾아요. 한 번 찾는 빠르기는 느낄 만큼 다르지 않으니, 어느 쪽이 읽기 쉬운지로 골라요.",
    tips: [
      "'#' 이 붙는지로 자주 틀려요. getElementById 에 붙이거나 querySelector 에서 빠뜨리면, 오류 없이 null 만 나와요.",
      '서버가 준 id 로 찾을 때 선택자를 쓰려면 CSS.escape(id) 로 감싸요. 이상한 글자가 들어도 이름으로 읽혀요.',
    ],
    html: `<div class="card">
  <b id="sky">맑음</b>
  <p id="day.1">첫째 날은 제주</p>
</div>`,
    code: `console.log('선택자로', document.querySelector('#sky'));
console.log('id 로', document.getElementById('sky'));

console.log(document.querySelector('.card p').textContent);
console.log(document.getElementById('#sky'));

console.log(document.getElementById('day.1').textContent);
try {
  document.querySelector('#day.1');
} catch (err) {
  console.log(err.name);
}`,
    vs: {
      of: ['querySelector()', 'getElementById()'],
      rows: [
        ['넣는 것', 'CSS 선택자', 'id 이름 그대로'],
        ['id 가 sky 면', "'#sky'", "'sky'"],
        ['부르는 곳', '문서나 요소 어디서나', 'document 에서'],
        ['점이 든 id', '점을 class 로 읽어요', '그대로 찾아요'],
        ['못 찾으면', 'null', 'null'],
        ['알맞은 곳', '거의 모든 때', 'id 를 변수로 받았을 때'],
      ],
    },
    see: ['query-selector', 'get-element-by-id', 'query-selector-all', 'closest', 'msg-invalid-selector', 'msg-read-null'],
    kw: '요소 찾기 차이 null 이 나와요 우물 정 # 빠르기 선택자 getElementsByClassName',
  },
  {
    id: 'vs-node-list-array', name: 'NodeList / Array', ko: 'map 이 있나', cat: 'vs', lv: 2, kind: 'vs',
    easy: '찾은 요소 목록(NodeList)은 배열처럼 생겼지만 배열이 아니에요. 돌기만 하면 그대로 쓰고, map 이나 filter 를 쓰려면 배열로 바꿔요.',
    pro: '번호로 꺼내기, length, for...of 는 둘 다 돼서 같아 보여요. [...list] 로 만든 것은 새 배열이지만, 안에 든 요소는 사본이 아니라 화면에 있는 그 요소예요. 그래서 배열에서 꺼내 글자를 바꾸면 화면도 바뀌어요. 거꾸로 배열에서 빼거나 차례를 바꾸는 것은 배열만의 일이라 화면은 그대로예요. 화면까지 바꾸려면 remove 나 append 를 불러요.',
    tips: [
      'list.map is not a function 이라는 오류를 봤으면 목록이 배열이 아닌 거예요. [...list] 로 바꿔요.',
      'children 이 주는 목록(HTMLCollection)은 forEach 도 없어요. 어느 목록인지 헷갈리면 먼저 [...list] 로 바꿔요.',
    ],
    html: `<ul>
  <li>서울</li>
  <li>부산</li>
  <li>제주</li>
  <li>강릉</li>
</ul>`,
    code: `const list = document.querySelectorAll('li');
const items = [...list];

console.log(typeof list.map);
console.log(typeof items.map);

const names = items.map((item) => item.textContent);
console.log(names);
console.log([Array.isArray(list), Array.isArray(items)]);

items.pop();
console.log(items.length, document.querySelectorAll('li').length);

items[0].textContent = '서울 맑음';
console.log(\`화면에도 \${list[0].textContent}\`);`,
    vs: {
      of: ['NodeList', 'Array'],
      rows: [
        ['map, filter', '없어요', '있어요'],
        ['forEach', '있어요', '있어요'],
        ['넣고 빼기', '못 해요', 'push(), pop()'],
        ['얻는 법', 'querySelectorAll()', '[...list]'],
        ['알맞은 곳', '하나씩 꺼내 꾸미기', '글자 뽑기, 거르기, 줄 세우기'],
      ],
    },
    see: ['node-list', 'query-selector-all', 'array-from', 'op-spread', 'msg-not-function', 'vs-children-child-nodes'],
    kw: '유사 배열 배열로 바꾸기 map is not a function querySelectorAll map 안 돼요',
  },
  {
    id: 'vs-append', name: 'append() / appendChild()', ko: '글자도 넣을 수 있나', cat: 'vs', lv: 2, kind: 'vs',
    easy: '요소 안의 맨 끝에 넣어요. 글자나 여럿을 한꺼번에 넣으려면 append, 넣은 요소를 바로 돌려받으려면 appendChild 를 써요.',
    pro: '잘못 넣었을 때가 가장 달라요. append 는 노드가 아닌 것을 모두 글자로 바꿔 넣어요. 그래서 undefined 를 넘기면 화면에 undefined 라고 적혀요. appendChild 는 그 줄에서 바로 TypeError 를 내요. 대신 appendChild 는 둘째부터 넣은 것을 말없이 버려서, 둘을 넘기면 앞의 하나만 들어가요.',
    tips: [
      '화면에 undefined 가 적히면 요소를 만드는 함수에 return 이 빠졌는지 봐요. [object Object] 가 적히면 요소가 아니라 객체를 넘긴 거예요.',
      'bag.appendChild(map).focus() 처럼 이어 쓴 옛 코드를 append 로만 바꾸면 오류가 나요. append 는 돌려주는 것이 없어요.',
    ],
    html: '<p id="bag"></p>',
    code: `const bag = document.querySelector('#bag');
const map = document.createElement('b');
map.textContent = '지도 ';

bag.append('우산 ', map, '모자 ');
console.log(bag.append('물병 '));
// 이미 들어 있던 요소라 맨 끝으로 옮겨 가요
console.log(bag.appendChild(map));
console.log(\`가방: \${bag.textContent}\`);

try {
  bag.appendChild('충전기');
} catch (err) {
  console.log(err.name);
}

bag.append(undefined);
console.log(bag.textContent);`,
    vs: {
      of: ['append()', 'appendChild()'],
      rows: [
        ['글자를 넣으면', '글자 노드로 들어가요', 'TypeError 가 나요'],
        ['여럿을 넣으면', '차례대로 다 들어가요', '앞의 하나만 들어가요'],
        ['돌려주는 값', 'undefined', '넣은 요소'],
        ['없는 값을 넣으면', "화면에 'undefined' 라고 적혀요", 'TypeError 가 나요'],
        ['알맞은 곳', '새로 적는 코드 어디나', '넣은 것을 바로 이어 쓸 때'],
      ],
    },
    see: ['append', 'create-element', 'before-after', 'insert-before', 'create-text-node', 'msg-append-child'],
    kw: '요소 넣기 자식 추가 차이 undefined 가 적혀요 문자열 넣기 오류',
  },
  {
    id: 'vs-attribute-property', name: '속성(attribute) / 프로퍼티(property)', ko: '처음 값, 지금 값', cat: 'vs', lv: 3, kind: 'vs',
    easy: 'HTML 태그에 적힌 것이 속성, JS 가 들고 있는 요소의 값이 프로퍼티예요. 지금 값은 프로퍼티로, 적힌 글자 그대로는 속성으로 다뤄요.',
    pro: '브라우저는 태그를 읽을 때 속성을 보고 프로퍼티를 채워요. 그 뒤로 id 나 title 처럼 한쪽을 바꾸면 다른 쪽도 바뀌는 것이 있고, 입력 칸의 value 와 checked 처럼 처음에만 옮겨 오는 것이 있어요. 이름이 다른 짝도 있어요. class 는 className, for 는 htmlFor 이고, value 속성과 늘 같은 프로퍼티는 value 가 아니라 defaultValue 예요.',
    tips: [
      "체크 상자를 setAttribute('checked', '') 로 켜지 않아요. 사용자가 한 번이라도 누른 뒤에는 안 켜져요. box.checked = true 로 켜요.",
      'CSS 의 [value="제주도"] 는 속성을 봐요. 사용자가 칸에 제주도라고 새로 적어도 골라지지 않아요.',
    ],
    html: `<label>도시 <input id="city" value="제주도"></label>
<label><input id="box" type="checkbox" checked> 우산 챙기기</label>`,
    code: `const el = document.querySelector('#city');
el.value = '부산';
console.log(el.value);
console.log(el.getAttribute('value'));

const box = document.querySelector('#box');
box.checked = false;
console.log(box.checked, box.hasAttribute('checked'));

// title 은 한쪽을 바꾸면 다른 쪽도 바뀌어요
el.title = '가고 싶은 도시';
console.log(el.getAttribute('title'));`,
    vs: {
      of: ['속성(attribute)', '프로퍼티(property)'],
      rows: [
        ['사는 곳', 'HTML 태그에 적힌 글자', 'JS 가 들고 있는 값'],
        ['입력 칸의 value', '처음에 적혀 있던 값', '지금 적혀 있는 값'],
        ['값의 종류', '늘 글자', 'true, 숫자, 객체도 돼요'],
        ['읽는 법', "el.getAttribute('value')", 'el.value'],
        ['CSS 선택자로', '[value] 처럼 고를 수 있어요', '값은 못 골라요. checked 는 :checked 로 골라요'],
        ['알맞은 곳', 'aria-*, 적어 둔 주소, 처음 값', 'value, checked, disabled'],
      ],
    },
    see: ['get-attribute', 'input-value', 'element-checked', 'dataset', 'html:idea-attr', 'css:sel-attr-value'],
    kw: 'attribute property 차이 어트리뷰트 속성 값이 안 바뀌어요 setAttribute value defaultValue',
  },
  {
    id: 'vs-offset-client-scroll', name: 'offsetHeight / clientHeight / scrollHeight', ko: '어디까지 재나', cat: 'vs', lv: 3, kind: 'vs',
    easy: '요소의 높이를 재요. 화면에서 차지하는 높이는 offsetHeight, 테두리 안쪽은 clientHeight, 가려진 내용까지 다 펼친 높이는 scrollHeight 예요.',
    pro: '셋을 견주면 알 수 있는 것이 많아요. scrollHeight 가 clientHeight 보다 크면 내용이 넘친 것이고, 그 차이가 끝까지 내렸을 때의 scrollTop 이에요. 안 넘치면 둘은 같아요. 끝에 닿았는지 볼 때는 딱 같은지 묻지 않아요. 화면을 키우거나 줄이면 scrollTop 이 소수가 되기도 해서, 남은 거리가 1 보다 작은지로 물어요.',
    tips: [
      '접었다 펴는 상자를 열 때는 scrollHeight 를 읽어 높이로 줘요. 높이를 0 으로 접어 둬도 안의 내용 높이를 알려 줘요.',
      '너비도 offsetWidth, clientWidth, scrollWidth 로 똑같이 나뉘어요. 한 줄 글이 잘렸는지는 너비로, 여러 줄이면 높이로 봐요.',
    ],
    html: `<div id="box" tabindex="0">
  <p>서울 18도</p>
  <p>부산 21도</p>
  <p>제주 23도</p>
  <p>강릉 16도</p>
</div>`,
    css: `#box {
  height: 80px;
  padding: 10px;
  border: 10px solid #3451c6;
  overflow: auto;
}
#box p {
  margin: 0;
  line-height: 40px;
}`,
    code: `const box = document.querySelector('#box');

console.log(box.offsetHeight);
console.log(box.clientHeight);
console.log(box.scrollHeight);

console.log('더 내릴 수 있는 거리:', box.scrollHeight - box.clientHeight);

box.addEventListener('scroll', () => {
  const left = box.scrollHeight - box.clientHeight - box.scrollTop;
  if (left < 1) console.log('끝까지 내렸어요');
});`,
    vs: {
      of: ['offsetHeight', 'clientHeight', 'scrollHeight'],
      rows: [
        ['재는 곳', '테두리까지', '테두리 안쪽', '가려진 내용까지'],
        ['테두리', '들어가요', '빠져요', '빠져요'],
        ['가로 스크롤 막대', '들어가요', '빠져요', '빠져요'],
        ['안 넘치면', '그대로', '그대로', '가운데 것과 같아요'],
        ['알맞은 곳', '자리를 잡을 때', '보이는 높이가 필요할 때', '다 펼칠 때, 끝인지 볼 때'],
      ],
    },
    see: ['element-size', 'scroll-top', 'get-bounding-client-rect', 'offset-props', 'resize-observer', 'event-scroll'],
    kw: '요소 높이 재기 크기 스크롤 끝 감지 넘침 테두리 padding 차이 무한 스크롤',
  },
  {
    id: 'vs-target-current-target', name: 'target / currentTarget', ko: '누른 것, 듣는 것', cat: 'vs', lv: 2, kind: 'vs',
    easy: '눌린 바로 그 요소를 알고 싶으면 target, 리스너를 걸어 둔 요소가 필요하면 currentTarget 을 써요. 단추 안에 그림이 있으면 둘이 달라요.',
    pro: 'target 은 이벤트가 올라가는 내내 그대로이고, currentTarget 은 지금 듣고 있는 요소를 따라 바뀌어요. 그래서 currentTarget 은 리스너가 도는 동안에만 있어요. setTimeout 안이나 fetch 를 기다린 다음 줄에서는 null 이에요. 콘솔에 event 를 통째로 찍고 나중에 펼쳐도 null 로 보이니, 요소를 따로 찍어 봐요.',
    tips: [
      '단추를 눌렀는데 event.target.dataset.id 가 undefined 면 안쪽 그림을 누른 거예요. event.currentTarget 으로 읽어요.',
      '기다린 뒤에도 쓸 거면 const btn = event.currentTarget 처럼 먼저 담아 둬요.',
    ],
    html: `<button><b>3</b>일 일정 보기</button>
<p id="out"></p>`,
    code: `const btn = document.querySelector('button');
const out = document.querySelector('#out');
const hit = {};

btn.addEventListener('click', (event) => {
  hit.target = event.target;
  hit.currentTarget = event.currentTarget;
  out.textContent = \`누른 것: \${event.target.tagName}\`;
  setTimeout(() => console.log('나중에는', event.currentTarget), 0);
});

// 단추 안의 3 을 누른 것처럼 해 봐요
document.querySelector('b').click();
console.log(hit.target);
console.log(hit.currentTarget);`,
    vs: {
      of: ['target', 'currentTarget'],
      rows: [
        ['가리키는 것', '눌린 가장 안쪽 요소', '리스너를 건 요소'],
        ['누른 곳에 따라', '달라져요', '늘 같아요'],
        ['올라가는 동안', '그대로예요', '듣는 요소로 바뀌어요'],
        ['리스너가 끝나면', '남아 있어요', 'null 이 돼요'],
        ['알맞은 곳', '목록에서 어느 칸인지 볼 때', '누른 단추를 꾸밀 때'],
      ],
    },
    see: ['event-target', 'event-delegation', 'event-bubbling', 'closest', 'add-event-listener', 'vs-bubble-capture'],
    kw: '이벤트 대상 currentTarget null 이 나와요 클릭한 요소 아이콘 눌렀을 때 차이',
  },
  {
    id: 'vs-bubble-capture', name: '올라가기 / 내려가기', ko: '이벤트가 지나는 길', cat: 'vs', lv: 3, kind: 'vs',
    easy: '이벤트는 바깥에서 안쪽으로 내려갔다가 다시 올라와요. 보통은 올라가는 길에 듣고, 안쪽보다 먼저 알아야 할 때만 내려가는 길에 들어요.',
    pro: '올라가기는 버블링, 내려가기는 캡처라고 해요. focus 나 img 의 error 처럼 올라가지 않는 이벤트도 내려가는 길은 지나요. 그래서 캡처로 걸면 부모 하나에서 모아 들을 수 있어요. 눌린 요소 자신에서도 캡처로 건 것이 먼저 불려요. 내려가는 길에 stopPropagation() 을 부르면 안쪽 리스너는 하나도 안 불려요.',
    tips: [
      '캡처로 건 리스너는 뗄 때도 { capture: true } 를 줘요. 빠뜨리면 오류 없이 그대로 남아 있어요.',
    ],
    html: `<div class="box" data-name="바깥">
  <div class="box" data-name="안쪽">
    <button class="box" data-name="단추">눌러 보세요</button>
  </div>
</div>
<p id="out"></p>`,
    css: `div.box {
  padding: 12px;
  border: 2px solid #3451c6;
  border-radius: 8px;
}`,
    code: `const down = [];
const up = [];
const out = document.querySelector('#out');

for (const box of document.querySelectorAll('.box')) {
  const { name } = box.dataset;
  box.addEventListener('click', () => {
    up.push(name);
    out.append(\`\${name} ↑ \`);
  });
  box.addEventListener('click', () => {
    down.push(name);
    out.append(\`\${name} ↓ \`);
  }, { capture: true });
}

document.querySelector('button').click();
console.log(down);
console.log(up);`,
    vs: {
      of: ['올라가기', '내려가기'],
      rows: [
        ['지나는 길', '안쪽에서 바깥으로', '바깥에서 안쪽으로'],
        ['차례', '나중', '먼저'],
        ['거는 법', '그냥 걸면 돼요', '{ capture: true }'],
        ['focus 를 부모에서', '못 들어요', '들을 수 있어요'],
        ['알맞은 곳', '거의 모든 때', '안쪽보다 먼저 막아야 할 때'],
      ],
    },
    see: ['event-bubbling', 'add-event-listener', 'stop-propagation', 'event-focusin', 'remove-event-listener', 'vs-prevent-stop'],
    kw: '버블링 캡처 캡처링 이벤트 순서 전파 bubbling capturing 단계',
  },
  {
    id: 'vs-prevent-stop', name: 'preventDefault() / stopPropagation()', ko: '무엇을 막나', cat: 'vs', lv: 2, kind: 'vs',
    easy: '링크 이동이나 폼 보내기처럼 브라우저가 하던 일을 막으려면 preventDefault, 바깥 요소까지 알려지는 것을 막으려면 stopPropagation 을 써요.',
    pro: '둘은 서로 아무 영향이 없어서, 둘 다 막으려면 둘 다 불러요. preventDefault 는 이벤트가 지나는 길의 어느 리스너에서 불러도 먹어서 바깥에서 막아도 돼요. stopPropagation 은 부른 곳 다음부터만 막아요. 바깥 리스너는 event.defaultPrevented 를 보고 안쪽에서 이미 처리했는지 알 수 있어요.',
    tips: [
      "카드 속 단추를 눌렀을 때 카드까지 반응하면, stopPropagation 보다 카드 쪽에서 event.target.closest('button') 을 보고 그만두는 편이 안전해요.",
    ],
    html: `<div id="card">
  <p><input type="checkbox" id="prevented" aria-label="하나"> preventDefault</p>
  <p><input type="checkbox" id="stopped" aria-label="둘"> stopPropagation</p>
</div>
<p id="out"></p>`,
    code: `const prevented = document.querySelector('#prevented');
const stopped = document.querySelector('#stopped');
const out = document.querySelector('#out');
const heard = [];

prevented.addEventListener('click', (event) => event.preventDefault());
stopped.addEventListener('click', (event) => event.stopPropagation());

document.querySelector('#card').addEventListener('click', (event) => {
  if (!event.target.id) return;
  heard.push(event.target.id);
  out.textContent = \`바깥이 들은 것: \${heard.join(', ')}\`;
});

prevented.click();
stopped.click();
console.log(prevented.checked);
console.log(stopped.checked);
console.log(heard);`,
    vs: {
      of: ['preventDefault()', 'stopPropagation()'],
      rows: [
        ['막는 것', '브라우저가 하던 일', '바깥 요소로 퍼지는 것'],
        ['체크 상자에서', '체크가 안 돼요', '체크는 돼요'],
        ['바깥의 리스너', '그대로 불려요', '안 불려요'],
        ['부르는 곳', '어느 리스너에서나', '막고 싶은 곳보다 안쪽에서'],
        ['알맞은 곳', '링크, 폼 보내기, 단축키', '바깥이 몰라야 할 때만'],
      ],
    },
    see: ['prevent-default', 'stop-propagation', 'event-bubbling', 'event-submit', 'closest', 'vs-bubble-capture'],
    kw: '이벤트 막기 새로 고침 막기 부모 클릭 막기 return false 차이',
  },
  {
    id: 'vs-keydown-input', name: 'keydown / input / change', ko: '언제 일어나나', cat: 'vs', lv: 2, kind: 'vs',
    easy: '어떤 키를 눌렀는지 알려면 keydown, 적는 대로 값을 받으려면 input, 다 적은 값을 한 번만 받으려면 change 를 써요.',
    pro: 'keydown 은 글자가 들어가기 전에 일어나요. 그래서 그때 읽은 value 는 한 글자 늦어요. 키를 안 거치고 값이 바뀌는 일도 있어요. 마우스로 붙여 넣거나 글을 끌어다 놓으면 keydown 없이 input 만 와요. 값을 다루는 일은 input 이나 change 에 걸고, keydown 은 화살표나 Enter 처럼 글자가 아닌 키를 볼 때 써요.',
    tips: [
      'change 는 벗어날 때뿐 아니라 Enter 를 쳐도 일어나요. 그 뒤 값을 안 고치고 벗어나면 또 일어나지는 않아요.',
      '적을 때마다 서버에 물으면 글자 수만큼 요청이 가요. input 에 걸고, 손을 잠깐 멈춘 뒤에 한 번만 보내요.',
    ],
    html: `<label>도시 <input id="city"></label>
<p id="keydown">keydown: 아직</p>
<p id="input">input: 아직</p>
<p id="change">change: 아직</p>`,
    code: `const city = document.querySelector('#city');

city.addEventListener('keydown', show);
city.addEventListener('input', show);
city.addEventListener('change', show);

function show(event) {
  const line = document.querySelector(\`#\${event.type}\`);
  line.textContent = \`\${event.type}: '\${city.value}'\`;
  console.log(event.type, [city.value]);
}`,
    vs: {
      of: ['keydown', 'input', 'change'],
      rows: [
        ['일어나는 때', '키를 누를 때마다', '값이 바뀔 때마다', '다 적고 벗어나거나 Enter 를 칠 때'],
        ['그때의 value', '아직 바뀌기 전', '바뀐 값', '다 적은 값'],
        ['화살표 키', '일어나요', '안 일어나요', '안 일어나요'],
        ['마우스로 붙이기', '안 일어나요', '일어나요', '벗어날 때 한 번'],
        ['알맞은 곳', 'Enter, 단축키', '글자 수, 적는 대로 찾기', '저장, 맞게 적었는지 보기'],
      ],
    },
    see: ['event-keydown', 'event-input', 'input-value', 'event-beforeinput', 'make-validate'],
    kw: '입력 이벤트 차이 글자 하나 늦게 나와요 실시간 검색 엔터 붙여넣기 onchange oninput',
  },
  {
    id: 'vs-mouseover-mouseenter', name: 'mouseover / mouseenter', ko: '자식 위를 지날 때', cat: 'vs', lv: 2, kind: 'vs',
    easy: '둘 다 마우스가 들어올 때 일어나요. 그 요소에 드나드는 것만 알고 싶으면 mouseenter, 안쪽 어디로 갔는지까지 부모에서 들으려면 mouseover 를 써요.',
    pro: 'mouseover 는 안쪽 요소로 들어갈 때도, 거기서 다시 빈 곳으로 나올 때도 일어나요. 나가는 쪽의 짝도 같아요. mouseout 은 안쪽 요소로 옮겨 가기만 해도 일어나고, mouseleave 는 정말 벗어날 때 한 번만 일어나요. mouseenter 에서 event.target 은 늘 리스너를 건 요소이고, mouseover 에서는 마우스가 올라간 바로 그 요소예요.',
    tips: [
      '말풍선을 mouseout 으로 닫으면 안쪽 요소로 옮겨 가는 순간 닫혀요. mouseleave 로 닫아요.',
      "목록에 하나만 걸고 칸마다 다르게 하려면 mouseover 에서 event.target.closest('li') 를 봐요. mouseenter 로는 어느 칸인지 몰라요.",
    ],
    html: `<div class="card" id="over">
  <b>제주</b> <i>비</i> mouseover <span>0</span>번
</div>
<div class="card" id="enter">
  <b>제주</b> <i>비</i> mouseenter <span>0</span>번
</div>`,
    css: `.card {
  margin-bottom: 8px;
  padding: 16px;
  border-radius: 8px;
  background: #dbe1ff;
}
.card > * {
  padding: 4px 8px;
  background: #ffd65a;
}`,
    code: `const over = document.querySelector('#over');
const enter = document.querySelector('#enter');

over.addEventListener('mouseover', plus);
enter.addEventListener('mouseenter', plus);

function plus(event) {
  const num = event.currentTarget.querySelector('span');
  num.textContent = Number(num.textContent) + 1;
  console.log(event.type, event.target);
}`,
    vs: {
      of: ['mouseover', 'mouseenter'],
      rows: [
        ['안쪽으로 옮기면', '또 일어나요', '안 일어나요'],
        ['부모로 올라가나', '올라가요', '안 올라가요'],
        ['나가는 쪽의 짝', 'mouseout', 'mouseleave'],
        ['event.target', '마우스가 올라간 요소', '리스너를 건 요소'],
        ['알맞은 곳', '목록 하나에서 칸마다 듣기', '메뉴 열기, 카드 꾸미기'],
      ],
    },
    see: ['event-mouseenter', 'event-mouse', 'event-delegation', 'event-pointer', 'css:hover', 'closest'],
    kw: '마우스 올리기 깜빡여요 여러 번 불려요 mouseout mouseleave 차이 hover',
  },
  {
    id: 'vs-load-dom-ready', name: 'DOMContentLoaded / load', ko: '그림까지 기다리나', cat: 'vs', lv: 2, kind: 'vs',
    easy: '요소를 찾아 리스너를 거는 일은 DOMContentLoaded 에서, 그림의 크기처럼 파일을 다 받아야 아는 일은 load 에서 해요.',
    pro: '느린 그림 하나만 있어도 load 는 몇 초 뒤에 와요. 그동안 단추가 안 눌리면 고장으로 보이니, 화면을 움직이게 하는 일은 load 에 걸지 않아요. loading="lazy" 로 미뤄 둔 그림은 load 도 기다리지 않아요. 뒤로 가기로 돌아온 페이지는 브라우저가 멈춰 둔 그대로 꺼내 주기도 해요. 그때는 둘 다 안 일어나니 pageshow 를 들어요.',
    tips: [
      'script 에 defer 나 type="module" 을 붙이면 요소가 다 생긴 뒤에 돌아요. 그 안에서 요소를 찾을 때는 안 기다려도 되지만, 그림 크기는 그래도 load 를 기다려요.',
      '그림 한 장의 크기만 필요하면 페이지의 load 말고 그 img 의 load 를 기다려요.',
    ],
    html: `<img src="mountain.svg" alt="산과 해" width="160" height="100">
<div id="out"></div>`,
    code: `document.addEventListener('DOMContentLoaded', show);
window.addEventListener('load', show);

function show(event) {
  const state = document.readyState;
  console.log(event.type, state);

  const line = document.createElement('p');
  line.textContent = \`\${event.type}: \${state}\`;
  document.querySelector('#out').append(line);
}

console.log('지금은', document.readyState);`,
    vs: {
      of: ['DOMContentLoaded', 'load'],
      rows: [
        ['일어나는 때', '요소가 다 생겼을 때', '그림까지 다 받았을 때'],
        ['차례', '먼저', '나중'],
        ['거는 곳', 'document', 'window'],
        ['그림의 크기', '아직 모를 수 있어요', '알 수 있어요'],
        ['알맞은 곳', '리스너 걸기, 글자 채우기', '그림 크기 재기, 걸린 시간 재기'],
      ],
    },
    see: ['event-dom-content-loaded', 'event-load', 'event-pageshow', 'html:attr-defer', 'html:attr-loading', 'msg-set-null'],
    kw: '페이지 다 읽은 뒤 실행 window.onload jQuery ready 요소를 못 찾아요 null 차이',
  },
  {
    id: 'vs-storage', name: 'localStorage / sessionStorage / cookie', ko: '얼마나 남아 있나', cat: 'vs', lv: 2, kind: 'vs',
    easy: '브라우저에 글자를 남겨 둬요. 창을 닫아도 남길 것은 localStorage, 이 탭에서만 쓸 것은 sessionStorage, 서버도 봐야 할 것은 cookie 에 둬요.',
    pro: 'localStorage 와 sessionStorage 는 브라우저 안에만 있어서, 서버에 보내려면 내 코드로 꺼내 보내요. cookie 는 그 사이트로 가는 요청마다 저절로 실려 가요. 나뉘는 자리도 달라요. 앞의 둘은 주소의 포트까지 같아야 함께 보지만 cookie 는 포트를 안 가려요. 그래서 localhost:3000 과 localhost:5173 은 cookie 만 같이 써요.',
    tips: [
      '사파리는 7일 동안 쓰지 않은 사이트의 localStorage 를 지워요. 꼭 남아야 하는 것은 서버에 둬요.',
      '셋 다 사용자가 지우거나 고칠 수 있어요. 값은 꺼낼 때마다 맞는지 봐요.',
      '로그인 표시는 cookie 에 둬요. 서버가 HttpOnly 를 붙이면 JS 가 못 읽어서 훔쳐 가기 어려워요.',
    ],
    html: '',
    code: `localStorage.setItem('city', '제주');
sessionStorage.setItem('draft', '부산');
document.cookie = 'lang=ko; max-age=3600';

console.log(localStorage.getItem('city'));
console.log(sessionStorage.getItem('draft'));
console.log(document.cookie);

localStorage.removeItem('city');
sessionStorage.removeItem('draft');
document.cookie = 'lang=; max-age=0';

console.log(localStorage.getItem('city'));
console.log([document.cookie]);`,
    vs: {
      of: ['localStorage', 'sessionStorage', 'cookie'],
      rows: [
        ['남아 있는 때', '지울 때까지', '탭을 닫을 때까지', '정해 준 때까지'],
        ['서버로 가나', '안 가요', '안 가요', '요청마다 함께 가요'],
        ['다른 탭에서', '같이 봐요', '못 봐요', '같이 봐요'],
        ['담을 수 있는 양', '5MB 쯤', '5MB 쯤', '하나에 4KB 쯤'],
        ['알맞은 곳', '어둡게 보기, 글자 크기', '적다 만 폼', '로그인 표시'],
      ],
    },
    see: ['local-storage', 'session-storage', 'cookie', 'event-storage', 'json-stringify', 'msg-quota'],
    kw: '저장하기 새로 고침해도 남게 로컬 스토리지 세션 스토리지 쿠키 차이 토큰 어디에',
  },
  {
    id: 'vs-export', name: 'export / export default', ko: '중괄호로 받나', cat: 'vs', lv: 2, kind: 'vs', norun: true,
    easy: '한 파일에서 여럿을 내보내려면 이름 그대로 내보내는 export, 대표 하나만 내보내려면 export default 를 써요. export 한 것은 중괄호로 받아요.',
    pro: 'export default 는 default 라는 이름으로 내보내는 export 예요. 그래서 중괄호 없이 받는 것은 { default as getTemp } 를 짧게 적은 것과 같아요. 나중에 값이 바뀔 때도 달라요. let 으로 만든 값을 이름 그대로 내보내면 받은 쪽도 바뀐 값을 보지만, export default 뒤에 변수를 적으면 그때의 값이 굳어요.',
    tips: [
      '크롬에서 does not provide an export named 라는 오류가 나면 중괄호부터 봐요. default 로 내보낸 것을 중괄호로 받으면 나요.',
      'export default 는 무슨 이름으로 받아도 오류가 안 나요. 이름을 잘못 적으면 바로 알고 싶을 때는 export 가 나아요.',
    ],
    code: `// main.js
import getTemp from './sky.js';
import { UNIT } from './sky.js';
console.log(getTemp('제주') + UNIT);

// sky.js
export const UNIT = '도';
export default function getTemp(city) {
  return city === '제주' ? 18 : 12;
}

// today.js: 한 줄로 함께 받거나, 이름을 바꿔 받아요
import temp, { UNIT as unit } from './sky.js';
console.log(temp('서울') + unit);`,
    vs: {
      of: ['export', 'export default'],
      rows: [
        ['받는 법', '중괄호로 받아요', '중괄호 없이 받아요'],
        ['한 파일에', '몇 개든 돼요', '하나만 돼요'],
        ['받는 이름', '내보낸 이름 그대로', '받는 쪽 마음대로'],
        ['이름을 바꾸려면', '{ UNIT as unit }', '다르게 적기만 해요'],
        ['알맞은 곳', '함수나 값을 여럿 모은 파일', '클래스나 화면 하나가 든 파일'],
      ],
    },
    see: ['export', 'export-default', 'import', 'export-from', 'module-namespace', 'msg-no-export'],
    kw: '모듈 내보내기 가져오기 import 중괄호 named export 기본 내보내기 차이',
  },
] satisfies JsEntry[]

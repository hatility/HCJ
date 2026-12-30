// 객체와 Map · Set: 이름표가 붙은 값의 묶음, 짝으로 담거나 겹치지 않게 담아요
import type { JsEntry } from '../../types'

export default [
  // ─── 객체 ───
  {
    id: 'object-literal', name: '{ } 객체', ko: '이름표 붙은 값 묶음', cat: 'object', lv: 1, kind: 'syntax',
    easy: '중괄호 { } 안에 이름과 값을 짝지어 쉼표로 이어 적으면 객체가 돼요. 이 짝 하나하나를 속성, 앞의 이름을 키라고 해요.',
    pro: '키는 문자열이나 심볼이에요. 숫자로 적어도 문자열로 바뀌고, 띄어쓰기나 하이픈이 든 이름은 따옴표로 감싸요. [식] 으로 적으면 계산한 값이 키가 돼요(계산된 속성 이름). 같은 키를 두 번 적으면 뒤의 값이 남고, 마지막 속성 뒤의 쉼표는 있어도 돼요. 값으로는 배열, 함수, 다른 객체까지 무엇이든 담을 수 있어요.',
    tips: ['이름과 값 사이는 콜론, 속성 사이는 쉼표예요. 세미콜론을 쓰면 문법 오류가 나요.', "화살표 함수가 객체를 바로 돌려줄 때는 () => ({ city: '서울' }) 처럼 괄호로 감싸요. 안 그러면 { 를 블록으로 읽어요.", 'const 로 만든 객체도 속성은 바꿀 수 있어요. 막히는 것은 다른 객체를 통째로 넣는 일이에요.'],
    code: `const trip = {
  city: '제주',
  days: 3,
  items: ['우산', '모자'],
  'feels-like': 16,
};
console.log(trip);
console.log(trip.city, trip.items[0]);

trip.days = 4;
trip.weather = '맑음';
console.log(trip);

const key = 'temp';
console.log({ [key]: 18 });`,
    see: ['property-access', 'property-shorthand', 'method', 'object-keys', 'destructuring-object', 'object-reference', 'map-vs-object', 'msg-shorthand-init'],
    kw: '오브젝트 객체 리터럴 중괄호 키 값 속성 만들기 프로퍼티 딕셔너리 계산된 속성',
    mdn: 'Web/JavaScript/Reference/Operators/Object_initializer',
  },
  {
    id: 'property-access', name: 'obj.key · obj[key]', ko: '속성 꺼내기', cat: 'object', lv: 1, kind: 'syntax',
    easy: '객체에서 값을 꺼낼 때는 점 뒤에 키를 적거나, 대괄호 안에 키를 문자열로 적어요. 같은 꼴에 = 로 값을 넣으면 바뀌어요.',
    pro: '점 표기는 적은 이름을 그대로 키로 쓰고, 대괄호 표기는 안의 식을 계산해 문자열이나 심볼로 바꾼 값을 키로 써요. 그래서 변수에 든 키나 하이픈, 띄어쓰기가 든 키는 대괄호로만 꺼내요. 없는 속성을 읽으면 오류 없이 undefined 이고, 자기에게 없으면 프로토타입까지 찾아봐요. null 이나 undefined 에서 속성을 읽으면 TypeError 가 나요.',
    tips: ["obj.key 는 이름이 'key' 인 속성을 찾아요. 변수 key 에 든 이름으로 찾으려면 obj[key] 로 써요.", '키 이름이 틀려도 오류 없이 undefined 가 나와요. 값이 이상하면 철자부터 봐요.', '없을 수도 있는 값은 trip.hotel?.name 처럼 ?. 로 꺼내면 중간이 비어도 오류가 나지 않아요.'],
    code: `const weather = { city: '부산', temp: 21, 'rain-rate': 30 };

console.log(weather.city);
console.log(weather['temp']);
console.log(weather['rain-rate']);

const key = 'city';
console.log(weather[key], weather.key);

weather.temp = 19;
weather['sky'] = '흐림';
console.log(weather);
console.log(weather.wind);`,
    tok: [],
    see: ['object-literal', 'op-optional-chaining', 'destructuring-object', 'op-in', 'object-keys', 'prototype'],
    kw: '점 표기법 대괄호 표기법 속성 접근 값 꺼내기 읽기 dot bracket 키로찾기 변수로 접근',
    mdn: 'Web/JavaScript/Reference/Operators/Property_accessors',
  },
  {
    id: 'property-shorthand', name: '{ city } 줄여 쓰기', ko: '속성 이름 줄여 쓰기', cat: 'object', lv: 2, kind: 'syntax',
    easy: '변수 이름과 키가 같으면 { city: city } 를 { city } 로 줄여 쓸 수 있어요. 변수에 든 값이 같은 이름의 속성으로 들어가요.',
    pro: '{ city } 는 { city: city } 와 똑같이, 그 순간 변수에 든 값을 속성에 넣어요. 나중에 변수에 다른 값을 넣어도 객체의 속성은 그대로예요. 그 이름의 변수가 없으면 ReferenceError 가 나요. 줄여 쓴 것과 이름: 값 꼴은 한 객체 안에 섞어 써도 돼요. 구조 분해 const { city } = obj 는 반대로 객체에서 꺼내 변수에 담아요.',
    tips: ['함수가 여러 값을 돌려줄 때 return { city, temp } 처럼 쓰면 짧고 읽기 좋아요.', '{ trip.city } 처럼 점이 든 이름은 줄여 쓸 수 없어요. { city: trip.city } 로 적어요.', 'console.log({ city, temp }) 로 찍으면 변수 이름과 값이 함께 보여서 값을 살펴볼 때 편해요.'],
    code: `const city = '강릉';
const temp = 18;

console.log({ city: city, temp: temp });
console.log({ city, temp });

function makeTrip(city, days) {
  return { city, days, done: false };
}
console.log(makeTrip('전주', 2));

let sky = '맑음';
const today = { sky };
sky = '비';
console.log(today.sky, sky);`,
    see: ['object-literal', 'destructuring-object', 'method', 'return', 'console-log'],
    kw: '단축 속성 축약 줄임 shorthand 속성 이름 생략 같은 이름 변수 이름',
    mdn: 'Web/JavaScript/Reference/Operators/Object_initializer#property_definitions',
  },
  {
    id: 'method', name: '메서드', ko: '객체에 든 함수', cat: 'object', lv: 2, kind: 'syntax',
    easy: '객체의 속성에 담긴 함수를 메서드라고 해요. obj.이름() 으로 부르고, 안에서 this 로 자기 객체의 값을 읽고 바꿔요.',
    pro: 'show() { } 로 줄여 쓰는 메서드 정의는 show: function () { } 과 거의 같아요. 다만 new 로 부를 수 없고, 안에서 super 를 쓸 수 있어요. 메서드 안의 this 는 만든 곳이 아니라 부를 때 점 앞에 있던 객체예요. 화살표 함수는 자기 this 가 없어서, 객체의 메서드로 쓰면 그 객체를 가리키지 않아요.',
    tips: ['객체의 값을 쓰는 메서드는 화살표 함수로 만들지 않아요. this 가 객체를 가리키지 않아요.', '괄호를 빼고 trip.show 라고만 쓰면 부르지 않고 함수 자체를 꺼내요.', '메서드를 콜백으로 넘기면 this 를 잃어요. () => trip.show() 로 감싸거나 bind 를 써요.'],
    code: `const trip = {
  city: '제주',
  days: 3,
  show() {
    return \`\${this.city} \${this.days}일\`;
  },
  addDay() {
    this.days += 1;
  },
  arrow: () => this.city,
};

console.log(trip.show());
trip.addDay();
console.log(trip.show());
console.log(trip.arrow());`,
    see: ['this', 'object-literal', 'arrow-function', 'function', 'bind', 'class'],
    kw: '메소드 메서드 정의 객체 함수 단축 메서드 부르기 호출 동작',
    mdn: 'Web/JavaScript/Reference/Functions/Method_definitions',
  },
  {
    id: 'object-keys', name: 'Object.keys()', ko: '키만 모은 배열', cat: 'object', lv: 2, kind: 'method',
    easy: '객체의 키(속성 이름)만 꺼내 배열로 돌려줘요. 속성이 몇 개인지 세거나, 키를 하나씩 돌 때 써요.',
    pro: '자기 속성 가운데 열거할 수 있는 문자열 키만 모아요. 프로토타입에서 물려받은 속성과 심볼 키는 빠져요. 차례는 정수 같은 키가 작은 수부터 먼저 오고, 나머지 문자열 키는 넣은 차례예요. 배열을 넣으면 인덱스가 문자열로 나와요. null 이나 undefined 를 넣으면 TypeError 가 나요.',
    tips: ['객체에는 length 가 없어요. 속성 개수는 Object.keys(obj).length 로 세요.', "'10', '2' 같은 숫자 키는 넣은 차례와 달리 작은 수부터 나와요. 차례가 중요하면 Map 을 써요.", '값까지 필요하면 Object.entries() 로 한 번에 받는 것이 편해요.'],
    sig: 'Object.keys(obj)', params: [['obj', '키를 꺼낼 객체']], ret: '키 문자열을 담은 새 배열', mut: false,
    code: `const weather = { city: '서울', temp: 18, sky: '맑음' };

const keys = Object.keys(weather);
console.log(keys);
console.log(keys.length);

for (const key of Object.keys(weather)) {
  console.log(key, weather[key]);
}

const december = { 15: '비', memo: '12월', 3: '눈' };
console.log(Object.keys(december));`,
    see: ['object-values', 'object-entries', 'for-in', 'object-has-own', 'map', 'symbol', 'property-order', 'object-get-own-property-names'],
    kw: '키 목록 속성 이름 목록 키 배열 개수 세기 속성 개수 keys',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Object/keys',
  },
  {
    id: 'object-values', name: 'Object.values()', ko: '값만 모은 배열', cat: 'object', lv: 2, kind: 'method',
    easy: '객체에 든 값만 꺼내 배열로 돌려줘요. 키는 필요 없고 값을 더하거나 찾아볼 때 편해요.',
    pro: 'Object.keys 와 같은 키를 같은 차례로 골라 그 값을 담아요. 자기 속성 가운데 열거할 수 있는 문자열 키의 값만 나오고, 게터가 있으면 불러서 나온 값을 담아요. 그 순간의 값을 담은 새 배열이라 나중에 객체를 바꿔도 따라 바뀌지 않아요. 다만 값이 객체이면 복사하지 않고 같은 객체를 담아요.',
    tips: ['값을 모두 더할 때는 Object.values(obj).reduce((sum, v) => sum + v, 0) 로 써요.', "어떤 값이 들어 있는지는 Object.values(obj).includes('비') 처럼 알아봐요.", '어느 키의 값인지도 알아야 하면 Object.entries() 를 써요.'],
    sig: 'Object.values(obj)', params: [['obj', '값을 꺼낼 객체']], ret: '값을 담은 새 배열', mut: false,
    code: `const budget = { stay: 80000, food: 30000, bus: 10000 };

const costs = Object.values(budget);
console.log(costs);

const total = costs.reduce((sum, cost) => sum + cost, 0);
console.log(total + '원');
console.log(Math.max(...costs));

const week = { mon: '맑음', tue: '비', wed: '흐림' };
console.log(Object.values(week).includes('비'));`,
    see: ['object-keys', 'object-entries', 'array-reduce', 'array-includes', 'op-spread'],
    kw: '값 목록 값 배열 values 합계 모든 값 더하기',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Object/values',
  },
  {
    id: 'object-entries', name: 'Object.entries()', ko: '[키, 값] 짝 배열', cat: 'object', lv: 2, kind: 'method',
    easy: '객체를 [키, 값] 짝들의 배열로 바꿔요. for...of 로 키와 값을 함께 돌거나, 배열 메서드로 거를 때 편해요.',
    pro: 'Object.keys 와 같은 키를 같은 차례로 골라 [키, 값] 짝을 만들어요. 열거할 수 있는 자기 문자열 키만 나와요. 배열의 arr.entries() 는 이터레이터를 주지만, 이것은 진짜 배열을 줘서 map 과 filter 를 바로 써요. 고친 짝들은 Object.fromEntries 로 다시 객체로 묶어요. new Map(Object.entries(obj)) 로 Map 도 만들 수 있어요.',
    tips: ['for (const [key, value] of Object.entries(obj)) 처럼 구조 분해로 받으면 읽기 좋아요.', '필요 없는 쪽은 [, value] 처럼 비워 두고 받을 수 있어요.', 'Map 은 Object.entries 를 쓰지 않고 for...of 로 바로 [키, 값] 을 돌아요.'],
    sig: 'Object.entries(obj)', params: [['obj', '짝을 꺼낼 객체']], ret: '[키, 값] 배열들을 담은 새 배열', mut: false,
    code: `const temps = { 서울: 18, 부산: 21, 제주: 23 };

const pairs = Object.entries(temps);
console.log(pairs);

for (const [city, temp] of Object.entries(temps)) {
  console.log(\`\${city} \${temp}도\`);
}

const warm = Object.entries(temps).filter(([, temp]) => temp >= 20);
console.log(warm);
console.log(new Map(pairs).get('제주'));`,
    see: ['object-from-entries', 'object-keys', 'object-values', 'for-of', 'destructuring-array', 'map', 'msg-null-to-object'],
    kw: '키 값 짝 쌍 엔트리 entries 객체 순회 객체 반복 배열로 바꾸기',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Object/entries',
  },
  {
    id: 'object-from-entries', name: 'Object.fromEntries()', ko: '짝 목록을 객체로', cat: 'object', lv: 2, kind: 'method',
    easy: '[키, 값] 짝들의 목록을 받아 객체로 만들어요. Object.entries 와 반대로 일해요.',
    pro: '배열뿐 아니라 반복 가능한 값이면 받아서, 항목마다 0번을 키, 1번을 값으로 써요. 그래서 Map 이나 URLSearchParams 도 바로 객체가 돼요. 같은 키가 여러 번 나오면 마지막 값이 남고, 심볼이 아닌 키는 문자열로 바뀌어요. Object.entries 로 풀어 map 이나 filter 로 고친 뒤 다시 묶을 때 많이 써요.',
    tips: ['항목이 배열 같은 객체가 아니면 TypeError 가 나요. 짝은 늘 [키, 값] 으로 감싸요.', 'Map 의 키가 객체이면 문자열로 바뀌어 모두 [object Object] 라는 키가 돼요.', 'URLSearchParams 에서 받은 값은 숫자처럼 보여도 문자열이에요.'],
    sig: 'Object.fromEntries(entries)', params: [['entries', '[키, 값] 짝이 든 배열이나 Map 같은 반복 가능한 값']], ret: '새 객체', mut: false,
    code: `const pairs = [['city', '전주'], ['temp', 16]];
console.log(Object.fromEntries(pairs));

const prices = { stay: 80000, food: 30000 };
const half = Object.fromEntries(
  Object.entries(prices).map(([key, price]) => [key, price / 2])
);
console.log(half);

const skies = new Map([['서울', '맑음'], ['부산', '비']]);
console.log(Object.fromEntries(skies));

const query = new URLSearchParams('city=제주&days=3');
console.log(Object.fromEntries(query));`,
    see: ['object-entries', 'map', 'url-search-params', 'array-map', 'form-data', 'msg-entry-object'],
    kw: '짝 배열 객체로 변환 엔트리 되돌리기 fromEntries Map 을 객체로 쿼리 문자열',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Object/fromEntries',
  },
  {
    id: 'object-assign', name: 'Object.assign()', ko: '속성 복사해 넣기', cat: 'object', lv: 2, kind: 'method',
    easy: '뒤에 넣은 객체들의 속성을 첫 번째 객체에 복사해 넣어요. 첫 번째 객체가 바뀌고, 그 객체를 그대로 돌려줘요.',
    pro: 'source 마다 자기 속성 가운데 열거할 수 있는 것을 차례로 target 에 넣어요. 문자열 키와 심볼 키가 모두 복사되고, 같은 키는 뒤에 오는 값이 이겨요. source 의 게터는 불러서 나온 값을 넣고, target 에 세터가 있으면 그것이 불려요. 안에 든 객체는 같은 것을 가리키는 얕은 복사예요. null 이나 undefined 인 source 는 건너뛰어요.',
    tips: ['원본을 두고 합친 새 객체를 만들려면 Object.assign({}, a, b) 나 { ...a, ...b } 로 써요.', 'Object.assign(defaults, options) 는 defaults 자체를 바꿔서, 다음에 쓸 기본값이 망가져요.', '안쪽 객체까지 따로 복사하려면 structuredClone() 을 써요.'],
    sig: 'Object.assign(target, ...sources)', params: [['target', '속성을 받을 객체. 이 객체가 바뀌어요'], ['...sources', '속성을 내줄 객체들. 뒤에 올수록 이겨요']], ret: 'target 객체 그 자체', mut: true,
    code: `const trip = { city: '강릉', days: 2 };
const result = Object.assign(trip, { days: 3, sky: '맑음' });
console.log(trip);
console.log(result === trip);

const base = { city: '서울', items: ['우산'] };
const copy = Object.assign({}, base, { days: 1 });
console.log(copy);

// 얕은 복사라서 items 는 base 와 같은 배열이에요
copy.items.push('지도');
console.log(base.items);`,
    see: ['op-spread', 'structured-clone', 'object-reference', 'object-freeze', 'object-define-property'],
    kw: '객체 합치기 병합 merge 복사 얕은 복사 속성 복사 assign 기본값 덮어쓰기',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Object/assign',
  },
  {
    id: 'object-freeze', name: 'Object.freeze()', ko: '객체 얼리기', cat: 'object', lv: 2, kind: 'method',
    easy: '객체를 얼려서 속성을 더하거나, 바꾸거나, 지울 수 없게 해요. 바뀌면 안 되는 설정값을 지킬 때 써요.',
    pro: '새 속성을 더하지 못하게 막고, 있던 속성을 모두 쓰기 금지와 설정 금지로 바꿔요. 얼린 객체에 값을 넣으면 엄격 모드에서는 TypeError 가 나고, 아니면 조용히 무시돼요. 한 겹만 얼리는 얕은 동결이라 안에 든 객체와 배열은 여전히 바뀌어요. 사본이 아니라 넣은 객체를 그대로 얼려 돌려주고, 되돌릴 수 없어요. Object.isFrozen 으로 확인해요.',
    tips: ['const 는 변수에 다시 넣는 것만 막아요. 객체 안까지 막으려면 freeze 를 써요.', '안쪽 객체까지 얼리려면 그 객체마다 freeze 를 다시 불러야 해요.', '바꾸는 줄이 조용히 무시되면 찾기 어려워요. 엄격 모드에서는 오류로 알려 줘요.'],
    sig: 'Object.freeze(obj)', params: [['obj', '얼릴 객체']], ret: '얼린 같은 객체', mut: true,
    code: `const config = Object.freeze({ unit: '도', cities: ['서울'] });

config.unit = '화씨';
config.lang = 'ko';
delete config.unit;
console.log(config);

config.cities.push('부산');
console.log(config.cities);
console.log(Object.isFrozen(config), Object.isFrozen(config.cities));

function strictWrite() {
  'use strict';
  config.unit = '화씨';
}
try { strictWrite(); } catch (e) { console.log(e.name); }`,
    see: ['const', 'object-define-property', 'object-reference', 'strict-mode', 'op-delete', 'object-assign', 'object-is-frozen', 'msg-read-only'],
    kw: '동결 얼리기 불변 immutable 읽기 전용 수정 금지 상수 객체 freeze isFrozen seal',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Object/freeze',
  },
  {
    id: 'object-has-own', name: 'Object.hasOwn()', ko: '자기 속성인지 묻기', cat: 'object', lv: 2, kind: 'method', since: 2022,
    easy: '객체가 그 키의 속성을 직접 가지고 있으면 true 를 돌려줘요. 프로토타입에서 물려받은 속성이면 false 예요.',
    pro: "프로토타입은 보지 않고 객체 자신에게 그 키가 있는지만 봐요. 값이 undefined 여도 속성이 있으면 true 예요. in 연산자는 물려받은 속성까지 봐서 'toString' in obj 도 true 예요. 옛 obj.hasOwnProperty(key) 와 같은 일을 해요. 그 메서드가 없는 Object.create(null) 객체나, 덮어쓴 객체에서도 그대로 돼요.",
    tips: ['속성이 있는지를 봐요. 값이 비었는지는 obj.key === undefined 로 따로 봐요.', 'for...in 은 물려받은 속성도 돌아요. 그 안에서 Object.hasOwn(obj, key) 로 걸러요.', 'Object.groupBy 의 결과처럼 프로토타입이 없는 객체에는 hasOwnProperty 가 없어서 이것을 써요.'],
    sig: 'Object.hasOwn(obj, key)', params: [['obj', '살펴볼 객체'], ['key', '찾을 속성의 키']], ret: 'true 나 false', mut: false,
    code: `const trip = { city: '제주', memo: undefined };

console.log(Object.hasOwn(trip, 'city'));
console.log(Object.hasOwn(trip, 'memo'));
console.log(Object.hasOwn(trip, 'hotel'));

console.log('toString' in trip);
console.log(Object.hasOwn(trip, 'toString'));

const bare = Object.create(null);
bare.city = '서울';
console.log(Object.hasOwn(bare, 'city'));
console.log(typeof bare.hasOwnProperty);`,
    see: ['op-in', 'for-in', 'prototype', 'object-keys', 'object-group-by', 'has-own-property'],
    kw: '속성 확인 hasOwnProperty 자기 속성 있는지 키 존재 여부 own 물려받은 속성',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Object/hasOwn',
  },
  {
    id: 'object-define-property', name: 'Object.defineProperty()', ko: '속성 자세히 정하기', cat: 'object', lv: 3, kind: 'method',
    easy: '속성 하나를 만들거나 고치면서, 값을 바꿀 수 있는지와 목록에 보일지까지 정해요. 점 표기로 넣을 때는 할 수 없는 세밀한 설정이에요.',
    pro: '셋째 인수는 속성 설명자(descriptor)예요. value, writable, enumerable, configurable 을 주거나, 값 대신 get 과 set 을 줘요. 새로 만들 때 적지 않은 writable, enumerable, configurable 은 모두 false 예요. enumerable 이 false 이면 Object.keys, for...in, JSON.stringify 에 나오지 않아요. configurable 이 false 이면 지울 수 없고 설명자도 거의 바꿀 수 없어요. 대상 객체를 그대로 돌려줘요.',
    tips: ['이미 있는 속성을 고칠 때는 적지 않은 칸이 그대로 남아요. false 가 되는 것은 새로 만들 때뿐이에요.', 'value 와 get 을 함께 적으면 TypeError 가 나요. 값과 접근자 가운데 하나만 골라요.', '지금 설정은 Object.getOwnPropertyDescriptor 로 보고, 여럿은 Object.defineProperties 로 한 번에 정해요.'],
    sig: 'Object.defineProperty(obj, key, descriptor)', params: [['obj', '속성을 정할 객체'], ['key', '속성의 키'], ['descriptor', '{ value, writable, enumerable, configurable } 또는 { get, set }']], ret: '같은 객체', mut: true,
    code: `const trip = { city: '부산' };

Object.defineProperty(trip, 'id', {
  value: 7,
  writable: false,
  enumerable: false,
});

trip.id = 99;
console.log(trip.id);
console.log(trip);
console.log(Object.keys(trip), JSON.stringify(trip));

console.log(Object.getOwnPropertyDescriptor(trip, 'id'));
console.log(Object.getOwnPropertyDescriptor(trip, 'city'));`,
    see: ['getter-setter', 'object-define-properties', 'object-get-own-property-descriptor', 'property-enumerable', 'object-freeze', 'object-keys', 'class-getter', 'json-stringify'],
    kw: '속성 정의 속성 설명자 서술자 디스크립터 descriptor writable enumerable configurable 읽기 전용 숨은 속성 getOwnPropertyDescriptor',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Object/defineProperty',
  },
  {
    id: 'object-group-by', name: 'Object.groupBy()', ko: '기준대로 나눠 묶기', cat: 'object', lv: 2, kind: 'method', since: 2024,
    easy: '배열의 값을 함수가 돌려준 이름대로 나눠 담아요. 결과는 이름마다 배열이 하나씩 든 객체예요.',
    pro: '콜백은 (값, 인덱스)를 받고, 돌려준 값을 문자열이나 심볼 키로 바꿔 무리를 나눠요. 배열뿐 아니라 반복 가능한 값이면 받아요. 결과 객체는 프로토타입이 null 이라 toString 같은 물려받은 메서드가 없어요. 키를 객체 그대로 써야 하면 Map 을 돌려주는 Map.groupBy 를 써요. 원본은 그대로이고, 무리에 든 값은 원본과 같은 것이에요.',
    tips: ['배열 메서드가 아니라서 arr.groupBy() 가 아니라 Object.groupBy(arr, fn) 으로 불러요.', '해당하는 값이 없는 이름은 키도 생기지 않아요. 빈 배열이 필요하면 ?? [] 로 채워요.', '결과에는 hasOwnProperty 가 없어요. 키가 있는지는 Object.hasOwn() 이나 in 으로 봐요.'],
    sig: 'Object.groupBy(items, fn)', params: [['items', '나눌 값이 든 배열이나 반복 가능한 값'], ['fn(값, 인덱스)', '값마다 불려서 무리 이름을 돌려주는 함수']], ret: '이름마다 배열이 든 새 객체 (프로토타입 없음)', mut: false,
    code: `const temps = [18, -3, 21, 5, 25];
const groups = Object.groupBy(temps, (temp) => (temp >= 15 ? 'warm' : 'cold'));
console.log(groups);

const trips = [
  { city: '서울', sky: '맑음' },
  { city: '부산', sky: '비' },
  { city: '제주', sky: '맑음' },
];
const bySky = Object.groupBy(trips, (trip) => trip.sky);
console.log(bySky['맑음'].map((trip) => trip.city));
console.log(bySky['눈'] ?? []);
console.log(Object.getPrototypeOf(bySky));`,
    see: ['array-reduce', 'array-filter', 'map', 'object-has-own', 'object-entries', 'make-group', 'make-key-by'],
    kw: '그룹 묶기 분류 나누기 groupBy 그룹화 그룹별 Map.groupBy 모으기',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Object/groupBy',
  },
  {
    id: 'getter-setter', name: 'get · set', ko: '읽고 쓸 때 도는 함수', cat: 'object', lv: 3, kind: 'idea',
    easy: '객체에 get 이름() 과 set 이름(값) 을 적으면, 그 속성을 읽고 쓸 때 함수가 대신 돌아요. 값을 계산해 보여 주거나, 넣는 값을 확인할 때 써요.',
    pro: '이런 속성을 접근자 속성이라고 해요. 값을 담지 않고 get 과 set 함수만 가져요. get 만 있으면 값을 넣어도 무시되고, 엄격 모드에서는 TypeError 가 나요. 객체 리터럴의 접근자는 그 객체 자신의 열거되는 속성이라 Object.keys 에 나와요. JSON.stringify 는 get 이 돌려준 값을 적어요. 클래스의 get 은 프로토타입에 놓여서 나오지 않아요. 이미 있는 객체에는 Object.defineProperty 로 붙여요.',
    tips: ['set 안에서 같은 이름에 값을 넣으면 자기를 끝없이 불러요. 값은 다른 이름의 속성에 담아요.', '펼치기나 Object.assign 으로 복사하면 get 이 돌려준 값만 들어가고, 접근자는 따라가지 않아요.', '읽을 때마다 함수가 도니 get 에는 가벼운 계산만 둬요.'],
    code: `const weather = {
  celsius: 20,
  get fahrenheit() {
    return this.celsius * 9 / 5 + 32;
  },
  set fahrenheit(value) {
    this.celsius = Math.round((value - 32) * 5 / 9);
  },
};

console.log(weather.fahrenheit);
weather.fahrenheit = 50;
console.log(weather.celsius);
console.log(weather);
console.log(JSON.stringify(weather));`,
    tok: ['get', 'set'],
    see: ['class-getter', 'object-define-property', 'method', 'this', 'json-stringify', 'private-fields', 'msg-getter-only'],
    kw: '게터 세터 getter setter 접근자 계산된 속성 읽기 전용 accessor',
    mdn: 'Web/JavaScript/Reference/Functions/get',
  },
  {
    id: 'object-reference', name: '객체는 참조', ko: '같은 객체 가리키기', cat: 'object', lv: 2, kind: 'idea',
    easy: '객체를 다른 변수에 넣으면 복사되지 않고, 두 변수가 같은 객체를 가리켜요. 한쪽에서 바꾸면 다른 쪽에서도 바뀐 것이 보여요.',
    pro: '변수에는 객체 자체가 아니라 객체를 가리키는 참조가 담겨요. 그래서 대입하거나 함수에 넘겨도 같은 객체를 나눠 써요. === 는 내용이 아니라 같은 객체인지를 견줘서, 속이 같은 두 객체도 false 예요. 함수 안에서 매개변수에 새 객체를 넣는 것은 바깥 변수에 영향이 없어요. 배열, 함수, Map 도 객체라서 똑같아요.',
    tips: ['따로 고칠 사본이 필요하면 { ...obj } 나 structuredClone(obj) 로 새 객체를 만들어요.', '펼치기로 만든 사본은 한 겹만 새것이에요. 안에 든 배열과 객체는 여전히 같이 써요.', '내용이 같은지 보려면 속성을 하나씩 견줘요. JSON.stringify 로 견주면 키 차례가 다를 때 틀려요.'],
    code: `const trip = { city: '서울', items: ['우산'] };
const same = trip;
same.city = '부산';
console.log(trip.city, same === trip);

const twin = { city: '부산', items: ['우산'] };
console.log(twin === trip);

function addItem(plan) {
  plan.items.push('물병');
  plan = { city: '제주' };
}
addItem(trip);
console.log(trip);

const copy = { ...trip };
console.log(copy === trip, copy.items === trip.items);`,
    see: ['structured-clone', 'op-spread', 'object-assign', 'op-equality', 'const', 'types'],
    kw: '참조 레퍼런스 참조 복사 값 복사 얕은 복사 같은 객체 공유 원시값 비교 call by sharing',
    mdn: 'Web/JavaScript/Guide/Working_with_objects',
  },
  {
    id: 'structured-clone', name: 'structuredClone()', ko: '안쪽까지 복사하기', cat: 'object', lv: 2, kind: 'func', since: 2022,
    easy: '객체를 안쪽까지 통째로 복사한 새 객체를 만들어요. 복사본을 고쳐도 원본은 그대로예요.',
    pro: '구조화된 복제 알고리즘으로 깊은 복사를 해요. Date, Map, Set, 정규식, ArrayBuffer 도 같은 종류로 복사하고, 서로 가리키는 순환 참조도 그대로 살려요. 함수와 DOM 요소가 들어 있으면 DataCloneError 가 나요. 클래스로 만든 객체는 평범한 객체가 되고, 게터는 불러서 나온 값만 복사해요. 심볼 키와 열거되지 않는 속성은 따라오지 않아요.',
    tips: ['JSON.parse(JSON.stringify(obj)) 는 Date 를 문자열로 바꾸고 undefined 를 잃어요. 이것이 더 정확해요.', '메서드가 든 객체는 복사하지 못해요. 자료만 담긴 객체에 써요.', '한 겹만 새것이어도 되면 { ...obj } 가 더 가볍고 빨라요.'],
    sig: 'structuredClone(value, options)', params: [['value', '복사할 값'], ['options', '{ transfer: [버퍼] } 처럼 복사 대신 옮길 값을 줘요. 안 줘도 돼요']], ret: '안쪽까지 새로 만든 복사본', mut: false,
    code: `const trip = {
  city: '제주',
  items: ['우산', '모자'],
  start: new Date(2026, 6, 1),
};

const copy = structuredClone(trip);
copy.items.push('물병');
console.log(trip.items);
console.log(copy.items);
console.log(copy.start.getMonth() + 1, copy.start === trip.start);

try {
  structuredClone({ show() {} });
} catch (e) {
  console.log(e.name);
}`,
    tok: ['structuredClone'],
    see: ['object-reference', 'op-spread', 'object-assign', 'json-stringify', 'json-parse', 'array-copy', 'msg-not-cloneable'],
    kw: '깊은 복사 deep copy 깊은복사 복제 clone 객체 복사 사본',
    mdn: 'Web/API/Window/structuredClone',
  },
  {
    id: 'json-stringify', name: 'JSON.stringify()', ko: 'JSON 문자열 만들기', cat: 'object', lv: 2, kind: 'func',
    easy: '객체나 배열을 JSON 문자열로 바꿔요. JSON 은 값을 글자로 적는 약속이라, 저장하거나 서버에 보낼 때 써요.',
    pro: '키는 큰따옴표로 감싸고, 열거할 수 있는 자기 문자열 키만 적어요. 객체 속의 undefined, 함수, 심볼 값은 빠지고, 배열 속이면 null 이 돼요. NaN 과 Infinity 는 null, Date 는 toJSON 으로 ISO 문자열이 돼요. 둘째 인수로 적을 키의 배열이나 바꾸는 함수를, 셋째 인수로 들여쓰기 칸 수를 줘요. 순환 참조와 BigInt 는 TypeError 예요.',
    tips: ['Map 과 Set 은 {} 로 적혀요. Object.fromEntries(map) 이나 [...set] 으로 바꿔서 넣어요.', '셋째 인수에 2 를 주면 두 칸씩 들여써서 사람이 읽기 좋아요.', 'localStorage 에 객체를 그냥 넣으면 [object Object] 가 돼요. 꼭 이것으로 바꿔서 넣어요.'],
    sig: 'JSON.stringify(value, replacer, space)', params: [['value', 'JSON 으로 바꿀 값'], ['replacer', '적을 키의 배열이나 값을 바꾸는 함수. 안 줘도 돼요'], ['space', '들여쓰기 칸 수(10까지)나 들여쓸 글자. 안 줘도 돼요']], ret: 'JSON 문자열 (undefined 나 함수만 넣으면 undefined)',
    code: `const trip = {
  city: '제주',
  days: 3,
  start: new Date(Date.UTC(2026, 6, 1)),
  memo: undefined,
  show() {},
  items: ['우산', undefined],
};

console.log(JSON.stringify(trip));
console.log(JSON.stringify(trip, ['city', 'days']));
console.log(JSON.stringify({ city: '서울', temp: 18 }, null, 2));
console.log(JSON.stringify(new Map([['서울', 18]])));`,
    tok: ['stringify'],
    see: ['json-parse', 'local-storage', 'fetch-options', 'structured-clone', 'msg-bigint-json', 'date-to-iso-string', 'to-json', 'json-raw-json'],
    kw: 'JSON 제이슨 문자열 변환 직렬화 serialize 저장 보내기 들여쓰기 예쁘게 출력 stringify',
    mdn: 'Web/JavaScript/Reference/Global_Objects/JSON/stringify',
  },
  {
    id: 'json-parse', name: 'JSON.parse()', ko: 'JSON 문자열 읽기', cat: 'object', lv: 2, kind: 'func',
    easy: 'JSON 문자열을 읽어서 객체나 배열 같은 값으로 되돌려요. 서버에서 받았거나 저장해 둔 글자를 다시 쓸 때 써요.',
    pro: 'JSON 문법만 받아서, 키와 문자열은 꼭 큰따옴표로 감싸야 하고 작은따옴표, 끝 쉼표, 주석이 있으면 SyntaxError 가 나요. 날짜는 문자열로 남으니 new Date() 로 다시 만들어요. 둘째 인수(reviver)로 함수를 주면 안쪽 값부터 하나씩 불러 바꿀 수 있어요. Number.MAX_SAFE_INTEGER 를 넘는 정수는 숫자로 읽히면서 끝자리가 틀어져요.',
    tips: ['밖에서 받은 글자는 틀린 꼴일 수 있어요. try...catch 로 감싸서 읽어요.', 'localStorage 에 없는 키를 읽으면 null 이 오고, JSON.parse(null) 은 오류 없이 null 이에요.', '키에 따옴표가 없는 {city: 1} 꼴은 JS 객체로는 맞아도 JSON 으로는 틀려요.'],
    sig: 'JSON.parse(text, reviver)', params: [['text', '읽을 JSON 문자열'], ['reviver(key, value)', '값마다 불려서 바꾼 값을 돌려주는 함수. 안 줘도 돼요']], ret: '읽어 낸 값 (객체, 배열, 문자열, 숫자 등)',
    code: `const text = '{"city":"부산","temp":21,"items":["우산"],"start":"2026-07-01"}';

const trip = JSON.parse(text);
console.log(trip.city, trip.temp + 1);
console.log(trip.items);
console.log(typeof trip.start);

const dated = JSON.parse(text, (key, value) =>
  key === 'start' ? new Date(value) : value
);
console.log(dated.start instanceof Date, dated.start.getFullYear());

try {
  JSON.parse("{'city': '서울'}");
} catch (e) {
  console.log(e.name);
}`,
    tok: ['parse'],
    see: ['json-stringify', 'response-json', 'local-storage', 'try-catch', 'date-new', 'json-raw-json'],
    kw: 'JSON 제이슨 파싱 해석 읽기 변환 역직렬화 deserialize 문자열을 객체로 parse',
    mdn: 'Web/JavaScript/Reference/Global_Objects/JSON/parse',
  },
  {
    id: 'symbol', name: 'Symbol', ko: '겹치지 않는 키 값', cat: 'object', lv: 3, kind: 'func',
    easy: 'Symbol() 을 부를 때마다 다른 무엇과도 같지 않은 값이 하나 생겨요. 다른 코드의 키와 부딪히지 않는 속성 키로 써요.',
    pro: '원시값의 한 종류라 typeof 는 symbol 이고, 설명이 같아도 Symbol() 로 만든 값은 늘 서로 달라요. new 로 부르면 TypeError 예요. 심볼 키 속성은 for...in, Object.keys, JSON.stringify 에 나오지 않아요. Object.getOwnPropertySymbols 로 꺼내요. Symbol.for(이름) 은 전역 등록소에서 같은 이름이면 같은 심볼을 줘요. Symbol.iterator 같은 잘 알려진 심볼로 언어의 동작을 바꿀 수 있어요.',
    tips: ['심볼을 글자에 + 로 이어 붙이면 TypeError 가 나요. String(sym) 이나 sym.description 을 써요.', '심볼 키는 obj.id 가 아니라 obj[id] 처럼 대괄호로 적고 꺼내요.', '숨긴 것처럼 보여도 비공개는 아니에요. Object.getOwnPropertySymbols 로 다 보여요.'],
    sig: 'Symbol(description)', params: [['description', '찍어 볼 때 보이는 설명. 안 줘도 돼요']], ret: '새 심볼 값',
    code: `const id = Symbol('id');
const other = Symbol('id');
console.log(typeof id, id === other);
console.log(id.description, String(id));

const trip = { city: '전주', [id]: 101 };
console.log(trip[id]);
console.log(Object.keys(trip), JSON.stringify(trip));
console.log(Object.getOwnPropertySymbols(trip));

console.log(Symbol.for('app') === Symbol.for('app'));

try {
  console.log('번호: ' + id);
} catch (e) {
  console.log(e.name);
}`,
    tok: ['Symbol'],
    see: ['iterator', 'types', 'object-literal', 'object-keys', 'json-stringify', 'weak-map', 'symbol-for', 'well-known-symbols'],
    kw: '심볼 고유한 값 유일한 키 숨은 속성 Symbol.for description 원시값 well-known',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Symbol',
  },
  // ─── Map · Set ───
  {
    id: 'map', name: 'Map', ko: '키와 값을 짝지어 담기', cat: 'coll', lv: 2, kind: 'class',
    easy: '키와 값을 짝지어 담는 상자예요. 객체와 비슷하지만 숫자나 객체도 키로 쓸 수 있고, 넣은 차례가 그대로 지켜져요.',
    pro: "set(키, 값), get, has, delete, clear 로 다루고 개수는 size 로 바로 알아요. 키는 어떤 값이든 되고 SameValueZero 로 견줘서, 1 과 '1' 은 다른 키이고 NaN 도 키가 돼요. 객체 키는 같은 객체여야 찾아요. 객체와 달리 물려받은 키가 없고, 넣은 차례대로 for...of 로 [키, 값] 을 돌아요. 자주 넣고 빼는 일에 맞춰 만들어져 있어요.",
    tips: ['map[key] = 값 은 Map 에 넣는 것이 아니라 객체 속성을 만들어요. 꼭 set 과 get 을 써요.', 'JSON.stringify(map) 은 {} 가 돼요. Object.fromEntries(map) 으로 바꿔서 적어요.', 'set 은 Map 자신을 돌려줘서 map.set(a, 1).set(b, 2) 처럼 이어 쓸 수 있어요.'],
    sig: 'new Map(entries)', params: [['entries', '처음 담을 [키, 값] 짝들. 안 줘도 돼요']], ret: '새 Map',
    code: `const temps = new Map();
temps.set('서울', 18).set('부산', 21);
temps.set(2026, '올해');

console.log(temps.get('서울'), temps.size);
console.log(temps.has('제주'));
console.log(temps.get(2026), temps.get('2026'));

temps.delete(2026);
for (const [city, temp] of temps) {
  console.log(city, temp);
}
console.log(temps);

const trip = { city: '강릉' };
const memos = new Map([[trip, '바다 보기']]);
console.log(memos.get(trip), memos.get({ city: '강릉' }));`,
    tok: ['Map'],
    see: ['map-set', 'map-iterate', 'map-vs-object', 'map-get-or-insert', 'set', 'weak-map', 'object-from-entries', 'object-entries'],
    kw: '맵 딕셔너리 해시맵 hashmap 사전 키 값저장 짝 연관 배열 set get has size',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Map',
  },
  {
    id: 'set', name: 'Set', ko: '겹치지 않게 담기', cat: 'coll', lv: 2, kind: 'class',
    easy: '같은 값은 한 번만 담는 상자예요. 이미 있는 값을 다시 넣으면 무시돼서, 겹친 값을 빼거나 있는지 빨리 알아볼 때 써요.',
    pro: '같은 값인지는 SameValueZero 로 견줘서 NaN 도 하나로 보고, 객체는 같은 객체일 때만 같다고 봐요. add, has, delete, clear 로 다루고 개수는 size 로 알아요. 넣은 차례대로 돌고, [...set] 이나 Array.from(set) 으로 배열이 돼요. has 는 배열의 includes 처럼 처음부터 하나씩 훑지 않아서, 값이 많아도 빨라요.',
    tips: ['배열의 겹친 값을 빼려면 [...new Set(arr)] 한 줄이면 돼요.', '내용이 같은 객체 둘은 다른 값으로 봐서 둘 다 들어가요.', "new Set('서울') 은 글자가 하나씩 들어가요. 문자열 하나는 new Set(['서울']) 로 넣어요."],
    sig: 'new Set(values)', params: [['values', '처음 담을 값들(배열 같은 반복 가능한 값). 안 줘도 돼요']], ret: '새 Set',
    code: `const visited = new Set(['서울', '부산', '서울', '제주', '부산']);
console.log(visited);
console.log(visited.size);

visited.add('강릉');
visited.add('서울');
console.log(visited.has('강릉'), visited.has('전주'));

const temps = [18, 21, 18, -3, 21];
console.log([...new Set(temps)]);

visited.delete('부산');
for (const city of visited) {
  console.log(city);
}`,
    tok: ['Set'],
    see: ['set-operations', 'map', 'array-includes', 'array-from', 'weak-map', 'op-spread', 'set-add', 'make-pack-progress'],
    kw: '셋 집합 중복 제거 겹친 값 빼기 유일 unique 중복 없이 add has size',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Set',
  },
  {
    id: 'weak-map', name: 'WeakMap', ko: '약하게 쥐는 Map', cat: 'coll', lv: 3, kind: 'class',
    easy: '객체를 키로 쓰는 Map 인데, 그 객체를 아무도 쓰지 않게 되면 짝도 저절로 사라져요.',
    pro: '키로는 객체만 쓸 수 있고, 최근 표준은 Symbol.for 로 만들지 않은 심볼도 받아요. 키를 약하게 쥐어서, 다른 곳에서 그 객체를 더 쓰지 않으면 가비지 컬렉션(메모리 정리)이 짝까지 치워요. 언제 치울지 알 수 없으니 size 도 없고 돌 수도 없어요. WeakMap 에는 get, set, has, delete 와 2026년에 들어온 getOrInsert 가, WeakSet 에는 add, has, delete 가 있어요.',
    tips: ['문자열 같은 원시값을 키로 넣으면 TypeError 가 나요. 그런 키는 Map 을 써요.', '들어 있는 것을 모두 보거나 셀 수 없어요. 그래야 하면 Map 이나 Set 을 써요.', '화면 요소나 객체에 따로 정보를 붙일 때 쓰면, 그 객체가 사라질 때 정보도 같이 치워져요.'],
    sig: 'new WeakMap(entries)', params: [['entries', '처음 담을 [객체, 값] 짝들. 안 줘도 돼요']], ret: '새 WeakMap',
    code: `const visits = new WeakMap();
let seoul = { city: '서울' };

visits.set(seoul, 3);
console.log(visits.get(seoul), visits.has(seoul));
console.log(visits.size);

// 이제 이 객체를 쓰는 곳이 없어서, 메모리를 정리할 때 짝도 같이 치워져요
seoul = null;

const packed = new WeakSet();
const umbrella = { name: '우산' };
packed.add(umbrella);
console.log(packed.has(umbrella), packed.has({ name: '우산' }));

try { visits.set('부산', 1); } catch (e) { console.log(e.name); }`,
    tok: ['WeakMap', 'WeakSet'],
    see: ['weak-set', 'map', 'set', 'object-reference', 'symbol', 'private-fields', 'map-get-or-insert', 'idea-garbage-collection'],
    kw: '위크맵 위크셋 약한 참조 weak reference 가비지 컬렉션 GC 메모리 누수 객체 키 캐시',
    mdn: 'Web/JavaScript/Reference/Global_Objects/WeakMap',
  },
  {
    id: 'iterator', name: '이터레이터', ko: '하나씩 꺼내 주는 약속', cat: 'coll', lv: 3, kind: 'idea',
    easy: '값을 하나씩 차례로 꺼내 주는 약속이에요. 배열, 문자열, Map, Set 이 이 약속을 지켜서 for...of 와 ... 로 돌 수 있어요.',
    pro: '[Symbol.iterator]() 메서드가 있는 값을 반복 가능한 값(이터러블)이라고 해요. 이 메서드가 돌려주는 이터레이터는 next() 를 부를 때마다 { value, done } 을 줘요. done 이 true 이면 끝이에요. for...of, 펼치기, 배열 구조 분해, Array.from, new Map(), Promise.all 이 모두 이 약속으로 값을 꺼내요. 직접 만들 때는 제너레이터 함수가 가장 짧아요.',
    tips: ['평범한 객체는 반복 가능하지 않아서 for...of 에 넣으면 TypeError 가 나요. Object.entries() 로 바꿔 돌아요.', '이터레이터는 한 번 끝까지 꺼내면 다시 돌지 않아요. 다시 돌려면 새로 받아요.', 'next() 를 손으로 짜기보다 function* 로 만들면 짧고 실수가 적어요.'],
    code: `const cities = ['서울', '부산'];
const it = cities[Symbol.iterator]();
console.log(it.next());
console.log(it.next());
console.log(it.next());

const countdown = {
  from: 3,
  [Symbol.iterator]() {
    let n = this.from;
    return {
      next: () => (n > 0 ? { value: n--, done: false } : { done: true }),
    };
  },
};
console.log([...countdown]);
for (const n of countdown) console.log(\`여행까지 \${n}일\`);`,
    tok: ['Symbol.iterator', 'next'],
    see: ['for-of', 'generator', 'symbol', 'op-spread', 'async-iteration', 'array-from', 'iterator-zip'],
    kw: '이터레이터 이터러블 iterator iterable 반복자 반복 가능 next done 순회 프로토콜',
    mdn: 'Web/JavaScript/Reference/Iteration_protocols',
  },
  {
    id: 'set-operations', name: 'Set 연산', ko: '합집합 교집합 차집합', cat: 'coll', lv: 3, kind: 'method', since: 2024,
    easy: '두 Set 으로 합집합, 교집합, 차집합을 새 Set 으로 만들어요. 두 목록에 함께 있는 것이나 한쪽에만 있는 것을 쉽게 골라요.',
    pro: 'a.union(b) 는 합집합, a.intersection(b) 는 교집합이에요. a.difference(b) 는 a 에만 있는 것, a.symmetricDifference(b) 는 한쪽에만 있는 것이에요. 모두 새 Set 을 돌려주고 원본은 그대로예요. isSubsetOf, isSupersetOf, isDisjointFrom 은 true 나 false 를 줘요. b 는 size, has, keys 를 가진 Set 같은 객체여야 해서 배열은 new Set(arr) 로 감싸요.',
    tips: ['배열을 바로 넣으면 TypeError 가 나요. new Set(arr) 로 감싸서 넣어요.', '교집합의 차례는 두 Set 의 크기에 따라 달라질 수 있어요. 차례가 중요하면 다시 줄 세워요.', '옛 브라우저까지 챙겨야 하면 [...a].filter((x) => b.has(x)) 처럼 filter 와 has 로 만들어요.'],
    sig: 'a.union(b)', params: [['b', '견줄 Set. size, has, keys 가 있으면 Map 도 돼요']], ret: '새 Set (is 로 시작하는 메서드는 true 나 false)', mut: false,
    code: `const mine = new Set(['서울', '부산', '제주']);
const yours = new Set(['부산', '제주', '강릉']);

console.log(mine.union(yours));
console.log(mine.intersection(yours));
console.log(mine.difference(yours));
console.log(mine.symmetricDifference(yours));

console.log(new Set(['부산']).isSubsetOf(mine));
console.log(mine.isDisjointFrom(new Set(['전주'])));
console.log(mine);`,
    tok: [],
    see: ['set', 'map', 'array-filter', 'array-includes', 'set-union', 'set-intersection', 'set-difference', 'set-symmetric-difference'],
    kw: '집합 연산 합집합 교집합 차집합 대칭차집합 부분집합 union intersection difference 겹치는 것 공통',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Set/union',
  },
] satisfies JsEntry[]

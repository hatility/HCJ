// 객체 둘째 묶음: 속성 설정과 차례, JSON 에 적힐 모습, 심볼, Map 과 새 모음 기능
import type { JsEntry } from '../../types'

export default [
  // ─── 객체 ───
  {
    id: 'object-is-frozen', name: 'Object.isFrozen()', ko: '얼었는지 알아보기', cat: 'object', lv: 3, kind: 'method',
    easy: '객체가 얼어 있어서 속성을 더하거나, 바꾸거나, 지울 수 없으면 true 를 돌려줘요. Object.freeze 로 얼리지 않았어도 그런 상태이면 true 예요.',
    pro: '세 가지가 모두 맞아야 true 예요. 첫째, 새 속성을 더할 수 없어야 해요. 둘째, 자기 속성이 모두 설정 금지(configurable: false)여야 해요. 셋째, 값을 담은 속성은 쓰기 금지(writable: false)여야 해요. 그래서 빈 객체는 Object.preventExtensions 만 해도 true 예요. 접근자 속성에는 쓰기 칸이 없어서, 얼린 객체의 세터는 여전히 불려요. 숫자나 문자열처럼 객체가 아닌 값은 늘 true 예요(ES5 에서는 TypeError 였어요).',
    tips: ['한 겹만 봐요. 안쪽까지 얼었는지는 Object.values(obj) 를 돌며 하나씩 물어요.', '값을 넣었는데 조용히 그대로이면 먼저 isFrozen 으로 얼었는지 봐요. 엄격 모드가 아니면 오류가 나지 않아요.', 'Object.isSealed 는 값을 바꿀 수 있어도 true 예요. Object.isExtensible 은 새 속성을 더할 수 있으면 true 예요.'],
    sig: 'Object.isFrozen(obj)', params: [['obj', '살펴볼 값']], ret: 'true 나 false', mut: false,
    code: `const config = Object.freeze({ unit: '도', cities: ['서울'] });
console.log(Object.isFrozen(config));
console.log(Object.values(config).map((value) => Object.isFrozen(value)));

// 빈 객체는 속성 더하기만 막아도 얼린 셈이에요
console.log(Object.isFrozen(Object.preventExtensions({})));

const sealed = Object.seal({ temp: 18 });
console.log(Object.isSealed(sealed), Object.isFrozen(sealed));
Object.defineProperty(sealed, 'temp', { writable: false });
console.log(Object.isFrozen(sealed));

const weather = Object.freeze({
  log: [],
  set temp(value) {
    this.log.push(value);
  },
});
weather.temp = 18;
console.log(weather.log, Object.isFrozen(weather));`,
    see: ['object-freeze', 'object-seal', 'object-define-property', 'object-get-own-property-descriptor', 'getter-setter'],
    kw: '이즈 프로즌 isFrozen 동결 확인 얼린 객체 불변 확인 immutable isSealed isExtensible 얕은 동결 깊은 동결 deep freeze 수정 가능한지 값이 안 바뀜',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Object/isFrozen',
  },
  {
    id: 'has-own-property', name: 'obj.hasOwnProperty()', ko: '직접 가진 속성 확인', cat: 'object', lv: 2, kind: 'method', old: true,
    easy: '객체가 그 키의 속성을 직접 가지고 있으면 true 를 돌려줘요. 옛 코드에 자주 나오고, 새로 쓸 때는 같은 일을 하는 Object.hasOwn() 을 써요.',
    pro: '보통 객체가 Object.prototype 에서 물려받는 메서드예요. 프로토타입은 보지 않고, 열거되지 않는 것까지 자기 속성을 봐요. 약점은 메서드를 그 객체에서 찾는다는 점이에요. Object.create(null) 이나 Object.groupBy 의 결과에는 이 메서드가 없어요. 객체에 hasOwnProperty 라는 속성이 따로 있으면 그것이 먼저 잡혀요. 그래서 옛 코드는 Object.prototype.hasOwnProperty.call(obj, key) 로 불렀어요. Object.hasOwn(obj, key) 이 같은 일을 짧게 해 줘요.',
    tips: ['밖에서 받은 JSON 에 바로 부르지 않아요. hasOwnProperty 라는 키가 들어 있으면 그 값은 함수가 아니라서 TypeError 가 나요.', 'ESLint 의 no-prototype-builtins 규칙은 obj.hasOwnProperty(key) 꼴을 잡아내요. Object.hasOwn 으로 바꾸면 돼요.', "배열의 빈 칸도 가려내요. [, '우산'] 의 0번은 빈 칸이라 hasOwnProperty(0) 이 false 예요."],
    sig: 'obj.hasOwnProperty(key)', params: [['key', '찾을 속성의 키']], ret: 'true 나 false', mut: false,
    code: `const trip = { city: '제주' };
console.log(trip.hasOwnProperty('city'));
console.log(trip.hasOwnProperty('toString'), 'toString' in trip);

const bare = Object.create(null);
bare.city = '서울';
console.log(typeof bare.hasOwnProperty);

const data = JSON.parse('{"city":"부산","hasOwnProperty":1}');
try {
  data.hasOwnProperty('city');
} catch (e) {
  console.log(e.name);
}

const has = Object.prototype.hasOwnProperty;
console.log(has.call(data, 'city'), has.call(bare, 'city'));
console.log(Object.hasOwn(data, 'city'), Object.hasOwn(bare, 'city'));`,
    see: ['object-has-own', 'op-in', 'object-create', 'prototype', 'property-enumerable', 'for-in'],
    kw: '해즈온프로퍼티 hasOwnProperty 자기 속성 속성 있는지 키 존재 여부 Object.prototype.hasOwnProperty.call no-prototype-builtins 옛 코드 물려받은 속성 거르기',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Object/hasOwnProperty',
  },
  {
    id: 'property-enumerable', name: 'enumerable · propertyIsEnumerable()', ko: '열거되는 속성', cat: 'object', lv: 3, kind: 'idea',
    easy: '속성마다 목록에 보일지 정하는 표시(enumerable)가 있어요. 꺼져 있으면 for...in, Object.keys, JSON.stringify 에 나오지 않아요. 이름으로 꺼내면 값은 그대로 읽혀요.',
    pro: '값을 넣어 만든 속성, 객체 리터럴의 속성, 클래스 필드는 열거돼요. 클래스 메서드, 배열의 length, map 같은 내장 메서드는 열거되지 않아요. defineProperty 로 새로 만들 때도 따로 적지 않으면 열거되지 않아요. for...in, Object.keys, entries, JSON.stringify 는 열거되는 문자열 키만 봐요. 펼치기와 Object.assign 은 열거되는 심볼 키까지 옮겨요. in, Object.hasOwn, Reflect.ownKeys 는 열거되지 않는 것도 봐요. propertyIsEnumerable(key) 는 자기 속성이면서 열거될 때만 true 예요.',
    tips: ['열거되지 않아도 비밀은 아니에요. 이름을 알면 읽히고, Object.getOwnPropertyNames 로 다 보여요.', 'for...in 은 물려받은 속성도 돌아요. Object.prototype 에 = 로 함수를 더하면 거의 모든 객체의 for...in 에 끼어들어요.', '펼치기로 복사하면 열거되지 않는 속성은 빠져요. 모두 옮기려면 Object.getOwnPropertyDescriptors 를 써요.'],
    sig: 'obj.propertyIsEnumerable(key)', params: [['key', '살펴볼 속성의 키']], ret: 'true 나 false', mut: false,
    code: `class Trip {
  days = 3;
  constructor(city) {
    this.city = city;
  }
  show() {
    return \`\${this.city} \${this.days}일\`;
  }
}

const trip = new Trip('전주');
Object.defineProperty(trip, 'id', { value: 7 });

console.log(Object.keys(trip), JSON.stringify(trip));
console.log({ ...trip });
console.log(trip.id, 'id' in trip, trip.show());

for (const key of ['city', 'id', 'show']) {
  console.log(key, trip.propertyIsEnumerable(key));
}
console.log(['서울'].propertyIsEnumerable('length'));`,
    tok: ['enumerable', 'propertyIsEnumerable'],
    see: ['object-define-property', 'object-keys', 'for-in', 'object-get-own-property-names', 'json-stringify', 'op-spread'],
    kw: '열거 가능 enumerable 이너머러블 propertyIsEnumerable 숨은 속성 안 보이는 속성 목록에 안 나옴 for in 안 나옴 속성 설명자 non-enumerable 프로토타입 오염',
    mdn: 'Web/JavaScript/Guide/Enumerability_and_ownership_of_properties',
  },
  {
    id: 'property-order', name: '속성 차례 규칙', ko: '키가 나오는 차례', cat: 'object', lv: 3, kind: 'idea',
    easy: '객체의 키는 넣은 차례 그대로 나오지 않을 때가 있어요. 0, 1, 2 같은 정수 키가 작은 수부터 먼저 나오고, 그다음에 글자 키가 넣은 차례로 나와요.',
    pro: "자기 속성의 키는 세 무리로 나와요. 첫째는 배열 인덱스로 쓸 수 있는 정수 키예요. 0 부터 4294967294 까지이고, 작은 수부터 와요. 둘째는 나머지 문자열 키, 셋째는 심볼 키예요. 둘 다 만든 차례로 와요. '-1', '01', '1.5' 는 정수 키가 아니라 글자 키로 쳐요. 값을 바꿔도 자리는 그대로예요. Object.keys, JSON.stringify, 펼치기, Reflect.ownKeys 가 이 차례를 따라요. for...in 은 자기 키를 다 돈 뒤 프로토타입의 키를 돌아요.",
    tips: ["'10', '2' 처럼 숫자로 된 키는 넣은 차례가 지켜지지 않아요. 차례가 중요하면 Map 이나 배열에 담아요.", 'JSON 으로 받은 객체도 같은 규칙이라 정수 키가 앞으로 와요. 차례가 있는 자료는 배열로 주고받아요.', '글자 키를 맨 뒤로 옮기려면 지우고 다시 넣어요. 값만 바꾸면 자리는 그대로예요.'],
    code: `const trip = { 10: '서울', b: '부산', 2: '제주', a: '강릉' };
trip[1] = '전주';
trip[Symbol('memo')] = '우산';
trip['-1'] = '흐림';
trip['01'] = '맑음';

console.log(Object.keys(trip));
console.log(JSON.stringify(trip));
console.log(Reflect.ownKeys(trip));

delete trip.b;
trip.b = '부산';
console.log(Object.keys(trip));

const map = new Map([[10, '서울'], [2, '제주'], [1, '전주']]);
console.log([...map.keys()]);`,
    tok: [],
    see: ['object-keys', 'for-in', 'map-vs-object', 'map', 'object-get-own-property-names', 'symbol'],
    kw: '속성 순서 키 순서 객체 순서 보장 순서대로 정렬 숫자 키 정수 키 먼저 넣은 순서 삽입 순서 insertion order 프로퍼티 순서 ownKeys 차례 섞임 키가 뒤죽박죽',
    mdn: 'Web/JavaScript/Reference/Statements/for...in',
  },
  {
    id: 'object-define-properties', name: 'Object.defineProperties()', ko: '여러 속성 자세히 정하기', cat: 'object', lv: 3, kind: 'method',
    easy: '속성 여러 개의 값과 설정을 객체 하나에 모아 한 번에 정해요. 속성마다 값을 바꿀 수 있는지, 목록에 보일지, 읽을 때 부를 함수를 적어요.',
    pro: '둘째 인수의 열거되는 자기 키마다 속성 설명자를 읽어 정하고, 심볼 키도 정해요. 새로 만드는 속성에서 적지 않은 writable, enumerable, configurable 은 false 예요. 설명자를 모두 먼저 읽고 확인해서, value 와 get 을 함께 적은 것처럼 꼴이 틀리면 하나도 정하지 않고 TypeError 예요. 그 뒤로는 차례로 정하니 중간에 실패하면 앞에서 정한 속성은 남아요. Object.create 의 둘째 인수도 같은 꼴이에요.',
    tips: ['빈 객체에 Object.getOwnPropertyDescriptors(obj) 를 정하면 게터까지 그대로 복사돼요.', '값만 넣을 속성이 많으면 Object.assign 이 간단해요. 이것은 숨기거나 읽기 전용으로 만들 때 써요.', '새 속성에서 적지 않은 칸은 false 예요. 나중에 설정을 고치거나 지울 속성에는 configurable: true 를 적어요.'],
    sig: 'Object.defineProperties(obj, props)', params: [['obj', '속성을 정할 객체'], ['props', '{ 키: 설명자 } 꼴의 객체. 설명자는 value, writable, enumerable, configurable 이나 get, set']], ret: '넣은 객체 그대로', mut: true,
    code: `const trip = {};
Object.defineProperties(trip, {
  city: { value: '제주', enumerable: true },
  days: { value: 3, writable: true, enumerable: true },
  label: {
    get() {
      return \`\${this.city} \${this.days}일\`;
    },
  },
});

trip.city = '부산';
trip.days = 4;
console.log(trip, trip.label);
console.log(Object.getOwnPropertyDescriptor(trip, 'city'));

try {
  Object.defineProperties(trip, { city: { value: '서울' } });
} catch (e) {
  console.log(e.name);
}`,
    see: ['object-define-property', 'object-get-own-property-descriptor', 'object-create', 'getter-setter', 'property-enumerable', 'object-assign'],
    kw: '디파인 프로퍼티스 defineProperties 속성 여러 개 정의 한꺼번에 속성 설명자 디스크립터 descriptor 읽기 전용 숨은 속성 게터 정의 writable configurable Cannot redefine property',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Object/defineProperties',
  },
  {
    id: 'object-get-own-property-descriptor', name: 'Object.getOwnPropertyDescriptor()', ko: '속성 설정 꺼내 보기', cat: 'object', lv: 3, kind: 'method',
    easy: '속성 하나의 값과 설정을 객체로 꺼내 보여 줘요. 값을 바꿀 수 있는지, 목록에 보이는지, 지울 수 있는지 알 수 있어서, 속성이 왜 안 바뀌는지 찾을 때 좋아요.',
    pro: '돌려주는 객체를 속성 설명자라고 해요. 값을 담은 속성이면 value, writable, enumerable, configurable 이 있어요. 접근자 속성이면 value 와 writable 대신 get 과 set 이 있어요. 자기 속성만 봐서 없거나 물려받은 키면 undefined 예요. 설명자는 사본이라 고쳐도 속성은 그대로예요. Object.getOwnPropertyDescriptors(obj) 는 모든 자기 속성의 설명자를 한 객체에 모아 줘요. 열거되지 않는 것과 심볼 키도 들어가요.',
    tips: ['클래스의 게터는 프로토타입에 있어서 인스턴스에 물으면 undefined 예요. 클래스의 prototype 에 물어요.', '펼치기는 게터를 값으로 바꿔 복사해요. 게터를 살리려면 getOwnPropertyDescriptors 의 결과를 Object.defineProperties 에 넣어요.', '설명자를 고친 뒤 Object.defineProperty 에 다시 넣어야 속성이 바뀌어요.'],
    sig: 'Object.getOwnPropertyDescriptor(obj, key)', params: [['obj', '살펴볼 객체'], ['key', '속성의 키. 문자열이나 심볼']], ret: '속성 설명자 객체. 그 키의 자기 속성이 없으면 undefined', mut: false,
    code: `const weather = {
  city: '서울',
  get summary() {
    return \`\${this.city} 맑음\`;
  },
};

console.log(Object.getOwnPropertyDescriptor(weather, 'city'));
console.log(Object.getOwnPropertyDescriptor(weather, 'toString'));
const { get, set } = Object.getOwnPropertyDescriptor(weather, 'summary');
console.log(typeof get, set);

const frozen = Object.freeze({ temp: 18 });
console.log(Object.getOwnPropertyDescriptor(frozen, 'temp'));

const copy = { ...weather };
const descs = Object.getOwnPropertyDescriptors(weather);
const full = Object.defineProperties({}, descs);
copy.city = '부산';
full.city = '부산';
console.log(copy.summary, full.summary);`,
    tok: ['getOwnPropertyDescriptor', 'getOwnPropertyDescriptors'],
    see: ['object-define-property', 'object-define-properties', 'getter-setter', 'class-getter', 'object-is-frozen', 'object-copy', 'object-get-own-property-descriptors'],
    kw: '겟 오운 프로퍼티 디스크립터 getOwnPropertyDescriptors 속성 설명자 서술자 속성 설정 보기 writable enumerable configurable 확인 게터 복사 접근자 복사 읽기 전용 확인 값이 안 바뀜',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Object/getOwnPropertyDescriptor',
  },
  {
    id: 'object-get-own-property-names', name: 'Object.getOwnPropertyNames()', ko: '숨은 키까지 모은 배열', cat: 'object', lv: 3, kind: 'method',
    easy: 'Object.keys 처럼 키를 배열로 돌려주는데, 목록에 보이지 않게 해 둔 속성의 키까지 모두 담아요. 객체나 클래스 안에 무엇이 있는지 샅샅이 볼 때 써요.',
    pro: '자기 문자열 키를 열거되는지와 상관없이 모두 담아요. 차례는 정수 같은 키가 작은 수부터, 나머지는 만든 차례예요. 심볼 키는 빠져요. 심볼 키는 Object.getOwnPropertySymbols 로 받고, 둘을 합친 것이 Reflect.ownKeys 예요. 프로토타입에서 물려받은 키는 나오지 않아요. 문자열을 넣으면 글자 번호와 length 가 나오고, null 과 undefined 는 TypeError 예요.',
    tips: ["배열에 쓰면 인덱스 뒤에 'length' 가 붙어 나와요. 값을 돌 때는 for...of, 인덱스만 필요하면 Object.keys 를 써요.", '인스턴스에서는 클래스 메서드가 나오지 않아요. 메서드 이름은 클래스의 prototype 을 넣어서 봐요.', '심볼 키까지 한 번에 보려면 Reflect.ownKeys(obj) 가 편해요.'],
    sig: 'Object.getOwnPropertyNames(obj)', params: [['obj', '키를 꺼낼 객체']], ret: '문자열 키를 담은 새 배열', mut: false,
    code: `const trip = { city: '강릉', days: 2, [Symbol('memo')]: '바다' };
Object.defineProperty(trip, 'id', { value: 7 });

console.log(Object.keys(trip));
console.log(Object.getOwnPropertyNames(trip));
console.log(Reflect.ownKeys(trip));

class Forecast {
  sky = '맑음';
  show() {
    return this.sky;
  }
}
console.log(Object.getOwnPropertyNames(new Forecast()));
console.log(Object.getOwnPropertyNames(Forecast.prototype));

console.log(Object.getOwnPropertyNames(['우산', '지도']));
console.log(Object.getOwnPropertyNames('봄'));`,
    tok: ['getOwnPropertyNames', 'getOwnPropertySymbols'],
    see: ['object-keys', 'property-enumerable', 'reflect', 'property-order', 'symbol', 'prototype'],
    kw: '겟 오운 프로퍼티 네임즈 getOwnPropertySymbols 숨은 속성 모든 키 열거되지 않는 키 non-enumerable 메서드 목록 클래스 메서드 보기 속성 이름 전부 속성 다 보기',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Object/getOwnPropertyNames',
  },
  {
    id: 'to-json', name: 'toJSON()', ko: 'JSON 에 적힐 값 정하기', cat: 'object', lv: 3, kind: 'method',
    easy: '객체에 toJSON 메서드를 달면, JSON.stringify 가 객체를 그대로 적는 대신 toJSON 이 돌려준 값을 적어요. 보내지 않을 칸을 빼거나 모양을 바꿀 때 써요.',
    pro: 'JSON.stringify 는 값을 적기 전에 toJSON 메서드가 있는지 보고, 있으면 불러서 나온 값을 대신 적어요. 프로토타입에서 물려받은 메서드여도 돼요. 인수로는 그 값의 키가 들어와서, 맨 바깥 값이면 빈 문자열, 배열 안이면 번호가 글자로 와요. replacer 함수는 그 뒤에, 바뀐 값으로 불려요. undefined 를 돌려주면 속성은 빠지고 배열에서는 null 이 돼요. Date 에는 처음부터 있어서 toISOString() 과 같은 글자가 되고, 잘못된 날짜는 null 이 돼요.',
    tips: ['toJSON 은 JSON 글자가 아니라 적을 값을 돌려줘요. JSON.stringify 한 글자를 돌려주면 따옴표가 한 겹 더 붙어요.', '화살표 함수로 적으면 this 가 객체를 가리키지 않아요. toJSON() { } 꼴로 적어요.', 'JSON.parse 는 toJSON 이 바꾼 것을 되돌리지 않아요. 날짜처럼 다시 만들 값은 reviver 에서 만들어요.'],
    sig: 'obj.toJSON(key)', params: [['key', '그 값의 키. 맨 바깥이면 빈 문자열, 배열 안이면 번호 글자']], ret: 'JSON 에 대신 적을 값', mut: false,
    code: `const trip = {
  city: '제주',
  start: new Date(Date.UTC(2026, 6, 1)),
  token: 'abc-123',
  toJSON(key) {
    console.log(\`toJSON 이 불렸어요. 키: '\${key}'\`);
    return { city: this.city, start: this.start };
  },
};

console.log(JSON.stringify(trip));
console.log(JSON.stringify({ next: trip }));
console.log(JSON.stringify([trip]));

const broken = new Date('없는 날짜');
console.log(JSON.stringify({ at: broken }), broken.toJSON());`,
    see: ['json-stringify', 'json-parse', 'json-raw-json', 'date-to-iso-string', 'method', 'structured-clone'],
    kw: '투제이슨 toJSON 직렬화 serialize 일부만 보내기 비밀번호빼기 토큰 빼기 칸 빼기 날짜 ISO 문자열 사용자 정의 JSON Date.prototype.toJSON 클래스를 JSON 으로 replacer',
    mdn: 'Web/JavaScript/Reference/Global_Objects/JSON/stringify#tojson_작동',
  },
  {
    id: 'json-raw-json', name: 'JSON.rawJSON()', ko: '값을 글자 그대로 적기', cat: 'object', lv: 3, kind: 'func', since: 2025,
    easy: 'JSON.stringify 가 값을 바꾸지 않고, 내가 준 글자 그대로 JSON 에 적게 해요. 자바스크립트 숫자로는 정확히 담지 못하는 아주 큰 수나 18.50 같은 소수를 보낼 때 써요.',
    pro: 'JSON.rawJSON(text) 는 text 를 담은 특별한 객체를 만들어요. JSON.stringify 는 그 자리에 text 를 따옴표 없이 그대로 적어요. text 는 숫자, 문자열, true, false, null 가운데 하나를 적은 JSON 글자여야 해요. 객체나 배열이거나 앞뒤에 빈칸이 있으면 SyntaxError 예요. 그 객체는 얼어 있고 프로토타입이 없어서, JSON.isRawJSON(값) 으로 알아봐요. 되읽을 때는 JSON.parse 의 reviver 가 받는 셋째 인수의 source 에 원래 글자가 들어 있어요. 모두 크롬 114, 파이어폭스 135, 사파리 18.4 부터 돼요.',
    tips: ['BigInt 는 그냥 적으면 TypeError 예요. replacer 에서 JSON.rawJSON(String(value)) 로 바꾸면 숫자로 적혀요.', '받는 쪽이 JSON.parse 로만 읽으면 큰 수의 끝자리가 다시 틀어져요. 읽는 쪽도 source 로 읽어요.', 'source 는 숫자나 글자 같은 원시값 자리에만 있어요. 배열과 객체 자리에서는 undefined 예요.'],
    sig: 'JSON.rawJSON(text) · JSON.isRawJSON(value)', params: [['text', '그대로 적을 JSON 글자. 원시값 하나만 돼요'], ['value', 'rawJSON 으로 만든 것인지 알아볼 값']], ret: 'rawJSON 은 JSON.stringify 가 그대로 적는 객체, isRawJSON 은 true 나 false',
    code: `const id = 12345678901234567890n;
console.log(Number(id));

const toRaw = (key, value) =>
  typeof value === 'bigint' ? JSON.rawJSON(String(value)) : value;
const text = JSON.stringify({ city: '제주', id }, toRaw);
console.log(text);

const toBig = (key, value, context) =>
  key === 'id' ? BigInt(context.source) : value;
console.log(JSON.parse(text).id);
console.log(JSON.parse(text, toBig).id);

const price = JSON.rawJSON('18.50');
console.log(JSON.stringify({ price }), JSON.isRawJSON(price));

try {
  JSON.rawJSON('{"city":"서울"}');
} catch (e) {
  console.log(e.name);
}`,
    tok: ['rawJSON', 'isRawJSON'],
    see: ['json-stringify', 'json-parse', 'bigint', 'number-max-safe', 'to-json'],
    kw: '로 제이슨 rawJSON isRawJSON raw JSON 큰 숫자 보내기 BigInt 보내기 정밀도 손실 끝자리 틀어짐 reviver context source 원문 글자 그대로 소수점 0 유지 반올림 없이',
    mdn: 'Web/JavaScript/Reference/Global_Objects/JSON/rawJSON',
  },
  {
    id: 'symbol-for', name: 'Symbol.for()', ko: '이름으로 같은 심볼 받기', cat: 'object', lv: 3, kind: 'method',
    easy: 'Symbol.for(이름) 은 이름이 같으면 언제 어디서 불러도 똑같은 심볼을 줘요. 파일이나 iframe 이 달라도 같은 심볼 키를 함께 써야 할 때 써요.',
    pro: "전역 심볼 등록소에서 그 이름의 심볼을 찾고, 없으면 새로 만들어 등록한 뒤 돌려줘요. 등록소는 iframe 처럼 다른 영역(realm)의 코드도 같이 써서, 그곳에서 같은 이름으로 받은 심볼과도 === 로 같아요. Symbol.keyFor(sym) 은 등록된 심볼이면 그 이름을, 아니면 undefined 를 줘요. 이름은 문자열로 바뀌어서 Symbol.for(1) 과 Symbol.for('1') 은 같아요. Symbol(이름) 으로 만든 심볼은 설명이 같아도 등록소와 상관없이 늘 새것이에요.",
    tips: ["이름이 겹치면 남의 코드와 같은 심볼을 쓰게 돼요. 'myapp.trip.id' 처럼 앞에 앱 이름을 붙여요.", 'Symbol.for 로 만든 심볼은 WeakMap 의 키나 WeakRef 로 쓸 수 없어요. 언제든 다시 찾을 수 있어서 치워질 일이 없기 때문이에요.', '설명(description)만으로는 등록된 심볼인지 알 수 없어요. Symbol.keyFor 로 물어요.'],
    sig: 'Symbol.for(key) · Symbol.keyFor(sym)', params: [['key', '등록소에서 찾을 이름. 문자열로 바뀌어요'], ['sym', '등록된 이름을 알아볼 심볼']], ret: 'for 는 심볼, keyFor 는 이름 문자열이나 undefined', mut: false,
    code: `const id = Symbol.for('trip.id');
console.log(id === Symbol.for('trip.id'), id === Symbol('trip.id'));
console.log(Symbol.for(1) === Symbol.for('1'));

console.log(Symbol.keyFor(id));
console.log(Symbol.keyFor(Symbol('trip.id')));
console.log(Symbol.keyFor(Symbol.iterator));

const trip = { city: '부산', [id]: 101 };
console.log(trip[Symbol.for('trip.id')]);

try {
  new WeakMap().set(id, '부산 여행');
} catch (e) {
  console.log(e.name);
}`,
    tok: ['keyFor'],
    see: ['symbol', 'well-known-symbols', 'weak-map', 'object-get-own-property-names', 'symbol-iterator'],
    kw: '심볼 포 keyFor 전역 심볼 등록소 global symbol registry 같은 심볼 공유 심볼 심볼 재사용 심볼 이름 찾기 심볼 비교 iframe 심볼',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Symbol/for',
  },
  {
    id: 'well-known-symbols', name: '잘 알려진 심볼', ko: '언어 동작 바꾸는 심볼', cat: 'object', lv: 3, kind: 'idea',
    easy: 'Symbol.iterator 처럼 자바스크립트가 미리 정해 둔 심볼이에요. 이 심볼을 키로 메서드를 달면 for...of, instanceof, 글자로 바꾸기 같은 기본 동작이 내 객체에서 달라져요.',
    pro: '모두 Symbol 의 속성이고, 언어가 정해진 때에 그 키를 찾아 써요. iterator 와 asyncIterator 는 반복할 때, toPrimitive 는 원시값으로 바꿀 때 쓰여요. hasInstance 는 instanceof 의 답을, toStringTag 는 [object 이름] 의 이름을 정해요. isConcatSpreadable 은 concat 이 펼칠지를, species 는 map 같은 메서드가 만들 객체의 생성자를 정해요. match, matchAll, replace, search, split 은 같은 이름의 문자열 메서드가 불러요. dispose 와 asyncDispose 는 using 과 await using 이 불러요. 사파리는 27.3(2026년 12월)부터예요.',
    tips: ["Symbol.for('Symbol.iterator') 는 Symbol.iterator 가 아니에요. 잘 알려진 심볼은 등록소에 없어서 Symbol 의 속성으로만 꺼내요.", '[object Map] 같은 글자로 값의 종류를 가리는 것은 완전하지 않아요. toStringTag 는 누구나 바꿔 달 수 있어요.', '내 클래스에 달 일이 많은 것은 iterator 와 toPrimitive 예요. 나머지는 라이브러리를 만들 때 주로 봐요.'],
    code: `class Forecast {
  constructor(sky) {
    this.sky = sky;
  }
  get [Symbol.toStringTag]() {
    return 'Forecast';
  }
  static [Symbol.hasInstance](value) {
    return typeof value?.sky === 'string';
  }
}

const today = new Forecast('맑음');
console.log(String(today));
console.log(today instanceof Forecast, { sky: '비' } instanceof Forecast);
console.log([] instanceof Forecast);

const more = { length: 2, 0: '강릉', 1: '전주' };
console.log(['서울'].concat(more).length);
more[Symbol.isConcatSpreadable] = true;
console.log(['서울'].concat(more));

console.log(Symbol.iterator === Symbol.for('Symbol.iterator'));`,
    tok: ['toStringTag', 'hasInstance', 'isConcatSpreadable', 'species', 'unscopables', 'asyncIterator'],
    see: ['symbol', 'symbol-iterator', 'to-primitive', 'op-instanceof', 'symbol-for', 'using', 'symbol-has-instance'],
    kw: '웰노운 심볼 well-known symbols toStringTag hasInstance isConcatSpreadable species unscopables asyncIterator dispose object Object 이름 바꾸기 instanceof 바꾸기 동작 바꾸기 메타 프로그래밍 훅',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Symbol#잘_알려진_심볼',
  },
  {
    id: 'to-primitive', name: 'Symbol.toPrimitive · valueOf()', ko: '원시값으로 바뀌는 방법', cat: 'object', lv: 3, kind: 'idea',
    easy: '객체를 숫자나 글자가 필요한 자리에 쓰면 자바스크립트가 먼저 원시값으로 바꿔요. 이때 객체의 valueOf, toString, [Symbol.toPrimitive] 메서드가 무슨 값이 될지 정해요.',
    pro: "바꿀 때는 무엇이 필요한지 힌트가 붙어요. 단항 + 와 빼기, 곱하기, 크고 작음 비교는 number 예요. 템플릿 리터럴과 String(), 속성 키는 string, 더하기와 == 는 default 예요. [Symbol.toPrimitive](hint) 가 있으면 그것만 부르고, 객체를 돌려주면 TypeError 예요. 없으면 힌트가 string 일 때는 toString 부터, 아니면 valueOf 부터 불러서 처음 나온 원시값을 써요. 평범한 객체의 valueOf 는 자기 자신을 줘서 '[object Object]' 가 돼요. Date 는 default 도 string 처럼 다뤄요.",
    tips: ['valueOf 만 적으면 템플릿 리터럴에는 [object Object] 가 나와요. 두 경우를 다 정하려면 [Symbol.toPrimitive] 를 써요.', '날짜끼리 빼면 밀리초 차이가 나오지만, 더하면 날짜 글자가 이어 붙어요. 차이는 늘 빼기로 구해요.', 'JSON.stringify 는 객체를 적을 때 [Symbol.toPrimitive] 를 부르지 않아요. JSON 에 적힐 모습은 toJSON 으로 정해요.'],
    code: `const temp = {
  celsius: 18,
  [Symbol.toPrimitive](hint) {
    console.log('힌트:', hint);
    return hint === 'string' ? \`\${this.celsius}도\` : this.celsius;
  },
};

console.log(+temp);
console.log(\`오늘 \${temp}\`);
console.log(temp + 2);
console.log(temp > 10);

const plain = { valueOf: () => 42 };
console.log(plain * 2, \`\${plain}\`);

const start = new Date(2026, 6, 1);
console.log(typeof (start - 0), typeof (start + 0));`,
    tok: ['toPrimitive', 'valueOf'],
    see: ['well-known-symbols', 'type-conversion', 'op-string-concat', 'op-equality', 'to-json', 'date-diff'],
    kw: '투 프리미티브 밸류오브 toString 형 변환 형변환 암묵적 변환 힌트 hint 객체 더하기 객체 비교 객체를 숫자로 객체를 문자열로 object Object 날짜 더하기 날짜 빼기 원시값',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Symbol/toPrimitive',
  },
  // ─── Map · Set ───
  {
    id: 'map-vs-object', name: 'Map 과 객체', ko: '어느 쪽에 담을지 고르기', cat: 'coll', lv: 2, kind: 'idea',
    easy: '이름으로 값을 찾는 일은 객체도 Map 도 할 수 있어요. 칸 이름이 정해진 자료는 객체가 편하고, 키가 계속 늘고 줄거나 글자가 아닌 키가 필요하면 Map 이 알맞아요.',
    pro: "객체의 키는 문자열과 심볼뿐이에요. 숫자 1 은 '1' 이 되고, 객체를 키로 넣으면 '[object Object]' 가 돼요. Map 은 어떤 값이든 키로 쓰고, 넣은 차례대로 돌고, size 로 개수를 바로 알아요. 객체는 Object.prototype 을 물려받아서, 키가 toString 이나 __proto__ 이면 엉뚱하게 움직일 수 있어요. Map 에는 넣은 키만 있어요. 자주 넣고 빼는 일은 Map 이 대개 빨라요. 객체는 JSON 으로 바로 바뀌고, 점 표기와 구조 분해로 읽기 편해요.",
    tips: ["사용자가 적은 글자를 객체의 키로 쓰면 '__proto__' 가 들어왔을 때 엉뚱한 일이 나요. Map 이나 Object.create(null) 에 담아요.", 'Map 을 JSON 으로 보낼 때는 Object.fromEntries(map) 으로 바꿔요. 되돌릴 때는 new Map(Object.entries(obj)) 인데, 숫자 키는 글자가 돼 있어요.', '키가 객체이고, 그 객체가 사라질 때 값도 함께 치워져야 하면 WeakMap 을 써요.'],
    code: `const obj = {};
obj[1] = '하나';
obj['1'] = '글자 하나';
console.log(Object.keys(obj), obj[1]);

const map = new Map([[1, '하나'], ['1', '글자 하나']]);
console.log(map.size, map.get(1), map.get('1'));

const seoul = { city: '서울' };
const memo = { [seoul]: '우산' };
console.log(Object.keys(memo), new Map([[seoul, '우산']]).get(seoul));

const words = {};
words['__proto__'] = 3;
console.log(Object.keys(words), words['toString'] !== undefined);
const safe = new Map([['__proto__', 3]]);
console.log(safe.get('__proto__'), safe.get('toString'));`,
    see: ['map', 'object-literal', 'object-entries', 'object-from-entries', 'property-order', 'weak-map', 'make-hash-table'],
    kw: '맵 객체 차이 map vs object 언제 맵 해시맵 딕셔너리 사전 연관 배열 숫자 키 객체 키 프로토타입 오염 __proto__ 성능 비교 어느 것을 쓸까',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Map#객체_vs_맵',
  },
  {
    id: 'map-get-or-insert', name: 'map.getOrInsert()', ko: '없으면 넣고 꺼내기', cat: 'coll', lv: 3, kind: 'method', since: 2026, html: '',
    easy: 'Map 에 그 키가 있으면 든 값을 꺼내고, 없으면 준 값을 넣은 뒤 그 값을 돌려줘요. 있는지 묻고, 넣고, 다시 꺼내던 여러 줄이 한 줄로 줄어요.',
    pro: '키가 이미 있으면 그 값이 undefined 여도 그대로 두고 돌려줘요. 키는 Map 의 get, set 과 같은 방식으로 견줘요. getOrInsertComputed(key, fn) 은 키가 없을 때만 fn(key) 를 부르고, 나온 값을 넣어 돌려줘요. 새 배열이나 무거운 계산은 이쪽이 알맞아요. WeakMap 에도 같은 두 메서드가 있어요. 크롬 145, 파이어폭스 144, 사파리 26.2 부터 돼요.',
    tips: ['getOrInsert(key, []) 는 키가 있어도 빈 배열을 먼저 만들어요. 새로 만드는 값은 getOrInsertComputed(key, () => []) 로 넘겨요.', '옛 브라우저까지 받으려면 if (!map.has(key)) map.set(key, value) 를 한 뒤 map.get(key) 를 써요.', '객체마다 한 번만 계산해 두는 캐시는 WeakMap 의 getOrInsertComputed 한 줄이면 돼요.'],
    sig: 'map.getOrInsert(key, value) · map.getOrInsertComputed(key, fn)', params: [['key', '찾을 키'], ['value', '키가 없을 때 넣을 값'], ['fn(key)', '키가 없을 때만 불려서 넣을 값을 돌려주는 함수']], ret: '그 키의 값. 있던 값이거나 새로 넣은 값', mut: true,
    code: `const visits = new Map();
const bySky = new Map();

if (typeof visits.getOrInsertComputed !== 'function') {
  console.log('이 브라우저는 아직 getOrInsert 를 지원하지 않아요.');
} else {
  for (const city of ['서울', '부산', '서울']) {
    visits.set(city, visits.getOrInsert(city, 0) + 1);
  }
  console.log(visits);

  const days = [['맑음', '서울'], ['비', '부산'], ['맑음', '제주']];
  for (const [sky, city] of days) {
    bySky.getOrInsertComputed(sky, () => []).push(city);
  }
  console.log(bySky);
  console.log(visits.getOrInsert('서울', 100), visits.size);
}`,
    tok: ['getOrInsert', 'getOrInsertComputed'],
    see: ['map', 'map-vs-object', 'map-group-by', 'weak-map', 'op-nullish', 'object-group-by', 'map-get-or-insert-computed'],
    kw: '겟 오어 인서트 getOrInsertComputed upsert 업서트 없으면 넣기 기본값 넣기 개수 세기 카운트 횟수 세기 묶기 캐시 has get set 줄이기 emplace',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Map/getOrInsert',
  },
  {
    id: 'iterator-zip', name: 'Iterator.zip()', ko: '나란히 짝지어 돌기', cat: 'coll', lv: 3, since: 2026, kind: 'method', html: '',
    easy: '여러 배열에서 같은 차례의 값을 하나씩 꺼내 [첫째, 둘째] 짝으로 묶어 줘요. 도시 목록과 기온 목록처럼 나란히 놓인 자료를 함께 돌 때 써요.',
    pro: "Iterator.zip([a, b]) 는 [a 의 값, b 의 값] 짝을 차례로 내주는 이터레이터를 돌려줘요. 기본은 가장 짧은 쪽이 끝나면 멈춰요. { mode: 'longest' } 는 가장 긴 쪽까지 돌고, 빈 자리는 undefined 나 padding 에 준 값으로 채워요. { mode: 'strict' } 는 길이가 다르면 TypeError 예요. Iterator.zipKeyed({ city: a, temp: b }) 는 짝을 { city, temp } 객체로 내줘요. 크롬 153, 파이어폭스 148 부터 되고, 사파리는 27.3(2026년 12월)부터 돼요.",
    tips: ["문자열을 바로 넣으면 TypeError 예요. 글자끼리 짝지으려면 [...'서울'] 처럼 배열로 바꿔 넣어요.", '돌려받은 이터레이터는 한 번 돌면 끝이에요. 여러 번 쓰려면 toArray() 로 배열에 담아 둬요.', '사파리까지 받으려면 cities.map((city, i) => [city, temps[i]]) 처럼 번호로 짝지어요.'],
    sig: 'Iterator.zip(iterables, options) · Iterator.zipKeyed(obj, options)', params: [['iterables', '짝지을 배열이나 이터레이터들을 담은 배열'], ['obj', '{ 이름: 배열 } 꼴의 객체'], ['options', "{ mode: 'shortest' · 'longest' · 'strict', padding: 채울 값들 }. 안 줘도 돼요"]], ret: '짝을 하나씩 내주는 이터레이터', mut: false,
    code: `if (typeof globalThis.Iterator?.zip !== 'function') {
  console.log('이 브라우저는 아직 Iterator.zip 을 지원하지 않아요.');
} else {
  const cities = ['서울', '부산', '제주'];
  const temps = [18, 21];

  for (const [city, temp] of Iterator.zip([cities, temps])) {
    console.log(\`\${city} \${temp}도\`);
  }

  const all = Iterator.zip([cities, temps], { mode: 'longest' });
  console.log(all.toArray());

  const rows = Iterator.zipKeyed({ city: cities, temp: [18, 21, 23] });
  console.log(rows.toArray());

  try {
    Iterator.zip([cities, temps], { mode: 'strict' }).toArray();
  } catch (e) {
    console.log(e.name);
  }
}`,
    tok: ['zip', 'zipKeyed'],
    see: ['iterator-helpers', 'iterator', 'array-map', 'for-of', 'object-from-entries', 'destructuring-array', 'iterator-zip-keyed'],
    kw: '집 지퍼 zip zipKeyed 짝짓기 두 배열 함께 돌기 배열 두 개 동시에 나란히 병렬 반복 joint iteration 엮기 합치기 길이 다른 배열 shortest longest strict padding',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Iterator/zip',
  },
  {
    id: 'generator-object', name: 'gen.next() · gen.return() · gen.throw()', ko: '제너레이터 객체 다루기', cat: 'coll', lv: 3, kind: 'method',
    easy: '제너레이터 함수를 부르면 나오는 객체를 밖에서 다뤄요. next(값) 으로 안에 값을 넣으며 다음 값을 받고, return() 으로 일찍 끝내고, throw() 로 안에 오류를 던져요.',
    pro: 'next(v) 로 넣은 v 는 멈춰 있던 yield 식의 값이 돼요. 그래서 첫 next 에 넣은 값은 받을 yield 가 없어 버려져요. return(v) 는 멈춘 자리에서 return v 한 것처럼 끝내되 finally 를 먼저 돌려요. throw(e) 는 멈춘 자리에서 e 를 던져서, 안의 try...catch 로 잡을 수 있어요. 끝난 뒤 next() 는 늘 { value: undefined, done: true } 예요. [Symbol.iterator]() 가 자기 자신을 줘서 for...of 로 돌 수 있어요. Iterator.prototype 을 물려받아 map, take 같은 도우미도 써요.',
    tips: ['for...of 를 break 로 빠져나오면 return() 이 저절로 불려 finally 가 돌아요. next() 로 직접 돌다 그만두면 return() 을 불러요.', '안에서 잡지 않은 throw(e) 는 부른 곳으로 그대로 나오고, 그 제너레이터는 끝나요.', '시작하기 전에 return() 을 부르면 본문을 한 줄도 돌지 않아서 finally 도 돌지 않아요.'],
    sig: 'gen.next(value) · gen.return(value) · gen.throw(error)', params: [['value', '멈춘 yield 에 넣을 값, 또는 끝내며 돌려줄 값'], ['error', '멈춘 자리에서 던질 오류']], ret: '{ value, done } 객체', mut: true,
    code: `function* trip() {
  try {
    const city = yield '어디로 갈까요?';
    const days = yield \`\${city}에 며칠 있나요?\`;
    yield \`\${city} \${days}일 여행\`;
  } catch (e) {
    yield \`계획이 바뀌었어요: \${e.message}\`;
  } finally {
    console.log('계획표를 닫아요');
  }
}

const plan = trip();
console.log(plan.next('버려져요').value);
console.log(plan.next('제주').value);
console.log(plan.next(3).value);
console.log(plan.return('그만').value);
console.log(plan.next());

const other = trip();
other.next();
console.log(other.throw(new Error('비가 와요')).value);
console.log(plan[Symbol.iterator]() === plan);`,
    tok: ['next'],
    see: ['generator', 'iterator', 'yield-star', 'iterator-helpers', 'for-of', 'async-generator'],
    kw: '제너레이터 객체 generator object next 값 넘기기 값 주고받기 return throw 일찍 끝내기 양방향 코루틴 coroutine yield 값 받기 finally 정리 이터레이터 닫기',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Generator',
  },
  {
    id: 'disposable-stack', name: 'DisposableStack', ko: '정리할 일 모아 두기', cat: 'coll', lv: 3, since: 2026, kind: 'class',
    easy: '다 쓰면 닫아야 하는 것과 정리할 일을 쌓아 두었다가, dispose() 한 번에 넣은 반대 차례로 모두 정리해요. using 과 함께 쓰면 블록이 끝날 때 저절로 정리돼요.',
    pro: 'use(값) 은 [Symbol.dispose] 메서드가 있는 값을 쌓아요. 그 메서드가 없는 값은 adopt(값, fn) 으로, 할 일만 있으면 defer(fn) 으로 쌓아요. dispose() 뒤에 더 쌓으려 하면 ReferenceError 예요. 정리하다 여러 번 오류가 나면 SuppressedError 로 묶어 던져요. move() 는 쌓은 일을 새 스택으로 넘기고, 원래 스택은 정리한 것으로 표시해요. 스택에도 [Symbol.dispose] 가 있어서 using stack = new DisposableStack() 으로 써요. 크롬 134, 파이어폭스 141 부터 되고, 사파리는 27.3(2026년 12월)부터 돼요.',
    tips: ['using 없이 쓸 때는 try { … } finally { stack.dispose(); } 로 감싸요. 중간에 오류가 나도 꼭 정리돼요.', '여러 개를 여는 함수는 using 스택에 하나씩 쌓고, 다 열었으면 stack.move() 를 돌려줘요. 중간에 실패하면 그때까지 연 것이 닫혀요.', '닫을 때 기다려야 하면 AsyncDisposableStack 과 await using 을 써요.'],
    sig: 'new DisposableStack() · stack.use(value) · stack.adopt(value, fn) · stack.defer(fn) · stack.dispose()', params: [['value', '정리할 값. use 에 넣는 값은 [Symbol.dispose] 메서드가 있어야 해요'], ['fn', '정리할 때 불릴 함수. adopt 에서는 value 를 받아요']], ret: 'use 와 adopt 는 넣은 value 를 그대로 돌려줘요',
    code: `function open(name) {
  console.log(\`\${name} 열기\`);
  return { name, [Symbol.dispose]: () => console.log(\`\${name} 닫기\`) };
}

if (typeof DisposableStack !== 'function') {
  console.log('이 브라우저는 아직 DisposableStack 을 지원하지 않아요.');
} else {
  const stack = new DisposableStack();
  try {
    const diary = stack.use(open('여행 기록'));
    stack.adopt('빌린 지도', (map) => console.log(\`\${map} 돌려주기\`));
    stack.defer(() => console.log('불 끄기'));
    console.log(\`\${diary.name} 쓰는 중\`, stack.disposed);
  } finally {
    stack.dispose();
  }
  console.log('정리 끝', stack.disposed);
}`,
    tok: ['DisposableStack', 'AsyncDisposableStack', 'SuppressedError', 'adopt', 'defer'],
    see: ['using', 'try-catch', 'well-known-symbols', 'aggregate-error', 'generator-object'],
    kw: '디스포저블 스택 AsyncDisposableStack SuppressedError 자원 정리 리소스 해제 한꺼번에 닫기 뒷정리 닫기 모음 defer adopt move 명시적 자원 관리 explicit resource management try finally 파일 닫기 연결 끊기',
    mdn: 'Web/JavaScript/Reference/Global_Objects/DisposableStack',
  },
] satisfies JsEntry[]

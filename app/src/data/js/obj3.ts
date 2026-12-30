// 객체 셋째 묶음: 객체의 상태와 숨은 키, 프록시 트랩, 잘 알려진 심볼, 새 이터레이터, 바이트 다루기, 오류의 종류
import type { JsEntry } from '../../types'

export default [
  {
    id: 'object-get-own-property-symbols', name: 'Object.getOwnPropertySymbols()', ko: '심볼 키만 모으기', cat: 'object', lv: 3, kind: 'method',
    easy: '객체에 붙은 심볼 키만 모아 배열로 돌려줘요. Object.keys 나 for...in 에는 나오지 않는 키를 찾을 때 써요.',
    pro: '물려받은 키는 빼고 그 객체가 직접 가진 심볼 키만 줘요. 열거되지 않는 심볼도 들어 있고, 차례는 넣은 차례예요. 심볼 키가 없으면 빈 배열이에요. Object.keys, JSON.stringify, for...in 은 심볼 키를 건너뛰지만 Object.assign 과 전개(...)는 열거되는 심볼 키도 복사해요. 문자열 키까지 함께 보려면 Reflect.ownKeys 를 써요.',
    tips: [
      '심볼 키는 비밀이 아니에요. 이 메서드로 누구나 찾을 수 있으니, 숨기려면 클래스의 #비공개 필드를 써요.',
      '이름이 같은 심볼도 서로 달라요. 원하는 심볼은 description 으로 찾기보다 처음 만든 변수로 견줘요.',
      '심볼 키에 담은 값은 JSON 으로 바꾸면 사라져요. 저장할 값은 문자열 키에 담아요.',
    ],
    sig: 'Object.getOwnPropertySymbols(obj)', params: [['obj', '심볼 키를 찾을 객체']], ret: '심볼이 든 새 배열', mut: false,
    code: `const memo = Symbol('memo');
const trip = { city: '제주', [memo]: '창가 자리' };

console.log(Object.getOwnPropertySymbols(trip));
console.log(Object.keys(trip), JSON.stringify(trip));

const [first] = Object.getOwnPropertySymbols(trip);
console.log(first === memo, trip[first]);

const copy = { ...trip };
console.log(copy[memo]);`,
    tok: ['getOwnPropertySymbols'],
    see: ['reflect-own-keys', 'symbol', 'symbol-description', 'object-get-own-property-names', 'object-keys', 'private-fields'],
    kw: '심볼 키 찾기 숨은 키 심볼 목록 겟 오운 프로퍼티 심볼스 안 보이는 속성 symbol keys 객체 심볼 속성',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Object/getOwnPropertySymbols',
  },
  {
    id: 'object-get-own-property-descriptors', name: 'Object.getOwnPropertyDescriptors()', ko: '모든 속성의 설정 보기', cat: 'object', lv: 3, kind: 'method',
    easy: '객체가 가진 모든 속성의 설정을 한 번에 꺼내요. 값이 아니라 게터 자체와 읽기 전용 여부까지 담겨서, 객체를 있는 그대로 복사할 때 써요.',
    pro: '키마다 { value, writable, enumerable, configurable } 이나 { get, set, enumerable, configurable } 이 든 객체를 돌려줘요. 열거되지 않는 키와 심볼 키도 들어 있고, 물려받은 속성은 빠져요. 전개(...)와 Object.assign 은 게터를 불러 그때의 값만 옮기지만, 이 결과를 Object.create 나 Object.defineProperties 에 넘기면 게터가 게터로 옮겨져요.',
    tips: [
      '프로토타입까지 맞추려면 Object.create 의 첫째 인수에 Object.getPrototypeOf(obj) 를, 둘째에 이 결과를 넣어요.',
      '이렇게 복사해도 한 겹만 복사돼요. 안에 든 객체와 배열은 원본과 함께 써요.',
      '클래스의 #비공개 필드는 설명자에 나오지 않아서 복사되지 않아요.',
    ],
    sig: 'Object.getOwnPropertyDescriptors(obj)', params: [['obj', '설정을 볼 객체']], ret: '키마다 속성 설명자가 든 새 객체', mut: false,
    code: `const trip = {
  days: 2,
  get nights() {
    return this.days - 1;
  },
};

function copyAll(obj) {
  const settings = Object.getOwnPropertyDescriptors(obj);
  return Object.defineProperties({}, settings);
}

const spread = { ...trip, days: 5 };
const exact = copyAll(trip);
exact.days = 5;

console.log({ spread: spread.nights, exact: exact.nights });

for (const key of ['days', 'nights']) {
  const setting = Object.getOwnPropertyDescriptors(trip)[key];
  console.log(key, Object.keys(setting));
}`,
    tok: ['getOwnPropertyDescriptors', 'defineProperties'],
    see: ['object-get-own-property-descriptor', 'object-define-properties', 'object-copy', 'getter-setter', 'object-create', 'object-assign'],
    kw: '속성 설명자 모두 디스크립터 descriptors 게터 복사 세터 복사 객체 그대로 복사 완전 복사 읽기 전용 확인',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Object/getOwnPropertyDescriptors',
  },
  {
    id: 'object-is-extensible', name: 'Object.isExtensible() · isSealed()', ko: '잠긴 정도 알아보기', cat: 'object', lv: 3, kind: 'method',
    easy: 'isExtensible 은 객체에 새 속성을 더할 수 있는지, isSealed 는 더하기와 지우기가 모두 막혔는지 알려 줘요. 객체를 바꾸기 전에 먼저 물어볼 때 써요.',
    pro: '보통 객체는 isExtensible 이 true 예요. Object.preventExtensions, seal, freeze 가운데 하나라도 거치면 false 가 되고, 다시 열 수는 없어요. isSealed 는 더하기가 막히고 자기 속성이 모두 configurable: false 일 때 true 예요. 그래서 더하기만 막은 빈 객체도 지울 것이 없어 true 예요. 객체가 아닌 값을 넣으면 isExtensible 은 false, isSealed 는 true 예요.',
    tips: [
      'isSealed 가 true 여도 값은 바꿀 수 있어요. 값까지 막혔는지는 Object.isFrozen 으로 물어요.',
      '새 속성을 더했는데 조용히 사라진다면 isExtensible 부터 확인해요. 엄격 모드가 아니면 오류가 나지 않아요.',
      '잠긴 객체에 속성을 더해야 하면 { ...obj } 로 복사본을 만들어요. 복사본은 열려 있어서 마음껏 더할 수 있어요.',
    ],
    sig: 'Object.isExtensible(obj) · Object.isSealed(obj)', params: [['obj', '알아볼 객체']], ret: '불리언', mut: false,
    code: `function check(obj) {
  return {
    extensible: Object.isExtensible(obj),
    sealed: Object.isSealed(obj),
  };
}

const trip = Object.preventExtensions({ city: '제주' });
console.log(check(trip));
console.log(check({ city: '서울' }));
console.log(check(Object.seal({ city: '부산' })));

const copy = { ...trip, days: 3 };
console.log(check(copy), copy);

console.log(check(Object.preventExtensions({})));`,
    tok: ['isExtensible', 'isSealed'],
    see: ['object-seal', 'object-is-frozen', 'object-freeze', 'object-copy', 'strict-mode', 'object-get-own-property-descriptor'],
    kw: '확장 가능 이즈 익스텐서블 이즈 실드 봉인 확인 속성 추가 되는지 잠긴 객체 확인 preventExtensions 속성이 안 들어감',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Object/isExtensible',
  },
  {
    id: 'object-set-prototype-of', name: 'Object.setPrototypeOf()', ko: '물려받을 객체 바꾸기', cat: 'object', lv: 3, kind: 'method',
    easy: '이미 만든 객체가 물려받을 객체를 바꿔요. 자기에게 없는 속성을 읽으면 새로 정한 객체에서 찾아요. 느려질 수 있어서 꼭 필요할 때만 써요.',
    pro: '첫째 인수의 프로토타입을 둘째 인수로 바꾸고 첫째 인수를 돌려줘요. 둘째는 객체나 null 이어야 하고, 아니면 TypeError 예요. 서로를 물려받아 고리가 되거나, 더하기를 막은 객체의 프로토타입을 다른 것으로 바꿔도 TypeError 예요. 엔진은 프로토타입이 바뀌지 않는다고 보고 속도를 높여서, 바꾸면 그 객체를 쓰는 코드가 느려질 수 있어요.',
    tips: [
      '새로 만들 때라면 Object.create(proto) 나 { __proto__: proto } 를 써요. 만든 뒤에 바꾸는 것보다 빨라요.',
      '메서드를 물려주려는 것이면 class 와 extends 가 먼저예요. 읽는 사람도 알아보기 쉬워요.',
      '실패를 오류 대신 false 로 받고 싶으면 Reflect.setPrototypeOf 를 써요.',
    ],
    sig: 'Object.setPrototypeOf(obj, proto)', params: [['obj', '바꿀 객체'], ['proto', '물려받을 객체나 null']], ret: '넣은 객체(obj) 그대로', mut: true,
    code: `const basic = { unit: '도', days: 1 };
const trip = { city: '강릉', days: 3 };

function inherit() {
  const before = trip.unit;
  Object.setPrototypeOf(trip, basic);
  return { before, after: trip.unit };
}
console.log(inherit());
console.log(trip.days, Object.keys(trip));
console.log(Object.getPrototypeOf(trip) === basic);

// 처음부터 정하면 나중에 바꿀 일이 없어요
const next = { __proto__: basic, city: '전주' };
console.log(next.unit);

try {
  Object.setPrototypeOf(basic, trip);
} catch (e) {
  console.log(e.name);
}`,
    tok: ['setPrototypeOf'],
    see: ['prototype', 'object-create', 'get-prototype-of', 'extends', 'reflect', 'object-seal'],
    kw: '셋 프로토타입 오브 프로토타입 바꾸기 상속 바꾸기 __proto__ 물려받기 부모 객체 프로토타입 체인 cyclic __proto__ value',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Object/setPrototypeOf',
  },
  {
    id: 'object-to-string', name: 'obj.toString() · valueOf()', ko: '객체를 글자나 수로', cat: 'object', lv: 2, kind: 'method',
    easy: '객체를 글자로 바꿔야 할 때 toString 이, 수로 바꿔야 할 때 valueOf 가 불려요. 따로 정하지 않은 객체는 [object Object] 라는 글자가 돼요.',
    pro: '모든 보통 객체가 Object.prototype 에서 물려받아요. 기본 toString 은 [object 이름] 을, 기본 valueOf 는 객체 자신을 돌려줘요. 템플릿 리터럴과 String() 은 toString 을 먼저 부르고, 빼기나 크기 비교는 valueOf 를 먼저 불러요. 앞의 것이 객체를 돌려주면 남은 하나를 불러요. + 는 valueOf 를 먼저 보지만 Date 는 글자가 먼저예요. [Symbol.toPrimitive] 가 있으면 그것만 불러요.',
    tips: [
      '화면에 [object Object] 가 보이면 객체를 통째로 이은 거예요. 속성을 골라 잇거나 JSON.stringify 를 써요.',
      '배열의 toString 은 쉼표로 이은 글자예요. 그래서 배열을 글자에 이으면 서울,부산 처럼 나와요.',
      'Object.create(null) 로 만든 객체에는 toString 이 없어서, 글자에 이으면 TypeError 가 나요.',
    ],
    sig: 'obj.toString() · obj.valueOf()', ret: 'toString 은 문자열, valueOf 는 원시값이나 객체 자신', mut: false,
    code: `const trip = { city: '제주', days: 3 };
console.log(trip.toString());
console.log(trip.valueOf() === trip);

const temp = {
  value: 18,
  toString() {
    return \`\${this.value}도\`;
  },
  valueOf() {
    return this.value;
  },
};
console.log(\`오늘은 \${temp}\`);
console.log(temp - 3, temp > 15);
console.log('오늘은 ' + temp);

console.log(['서울', '부산'].toString());`,
    tok: ['toString', 'valueOf'],
    see: ['to-primitive', 'symbol-to-string-tag', 'why-object-object', 'json-stringify', 'template-literal'],
    kw: '투스트링 밸류오브 object Object 객체 문자열로 객체 출력 객체 더하기 형 변환 [object Object] 나와요',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Object/toString',
  },
  {
    id: 'reflect-own-keys', name: 'Reflect.ownKeys()', ko: '숨은 것까지 모든 키', cat: 'object', lv: 3, kind: 'method',
    easy: '객체가 직접 가진 키를 하나도 빼지 않고 배열로 줘요. Object.keys 에 나오지 않는 숨은 키와 심볼 키까지 들어 있어요.',
    pro: 'Object.getOwnPropertyNames 와 Object.getOwnPropertySymbols 의 결과를 이은 것과 같아요. 차례는 0, 1 같은 정수 키가 작은 수부터, 그다음 문자열 키가 넣은 차례로, 마지막에 심볼 키예요. 물려받은 키는 빠져요. 객체가 아닌 값을 넣으면 TypeError 예요. Proxy 를 넣으면 ownKeys 트랩이 불려요.',
    tips: [
      '화면에 보여 줄 목록이면 Object.keys 로 충분해요. 이것은 복사나 검사처럼 하나도 빠지면 안 될 때 써요.',
      '배열을 넣으면 length 도 나와요. 열거되지 않는 자기 키이기 때문이에요.',
      '열거되는 것만 남기려면 propertyIsEnumerable 로 한 번 더 걸러요.',
    ],
    sig: 'Reflect.ownKeys(target)', params: [['target', '키를 볼 객체']], ret: '문자열과 심볼이 든 새 배열', mut: false,
    code: `const id = Symbol('id');
const trip = { city: '부산', [id]: 7, 1: '첫날' };
Object.defineProperty(trip, 'memo', { value: '비밀' });

console.log(Reflect.ownKeys(trip));
console.log(Object.keys(trip));
console.log(Object.getOwnPropertyNames(trip));

console.log(Reflect.ownKeys(['우산', '지도']));

try {
  Reflect.ownKeys('서울');
} catch (e) {
  console.log(e.name);
}`,
    tok: ['ownKeys'],
    see: ['reflect', 'object-keys', 'object-get-own-property-names', 'object-get-own-property-symbols', 'property-order', 'property-enumerable'],
    kw: '리플렉트 오운키즈 모든 키 숨은 속성 키 전부 심볼 포함 열거 안 되는 키 own keys 속성 이름 모두',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Reflect/ownKeys',
  },
  {
    id: 'reflect-construct', name: 'Reflect.apply() · construct()', ko: '함수 부르기와 new', cat: 'object', lv: 3, kind: 'method',
    easy: 'Reflect.apply 는 this 와 인수 배열을 정해 함수를 부르고, Reflect.construct 는 인수 배열로 new 를 해요. 주로 Proxy 로 함수나 클래스를 감쌀 때 써요.',
    pro: 'Reflect.apply(fn, thisArg, args) 는 fn.apply 와 같은 일을 하지만, 함수가 apply 를 따로 정해 두었어도 흔들리지 않아요. Reflect.construct(Trip, args) 는 new Trip(...args) 와 같아요. 셋째 인수에 다른 클래스를 주면 Trip 의 생성자로 만들되 프로토타입은 그 클래스 것을 써요. 이때 안에서 본 new.target 도 그 클래스예요. new 로 부를 수 없는 함수를 넣으면 TypeError 예요.',
    tips: [
      '평소에는 fn(...args) 와 new Trip(...args) 가 짧고 읽기 쉬워요.',
      'Proxy 의 apply 와 construct 트랩이 받는 인수를 그대로 넘기면 원래 동작이 이어져요.',
      '인수는 꼭 배열이나 배열 비슷한 객체로 넘겨요. 하나여도 [값] 으로 감싸요.',
    ],
    sig: 'Reflect.apply(fn, thisArg, args) · Reflect.construct(C, args, newTarget)', params: [['fn, C', '부를 함수나 클래스'], ['thisArg', '함수 안의 this 가 될 값'], ['args', '인수를 담은 배열'], ['newTarget', '프로토타입을 빌려 올 클래스. 안 주면 C']], ret: '함수가 돌려준 값, 또는 새로 만든 객체', mut: false,
    code: `const temps = [18, 24, 9];
console.log(Reflect.apply(Math.max, null, temps));

const start = Reflect.construct(Date, [2026, 11, 24]);
console.log(start.getDate(), start instanceof Date);

class Trip {
  constructor(city) {
    this.city = city;
  }
}

const Counted = new Proxy(Trip, {
  construct(target, args, newTarget) {
    console.log('새 여행:', args[0]);
    return Reflect.construct(target, args, newTarget);
  },
});
console.log(new Counted('전주').city);`,
    tok: ['apply', 'construct'],
    see: ['reflect', 'proxy', 'call-apply', 'new', 'op-spread', 'new-target'],
    kw: '리플렉트 어플라이 컨스트럭트 함수 호출 생성자 호출 new 대신 인수 배열로 부르기 프록시 클래스 감싸기',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Reflect/construct',
  },
  {
    id: 'proxy-get', name: 'Proxy 의 get: 없는 속성 알려 주기', ko: '읽을 때 끼어들기', cat: 'object', lv: 3, kind: 'method',
    easy: '프록시에 get 함수를 적어 두면 속성을 읽을 때마다 그 함수가 대신 불려요. 이름을 잘못 적어 없는 속성을 읽으면 바로 알려 주게 만들 수 있어요.',
    pro: 'get(target, key, receiver) 가 돌려준 값이 읽은 결과가 돼요. key 는 문자열이나 심볼이고, trip.city 와 trip[key] 모두 여기를 지나요. 있는지는 key in target 으로 물어야 물려받은 메서드가 오류로 바뀌지 않아요. 원본에서 쓰기 금지이면서 설정 금지인 속성은 원래 값과 다르게 돌려주면 TypeError 예요. 메서드 부르기도 먼저 get 으로 함수를 읽는 일이에요.',
    tips: [
      '심볼 키는 그냥 넘겨요. 글자로 바꾸거나 for...of 로 돌 때 자바스크립트가 스스로 심볼 키를 읽어요.',
      'await 는 then 을, JSON.stringify 는 toJSON 을 읽어 봐요. 오류를 던지는 프록시라면 이 둘은 그냥 넘겨요.',
      '원래 값은 Reflect.get(target, key, receiver) 로 읽어요. 게터 안의 this 가 프록시로 맞춰져요.',
    ],
    sig: 'get(target, key, receiver)', params: [['target', '감싼 원래 객체'], ['key', '읽는 속성의 이름이나 심볼'], ['receiver', '게터의 this 가 될 값. 보통 프록시 자신']], ret: '읽은 결과로 쓸 값', mut: false,
    code: `function strict(obj) {
  return new Proxy(obj, {
    get(target, key, receiver) {
      if (typeof key === 'string' && !(key in target)) {
        throw new ReferenceError(\`\${key} 속성이 없어요\`);
      }
      return Reflect.get(target, key, receiver);
    },
  });
}

function read(obj, key) {
  try {
    return obj[key];
  } catch (e) {
    return e.message;
  }
}

const trip = { city: '제주' };
console.log(read(trip, 'ctiy'));
console.log([read(strict(trip), 'ctiy')]);
console.log(read(strict(trip), 'city'));
console.log(strict(trip).toString());`,
    tok: ['Proxy', 'Reflect'],
    see: ['proxy', 'proxy-set', 'reflect', 'op-in', 'getter-setter', 'proxy-revocable'],
    kw: '프록시 겟 트랩 get trap 오타 잡기 없는 속성 undefined 대신 오류 기본값 속성 읽기 가로채기',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Proxy/Proxy/get',
  },
  {
    id: 'proxy-set', name: 'Proxy 의 set: 값 검사하기', ko: '넣을 때 검사하기', cat: 'object', lv: 3, kind: 'method',
    easy: '프록시에 set 함수를 적어 두면 속성에 값을 넣을 때마다 그 함수가 불려요. 잘못된 값이면 막고, 맞는 값만 원래 객체에 넣을 수 있어요.',
    pro: 'set(target, key, value, receiver) 는 넣었으면 true, 막았으면 false 를 돌려줘요. false 이거나 아무것도 돌려주지 않으면 엄격 모드(모듈과 클래스 안)에서는 TypeError 가 나고, 아니면 조용히 무시돼요. 넣는 일은 Reflect.set 에 맡기면 성공했는지도 함께 돌려줘요. Object.defineProperty 와 delete 는 여기를 지나지 않아서 defineProperty 와 deleteProperty 트랩으로 따로 막아요.',
    tips: [
      '왜 막혔는지 알려 주려면 false 보다 직접 쓴 메시지로 RangeError 나 TypeError 를 던지는 편이 나아요.',
      '안에 든 객체의 속성을 바꾸는 일은 지나가지 않아요. 안쪽 객체도 프록시로 감싸야 해요.',
      '배열을 감싸면 push 한 번에 set 이 두 번 불려요. 새 칸과 length 를 차례로 넣기 때문이에요.',
    ],
    sig: 'set(target, key, value, receiver)', params: [['target', '감싼 원래 객체'], ['key', '넣는 속성의 이름이나 심볼'], ['value', '넣는 값'], ['receiver', '값을 받을 객체. 보통 프록시 자신']], ret: '넣었으면 true, 막았으면 false', mut: true,
    code: `const weather = { city: '강릉', temp: 18 };

const checked = new Proxy(weather, {
  set(target, key, value, receiver) {
    if (key === 'temp' && !Number.isFinite(value)) {
      throw new TypeError(\`기온이 숫자가 아니에요: \${value}\`);
    }
    return Reflect.set(target, key, value, receiver);
  },
});

function put(temp) {
  try {
    checked.temp = temp;
    return \`넣었어요: \${weather.temp}\`;
  } catch (e) {
    return e.message;
  }
}

console.log(['따뜻함', 21].map(put));
console.log(weather);`,
    tok: ['Proxy', 'Reflect'],
    see: ['proxy', 'proxy-get', 'reflect', 'getter-setter', 'strict-mode', 'object-freeze'],
    kw: '프록시 셋 트랩 set trap 값 검사 유효성 검사 잘못된 값 막기 대입 가로채기 바뀐 것 알아채기 trap returned falsish',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Proxy/Proxy/set',
  },
  {
    id: 'proxy-revocable', name: 'Proxy.revocable()', ko: '끊을 수 있는 프록시', cat: 'object', lv: 3, kind: 'method',
    easy: '나중에 끊을 수 있는 프록시를 만들어요. revoke() 를 부르고 나면 그 프록시로는 읽지도 쓰지도 못해요. 객체를 잠깐만 빌려줄 때 써요.',
    pro: '{ proxy, revoke } 를 돌려줘요. revoke() 뒤에는 속성 읽기, 넣기, in, delete, Object.keys 처럼 트랩을 거치는 모든 일이 TypeError 예요. typeof 만은 원본의 종류를 그대로 알려 줘요. 원래 객체는 멀쩡하고, 끊은 프록시를 다시 이을 수는 없어요. revoke 를 여러 번 불러도 괜찮아요. 처리기에 적을 것이 없으면 빈 객체 {} 를 넣어요.',
    tips: [
      '원래 객체를 함께 넘기면 끊어도 소용없어요. 빌려줄 때는 프록시만 넘겨요.',
      '프록시에서 꺼낸 안쪽 객체는 끊은 뒤에도 쓸 수 있어요. 안쪽도 막으려면 get 에서 감싸 줘요.',
      '끊겼는지 묻는 메서드는 없어요. 쓰는 쪽은 try...catch 로 TypeError 를 받아야 해요.',
    ],
    sig: 'Proxy.revocable(target, handler)', params: [['target', '감쌀 객체나 함수'], ['handler', '트랩을 적은 객체']], ret: '{ proxy, revoke } 객체', mut: false,
    code: `const ticket = { city: '부산', seat: '3A' };
const lend = (obj) => Proxy.revocable(obj, {});
const { proxy, revoke } = lend(ticket);

function seat() {
  try {
    return proxy.seat;
  } catch (e) {
    return e.name;
  }
}

const before = seat();
revoke();
const after = seat();

console.log({ before, after });
console.log(ticket.seat, typeof proxy);`,
    tok: ['revocable', 'revoke'],
    see: ['proxy', 'proxy-get', 'proxy-set', 'try-catch', 'weak-ref', 'destructuring-object'],
    kw: '프록시 리보커블 리보크 revoke 권한 거두기 접근 끊기 잠깐 빌려주기 revoked proxy 끊긴 프록시',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Proxy/revocable',
  },
  {
    id: 'symbol-description', name: 'symbol.description · Symbol.keyFor()', ko: '심볼의 설명 읽기', cat: 'object', lv: 3, kind: 'prop',
    easy: '심볼을 만들 때 적은 설명을 글자로 읽어요. 심볼은 글자에 바로 이을 수 없어서, 이름을 화면이나 기록에 남길 때 써요.',
    pro: 'Symbol(설명) 에 적은 문자열이고, 읽기만 돼요. 설명 없이 만들면 undefined, 빈 문자열을 주면 빈 문자열이에요. String(심볼) 은 Symbol(memo) 처럼 앞뒤 글자까지 붙지만 이것은 memo 만 줘요. Symbol.keyFor(심볼) 은 Symbol.for 로 등록한 심볼에만 이름을 주고, 나머지는 undefined 예요. Symbol.iterator 같은 내장 심볼의 설명은 Symbol.iterator 라는 글자예요.',
    tips: [
      '설명이 같아도 같은 심볼은 아니에요. 같은지는 === 로 견줘요.',
      '템플릿 리터럴에 심볼을 바로 넣으면 TypeError 가 나요. description 이나 String() 으로 바꿔 넣어요.',
      '심볼로 상태를 나타낼 때 설명을 적어 두면 콘솔에서 알아보기 쉬워요.',
    ],
    sig: 'symbol.description · Symbol.keyFor(symbol)', ret: '설명 문자열. 없으면 undefined',
    code: `const memo = Symbol('memo');
console.log(memo.description);
console.log(String(memo));
console.log(Symbol().description);

const shared = Symbol.for('trip.id');
console.log(shared.description, Symbol.keyFor(shared));
console.log(Symbol.keyFor(memo));

try {
  console.log(\`이름: \${memo}\`);
} catch (e) {
  console.log(e.name);
}`,
    tok: ['description', 'keyFor'],
    see: ['symbol', 'symbol-for', 'object-get-own-property-symbols', 'msg-symbol-string'],
    kw: '심볼 설명 디스크립션 심볼 이름 심볼 글자로 심볼 출력 keyFor Cannot convert a Symbol value to a string',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Symbol/description',
  },
  {
    id: 'symbol-async-iterator', name: 'Symbol.asyncIterator', ko: '기다리며 돌게 하기', cat: 'object', lv: 3, kind: 'prop',
    easy: '객체에 이 이름의 메서드를 적으면 for await...of 로 돌 수 있어요. 조금씩 늦게 도착하는 값을 온 차례대로 하나씩 꺼내게 해요.',
    pro: '메서드는 next() 가 있는 객체를 돌려줘야 하고, next() 는 { value, done } 으로 끝나는 프로미스를 줘요. async *[Symbol.asyncIterator]() 로 적으면 비동기 제너레이터가 이 일을 대신해요. for await 는 이 메서드를 먼저 찾고, 없으면 Symbol.iterator 를 써서 프로미스가 든 배열도 돌아요. 보통 for...of 와 전개(...)는 이것을 보지 않아서 TypeError 예요.',
    tips: [
      '한꺼번에 배열로 모으려면 await Array.fromAsync(obj) 를 써요.',
      '도중에 break 하면 return() 이 불려요. 제너레이터의 finally 에 정리할 일을 적어 두면 그때 돌아요.',
      '읽기 스트림에도 이 메서드가 있지만 사파리는 27(2026년)부터예요. 그 전에는 getReader() 로 읽어요.',
    ],
    code: `const wait = (ms) => new Promise((done) => setTimeout(done, ms));

const forecast = {
  days: ['맑음', '흐림', '비'],
  async *[Symbol.asyncIterator]() {
    for (const sky of this.days) {
      await wait(300);
      yield sky;
    }
  },
};

const ways = (obj) => ({
  'for await': Symbol.asyncIterator in obj,
  'for...of': Symbol.iterator in obj,
});
console.log(ways(forecast));

async function main() {
  for await (const sky of forecast) console.log(sky);
}
main();`,
    tok: ['asyncIterator'],
    see: ['async-iteration', 'async-generator', 'symbol-iterator', 'array-from-async', 'readable-stream'],
    kw: '심볼 에이싱크 이터레이터 비동기 반복 for await of 객체 비동기로 돌기 async iterable is not async iterable',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Symbol/asyncIterator',
  },
  {
    id: 'symbol-has-instance', name: 'Symbol.hasInstance', ko: 'instanceof 뜻 정하기', cat: 'object', lv: 3, kind: 'prop',
    easy: '값 instanceof 클래스 를 물을 때 불리는 메서드의 이름이에요. 클래스에 직접 적으면, 무엇을 그 클래스의 것으로 볼지 마음대로 정할 수 있어요.',
    pro: 'instanceof 는 오른쪽 값에 [Symbol.hasInstance] 메서드가 있으면 왼쪽 값을 넘겨 부르고, 결과를 불리언으로 바꿔요. 클래스에는 static 으로 적어요. 모든 함수는 Function.prototype 에서 기본 메서드를 물려받고, 그것이 프로토타입 줄을 살펴요. 보통 객체에 적으면 클래스가 아니어도 instanceof 오른쪽에 올 수 있어요. 기본 메서드는 읽기 전용이라, 만든 뒤에 대입해서는 바꿀 수 없어요.',
    tips: [
      '뜻을 바꾸면 읽는 사람이 헷갈려요. 보통은 isTrip(값) 같은 함수를 따로 만드는 편이 나아요.',
      'true 가 나와도 그 클래스의 메서드가 생기지는 않아요. 꼴만 확인하는 것이에요.',
      'static 을 빼먹으면 클래스가 아니라 만든 객체에 붙어서 불리지 않아요.',
    ],
    code: `class Trip {
  static [Symbol.hasInstance](value) {
    return typeof value?.city === 'string';
  }
}

const plan = { city: '전주' };
const bag = { items: ['우산'] };
console.log(plan instanceof Trip);
console.log(bag instanceof Trip, null instanceof Trip);

const Warm = {
  [Symbol.hasInstance]: (temp) => temp >= 20,
};
console.log(24 instanceof Warm, 9 instanceof Warm);`,
    tok: ['hasInstance', 'instanceof'],
    see: ['op-instanceof', 'well-known-symbols', 'static', 'prototype', 'op-private-in', 'is-prototype-of'],
    kw: '심볼 해즈인스턴스 인스턴스오브 바꾸기 instanceof 커스텀 덕 타이핑 duck typing 타입 검사 정하기',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Symbol/hasInstance',
  },
  {
    id: 'symbol-to-string-tag', name: 'Symbol.toStringTag', ko: '[object 이름] 정하기', cat: 'object', lv: 3, kind: 'prop',
    easy: '객체를 글자로 바꿨을 때 나오는 [object Object] 에서 뒤쪽 이름을 정해요. 직접 만든 클래스가 콘솔이나 기록에서 무엇인지 알아보기 쉬워져요.',
    pro: '기본 toString 이 이 속성을 읽어, 문자열이면 [object 이름] 에 넣고 문자열이 아니면 무시해요. Map, Promise, URL 같은 내장 객체는 이 값을 이미 갖고 있어요. 배열, 함수, 오류, Date 는 이 속성이 없어도 [object Array] 처럼 따로 정해진 이름이 나와요. 클래스에는 get [Symbol.toStringTag]() 로 적어 프로토타입에 두면 객체마다 붙지 않아요.',
    tips: [
      '종류를 물을 때 이 이름을 믿지 말아요. 누구나 바꿀 수 있어서 instanceof 나 Array.isArray 가 나아요.',
      '클래스 이름은 저절로 들어가지 않아요. Trip 클래스로 만들어도 [object Object] 예요.',
      '글자 전체를 마음대로 정하려면 toString() 을 직접 적어요.',
    ],
    code: `class Trip {
  get [Symbol.toStringTag]() {
    return 'Trip';
  }
}

console.log(String(new Trip()));
console.log(String({ city: '서울' }));

const nameOf = (value) => Object.prototype.toString.call(value);
console.log(nameOf(new Map()), nameOf([]), nameOf(null));
console.log(new Map()[Symbol.toStringTag]);`,
    tok: ['toStringTag'],
    see: ['object-to-string', 'well-known-symbols', 'to-primitive', 'typeof', 'class-getter', 'op-instanceof'],
    kw: '심볼 투스트링태그 객체 이름 바꾸기 object Object 바꾸기 클래스 이름 출력 타입 이름 알아내기 Object.prototype.toString.call',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Symbol/toStringTag',
  },
  {
    id: 'map-get-or-insert-computed', name: 'map.getOrInsertComputed()', ko: '없으면 계산해 넣기', cat: 'coll', lv: 3, kind: 'method', since: 2026,
    easy: '키가 있으면 그 값을 주고, 없으면 함수를 불러 나온 값을 넣고 돌려줘요. 한 번 구한 값을 기억해 두고 다시 쓸 때 코드가 짧아져요.',
    pro: '함수는 키가 없을 때만 불리고, 그 키를 인수로 받아요. getOrInsert 는 키가 있어도 넣을 값을 먼저 만들지만, 이것은 필요할 때만 만들어서 계산이 무겁거나 새 배열이 필요할 때 알맞아요. 값이 undefined 여도 키가 있으면 있는 것으로 봐요. 함수가 오류를 던지면 아무것도 넣지 않아요. WeakMap 에도 같은 메서드가 있고, 세 브라우저가 모두 된 것은 2026년 2월이에요.',
    tips: [
      '비동기 함수를 넘기면 프로미스가 저장돼요. 같은 요청을 두 번 보내지 않게 막는 데 좋지만, 실패한 것은 delete 로 지워요.',
      '예전 브라우저도 챙기려면 map.has(key) 로 먼저 묻고, 없으면 map.set(key, make(key)) 로 넣어요.',
      '전체를 한 번에 묶을 때는 Map.groupBy 가 짧아요. 이것은 값이 하나씩 올 때 알맞아요.',
    ],
    sig: 'map.getOrInsertComputed(key, fn)', params: [['key', '찾을 키'], ['fn', '키가 없을 때 부를 함수. 키를 받아 넣을 값을 돌려줘요']], ret: '있던 값, 또는 새로 넣은 값', mut: true,
    code: `function ask(city) {
  console.log(\`\${city} 날씨를 물어봐요\`);
  return city === '부산' ? '비' : '흐림';
}

const sky = new Map([['서울', '맑음']]);
sky.getOrInsertComputed('부산', ask);
console.log(sky);

// 이미 있는 키라서 함수를 부르지 않아요
console.log(sky.getOrInsertComputed('부산', ask));

const bags = new Map();
for (const [who, item] of [['봄', '우산'], ['가람', '지도'], ['봄', '모자']]) {
  bags.getOrInsertComputed(who, () => []).push(item);
}
console.log(bags);`,
    tok: ['getOrInsertComputed'],
    see: ['map-get-or-insert', 'map', 'map-group-by', 'weak-map', 'op-logical-assign'],
    kw: '맵 없으면 넣기 기본값 만들기 캐시 메모이제이션 memoize 한 번만 계산 묶기 upsert emplace 겟 오어 인서트 컴퓨티드',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Map/getOrInsertComputed',
  },
  {
    id: 'iterator-zip-keyed', name: 'Iterator.zipKeyed()', ko: '이름 붙여 짝짓기', cat: 'coll', lv: 3, kind: 'method', since: 2026,
    easy: '여러 목록을 나란히 돌면서 같은 차례의 값을 이름이 붙은 객체로 묶어 줘요. 도시 목록과 기온 목록을 { city, temp } 여러 개로 바꿀 때 써요.',
    pro: '객체의 키가 결과 객체의 키가 되고, 값은 저마다 돌 수 있는 것이어야 해요. Iterator.zip 은 배열로 묶지만 이것은 이름으로 꺼내요. 기본은 가장 짧은 것에 맞춰 멈춰요. mode 를 longest 로 주면 긴 것에 맞추고 빈 곳은 padding 의 값으로 채워요. strict 는 길이가 다르면 TypeError 예요. 크롬 153, 사파리 27.3, 파이어폭스 148 부터라 아직 없는 브라우저가 많아요.',
    tips: [
      '이터레이터를 돌려줘서 한 번만 돌 수 있어요. 여러 번 쓸 것이면 toArray() 로 배열에 담아요.',
      '없는 브라우저에서는 두 목록의 길이가 같으면 city.map((name, i) => ({ city: name, temp: temp[i] })) 로 같은 일을 해요.',
      '꺼낸 객체에는 프로토타입이 없어서 toString 같은 메서드가 없어요. 필요하면 { ...row } 로 복사해요.',
    ],
    sig: 'Iterator.zipKeyed(iterables, options)', params: [['iterables', '이름마다 돌 수 있는 것을 담은 객체'], ['options', '{ mode, padding }. mode 는 shortest, longest, strict']], ret: '객체를 하나씩 내주는 이터레이터', mut: false,
    html: '',
    code: `const ready = typeof globalThis.Iterator?.zipKeyed === 'function';
if (!ready) console.log('이 브라우저에는 아직 없어요');

const city = ['서울', '부산', '제주'];
const temp = [3, 9];

const rows = ready ? [...Iterator.zipKeyed({ city, temp })] : [];
console.log(rows);

if (ready) {
  const options = { mode: 'longest', padding: { temp: '모름' } };
  for (const row of Iterator.zipKeyed({ city, temp }, options)) {
    console.log(row.city, row.temp);
  }

  try {
    Iterator.zipKeyed({ city, temp }, { mode: 'strict' }).toArray();
  } catch (e) {
    console.log(e.name);
  }
}`,
    tok: ['zipKeyed'],
    see: ['iterator-zip', 'iterator-helpers', 'iterator-to-array', 'object-from-entries', 'object-group-by'],
    kw: '집 키드 두 배열 합치기 배열 객체로 묶기 나란히 돌기 짝짓기 zip 표 만들기 열을 행으로 이터레이터 zip keyed',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Iterator/zipKeyed',
  },
  {
    id: 'iterator-chunks', name: 'iter.chunks() · iter.windows()', ko: '몇 개씩 끊어 꺼내기', cat: 'coll', lv: 3, kind: 'method',
    easy: 'chunks 는 값을 몇 개씩 끊어 묶고, windows 는 한 칸씩 옮겨 가며 이웃한 값을 묶어요. 아직 크롬과 엣지에는 없어서 없을 때 쓸 코드가 함께 필요해요.',
    pro: '둘 다 배열을 하나씩 내주는 이터레이터를 돌려줘요. chunks 의 마지막 묶음은 모자라면 짧아요. windows 는 값이 크기보다 적으면 아무것도 내주지 않고, 둘째 인수에 allow-partial 을 주면 있는 만큼 한 번 내줘요. 크기는 1 이상의 정수여야 해요. 0 은 RangeError, 문자열이나 소수는 TypeError 예요. 파이어폭스 154, 사파리 27.3 부터 되고 크롬은 159 에도 없어요.',
    tips: [
      '배열에는 바로 없어요. values() 로 이터레이터를 꺼낸 뒤에 불러요.',
      '크롬까지 챙기려면 예시처럼 slice 로 자르는 함수를 만들어 둬요.',
      '이웃한 두 값의 차이나 며칠 동안의 평균처럼 겹치며 볼 때는 windows 가 맞아요.',
    ],
    sig: 'iter.chunks(size) · iter.windows(size, undersized)', params: [['size', '한 묶음의 개수'], ['undersized', '값이 모자랄 때 어떻게 할지. 기본은 only-full 이고, 있는 만큼 받으려면 allow-partial']], ret: '배열을 하나씩 내주는 이터레이터', mut: false,
    code: `function chunks(list, size) {
  const iter = list.values();
  if (iter.chunks) return [...iter.chunks(size)];
  const count = Math.ceil(list.length / size);
  return Array.from({ length: count }, (_, i) =>
    list.slice(i * size, (i + 1) * size));
}

function windows(list, size) {
  const iter = list.values();
  if (iter.windows) return [...iter.windows(size)];
  const count = Math.max(0, list.length - size + 1);
  return Array.from({ length: count }, (_, i) => list.slice(i, i + size));
}

const temps = [3, 5, 9, 8, 4];
console.log(chunks(temps, 2));
console.log(windows(temps, 2));

const gaps = windows(temps, 2).map(([a, b]) => b - a);
console.log(gaps);`,
    tok: ['chunks', 'windows'],
    see: ['make-chunk', 'make-sliding-window', 'iterator-helpers', 'iterator-take', 'array-slice', 'array-from'],
    kw: '청크 윈도 배열 나누기 몇 개씩 자르기 n개씩 묶기 슬라이딩 윈도 이웃한 값 이동 평균 chunk window 페이지 나누기',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Iterator/chunks',
  },
  {
    id: 'finalization-registry', name: 'FinalizationRegistry', ko: '치워진 뒤 알림 받기', cat: 'coll', lv: 3, kind: 'class', since: 2021,
    easy: '객체가 메모리에서 치워진 뒤에 함수를 불러 달라고 맡겨 둬요. 언제 불릴지, 불리기는 할지 정해져 있지 않아서 꼭 해야 할 일은 맡기면 안 돼요.',
    pro: 'register(target, held, token) 으로 맡겨요. target 이 치워지면 콜백이 held 값을 받아 불려요. target 자신은 이미 없어서 받지 못해요. held 에 target 을 그대로 넣으면 TypeError 예요. token 은 맡긴 것을 거둘 때 쓰는 객체이고, unregister(token) 은 거둔 것이 있으면 true 를 줘요. 페이지를 닫거나 registry 자체가 먼저 치워지면 콜백은 불리지 않아요.',
    tips: [
      '파일이나 연결을 닫는 일은 using 이나 try...finally 로 해요. 이것은 빠뜨렸을 때를 위한 덤이에요.',
      'held 값이나 콜백이 target 을 붙잡고 있으면 영영 치워지지 않아요. 이름이나 번호만 넘겨요.',
      '객체에 딸린 자료를 함께 치우는 것이 목적이면 WeakMap 으로 충분할 때가 많아요.',
    ],
    sig: 'new FinalizationRegistry(fn)', params: [['fn', '객체가 치워진 뒤 held 값을 받아 불리는 함수']], ret: 'register 와 unregister 가 있는 객체',
    code: `const registry = new FinalizationRegistry((name) => {
  console.log('치워졌어요:', name);
});

const photo = { city: '제주' };
registry.register(photo, '제주 사진', photo);

// 직접 정리했으면 맡긴 것을 거둬요
console.log(registry.unregister(photo));
console.log(registry.unregister(photo));

try {
  registry.register(photo, photo);
} catch (e) {
  console.log(e.name);
}`,
    tok: ['FinalizationRegistry', 'unregister'],
    see: ['weak-ref', 'weak-map', 'using', 'disposable-stack', 'try-catch'],
    kw: '파이널라이제이션 레지스트리 가비지 컬렉션 GC 메모리 정리 객체 사라질 때 소멸자 destructor 메모리 누수 unregister',
    mdn: 'Web/JavaScript/Reference/Global_Objects/FinalizationRegistry',
  },
  {
    id: 'typed-array-subarray', name: 'subarray() · set()', ko: '바이트 일부 보고 옮기기', cat: 'array', lv: 3, kind: 'method',
    easy: 'subarray 는 형식화 배열의 일부를 복사하지 않고 들여다보게 해요. set 은 다른 배열의 값을 원하는 자리에 한꺼번에 옮겨 넣어요.',
    pro: 'subarray(start, end) 는 같은 버퍼를 보는 새 배열이라, 한쪽을 고치면 다른 쪽도 바뀌어요. 음수는 뒤에서부터 세고 end 는 들어가지 않아요. 따로 떼어 내려면 복사하는 slice 를 써요. set(source, offset) 은 배열이나 형식화 배열을 받아요. 넣을 자리가 모자라면 RangeError 이고, 같은 버퍼끼리 겹쳐 옮겨도 값이 망가지지 않아요.',
    tips: [
      '나눠 받은 바이트를 이을 때는 전체 크기로 하나 만들고, set 으로 자리를 옮겨 가며 넣어요.',
      'subarray 의 buffer 는 전체 버퍼예요. 그대로 저장하면 다른 바이트까지 나가니 slice() 로 떼어 내요.',
      'set 은 돌려주는 값이 없어요. 이어서 부르지 말고 따로 한 줄로 적어요.',
    ],
    sig: 'ta.subarray(start, end) · ta.set(source, offset)', params: [['start, end', '들여다볼 자리. end 는 빼고 셔요'], ['source', '옮겨 넣을 배열'], ['offset', '넣기 시작할 자리. 안 주면 0']], ret: 'subarray 는 같은 버퍼를 보는 새 형식화 배열, set 은 없어요', mut: true,
    code: `const bytes = new Uint8Array(5);
const list = () => [...bytes];

bytes.set([7, 8], 1);
console.log(list());

const tail = bytes.subarray(2);
tail[0] = 99;
console.log(list(), tail.length);

const copy = bytes.slice(2);
copy[0] = 1;
console.log(bytes[2]);

try {
  bytes.set([1, 2, 3], 4);
} catch (e) {
  console.log(e.name);
}`,
    tok: ['subarray', 'set'],
    see: ['typed-array', 'array-buffer', 'array-slice', 'data-view', 'array-buffer-resize'],
    kw: '서브어레이 형식화 배열 자르기 바이트 복사 바이트 합치기 Uint8Array 이어 붙이기 버퍼 일부 뷰 concat',
    mdn: 'Web/JavaScript/Reference/Global_Objects/TypedArray/subarray',
  },
  {
    id: 'typed-array-kinds', name: 'Int8 부터 Float64 까지 · 넘치면 벌어지는 일', ko: '형식화 배열의 종류', cat: 'array', lv: 3, kind: 'idea',
    easy: '형식화 배열은 이름에 한 칸의 크기와 담을 수 있는 수가 적혀 있어요. 범위를 넘는 수를 넣으면 오류 없이 엉뚱한 수로 바뀌어요.',
    pro: 'Int 는 음수까지, Uint 는 0 부터 담고 뒤의 수는 비트 수예요. Int8 은 -128~127, Uint8 은 0~255, Int16 은 -32768~32767 이에요. 정수 배열은 소수점 아래를 버리고 넘친 만큼 한 바퀴 돌아요. Uint8Clamped 만은 0 이나 255 에서 멈추고 반올림해요. Float32 와 Float16 은 정밀도가 낮아 0.1 이 조금 달라져요. BigInt64 와 BigUint64 에는 1n 같은 BigInt 만 넣어요. Float16Array 는 2025년부터 모두 돼요.',
    tips: [
      '넣기 전에 범위를 모르면 Float64Array 를 써요. 자바스크립트의 숫자를 그대로 담아요.',
      '그림의 색은 Uint8ClampedArray 가 맞아요. 밝기를 더해도 255 를 넘어 어두워지지 않아요.',
      '한 칸의 바이트 수는 Int16Array.BYTES_PER_ELEMENT 처럼 물어봐요.',
    ],
    code: `const put = (Kind, list) => [...new Kind(list)];

console.log(put(Uint8Array, [255, 256, 300]));
console.log(put(Int8Array, [127, 128, -129]));
console.log(put(Uint8ClampedArray, [300, -5, 1.7]));
console.log(put(Uint8Array, [3.9, -1, NaN]));
console.log(put(Float32Array, [0.5, 0.1]));

for (const Kind of [Int8Array, Int16Array, Float32Array, BigInt64Array]) {
  console.log(Kind.name, Kind.BYTES_PER_ELEMENT);
}

try {
  put(BigInt64Array, [1]);
} catch (e) {
  console.log(e.name);
}`,
    tok: ['Int8Array', 'Int16Array', 'Uint16Array', 'Int32Array', 'Uint32Array', 'Float64Array', 'BigInt64Array', 'BigUint64Array'],
    see: ['typed-array', 'float16-array', 'array-buffer', 'data-view', 'bigint', 'bigint-as-int-n'],
    kw: '형식화 배열 종류 Int8Array Uint8Array Int32Array Float32Array 오버플로 넘침 범위 바이트 크기 정수 자료형 Uint8ClampedArray',
    mdn: 'Web/JavaScript/Reference/Global_Objects/TypedArray',
  },
  {
    id: 'uint8-to-hex', name: 'bytes.toHex() · Uint8Array.fromHex()', ko: '바이트를 16진수 글로', cat: 'array', lv: 3, kind: 'method', since: 2025,
    easy: 'toHex 는 바이트마다 16진수 두 글자로 적어 한 줄로 이어 주고, fromHex 는 그 글자를 다시 바이트로 바꿔요. 색 값이나 해시를 적을 때 써요.',
    pro: 'toHex 는 소문자로 적고 한 자리 수 앞에는 0 을 채워요. fromHex 는 대문자와 소문자를 모두 읽지만, 글자 수가 홀수이거나 빈칸, # 처럼 16진수가 아닌 글자가 있으면 SyntaxError 예요. bytes.setFromHex(글) 은 이미 있는 배열에 채우고 { read, written } 을 줘요. 배열보다 길면 들어가는 만큼만 읽어요. Uint8Array 에만 있고 다른 형식화 배열에는 없어요.',
    tips: [
      '#ff8800 같은 색은 slice(1) 로 # 을 떼고 넣어요. #f80 처럼 줄인 색은 먼저 여섯 자리로 늘려요.',
      '해시는 ArrayBuffer 로 나와요. new Uint8Array(해시).toHex() 로 적어요.',
      '글자 수를 줄이려면 Base64 가 나아요. 16진수는 바이트의 두 배, Base64 는 약 1.33배예요.',
    ],
    sig: 'bytes.toHex() · Uint8Array.fromHex(text)', params: [['text', '두 글자가 한 바이트인 16진수 문자열']], ret: 'toHex 는 문자열, fromHex 는 새 Uint8Array', mut: false,
    code: `const bytes = new Uint8Array([255, 136, 0]);
console.log(bytes.toHex());

const [red, green, blue] = Uint8Array.fromHex('3b82f6');
console.log(red, green, blue);

const box = new Uint8Array(2);
console.log(box.setFromHex('ff8800'), [...box]);

try {
  Uint8Array.fromHex('#ff8800');
} catch (e) {
  console.log(e.name);
}`,
    tok: ['toHex', 'fromHex', 'setFromHex'],
    see: ['uint8-base64', 'typed-array', 'to-string-radix', 'crypto-subtle', 'parse-int', 'string-pad-start'],
    kw: '16진수 헥스 hex 바이트를 문자열로 색상 코드 rgb 변환 해시 출력 투헥스 프롬헥스 hex to rgb 문자열을 바이트로',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Uint8Array/toHex',
  },
  {
    id: 'array-buffer-resize', name: 'resize() · transfer()', ko: '버퍼 크기 바꾸고 넘기기', cat: 'array', lv: 3, kind: 'method', since: 2024,
    easy: 'resize 는 ArrayBuffer 의 크기를 그 자리에서 늘리거나 줄여요. transfer 는 내용을 새 버퍼로 넘기고 원래 버퍼는 못 쓰게 비워요.',
    pro: '만들 때 maxByteLength 를 정한 버퍼만 resize 할 수 있어요. 안 정했으면 TypeError, 정한 크기를 넘으면 RangeError 예요. 늘어난 자리는 0 이에요. 길이를 정하지 않고 만든 형식화 배열은 길이가 함께 바뀌어요. transfer(크기) 뒤의 원래 버퍼는 detached 가 true, byteLength 가 0 이 돼요. transferToFixedLength 는 더는 크기를 못 바꾸는 버퍼로 넘겨요.',
    tips: [
      '얼마나 커질지 모르는 자료를 조금씩 받을 때 maxByteLength 를 넉넉히 잡고 resize 로 늘려요.',
      '넘긴 버퍼를 보던 형식화 배열은 오류 없이 길이가 0 이 돼요. 값이 undefined 로 나오면 넘겼는지 봐요.',
      '길이를 정해 만든 형식화 배열은 버퍼가 늘어도 그대로이고, 버퍼가 그보다 짧아지면 길이가 0 이 돼요.',
    ],
    sig: 'buffer.resize(newLength) · buffer.transfer(newLength)', params: [['newLength', '새 크기(바이트). transfer 는 안 주면 그대로']], ret: 'resize 는 없어요. transfer 는 새 ArrayBuffer', mut: true,
    code: `const buffer = new ArrayBuffer(3, { maxByteLength: 8 });
const bytes = new Uint8Array(buffer);
bytes.fill(7);

function grow(size) {
  const before = [...bytes];
  buffer.resize(size);
  return { before, after: [...bytes] };
}
console.log(grow(5));

const moved = buffer.transfer();
console.log(moved.byteLength, buffer.byteLength);
console.log(buffer.detached, bytes.length);

try {
  moved.resize(9);
} catch (e) {
  console.log(e.name);
}`,
    tok: ['resize', 'transfer', 'transferToFixedLength', 'maxByteLength', 'detached'],
    see: ['array-buffer', 'typed-array', 'typed-array-subarray', 'post-message', 'structured-clone', 'shared-array-buffer'],
    kw: '버퍼 크기 늘리기 어레이버퍼 리사이즈 트랜스퍼 resizable maxByteLength detached ArrayBuffer 소유권 넘기기 메모리 늘리기',
    mdn: 'Web/JavaScript/Reference/Global_Objects/ArrayBuffer/resize',
  },
  {
    id: 'data-view-get-set', name: 'view.getInt16() · setInt16()', ko: '2바이트 수 읽고 쓰기', cat: 'array', lv: 3, kind: 'method',
    easy: '버퍼의 원하는 자리에서 2바이트 정수를 읽거나 써요. 바이트를 어느 쪽부터 놓을지도 고를 수 있어서, 쓸 때와 읽을 때 똑같이 맞춰야 해요.',
    pro: '-32768 부터 32767 까지 담고, 넘으면 한 바퀴 돌아 엉뚱한 수가 돼요. 소수점 아래는 버려요. offset 은 칸 번호가 아니라 바이트로 세니 다음 수는 2 를 더한 자리예요. 마지막 인수를 안 주면 큰 자리 바이트가 앞(빅 엔디언), true 면 뒤예요. 1 은 앞 방식으로 00 01, 뒤 방식으로 01 00 이에요. setInt16 은 돌려주는 값이 없고, 두 바이트가 다 들어가지 않으면 RangeError 예요.',
    tips: [
      '기온 -3.5 같은 소수는 10 을 곱해 -35 로 적고, 읽은 뒤에 10 으로 나눠요.',
      '음수가 없으면 getUint16 과 setUint16 을 써요. 0 부터 65535 까지 담아요.',
      '읽은 값이 256 배쯤 크거나 뒤죽박죽이면 바이트 차례가 반대인지 먼저 봐요.',
    ],
    sig: 'view.getInt16(offset, littleEndian) · view.setInt16(offset, value, littleEndian)', params: [['offset', '몇째 바이트부터인지'], ['value', '적을 정수'], ['littleEndian', 'true 면 작은 자리 바이트가 앞. 안 주면 큰 자리가 앞']], ret: 'getInt16 은 숫자, setInt16 은 없어요', mut: true,
    code: `const view = new DataView(new ArrayBuffer(6));
const read = (offset) => ({
  big: view.getInt16(offset),
  little: view.getInt16(offset, true),
});

const temps = [1, -35, 40000];
temps.forEach((temp, i) => view.setInt16(i * 2, temp));

console.log(read(0));
console.log(read(2).big / 10);
console.log(read(4).big);
console.log(new Uint8Array(view.buffer, 0, 2));

try {
  view.setInt16(5, 1);
} catch (e) {
  console.log(e.name);
}`,
    tok: ['getInt16', 'setInt16', 'getUint16', 'setUint16'],
    see: ['data-view', 'array-buffer', 'typed-array-kinds', 'typed-array', 'bigint-as-int-n'],
    kw: '데이터뷰 겟인트 셋인트 2바이트 정수 엔디언 endian 바이트 순서 이진 파일 쓰기 바이너리 getUint16 16비트',
    mdn: 'Web/JavaScript/Reference/Global_Objects/DataView/getInt16',
  },
  {
    id: 'atomics-wait', name: 'Atomics.wait() · notify()', ko: '워커 재우고 깨우기', cat: 'array', lv: 3, kind: 'method', since: 2021,
    easy: 'wait 은 공유 메모리의 값이 바뀌었다는 신호가 올 때까지 워커를 재워요. 다른 쪽이 값을 바꾸고 notify 를 부르면 깨어나 다음 줄로 가요.',
    pro: 'wait(ta, index, value, timeout) 은 그 칸이 value 와 같을 때만 자요. 깨워지면 ok, 처음부터 값이 다르면 not-equal, 시간이 지나면 timed-out 을 줘요. SharedArrayBuffer 위의 Int32Array 나 BigInt64Array 여야 해요. 화면 쪽에서 부르면 TypeError 라서 value 에 프로미스를 담아 주는 waitAsync 를 써요(파이어폭스는 145 부터). notify(ta, index, count) 는 깨운 수를 돌려줘요.',
    tips: [
      '값을 먼저 Atomics.store 로 바꾸고 notify 를 불러요. 차례가 반대면 깨어난 쪽이 옛 값을 볼 수 있어요.',
      '깨어난 뒤 값을 다시 확인해요. 여럿이 함께 깨면 다른 워커가 먼저 바꿨을 수 있어요.',
      '자는 동안 그 워커는 메시지도 받지 못해요. 영영 자지 않게 시간을 정해 두면 안전해요.',
    ],
    sig: 'Atomics.wait(ta, index, value, timeout) · Atomics.notify(ta, index, count)', params: [['ta', '공유 메모리 위의 Int32Array 나 BigInt64Array'], ['index', '지켜볼 칸'], ['value', '이 값과 같을 때만 자요'], ['timeout', '기다릴 시간(밀리초). 안 주면 끝없이'], ['count', '깨울 워커 수. 안 주면 모두']], ret: 'wait 은 문자열, notify 는 깨운 수', mut: false,
    html: '',
    code: `const workerCode = \`onmessage = ({ data }) => {
  const box = new Int32Array(data);
  const result = Atomics.wait(box, 0, 0, 5000);
  postMessage([result, Atomics.load(box, 0)]);
}\`;

if (typeof SharedArrayBuffer === 'function') {
  const box = new Int32Array(new SharedArrayBuffer(4));
  const url = URL.createObjectURL(new Blob([workerCode]));
  const worker = new Worker(url);
  worker.onmessage = ({ data }) => {
    console.log('워커가 깨어났어요:', data);
    worker.terminate();
  };
  worker.postMessage(box.buffer);

  setTimeout(() => {
    Atomics.store(box, 0, 18);
    console.log('깨운 수:', Atomics.notify(box, 0));
  }, 1000);
} else {
  console.log('격리된 페이지에서만 공유 메모리를 쓸 수 있어요');
}`,
    tok: ['wait', 'notify', 'waitAsync'],
    see: ['atomics', 'shared-array-buffer', 'web-worker', 'post-message', 'typed-array'],
    kw: '아토믹스 웨이트 노티파이 스레드 재우기 깨우기 워커 기다리기 동기화 잠금 mutex 뮤텍스 waitAsync sleep',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Atomics/wait',
  },
  {
    id: 'dom-exception', name: 'DOMException', ko: '브라우저 기능의 오류', cat: 'error', lv: 3, kind: 'class',
    easy: '브라우저 기능이 실패했을 때 던지는 오류예요. 무엇이 잘못됐는지가 name 에 적혀 있어서, 그 이름을 보고 어떻게 할지 가려요.',
    pro: '요청을 취소하면 AbortError, 시간이 지나면 TimeoutError, 허락받지 못하면 NotAllowedError, 저장 공간이 차면 QuotaExceededError 예요. Error 를 물려받아 instanceof Error 도 true 예요. new DOMException(메시지, 이름) 으로 직접 만들 수 있고, 이름을 안 주면 Error 예요. code 는 옛 번호라 새로 생긴 이름에서는 0 이에요. 크롬 138, 사파리 27.3 부터는 QuotaExceededError 가 따로 클래스가 됐지만, name 은 그대로이고 DOMException 이기도 해요.',
    tips: [
      '취소는 실패가 아니에요. catch 에서 e.name 이 AbortError 면 오류 화면을 띄우지 말고 조용히 끝내요.',
      'message 는 브라우저마다 달라요. 가를 때는 꼭 name 을 써요.',
      '직접 만든 DOMException 은 크롬에서 stack 이 없어요. 내 코드의 오류는 Error 를 물려받아 만들어요.',
    ],
    sig: 'new DOMException(message, name)', params: [['message', '사람이 읽을 설명'], ['name', '오류의 종류. AbortError 같은 이름']], ret: 'name, message, code 가 있는 오류 객체',
    code: `function nameOf(job) {
  try {
    job();
  } catch (e) {
    return e.name;
  }
}

function errors() {
  return {
    복사: nameOf(() => structuredClone(() => {})),
    해독: nameOf(() => atob('제주')),
    취소: nameOf(() => AbortSignal.abort().throwIfAborted()),
  };
}
console.log(errors());

const stop = new DOMException('그만 받을게요', 'AbortError');
console.log(stop.name, stop.message, stop.code);
console.log(stop instanceof Error, stop instanceof DOMException);`,
    tok: ['DOMException'],
    see: ['error-types', 'error-object', 'abort-controller', 'try-catch', 'msg-abort', 'abort-signal-timeout'],
    kw: '돔 익셉션 AbortError NotAllowedError QuotaExceededError TimeoutError DataCloneError InvalidStateError 브라우저 오류 종류 취소 오류',
    mdn: 'Web/API/DOMException',
  },
  {
    id: 'suppressed-error', name: 'SuppressedError', ko: '정리하다 겹친 오류', cat: 'error', lv: 3, kind: 'class', since: 2026,
    easy: '오류가 나서 뒷정리를 하는데 거기서 또 오류가 났을 때, 둘을 함께 담은 오류예요. 나중 오류에 가려 처음 오류를 잃어버리지 않게 해 줘요.',
    pro: 'using 이나 DisposableStack 이 자원을 정리하다가 또 실패하면 던져요. error 에는 나중에 난 오류, suppressed 에는 그 때문에 가려질 뻔한 앞의 오류가 들어요. 셋 이상 겹치면 suppressed 안에 또 SuppressedError 가 들어 있어요. try...finally 의 finally 에서 난 오류는 묶이지 않고 앞의 오류를 덮어써요. 크롬 134, 파이어폭스 141, 사파리 27.3 부터 돼요.',
    tips: [
      '원인은 보통 suppressed 쪽이에요. 기록할 때 error 와 suppressed 를 모두 남겨요.',
      '여러 일이 저마다 실패한 것은 AggregateError 예요. 이것은 정리하다 겹친 둘을 담아요.',
      '원인이 된 오류를 이어 붙이려면 new Error(메시지, { cause }) 가 맞아요.',
    ],
    sig: 'new SuppressedError(error, suppressed, message)', params: [['error', '나중에 난 오류'], ['suppressed', '가려질 뻔한 앞의 오류'], ['message', '사람이 읽을 설명']], ret: 'error, suppressed 가 있는 오류 객체',
    code: `function travel() {
  const stack = new DisposableStack();
  stack.defer(() => {
    throw new Error('짐을 못 찾았어요');
  });
  stack.defer(() => {
    throw new Error('표를 못 돌려줬어요');
  });
  stack.dispose();
}

function report() {
  try {
    travel();
  } catch (e) {
    // 아직 없는 브라우저에서는 ReferenceError 가 나요
    if (!e.suppressed) return e.name;
    return { 앞: e.suppressed.message, 나중: e.error.message };
  }
}
console.log(report());`,
    tok: ['SuppressedError', 'suppressed'],
    see: ['using', 'disposable-stack', 'aggregate-error', 'error-cause', 'try-catch', 'error-types'],
    kw: '서프레스드 에러 겹친 오류 가려진 오류 정리 중 오류 using 오류 dispose 오류 finally 오류 덮어쓰기 자원 해제',
    mdn: 'Web/JavaScript/Reference/Global_Objects/SuppressedError',
  },
  {
    id: 'error-capture-stack-trace', name: 'Error.captureStackTrace()', ko: '스택에서 도우미 빼기', cat: 'error', lv: 3, kind: 'method', since: 2025,
    easy: '객체에 지금까지 거쳐 온 함수들의 기록(stack)을 붙여요. 오류를 만들어 주는 도우미 함수를 기록에서 빼서, 실제로 부른 자리가 맨 위에 보이게 해요.',
    pro: '첫째 인수로 넣은 객체에 stack 속성을 붙이고, 둘째 인수로 함수를 주면 그 함수와 그보다 안쪽은 빼고 적어요. 오류가 아닌 보통 객체에도 쓸 수 있어요. 크롬에서 시작한 기능이라 아직 정식 표준이 아니고, 글의 꼴은 브라우저마다 달라요. 사파리는 17.2, 파이어폭스는 138 부터 돼요. 몇 줄까지 적을지는 Error.stackTraceLimit 로 정하고, 파이어폭스는 153 부터 돼요.',
    tips: [
      'new Error() 만으로도 stack 은 붙어요. 도우미 함수를 숨길 것이 아니면 부를 필요가 없어요.',
      '예전 브라우저도 챙기려면 Error.captureStackTrace?.(error, fn) 처럼 ?. 을 붙여요.',
      'class 로 만든 오류는 생성자 안에서 불러도 되지만, 요즘은 extends Error 만으로 충분해요.',
    ],
    sig: 'Error.captureStackTrace(obj, fn)', params: [['obj', 'stack 을 붙일 객체'], ['fn', '이 함수부터 안쪽은 기록에서 빼요. 안 줘도 돼요']], ret: '없어요',
    code: `function makeError(message) {
  const error = new Error(message);
  Error.captureStackTrace?.(error, makeError);
  return error;
}

function checkTemp() {
  const error = makeError('기온이 없어요');
  return {
    makeError: error.stack.includes('makeError'),
    checkTemp: error.stack.includes('checkTemp'),
  };
}
console.log(checkTemp());

const memo = { city: '전주' };
Error.captureStackTrace?.(memo);
console.log(typeof memo.stack, Object.keys(memo));`,
    tok: ['captureStackTrace', 'stackTraceLimit'],
    see: ['error-stack', 'error-object', 'console-trace', 'error-cause', 'throw', 'error-types'],
    kw: '캡처 스택 트레이스 스택 추적 호출 기록 오류 위치 도우미 함수 숨기기 stack trace 커스텀 에러 stackTraceLimit',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Error/captureStackTrace',
  },
] satisfies JsEntry[]

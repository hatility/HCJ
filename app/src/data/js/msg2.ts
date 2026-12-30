// 오류 글 사전의 뒤쪽 묶음: 클래스와 잠근 객체, 주소와 언어 이름, 화면 요소, 서버와 모듈에서 나는 오류예요.
// 꼴은 msg.ts 와 같아요. says 는 [크롬 · 엣지, 사파리, 파이어폭스] 가 정말로 한 말을 그대로 옮긴 거예요
import type { JsEntry } from '../../types'

export default [
  {
    id: 'msg-bigint-json', name: 'Do not know how to serialize a BigInt', ko: '글로 못 바꾸는 BigInt', cat: 'msg', lv: 3, kind: 'msg',
    easy: 'JSON.stringify() 에 BigInt 가 든 객체를 넣었어요. JSON 에는 BigInt 를 적는 꼴이 따로 없어서 글로 바꾸지 못해요.',
    pro: 'serialize 는 값을 글로 늘어놓는 일이에요. 어느 속성이 문제인지는 글에 나오지 않으니, 숫자 뒤에 n 이 붙은 값을 찾아봐요. Number() 로 바꾸면 오류는 사라지지만 큰 수는 끝자리가 달라져요. String() 으로 바꾸면 끝자리까지 그대로 담겨요. 여러 군데 섞여 있으면 둘째 자리에 함수를 넣어요. 종류가 bigint 인 값만 글자로 바꿔 돌려주면 돼요.',
    tips: ['받는 쪽에서는 BigInt(ticket.id) 로 되돌려요. 글자로 온다는 것을 미리 정해 둬야 헷갈리지 않아요.', 'BigInt.prototype.toJSON 을 만들어 두는 방법도 있어요. 페이지 전체에 먹으니 라이브러리에서는 쓰지 않아요.'],
    bad: `const ticket = { city: '제주', id: 9007199254740993n };

const text = JSON.stringify(ticket);
console.log(text);`,
    code: `const ticket = { city: '제주', id: 9007199254740993n };

const text = JSON.stringify({ ...ticket, id: String(ticket.id) });
console.log(text);`,
    says: ['TypeError: Do not know how to serialize a BigInt', 'TypeError: JSON.stringify cannot serialize BigInt.', "TypeError: BigInt value can't be serialized in JSON"],
    err: "serialize (?:a )?BigInt|BigInt value can't be serialized",
    see: ['bigint', 'json-stringify', 'number-max-safe', 'to-json', 'json-raw-json', 'msg-bigint-mix'],
    kw: '빅인트 제이슨 직렬화 시리얼라이즈 안됨 스트링기파이 큰 수 긴 번호',
    mdn: 'Web/JavaScript/Reference/Errors/BigInt_not_serializable',
  },
  {
    id: 'msg-not-constructor', name: 'x is not a constructor', ko: 'new 를 잘못 붙임', cat: 'msg', lv: 2, kind: 'msg',
    easy: 'new 를 붙일 수 없는 것에 new 를 붙였어요. 화살표 함수가 대표적이에요. 이런 함수는 new 없이 그냥 불러요.',
    pro: 'is not 앞에 new 뒤에 적은 이름이 나와요. 화살표 함수와 async 함수, 객체에 짧게 적은 메서드는 부르기만 하는 함수라 새 객체의 틀이 되지 못해요. 정말 클래스인데도 나오면 잘못 가져와서 이름이 비어 있을 때가 많아요. 이때 사파리는 undefined is not a constructor 라고 해요. a constructor or null 로 끝나면 extends 뒤에 적은 것이 클래스가 아니에요.',
    tips: ['new 뒤의 이름을 console.log() 로 찍어 봐요. undefined 면 가져오는 줄부터, 함수면 만든 방법부터 봐요.', 'Math 와 JSON 은 함수를 모아 둔 객체예요. Symbol() 과 BigInt() 는 new 없이 불러요.'],
    bad: `const makeTrip = (city) => ({ city, days: 2 });

const trip = new makeTrip('제주');
console.log(trip.city);`,
    code: `const makeTrip = (city) => ({ city, days: 2 });

const trip = makeTrip('제주');
console.log(trip.city);`,
    says: ['TypeError: makeTrip is not a constructor', "TypeError: function is not a constructor (evaluating 'new makeTrip('제주')')", 'TypeError: makeTrip is not a constructor'],
    err: 'is not a constructor|class heritage .* is not an object or null',
    see: ['new', 'class', 'arrow-function', 'constructor', 'extends', 'msg-class-new'],
    kw: '뉴 생성자 컨스트럭터 화살표 함수 안됨 타입에러 인스턴스 만들기',
    mdn: 'Web/JavaScript/Reference/Errors/Not_a_constructor',
  },
  {
    id: 'msg-class-new', name: "Class constructor X cannot be invoked without 'new'", ko: 'new 를 빠뜨림', cat: 'msg', lv: 2, kind: 'msg',
    easy: '클래스를 보통 함수처럼 괄호만 붙여 불렀어요. 클래스는 앞에 new 를 붙여야 새 객체를 만들어 줘요.',
    pro: 'constructor 뒤의 이름이 new 없이 부른 클래스예요. 사파리도 이름을 알려 주지만 파이어폭스는 안 알려 줘서 오류가 난 줄을 봐야 해요. names.map(City) 처럼 클래스를 콜백 자리에 넘겨도 new 없이 불려서 같은 글이 나와요. 이때는 names.map((name) => new City(name)) 으로 적어요. function 으로 만든 옛 생성자는 이런 글을 내지 않아서 알아채기가 더 어려워요.',
    tips: ['Map, Set, Promise, URL 도 new 를 붙여 만들어요. 빠뜨리면 글만 조금 다르고 뜻은 같아요.', 'Date() 는 new 가 없어도 오류 없이 글자를 돌려줘요. 나중에 getMonth() 를 부를 때에야 멈춰요.'],
    bad: `class Trip {
  constructor(city) {
    this.city = city;
  }
}

const trip = Trip('제주');
console.log(trip.city);`,
    code: `class Trip {
  constructor(city) {
    this.city = city;
  }
}

const trip = new Trip('제주');
console.log(trip.city);`,
    says: ["TypeError: Class constructor Trip cannot be invoked without 'new'", 'TypeError: Cannot call a class constructor Trip without |new|', "TypeError: class constructors must be invoked with 'new'"],
    err: "cannot be invoked without 'new'|call a class constructor|class constructors must be invoked|requires 'new'|without new is (?:invalid|forbidden)|use the 'new' operator|^TypeError: 'new' is required",
    see: ['class', 'new', 'constructor', 'new-target', 'msg-not-constructor', 'msg-super-first'],
    kw: '클래스 뉴 생성자 new 빼먹음 빠뜨림 컨스트럭터 인보크 안됨',
    mdn: 'Web/JavaScript/Reference/Errors/Class_ctor_no_new',
  },
  {
    id: 'msg-super-first', name: "Must call super constructor in derived class before accessing 'this' or returning from derived constructor", ko: 'super() 를 빠뜨림', cat: 'msg', lv: 2, kind: 'msg',
    easy: 'extends 로 이어받은 클래스의 constructor 에서 super() 를 부르지 않았어요. 부모가 먼저 객체를 만들어야 this 를 쓸 수 있어요.',
    pro: 'derived class 는 extends 로 이어받은 클래스를 말해요. 이 안의 this 는 super() 가 끝난 뒤에야 생겨요. 그래서 super() 를 적었어도 this 보다 아래에 있으면 같은 글이 나와요. this 를 한 번도 안 쓰고 constructor 를 비워 둬도 나요. 글 뒤쪽의 returning from 이 바로 그 경우예요. super() 를 constructor 의 첫 줄에 두면 둘 다 막아요.',
    tips: ['따로 넣을 것이 없으면 constructor 를 통째로 지워요. 그러면 super() 를 저절로 불러 줘요.', '부모가 받는 값은 super(city) 처럼 넘겨요. 빠뜨리면 오류 없이 undefined 가 담겨요.', "두 번 부르면 'Super constructor may only be called once' 라고 나와요."],
    bad: `class Trip {
  constructor(city) {
    this.city = city;
  }
}

class SeaTrip extends Trip {
  constructor(city) {
    this.beach = true;
  }
}

const trip = new SeaTrip('제주');
console.log(trip.city, trip.beach);`,
    code: `class Trip {
  constructor(city) {
    this.city = city;
  }
}

class SeaTrip extends Trip {
  constructor(city) {
    super(city);
    this.beach = true;
  }
}

const trip = new SeaTrip('제주');
console.log(trip.city, trip.beach);`,
    says: ["ReferenceError: Must call super constructor in derived class before accessing 'this' or returning from derived constructor", "ReferenceError: 'super()' must be called in derived constructor before accessing |this| or returning non-object.", "ReferenceError: must call super constructor before using 'this' in derived class constructor"],
    err: "must call super constructor|'super\\(\\)' must be called|super constructor may only be called once|'super\\(\\)' can't be called more than once|super\\(\\) called twice",
    see: ['super', 'extends', 'constructor', 'class', 'this', 'msg-class-new'],
    kw: '슈퍼 상속 부모 생성자 익스텐즈 이어받기 빠뜨림 this 안됨 파생 클래스',
    mdn: 'Web/JavaScript/Reference/Errors/Super_not_called',
  },
  {
    id: 'msg-private-field', name: "Private field '#x' must be declared in an enclosing class", ko: '# 값을 밖에서 꺼냄', cat: 'msg', lv: 3, kind: 'msg',
    easy: '이름 앞에 # 이 붙은 비공개 필드를 클래스 밖에서 꺼내려 했어요. 이런 값은 그 클래스의 중괄호 안에서만 쓸 수 있어요.',
    pro: 'enclosing class 는 그 코드를 둘러싼 클래스예요. 파일을 읽는 동안 걸리는 오류라서 그 파일은 첫 줄부터 하나도 돌지 않아요. 클래스 안인데도 이 글이 나오면 맨 위에 #money; 를 적지 않은 거예요. constructor 에서 this.#money 에 넣기만 해서는 만들어지지 않아요. 밖에서도 봐야 하는 값이면 get 을 만들어 읽는 길만 열어 둬요.',
    tips: ['크롬 콘솔에서는 밖에서도 wallet.#money 가 보여요. 살펴보기 쉽게 콘솔만 열어 둔 거예요.', "'Cannot read private member' 로 시작하면 이름은 맞아요. 다른 클래스로 만든 객체나 Proxy 로 감싼 객체에서 꺼내려 한 거예요."],
    bad: `class Wallet {
  #money = 50000;

  get money() {
    return this.#money;
  }
}

const wallet = new Wallet();
console.log(wallet.#money);`,
    code: `class Wallet {
  #money = 50000;

  get money() {
    return this.#money;
  }
}

const wallet = new Wallet();
console.log(wallet.money);`,
    says: ["SyntaxError: Private field '#money' must be declared in an enclosing class", 'SyntaxError: Cannot reference undeclared private names: "#money"', 'SyntaxError: reference to undeclared private field or method #money'],
    err: "Private field '#[^']+' must be declared|undeclared private (?:names|field)|Cannot (?:read|write) private member|invalid private field|can't (?:access|set) private",
    see: ['private-fields', 'private-methods', 'class-getter', 'class-fields', 'class', 'msg-getter-only'],
    kw: '샵 해시 비공개 필드 프라이빗 private 캡슐화 밖에서 못 꺼냄 선언 안됨',
    mdn: 'Web/JavaScript/Reference/Errors/Undeclared_private_field_or_method',
  },
  {
    id: 'msg-read-only', name: "Cannot assign to read only property 'x' of object", ko: '얼린 객체를 고침', cat: 'msg', lv: 2, kind: 'msg',
    easy: '바꾸지 못하게 잠근 속성에 새 값을 넣었어요. Object.freeze() 로 얼린 객체를 고치려 할 때 가장 자주 만나요.',
    pro: 'property 뒤의 이름이 못 바꾼 속성이에요. 점을 찍어 값을 넣을 때는 엄격 모드에서만 나요. 모듈과 클래스 안은 저절로 엄격 모드예요. 그 밖의 곳에서는 글 없이 넘어가고 값만 그대로 남아요. 얼린 배열에 sort() 나 reverse() 를 쓰면 어디서든 나요. 그때는 이름 자리에 0 같은 칸 번호가 와요. 본디 것은 두고 바뀐 사본을 새로 만들면 풀려요.',
    tips: ['배열을 정렬하려면 sort() 대신 새 배열을 주는 toSorted() 를 써요.', '사파리는 const 변수에 다시 넣을 때도 똑같은 글을 내요. = 왼쪽이 변수 이름 하나뿐이면 그쪽이에요.', '값이 소리 없이 안 바뀌면 Object.isFrozen() 으로 얼었는지 물어봐요.'],
    bad: `'use strict';
const trip = Object.freeze({ city: '제주', days: 3 });

trip.days = 4;
console.log(trip);`,
    code: `'use strict';
const trip = Object.freeze({ city: '제주', days: 3 });

const longer = { ...trip, days: 4 };
console.log(longer);`,
    says: ["TypeError: Cannot assign to read only property 'days' of object '#<Object>'", 'TypeError: Attempted to assign to readonly property.', 'TypeError: "days" is read-only'],
    err: 'Cannot assign to read only property|Attempted to assign to readonly property|" is read-only|Array length is not writable',
    see: ['object-freeze', 'strict-mode', 'op-spread', 'array-to-sorted', 'msg-const-assign', 'msg-not-extensible'],
    kw: '리드온리 읽기 전용 프리즈 얼림 수정 안됨 불변 못 바꿈 상태 변경',
    mdn: 'Web/JavaScript/Reference/Errors/Read-only',
  },
  {
    id: 'msg-getter-only', name: 'Cannot set property x of #<Object> which has only a getter', ko: '읽기만 되는 속성', cat: 'msg', lv: 3, kind: 'msg',
    easy: 'get 으로만 만든 속성에 값을 넣었어요. get 은 읽는 길만 열어 줘요. 넣을 수도 있게 하려면 set 이 따로 있어야 해요.',
    pro: "property 뒤가 값을 넣으려던 이름이에요. '#<Object>' 는 그 객체의 종류예요. 클래스로 만들었으면 '#<Trip>' 처럼 클래스 이름이 와요. 계산해서 주는 속성이면 바탕이 되는 값을 고쳐요. 클래스에서는 이름이 겹쳐서 자주 나요. get cost() 가 있는데 constructor 에서 this.cost 에 넣은 때예요. 속에 담는 값은 #cost 처럼 이름을 달리해요.",
    tips: ['map.size 와 list.children 도 읽기만 돼요. 값을 넣지 말고 map.clear() 나 list.replaceChildren() 을 써요.', '엄격 모드가 아니면 오류 없이 무시돼요. 넣었는데 값이 그대로면 get 만 있는지 봐요.'],
    bad: `'use strict';
const trip = {
  days: 3,
  get cost() {
    return this.days * 40000;
  },
};

trip.cost = 160000;
console.log(trip.cost);`,
    code: `'use strict';
const trip = {
  days: 3,
  get cost() {
    return this.days * 40000;
  },
};

trip.days = 4;
console.log(trip.cost);`,
    says: ['TypeError: Cannot set property cost of #<Object> which has only a getter', 'TypeError: Attempted to assign to readonly property.', 'TypeError: setting getter-only property "cost"'],
    err: 'which has only a getter|getter-only property|Attempted to assign to readonly property|was defined without a setter',
    see: ['getter-setter', 'class-getter', 'private-fields', 'strict-mode', 'msg-read-only', 'msg-private-field'],
    kw: '게터 세터 get set 읽기 전용 값 안 들어감 대입 안됨 size children',
    mdn: 'Web/JavaScript/Reference/Errors/Getter_only',
  },
  {
    id: 'msg-not-extensible', name: 'Cannot add property x, object is not extensible', ko: '얼린 배열에 더함', cat: 'msg', lv: 2, kind: 'msg',
    easy: '새 칸이나 속성을 더하지 못하게 잠근 것에 무언가를 더했어요. 얼린 배열에 push() 를 쓸 때 가장 자주 만나요.',
    pro: "add property 뒤에 만들려던 이름이 나와요. 배열이면 2 처럼 칸 번호예요. 두 칸짜리 배열에 셋째 칸을 만들지 못했다는 뜻이에요. seal() 이나 preventExtensions() 로 막은 것도 같은 글을 내요. push() 는 늘 오류를 내지만, trip.hotel = '바다' 처럼 점으로 더하면 엄격 모드에서만 나요. 펼쳐서 새로 만들면 잠긴 것은 그대로 두고 더할 수 있어요.",
    tips: ['얼린 적이 없으면 그 배열을 준 쪽을 봐요. 상태를 다루는 라이브러리는 얼려서 주기도 해요.', "맨 앞에 넣고 싶으면 ['물병', ...bag] 으로 적어요. unshift() 도 막혀 있어요."],
    bad: `const bag = Object.freeze(['우산', '지도']);

bag.push('물병');
console.log(bag);`,
    code: `const bag = Object.freeze(['우산', '지도']);

const fullBag = [...bag, '물병'];
console.log(fullBag);`,
    says: ['TypeError: Cannot add property 2, object is not extensible', 'TypeError: Attempted to assign to readonly property.', "TypeError: can't define array index property past the end of an array with non-writable length"],
    err: 'is not extensible|past the end of an array with non-writable length|Attempted to assign to readonly property',
    see: ['object-freeze', 'object-seal', 'array-push', 'op-spread', 'msg-read-only', 'msg-delete-property'],
    kw: '프리즈 얼림 푸시 push 안됨 배열 추가 확장 불가 잠긴 배열 못 더함',
    mdn: 'Web/JavaScript/Reference/Errors/Cant_define_property_object_not_extensible',
  },
  {
    id: 'msg-delete-property', name: "Cannot delete property 'x' of #<Object>", ko: '봉인한 객체에서 지움', cat: 'msg', lv: 3, kind: 'msg',
    easy: '지우지 못하게 잠근 속성에 delete 를 썼어요. Object.seal() 로 봉인하거나 freeze() 로 얼린 객체에서 나요.',
    pro: "property 뒤가 지우려던 이름이에요. 엄격 모드가 아니면 오류 대신 delete 가 false 를 돌려주고 속성은 그대로 남아요. 봉인한 것과 얼린 것은 다시 풀 수 없으니 그 속성만 뺀 사본을 새로 만들어요. 얼린 배열에 pop() 을 써도 속으로 마지막 칸을 지우느라 같은 글이 나와요. 이름 자리에 '1' 같은 칸 번호가 보이면 그 경우예요.",
    tips: ['봉인만 했다면 값은 바꿀 수 있어요. 이름이 남아도 되면 trip.hotel = null 로 비워요.', '얼린 배열에서 마지막 칸을 빼려면 pop() 대신 slice(0, -1) 로 새 배열을 만들어요.'],
    bad: `'use strict';
const trip = Object.seal({ city: '제주', hotel: '바다 호텔' });

delete trip.hotel;
console.log(trip);`,
    code: `'use strict';
const trip = Object.seal({ city: '제주', hotel: '바다 호텔' });

const { hotel, ...rest } = trip;
console.log(rest);`,
    says: ["TypeError: Cannot delete property 'hotel' of #<Object>", 'TypeError: Unable to delete property.', 'TypeError: property "hotel" is non-configurable and can\'t be deleted'],
    err: "Cannot delete property|Unable to delete property|non-configurable and can't be deleted",
    see: ['op-delete', 'object-seal', 'object-freeze', 'op-rest', 'strict-mode', 'msg-not-extensible'],
    kw: '딜리트 삭제 안됨 실 봉인 seal 속성 지우기 못 지움 프리즈',
    mdn: 'Web/JavaScript/Reference/Errors/Cant_delete',
  },
  {
    id: 'msg-in-operator', name: "Cannot use 'in' operator to search for 'x' in y", ko: '글자에 in 을 씀', cat: 'msg', lv: 2, kind: 'msg',
    easy: 'in 의 오른쪽에 객체가 아니라 글자를 두었어요. in 은 객체에 그 이름의 속성이 있는지 묻는 연산자예요.',
    pro: 'search for 뒤가 찾던 이름이고, 맨 끝에 뒤지려던 값이 그대로 나와요. {"temp":18} 처럼 중괄호가 보이면 객체가 아니라 JSON 글이에요. JSON.parse() 를 거쳐야 해요. undefined 나 null 이 보이면 자료가 아직 안 온 거예요. 문장이나 파일 이름에 어떤 낱말이 들었는지 볼 때는 in 이 아니라 text.includes() 를 써요.',
    tips: ['localStorage 에서 꺼낸 값은 늘 글자예요. 객체처럼 쓰기 전에 JSON.parse() 로 되돌려요.', "값이 비어 있을 수도 있으면 in 의 오른쪽에 saved ?? {} 를 둬요. 빈 객체에서 찾으니 false 가 나와요."],
    bad: `const saved = '{"temp":18}';

if ('temp' in saved) {
  console.log('기온을 적어 뒀어요');
}`,
    code: `const saved = '{"temp":18}';

if ('temp' in JSON.parse(saved)) {
  console.log('기온을 적어 뒀어요');
}`,
    says: [`TypeError: Cannot use 'in' operator to search for 'temp' in {"temp":18}`, "TypeError: saved is not an Object. (evaluating ''temp' in saved')", `TypeError: cannot use 'in' operator to search for "temp" in "{\\"temp\\":18}"`],
    err: "Cannot use 'in' operator|is not an Object\\. \\(evaluating '.* in |right-hand side of 'in' should be an object",
    see: ['op-in', 'json-parse', 'string-includes', 'array-includes', 'object-has-own', 'typeof'],
    kw: '인 연산자 in 안됨 문자열에 in 속성 있는지 찾기 제이슨 파싱 빠뜨림',
    mdn: 'Web/JavaScript/Reference/Errors/in_operator_no_object',
  },
  {
    id: 'msg-instanceof', name: "Right-hand side of 'instanceof' is not an object", ko: 'instanceof 의 오른쪽', cat: 'msg', lv: 3, kind: 'msg',
    easy: 'instanceof 의 오른쪽에 클래스가 아닌 것을 두었어요. 클래스 이름을 따옴표로 감싸면 그냥 글자가 되어 이 오류가 나요.',
    pro: "'Right-hand side' 는 오른쪽에 적은 것을 말해요. 여기에는 Date 나 Map 처럼 new 로 부르는 것의 이름을 따옴표 없이 적어요. 글자와 견주는 typeof day === 'object' 와 헷갈리기 쉬워요. is not callable 로 끝나면 글자는 아니고, 클래스 대신 이미 만든 객체를 둔 거예요. 이때 사파리와 파이어폭스는 … is not a function 이라고 해요.",
    tips: ['오른쪽이 undefined 일 때도 나요. 클래스를 가져오는 줄에서 이름이 맞는지 봐요.', '오른쪽이 화살표 함수면 non-object prototype 이라는 다른 글이 나와요. 그 함수를 class 로 바꿔야 해요.'],
    bad: `const day = new Date();

console.log(day instanceof 'Date');`,
    code: `const day = new Date();

console.log(day instanceof Date);`,
    says: ["TypeError: Right-hand side of 'instanceof' is not an object", 'TypeError: Right hand side of instanceof is not an object', `TypeError: invalid 'instanceof' operand "Date"`],
    err: "Right[- ]hand side of '?instanceof|invalid 'instanceof' operand|in instanceof check|instanceof called on an object with an invalid prototype|'prototype' property of .* is not an object",
    see: ['op-instanceof', 'typeof', 'class', 'array-is-array', 'op-in', 'msg-not-constructor'],
    kw: '인스턴스오브 종류 확인 안됨 따옴표 클래스 이름 타입 검사 callable',
    mdn: 'Web/JavaScript/Reference/Errors/invalid_right_hand_side_instanceof_operand',
  },
  {
    id: 'msg-invalid-regex', name: 'Invalid regular expression', ko: '틀린 정규식', cat: 'msg', lv: 2, kind: 'msg',
    easy: '정규식을 적는 법에 맞지 않아요. 괄호를 열고 닫지 않았거나, 앞에 아무것도 없이 * 나 + 를 적었을 때 자주 나요.',
    pro: "가운데에 적은 정규식이 그대로 나오고, 맨 끝의 말이 까닭이에요. 'Unterminated group' 은 ( 를 닫지 않았다는 말이에요. 'Unmatched' 는 여는 괄호 없이 ) 만 있을 때 나와요. 'Nothing to repeat' 은 * 나 + 의 앞에 되풀이할 글자가 없는 거예요. 빗금으로 적은 정규식이 틀리면 그 파일은 하나도 돌지 않아요. new RegExp() 로 만든 것은 그 줄에서 멈춰서 try 로 잡을 수 있어요.",
    tips: ["괄호나 별표를 글자 그대로 찾으려면 앞에 역슬래시를 붙여요. ( 는 '\\(' 로 적어요.", '검색 칸에 적힌 말로 정규식을 만들 때는 RegExp.escape() 를 거쳐요. ( 하나만 적어도 멈춰요.', "글에 flags 라는 낱말이 보이면 빗금 뒤나 둘째 자리의 깃발 글자가 틀린 거예요."],
    bad: `const pattern = /(서울|부산/;

console.log(pattern.test('부산 여행'));`,
    code: `const pattern = /(서울|부산)/;

console.log(pattern.test('부산 여행'));`,
    says: ['SyntaxError: Invalid regular expression: /(서울|부산/: Unterminated group', 'SyntaxError: Invalid regular expression: missing )', 'SyntaxError: unterminated parenthetical'],
    err: 'Invalid regular expression|Invalid regexp group|Invalid flags|unterminated parenthetical|unterminated character class|nothing to repeat|in regular expression|invalid range in character class|numbers out of order in|at end of pattern',
    see: ['regex-literal', 'regex-groups', 'regex-quantifiers', 'regex-constructor', 'regex-escape', 'regex-flags'],
    kw: '정규표현식 레겍스 regex regexp 괄호 안 닫음 플래그 깃발 nothing to repeat',
    mdn: 'Web/JavaScript/Guide/Regular_expressions',
  },
  {
    id: 'msg-uri-malformed', name: 'URI malformed', ko: '풀 수 없는 % 글자', cat: 'msg', lv: 3, kind: 'msg',
    easy: "decodeURIComponent() 가 풀 수 없는 % 를 만났어요. 주소 속의 % 는 '%25' 처럼 뒤에 부호 두 글자가 꼭 따라와야 해요.",
    pro: "malformed 는 꼴이 어긋났다는 말이에요. 이미 푼 글을 한 번 더 풀 때 가장 자주 나요. '50%25' 를 한 번 풀면 '50%' 가 돼요. 이것을 또 풀면 % 다음이 비어 있어요. URLSearchParams 의 get() 은 풀어 둔 값을 주니 다시 풀지 않아요. 한글 한 글자는 '%EC%A0%9C' 처럼 아홉 글자라서, 긴 주소를 중간에서 잘랐을 때도 나요.",
    tips: ['풀기 전에 값을 찍어 봐요. 한글이나 빈칸이 그대로 보이면 이미 풀린 글이에요.', '남이 준 주소를 풀 때는 try 로 감싸요. 끝에 % 하나만 붙어 있어도 코드가 멈춰요.'],
    bad: `const params = new URLSearchParams('sale=50%25');

const sale = decodeURIComponent(params.get('sale'));
console.log(sale);`,
    code: `const params = new URLSearchParams('sale=50%25');

const sale = params.get('sale');
console.log(sale);`,
    says: ['URIError: URI malformed', 'URIError: URI error', 'URIError: malformed URI sequence'],
    err: 'URI malformed|URI error|malformed URI sequence|illegal UTF-16 sequence',
    see: ['encode-uri-component', 'url-search-params', 'url', 'try-catch', 'html:idea-url-path', 'msg-invalid-url'],
    kw: '유알아이 디코드 decode 퍼센트 주소 한글 깨짐 인코딩 안됨 두 번 풀기',
    mdn: 'Web/JavaScript/Reference/Errors/Malformed_URI',
  },
  {
    id: 'msg-invalid-url', name: "Failed to construct 'URL': Invalid URL", ko: 'https:// 를 빠뜨림', cat: 'msg', lv: 2, kind: 'msg',
    easy: 'new URL() 에 넣은 글이 온전한 주소가 아니에요. 맨 앞의 https:// 를 빠뜨렸을 때 가장 자주 나요.',
    pro: "크롬은 무엇을 넣었는지 알려 주지 않아서, 바로 앞에서 넣은 값을 찍어 봐야 해요. 빈 글자와 undefined 를 넣어도 같은 글이 나와요. '/jeju' 처럼 사이트 안의 경로만 있으면 둘째 자리에 기준 주소를 적어요. new URL('/jeju', location.href) 처럼요. 'Invalid base URL' 이라고 나오면 그 둘째 자리가 틀린 거예요.",
    tips: ['사용자가 적은 주소는 URL.canParse(link) 로 먼저 물어봐요. 오류 없이 true 나 false 를 줘요.', 'localhost:3000/jeju 는 오류 없이 지나가요. 앞의 localhost: 를 https: 같은 것으로 읽으니 http:// 를 꼭 붙여요.'],
    bad: `const link = 'example.com/jeju?day=3';

const url = new URL(link);
console.log(url.searchParams.get('day'));`,
    code: `const link = 'https://example.com/jeju?day=3';

const url = new URL(link);
console.log(url.searchParams.get('day'));`,
    says: ["TypeError: Failed to construct 'URL': Invalid URL", 'TypeError: "example.com/jeju?day=3" cannot be parsed as a URL.', 'TypeError: URL constructor: example.com/jeju?day=3 is not a valid URL.'],
    err: 'Invalid (?:base )?URL|cannot be parsed as a URL|is not a valid URL|Failed to parse URL',
    see: ['url', 'url-can-parse', 'url-search-params', 'location', 'html:idea-url-path', 'msg-uri-malformed'],
    kw: '유알엘 주소 틀림 안됨 http 빠뜨림 상대 주소 링크 파싱 생성자',
    mdn: 'Web/API/URL/URL',
  },
  {
    id: 'msg-locale', name: 'Invalid language tag: x', ko: '틀린 언어 이름', cat: 'msg', lv: 3, kind: 'msg',
    easy: '언어 이름을 적는 꼴이 틀렸어요. 한국어는 ko 나 ko-KR 이에요. 가운데에 밑줄 _ 이 아니라 붙임표 - 를 넣어요.',
    pro: "tag 뒤에 못 읽은 이름이 그대로 나와요. ko_KR 처럼 밑줄을 쓰는 꼴은 서버나 다른 언어의 프로그램에서 흔해서, 그 값을 그대로 넘기면 나요. 꼴만 보고 정말 있는 언어인지는 보지 않아요. 그래서 korean 이라고 적으면 오류 없이 지나가고 브라우저가 고른 언어로 나와요. 크롬에서 new Intl.Locale() 로 만들 때는 'Incorrect locale information provided' 라고 해요.",
    tips: ['서버가 준 이름은 code.replaceAll(\'_\', \'-\') 로 바꿔서 넣어요. zh_Hant_TW 처럼 밑줄이 둘일 때도 있어요.', 'navigator.language 는 맞는 꼴로 되어 있어요. 보는 사람의 언어로 보여 주려면 그대로 넘겨요.'],
    bad: `const cost = 32000;

console.log(cost.toLocaleString('ko_KR'));`,
    code: `const cost = 32000;

console.log(cost.toLocaleString('ko-KR'));`,
    says: ['RangeError: Invalid language tag: ko_KR', 'RangeError: invalid language tag: ko_KR', 'RangeError: invalid language tag: "ko_KR"'],
    err: 'Invalid language tag|Incorrect locale information',
    see: ['to-locale-string', 'intl-number-format', 'intl-date-time-format', 'intl-locale', 'navigator-language', 'msg-time-zone'],
    kw: '로케일 로캘 언어 코드 ko_KR 밑줄 안됨 인틀 Intl Incorrect locale information provided',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Intl',
  },
  {
    id: 'msg-time-zone', name: 'Invalid time zone specified: x', ko: '틀린 시간대 이름', cat: 'msg', lv: 3, kind: 'msg',
    easy: "시간대 이름을 잘못 적었어요. 한국 시각은 'KST' 나 'Seoul' 이 아니라 'Asia/Seoul' 이라고 적어야 해요.",
    pro: "specified 뒤가 못 찾은 이름이에요. 시간대는 대륙과 도시를 빗금으로 이은 정해진 이름만 받아요. 도시마다 있지는 않아서 제주와 부산도 'Asia/Seoul' 을 써요. 'UTC' 는 그대로 쓸 수 있어요. 이름 대신 '+09:00' 처럼 시각 차이를 적어도 되지만 '+9' 나 'GMT+9' 는 안 돼요. 차이로 적으면 여름에 한 시간 당기는 나라에서는 어긋나니 이름을 쓰는 쪽이 나아요.",
    tips: ["쓸 수 있는 이름은 Intl.supportedValuesOf('timeZone') 이 배열로 알려 줘요. 목록에 없지만 쓸 수 있는 이름도 조금 있어요.", '보는 사람의 시간대로 보여 주려면 timeZone 을 안 적으면 돼요. 저절로 그 기기의 시간대를 써요.'],
    bad: `const start = new Date('2026-08-01T00:00:00Z');
const options = { timeZone: 'Asia/Jeju' };

console.log(start.toLocaleString('ko-KR', options));`,
    code: `const start = new Date('2026-08-01T00:00:00Z');
const options = { timeZone: 'Asia/Seoul' };

console.log(start.toLocaleString('ko-KR', options));`,
    says: ['RangeError: Invalid time zone specified: Asia/Jeju', 'RangeError: invalid time zone: Asia/Jeju', 'RangeError: invalid time zone: Asia/Jeju'],
    err: 'Invalid time zone',
    see: ['date-timezone', 'intl-date-time-format', 'date-to-locale', 'temporal-zoned-date-time', 'intl-supported-values', 'msg-locale'],
    kw: '타임존 한국 시간 KST GMT+9 서울 시차 안됨 timeZone UTC',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat/DateTimeFormat',
  },
  {
    id: 'msg-illegal-invocation', name: 'Illegal invocation', ko: '떼어 내 부른 메서드', cat: 'msg', lv: 3, kind: 'msg',
    easy: '브라우저가 준 메서드를 변수에 따로 담아 불렀어요. document 의 메서드는 document 에 점을 찍어 불러야 일해요.',
    pro: 'invocation 은 부르는 일을 말해요. querySelector() 는 점 앞의 것(this)을 보고 어느 문서에서 찾을지 알아요. 떼어 내면 점 앞이 사라져서 어디서 찾을지 몰라요. bind(document) 로 묶어 두거나, 화살표 함수 안에서 document.querySelector() 를 그대로 불러요. names.map(document.querySelector) 처럼 콜백으로 넘길 때도 나요. fetch 를 객체에 담아 api.get() 으로 부를 때도 같아요.',
    tips: ['사파리와 파이어폭스의 글에는 주인의 종류가 나와요. Document 라면 점 앞에 document 가 와야 해요.', 'console.log 는 떼어 내도 잘 돼요. 다른 메서드도 그럴 거라고 여기기 쉬워요.', 'Map 이나 Date 의 메서드를 떼어 내도 멈춰요. 글은 달라도 까닭은 같아요.'],
    html: `<p>제주는 맑아요.</p>`,
    bad: `const find = document.querySelector;

console.log(find('p').textContent);`,
    code: `const find = document.querySelector.bind(document);

console.log(find('p').textContent);`,
    says: ['TypeError: Illegal invocation', 'TypeError: Can only call Document.querySelector on instances of Document', "TypeError: 'querySelector' called on an object that does not implement interface Document."],
    err: 'Illegal invocation|Can only call .* on instances of|called on an object that does not implement interface|called on incompatible|this is not a Date object|operation called on non-',
    see: ['this', 'bind', 'query-selector', 'arrow-function', 'vs-call-apply-bind', 'msg-read-undefined'],
    kw: '일리걸 인보케이션 잘못된 호출 this 잃어버림 메서드 떼기 바인드 달러 $ 안됨',
    mdn: 'Web/JavaScript/Reference/Errors/Called_on_incompatible_type',
  },
  {
    id: 'msg-append-child', name: "Failed to execute 'appendChild' on 'Node'", ko: '요소가 아닌 걸 붙임', cat: 'msg', lv: 2, kind: 'msg',
    easy: 'appendChild() 에 요소가 아니라 그냥 글자를 넣었어요. 글자를 바로 붙이고 싶으면 글자도 받는 append() 를 써요.',
    pro: "parameter 1 은 괄호 안의 첫째 값이에요. 화면에 붙는 것을 통틀어 Node 라고 하는데, 넣은 값이 Node 가 아니라는 뜻이에요. createElement() 로 만든 요소는 Node 지만 '<li>우산</li>' 처럼 태그를 적은 글자는 아니에요. 요소를 못 찾아서 null 이 들어가도, 요소가 여럿 든 배열을 넣어도 같은 글이 나와요.",
    tips: ['넣으려던 값을 찍어 봐요. null 이면 선택자를, 배열이면 append(...items) 로 펼쳐 넣었는지를 봐요.', 'removeChild() 와 insertBefore() 도 같은 꼴의 글을 내요. 따옴표 안의 이름이 부른 메서드예요.'],
    html: `<p id="bag">챙길 것: 지도, </p>`,
    bad: `const bag = document.querySelector('#bag');

bag.appendChild('우산');`,
    code: `const bag = document.querySelector('#bag');

bag.append('우산');`,
    says: ["TypeError: Failed to execute 'appendChild' on 'Node': parameter 1 is not of type 'Node'.", "TypeError: Argument 1 ('node') to Node.appendChild must be an instance of Node", 'TypeError: Node.appendChild: Argument 1 is not an object.'],
    err: "parameter \\d is not of type '(?:Node|Element)'|must be an instance of (?:Node|Element)|Argument \\d (?:is not an object|does not implement interface)",
    see: ['append', 'vs-append', 'create-element', 'create-text-node', 'msg-insert-before', 'msg-contains-parent'],
    kw: '어펜드차일드 노드 parameter 1 is not of type Node 안됨 글자 붙이기 요소 추가',
    mdn: 'Web/API/Node/appendChild',
  },
  {
    id: 'msg-insert-before', name: 'The node before which the new node is to be inserted is not a child of this node.', ko: '기준이 자식이 아님', cat: 'msg', lv: 3, kind: 'msg',
    easy: 'insertBefore() 의 둘째 자리에 자기 자식이 아닌 것을 넣었어요. 이 메서드는 바로 아래 자식 앞에만 끼워 넣을 수 있어요.',
    pro: "'The node before which' 는 기준으로 삼은 둘째 값이고, 'this node' 는 점 앞의 부모예요. 기준이 한 겹 더 안쪽에 있거나, 이미 지워졌거나, 다른 곳으로 옮겨졌을 때 나요. 기준에서 바로 rain.before(sunny) 로 부르면 부모를 적지 않아서 이 실수가 생기지 않아요. removeChild() 도 자식이 아닌 것을 빼면 비슷한 글을 내요. 같은 요소를 두 번 지울 때 자주 만나요.",
    tips: ['rain.parentNode 를 찍어 봐요. 그것이 점 앞에 와야 할 부모예요. null 이면 화면에서 이미 빠진 요소예요.', 'React 화면에서 갑자기 뜨면 브라우저의 번역을 꺼 봐요. 번역이 글자를 갈아 끼우면 부모와 자식이 어긋나요.'],
    html: `<ul>
  <li id="rain">부산은 비</li>
</ul>`,
    bad: `const rain = document.querySelector('#rain');
const sunny = document.createElement('li');
sunny.textContent = '제주는 맑음';

document.body.insertBefore(sunny, rain);`,
    code: `const rain = document.querySelector('#rain');
const sunny = document.createElement('li');
sunny.textContent = '제주는 맑음';

rain.before(sunny);`,
    says: ["NotFoundError: Failed to execute 'insertBefore' on 'Node': The node before which the new node is to be inserted is not a child of this node.", 'NotFoundError: The object can not be found here.', 'NotFoundError: Node.insertBefore: Child to insert before is not a child of this node'],
    err: 'is not a child of this node|object can not be found here',
    see: ['insert-before', 'before-after', 'remove', 'create-element', 'msg-append-child', 'msg-contains-parent'],
    kw: '인서트비포 앞에 넣기 부모 자식 아님 removeChild 리액트 react 번역 안됨',
    mdn: 'Web/API/Node/insertBefore',
  },
  {
    id: 'msg-contains-parent', name: 'The new child element contains the parent.', ko: '부모를 자식 안에 넣음', cat: 'msg', lv: 3, kind: 'msg',
    easy: '바깥 상자를 그 안에 든 요소 속으로 넣으려 했어요. 상자가 자기 안으로 들어갈 수는 없어서 멈춰요.',
    pro: "'The new child' 는 괄호 안에 넣은 것이고 'the parent' 는 점 앞의 받는 쪽이에요. 넣으려던 것이 받는 쪽을 벌써 품고 있다는 뜻이에요. 대개 둘의 자리가 뒤바뀐 거예요. 요소를 자기 자신에게 넣어도 같은 글이 나와요. 끌어다 놓는 폴더 목록에서는 폴더를 제 아래 폴더에 놓을 때 만나요.",
    tips: ['append() 는 점 앞의 요소가 받는 쪽이에요. card.append(tip) 은 카드 안에 팁을 넣는다고 읽어요.', '끌어다 놓기에서는 folder.contains(target) 이 true 면 놓지 못하게 막아요. 자기 자신일 때도 true 예요.'],
    html: `<div id="card">
  <p id="tip">우산을 챙겨요.</p>
  <p>제주는 내일 비가 와요.</p>
</div>`,
    bad: `const card = document.querySelector('#card');
const tip = document.querySelector('#tip');

tip.append(card);`,
    code: `const card = document.querySelector('#card');
const tip = document.querySelector('#tip');

card.append(tip);`,
    says: ["HierarchyRequestError: Failed to execute 'append' on 'Element': The new child element contains the parent.", 'HierarchyRequestError: The operation would yield an incorrect node tree.', 'HierarchyRequestError: Element.append: The new child is an ancestor of the parent'],
    err: 'child element contains the parent|incorrect node tree|is an ancestor of the parent',
    see: ['append', 'contains', 'closest', 'before-after', 'msg-append-child', 'msg-insert-before'],
    kw: '하이어라키 HierarchyRequestError 부모 자식 뒤바뀜 자기 자신 드래그 폴더 안됨',
    mdn: 'Web/API/Node/appendChild',
  },
  {
    id: 'msg-invalid-selector', name: "'…' is not a valid selector", ko: '틀린 선택자', cat: 'msg', lv: 2, kind: 'msg',
    easy: 'querySelector() 에 넣은 글이 CSS 선택자를 적는 법에 맞지 않아요. 숫자로 시작하는 id 를 찾을 때 자주 나요.',
    pro: "따옴표 안에 넣은 선택자가 그대로 나와요. id 는 숫자로 시작해도 되지만 CSS 선택자에서는 # 바로 뒤에 숫자가 올 수 없어요. getElementById('1day') 는 선택자가 아니라 이름을 받아서 잘 찾아요. [href=/jeju] 처럼 빗금이 들었거나 숫자로 시작하는 값은 따옴표로 감싸야 해요. li:first 처럼 제이쿼리에만 있는 선택자도 못 알아봐요.",
    tips: ['변수로 선택자를 만들 때는 CSS.escape(id) 를 거쳐요. 숫자나 빈칸이 든 이름도 찾을 수 있어요.', "'The provided selector is empty' 라고 나오면 빈 글자를 넣은 거예요.", '요소 창에서 요소를 오른쪽 클릭해 선택자를 복사하면 맞는 꼴을 볼 수 있어요.'],
    html: `<p id="1day">첫날은 서울이에요.</p>`,
    bad: `const day = document.querySelector('#1day');

day.textContent = '첫날은 제주예요.';`,
    code: `const day = document.getElementById('1day');

day.textContent = '첫날은 제주예요.';`,
    says: ["SyntaxError: Failed to execute 'querySelector' on 'Document': '#1day' is not a valid selector.", "SyntaxError: '#1day' is not a valid selector.", "SyntaxError: Document.querySelector: '#1day' is not a valid selector"],
    err: 'is not a valid selector|provided selector is empty',
    see: ['query-selector', 'query-selector-all', 'get-element-by-id', 'css:sel-id', 'css:sel-attr-value', 'msg-read-null'],
    kw: '셀렉터 안됨 숫자 아이디 id 빈 선택자 제이쿼리 jquery 쿼리셀렉터 이스케이프',
    mdn: 'Web/API/Document/querySelector',
  },
  {
    id: 'msg-class-token', name: 'The token provided must not be empty.', ko: '빈 class 이름', cat: 'msg', lv: 3, kind: 'msg',
    easy: 'classList 에 빈 글자를 넣었어요. 더하거나 뺄 class 이름이 한 글자라도 있어야 해요.',
    pro: "token 은 classList 에 든 이름 하나를 말해요. 조건에 따라 이름을 고르면서 아닌 쪽에 '' 를 적었을 때 가장 자주 나요. 이름 하나를 붙일지 뗄지는 toggle() 의 둘째 자리에 조건을 적는 게 편해요. 'card open' 처럼 빈칸이 든 글은 contains HTML space characters 라고 나와요. 이름마다 따로 add('card', 'open') 으로 넣어요.",
    tips: ['사파리는 expected pattern 에 안 맞는다고만 해요. 오류가 난 줄에 classList 가 있으면 빈 이름부터 의심해요.', "선택자에서 쓰던 대로 add('.rain') 이라고 적으면 오류가 안 나요. 점까지 든 이름이 붙어서 CSS 가 안 먹어요."],
    html: `<p id="day">날씨를 보고 있어요.</p>`,
    css: `.rain {
  color: royalblue;
}`,
    bad: `const day = document.querySelector('#day');
const isRain = false;

day.classList.add(isRain ? 'rain' : '');
day.textContent = isRain ? '비가 와요.' : '맑아요.';`,
    code: `const day = document.querySelector('#day');
const isRain = false;

day.classList.toggle('rain', isRain);
day.textContent = isRain ? '비가 와요.' : '맑아요.';`,
    says: ["SyntaxError: Failed to execute 'add' on 'DOMTokenList': The token provided must not be empty.", 'SyntaxError: The string did not match the expected pattern.', 'SyntaxError: DOMTokenList.add: The empty string is not a valid token.'],
    err: 'token provided must not be empty|contains HTML space characters|did not match the expected pattern|empty string is not a valid token|token can not contain whitespace',
    see: ['class-list', 'op-ternary', 'css:sel-class', 'html:attr-class', 'msg-invalid-selector', 'msg-read-null'],
    kw: '클래스리스트 DOMTokenList 빈 문자열 토큰 안됨 클래스 추가 띄어쓰기 공백',
    mdn: 'Web/API/DOMTokenList/add',
  },
  {
    id: 'msg-not-cloneable', name: '… could not be cloned.', ko: '복사할 수 없는 값', cat: 'msg', lv: 3, kind: 'msg',
    easy: 'structuredClone() 에 넣은 객체 안에 복사하지 못하는 것이 들어 있어요. 함수와 화면 요소가 그래요.',
    pro: 'could not 바로 앞에 문제가 된 값이 나와요. 크롬은 함수를 적은 그대로 보여 줘서 찾기 쉬워요. 워커에 postMessage() 로 보내거나 IndexedDB 에 넣을 때도 같은 방법으로 복사해요. history.pushState() 의 상태도 그래서 모두 같은 글이 나와요. 함수는 빼고 값만 골라 넘겨요. 클래스로 만든 객체는 오류는 안 나지만 메서드가 빠진 보통 객체가 돼요.',
    tips: ['Vue 의 상태처럼 Proxy 로 감싼 객체도 복사하지 못해요. 안에 든 본디 객체를 꺼내서 넘겨요.', 'Map, Set, Date 는 그대로 복사돼요. 함수가 하나라도 섞이면 나머지까지 모두 복사되지 않아요.'],
    bad: `const trip = {
  city: '제주',
  greet: () => '다녀올게요',
};

const copy = structuredClone(trip);
console.log(copy);`,
    code: `const trip = {
  city: '제주',
  greet: () => '다녀올게요',
};

const { greet, ...data } = trip;
const copy = structuredClone(data);
console.log(copy);`,
    says: ["DataCloneError: Failed to execute 'structuredClone' on 'Window': () => '다녀올게요' could not be cloned.", 'DataCloneError: The object can not be cloned.', 'DataCloneError: Function object could not be cloned.'],
    err: 'could not be cloned|can not be cloned',
    see: ['structured-clone', 'post-message', 'web-worker', 'indexed-db', 'op-rest', 'object-reference'],
    kw: '클론 복제 안됨 DataCloneError 함수 워커 깊은 복사 프록시 proxy 뷰',
    mdn: 'Web/API/Web_Workers_API/Structured_clone_algorithm',
  },
  {
    id: 'msg-quota', name: 'exceeded the quota', ko: '꽉 찬 저장 칸', cat: 'msg', lv: 3, kind: 'msg',
    easy: 'localStorage 가 꽉 차서 더 담지 못했어요. 브라우저가 한 사이트에 내주는 칸은 5MB 쯤이에요.',
    pro: 'quota 는 한 사이트에 정해 준 몫이에요. 따옴표 안의 이름이 이번에 담으려던 것인데, 그것이 작아도 그동안 쌓인 것과 더해서 넘칠 수 있어요. 넘치면 새 값만 안 담기고 전에 담은 것은 그대로 남아요. 사진을 글자로 바꾸면 3분의 1쯤 더 커져서 금방 차요. 큰 파일은 Cache API 나 IndexedDB 에 글자로 바꾸지 말고 그대로 담아요.',
    tips: ['담는 줄을 try 로 감싸고 못 담았다고 알려 줘요. 안 감싸면 그 아래 코드까지 멈춰요.', '크롬 개발자 도구의 애플리케이션 창에서 무엇이 쌓였는지 볼 수 있어요. 안 쓰는 옛 값부터 지워요.'],
    norun: true,
    bad: `// photo 는 사용자가 고른 사진을 글자로 바꾼 값이에요
localStorage.setItem('photo', photo);`,
    code: `// file 은 사용자가 고른 사진 파일 그대로예요
const cache = await caches.open('trip');
await cache.put('/photo', new Response(file));`,
    says: ["QuotaExceededError: Failed to execute 'setItem' on 'Storage': Setting the value of 'photo' exceeded the quota.", 'QuotaExceededError: The quota has been exceeded.', 'QuotaExceededError: The quota has been exceeded.'],
    err: 'exceeded the quota|quota has been exceeded|persistent storage maximum size reached',
    see: ['local-storage', 'cache-api', 'indexed-db', 'storage-manager', 'vs-storage', 'try-catch'],
    kw: '쿼터 용량 초과 로컬스토리지 5MB 저장 공간 부족 QuotaExceededError 사진 저장 안됨',
    mdn: 'Web/API/Storage_API/Storage_quotas_and_eviction_criteria',
  },
  {
    id: 'msg-not-allowed-play', name: "play() failed because the user didn't interact with the document first.", ko: '저절로 튼 소리', cat: 'msg', lv: 2, kind: 'msg',
    easy: '페이지가 열리자마자 소리를 틀려고 했어요. 브라우저는 사람이 한 번 누르거나 만지기 전에는 소리를 막아요.',
    pro: 'interact 는 화면이나 키를 누르는 일을 말해요. 스크롤만 해서는 안 돼요. play() 는 프로미스를 돌려주는데, 막히면 NotAllowedError 로 거부해요. 단추를 눌렀을 때 틀면 막히지 않아요. 배경 영상처럼 저절로 움직여야 하면 video 에 muted 를 적어 소리를 꺼요. 소리가 없으면 대개 막지 않으니, 소리는 나중에 단추로 켜게 해요.',
    tips: ['컴퓨터의 크롬은 그 사람이 소리를 자주 틀던 사이트면 그냥 틀어 줘요. 내 컴퓨터에서 된다고 남에게도 되는 건 아니에요.', '사파리는 다른 것을 막을 때도 같은 글을 써요. 오류가 난 줄에 play() 가 있는지 봐요.'],
    norun: true,
    bad: `const song = new Audio('beep.wav');

song.play();`,
    code: `const song = new Audio('beep.wav');
const button = document.querySelector('#play');

button.addEventListener('click', () => song.play());`,
    says: ["NotAllowedError: play() failed because the user didn't interact with the document first. https://goo.gl/xX8pDD", 'NotAllowedError: The request is not allowed by the user agent or the platform in the current context, possibly because the user denied permission.', 'NotAllowedError: The play method is not allowed by the user agent or the platform in the current context, possibly because the user denied permission.'],
    err: "user didn't interact with the document|(?:play method|request) is not allowed by the user agent|Autoplay is only allowed when",
    see: ['audio-play', 'web-audio', 'media-element', 'event-click', 'html:attr-autoplay', 'html:audio'],
    kw: '오토플레이 자동 재생 안됨 소리 안 남 배경음악 NotAllowedError 음악 영상',
    mdn: 'Web/Media/Guides/Autoplay',
  },
  {
    id: 'msg-failed-fetch', name: 'Failed to fetch', ko: '서버에 닿지 못함', cat: 'msg', lv: 2, kind: 'msg',
    easy: 'fetch() 가 서버의 답을 하나도 받지 못했어요. 주소가 틀렸거나, 서버가 꺼졌거나, 다른 사이트의 자료라 막힌 거예요.',
    pro: "글이 짧아서 까닭은 콘솔의 바로 윗줄에서 찾아요. blocked by CORS policy 가 보이면 다른 사이트의 자료라 막힌 거예요. ERR_CONNECTION_REFUSED 는 그 서버가 꺼져 있다는 뜻이에요. ERR_NAME_NOT_RESOLVED 는 사이트 이름이 틀렸다는 뜻이에요. 'C:/' 처럼 내 컴퓨터의 경로를 적어도 나요. 파일이 없다는 404 는 답을 받은 것이라서 이 오류가 되지 않아요.",
    tips: ['HTML 파일을 두 번 눌러 열면 주소가 file: 로 시작해서 막혀요. 편집기의 연습용 서버로 열어요.', '광고를 막는 확장 프로그램이 요청을 끊을 때도 있어요. ERR_BLOCKED_BY_CLIENT 가 보이면 그 경우예요.', '잠깐 끊긴 것일 수도 있으니 화면에는 다시 받기 단추를 둬요.'],
    html: '',
    bad: `async function load() {
  const response = await fetch('C:/travel/cities.json');
  const cities = await response.json();
  console.log(cities[0].city);
}

load();`,
    code: `async function load() {
  const response = await fetch('cities.json');
  const cities = await response.json();
  console.log(cities[0].city);
}

load();`,
    says: ['TypeError: Failed to fetch', 'TypeError: Load failed', 'TypeError: NetworkError when attempting to fetch resource.'],
    err: 'Failed to fetch(?! dynamically)|Load failed|NetworkError when attempting|fetch failed|ERR_(?:CONNECTION_REFUSED|NAME_NOT_RESOLVED|INTERNET_DISCONNECTED|BLOCKED_BY_CLIENT)',
    see: ['fetch', 'fetch-error', 'fetch-cors', 'idea-localhost', 'msg-cors', 'msg-http-404'],
    kw: '페치 패치 안됨 서버 연결 실패 네트워크 오류 인터넷 끊김 로드 실패 file',
    mdn: 'Web/API/Window/fetch',
  },
  {
    id: 'msg-cors', name: 'blocked by CORS policy', ko: '다른 사이트 자료 막힘', cat: 'msg', lv: 2, kind: 'msg',
    easy: '다른 사이트의 자료를 읽으려 했는데, 그 서버가 내 사이트에 허락을 주지 않았어요. 고칠 곳은 내 코드가 아니라 그 서버예요.',
    pro: 'fetch at 뒤가 읽으려던 주소이고 from origin 뒤가 내 사이트예요. 서버가 답에 Access-Control-Allow-Origin 이라는 헤더를 붙여 내 사이트를 적어 줘야 해요. 서버는 벌써 답을 보냈지만 브라우저가 스크립트에 안 보여 주는 거예요. 그래서 주소창에 바로 넣으면 잘 보여요. preflight 가 보이면, 본 요청을 보내기 전에 허락을 묻는 OPTIONS 요청에서 막힌 거예요.',
    tips: ["mode: 'no-cors' 로는 풀리지 않아요. 오류만 사라지고 속이 빈 답이 와요.", '고칠 수 없는 남의 서버라면 내 서버가 대신 받아서 넘겨주게 해요. 서버끼리는 막히지 않아요.', 'localhost:3000 과 localhost:8080 처럼 번호만 달라도 다른 출처(origin)로 쳐요.'],
    norun: true,
    bad: `// 날씨를 주는 서버 (weather.example.com)
import { createServer } from 'node:http';

createServer((request, response) => {
  response.end('{"city":"제주","temp":18}');
}).listen(3000);

// 내 페이지 (trip.example.com)
const url = 'https://weather.example.com/today';
await fetch(url);`,
    code: `// 날씨를 주는 서버 (weather.example.com)
import { createServer } from 'node:http';

createServer((request, response) => {
  response.setHeader('Access-Control-Allow-Origin', 'https://trip.example.com');
  response.end('{"city":"제주","temp":18}');
}).listen(3000);

// 내 페이지 (trip.example.com)
const url = 'https://weather.example.com/today';
await fetch(url);`,
    says: ["Access to fetch at 'https://weather.example.com/today' from origin 'https://trip.example.com' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.", 'Origin https://trip.example.com is not allowed by Access-Control-Allow-Origin. Status code: 200', 'Cross-Origin Request Blocked: The Same Origin Policy disallows reading the remote resource at https://weather.example.com/today. (Reason: CORS header ‘Access-Control-Allow-Origin’ missing). Status code: 200.'],
    err: 'blocked by CORS policy|not allowed by Access-Control-Allow-Origin|due to access control checks|Cross-Origin Request Blocked|net::ERR_FAILED',
    see: ['fetch-cors', 'idea-same-origin', 'fetch', 'headers', 'idea-localhost', 'msg-failed-fetch'],
    kw: '코스 시오알에스 교차 출처 다른 도메인 막힘 Access-Control-Allow-Origin 프리플라이트 API 안됨',
    mdn: 'Web/HTTP/Guides/CORS/Errors/CORSMissingAllowOrigin',
  },
  {
    id: 'msg-http-404', name: 'Failed to load resource: the server responded with a status of 404', ko: '없는 파일을 부름', cat: 'msg', lv: 2, kind: 'msg',
    easy: '페이지가 부른 파일이 그 주소에 없어요. 그림이나 CSS, 스크립트의 파일 이름이나 폴더를 잘못 적었을 때 나요.',
    pro: '404 는 그런 주소가 없다는 번호예요. 글 오른쪽에 붙은 주소를 누르면 어디로 찾아갔는지 볼 수 있어요. sunny.png 와 Sunny.png 는 대개 서버에서 다른 파일이에요. 내 컴퓨터에서 되다가 올리면 안 되는 까닭이 흔히 이거예요. 앞에 / 를 붙이면 사이트의 맨 위부터, 안 붙이면 지금 페이지가 있는 폴더부터 찾아요. fetch() 는 404 여도 멈추지 않으니 response.ok 를 봐요.',
    tips: ['개발자 도구를 열어 두고 새로 고치면 GET 으로 시작하는 글로 보여요. 뜻은 같아요.', '403 이면 볼 권한이 없는 거고 500 이면 서버의 코드가 멈춘 거예요. 번호부터 읽어요.', 'favicon.ico 는 적지 않아도 브라우저가 스스로 찾는 탭 그림이에요. 없어도 페이지는 잘 돌아요.'],
    norun: true,
    bad: `// 폴더에 있는 파일: images/sunny.png
const icon = document.querySelector('#icon');
icon.src = 'images/Sunny.png';`,
    code: `// 폴더에 있는 파일: images/sunny.png
const icon = document.querySelector('#icon');
icon.src = 'images/sunny.png';`,
    says: ['Failed to load resource: the server responded with a status of 404 (Not Found)', 'Failed to load resource: the server responded with a status of 404 (Not Found)', 'GET https://trip.example.com/images/Sunny.png [HTTP/1.1 404 Not Found 3ms]'],
    err: 'responded with a status of [45]\\d\\d|\\b404 \\(|HTTP/[\\d.]+ 404|Loading failed for the <script>',
    see: ['html:idea-url-path', 'idea-http-status', 'html:attr-src', 'event-error', 'response-object', 'msg-mime-module'],
    kw: '사백사 낫파운드 not found 파일 없음 그림 안 나옴 경로 대소문자 파비콘 css 안됨',
    mdn: 'Web/HTTP/Reference/Status/404',
  },
  {
    id: 'msg-mime-module', name: 'Expected a JavaScript-or-Wasm module script but the server responded with a MIME type of "text/html".', ko: '모듈 대신 온 HTML', cat: 'msg', lv: 3, kind: 'msg',
    easy: '모듈 파일을 불렀는데 서버가 HTML 쪽을 보냈어요. 대개 파일 이름이나 확장자가 틀려서, 서버가 다른 쪽을 대신 보낸 거예요.',
    pro: "'MIME type' 은 서버가 함께 적어 보내는 파일의 종류예요. 종류가 스크립트가 아니면 브라우저는 모듈을 돌리지 않아요. SPA 의 서버는 없는 주소에도 404 대신 index.html 을 보내곤 해요. 그래서 이름만 틀려도 이 글이 나와요. 네트워크 창에서 그 파일의 응답을 열어 봐요. '<!doctype html>' 이 보이면 경로가 틀린 거예요. 모듈이 아닌 스크립트였다면 첫 글자 < 에서 'Unexpected token' 오류가 나요.",
    tips: ['브라우저는 확장자를 채워 주지 않아요. 번들러 없이 쓸 때는 .js 까지 적어요.', '새 판을 올린 뒤에만 뜨면, 열어 둔 옛 페이지가 이제 없는 파일을 부른 거예요. 새로 고치면 풀려요.', "옛 크롬은 'Expected a JavaScript module script' 라고 해요. 같은 오류예요."],
    norun: true,
    bad: `// 폴더에 있는 파일: main.js, map.js
import { show } from './map';`,
    code: `// 폴더에 있는 파일: main.js, map.js
import { show } from './map.js';`,
    says: ['Failed to load module script: Expected a JavaScript-or-Wasm module script but the server responded with a MIME type of "text/html". Strict MIME type checking is enforced for module scripts per HTML spec.', "TypeError: 'text/html' is not a valid JavaScript MIME type for module script 'https://trip.example.com/map'.", 'Loading module from “https://trip.example.com/map” was blocked because of a disallowed MIME type (“text/html”).'],
    err: 'Expected a JavaScript(?:-or-Wasm)? module script|not a valid JavaScript MIME type|disallowed MIME type|strict MIME (?:type )?checking|dynamically imported module|Importing a module script failed',
    see: ['import', 'module-script', 'html:idea-url-path', 'html:vs-script-module', 'idea-spa', 'msg-http-404', 'msg-bare-specifier'],
    kw: '마임 타입 모듈 안됨 text/html 확장자 빠뜨림 js 배포 뒤 오류 dynamically imported',
    mdn: 'Web/HTTP/Guides/MIME_types',
  },
  {
    id: 'msg-no-export', name: "The requested module 'x.js' does not provide an export named 'x'", ko: '없는 이름을 가져옴', cat: 'msg', lv: 2, kind: 'msg',
    easy: '가져오려는 이름을 그 파일이 내보내지 않았어요. 이름을 다르게 적었거나 import 의 중괄호가 어긋났을 때 나요.',
    pro: 'module 뒤가 부른 파일이고 named 뒤가 못 찾은 이름이에요. 이름 자리에 default 가 나오면 중괄호 없이 가져온 거예요. 그 파일에 export default 가 없다는 뜻이에요. 이름을 붙여 내보낸 것은 중괄호 안에 똑같은 이름으로 적어요. 다른 이름으로 쓰고 싶으면 { showWeather as show } 로 적어요. 두 파일을 잇다가 걸린 것이라 어느 쪽도 한 줄도 돌지 않아요.',
    tips: ['부른 파일을 열어 export 가 붙어 있는지 봐요. 만들기만 하고 내보내지 않은 때가 많아요.', 'TypeScript 의 타입을 가져올 때도 나요. 타입은 돌 때 사라지니 import type 으로 적어요.'],
    norun: true,
    bad: `// weather.js
export const showWeather = (city) => \`\${city}는 맑아요\`;

// main.js
import { show } from './weather.js';`,
    code: `// weather.js
export const showWeather = (city) => \`\${city}는 맑아요\`;

// main.js
import { showWeather } from './weather.js';`,
    says: ["SyntaxError: The requested module './weather.js' does not provide an export named 'show'", "SyntaxError: Importing binding name 'show' is not found.", "SyntaxError: The requested module 'https://trip.example.com/weather.js' doesn't provide an export named: 'show'"],
    err: "(?:does not|doesn't) provide an export named|Importing binding name",
    see: ['import', 'export', 'export-default', 'vs-export', 'module-script', 'msg-import-outside'],
    kw: '임포트 익스포트 모듈 안됨 중괄호 default 내보내기 가져오기 이름 틀림 타입스크립트',
    mdn: 'Web/JavaScript/Reference/Statements/import',
  },
  {
    id: 'msg-bare-specifier', name: 'Failed to resolve module specifier "x"', ko: './ 를 빠뜨린 경로', cat: 'msg', lv: 2, kind: 'msg',
    easy: "import 에 적은 파일 이름 앞에 './' 를 붙이지 않았어요. 브라우저는 './' 나 '/' 로 시작해야 파일로 알아봐요.",
    pro: "specifier 는 from 뒤에 적은 글이에요. map.js 처럼 앞에 아무것도 없으면 파일이 아니라 패키지 이름으로 읽어요. Node 와 번들러는 그 이름을 node_modules 폴더에서 찾지만 브라우저에는 그런 폴더가 없어요. 같은 폴더의 파일이면 './' 를, 한 층 위의 파일이면 '../' 를 붙여요. 패키지를 쓰려면 번들러를 거치거나 import map 에 주소를 적어요.",
    tips: ["import { useState } from 'react' 같은 예제가 안 되면 이 까닭이에요. 번들러를 쓴다고 치고 적은 글이에요.", "HTML 의 src 에서는 './' 를 안 적어도 돼요. import 에서만 꼭 있어야 해요."],
    norun: true,
    bad: `// 폴더에 있는 파일: main.js, map.js
import { show } from 'map.js';`,
    code: `// 폴더에 있는 파일: main.js, map.js
import { show } from './map.js';`,
    says: ['TypeError: Failed to resolve module specifier "map.js". Relative references must start with either "/", "./", or "../".', "TypeError: Module name, 'map.js' does not resolve to a valid URL.", 'TypeError: The specifier “map.js” was a bare specifier, but was not remapped to anything. Relative module specifiers must start with “./”, “../” or “/”.'],
    err: 'Failed to resolve module specifier|does not resolve to a valid URL|was a bare specifier',
    see: ['import', 'import-map', 'module-script', 'idea-npm', 'html:idea-url-path', 'msg-no-export'],
    kw: '모듈 경로 점 슬래시 빠뜨림 패키지 이름 npm 리액트 react import 안됨 상대 경로',
    mdn: 'Web/JavaScript/Guide/Modules',
  },
  {
    id: 'msg-uncaught-promise', name: 'Uncaught (in promise)', ko: '받지 않은 프로미스 오류', cat: 'msg', lv: 2, kind: 'msg',
    easy: '프로미스나 async 함수에서 난 오류를 아무도 받지 않았어요. 뒤에 붙은 글이 진짜 까닭이고, 이 말은 catch 가 없다는 뜻이에요.',
    pro: '먼저 뒤에 붙은 글을 읽고 그 오류부터 고쳐요. async 함수는 오류를 밖으로 던지지 않고 거부된 프로미스를 돌려줘요. 그래서 await 없이 load() 라고만 부르면 바깥의 try 로는 잡지 못해요. 부르는 자리에 catch() 를 달거나 await 로 기다리면서 try 로 감싸요. 안 받으면 화면은 불러오는 중인 채로 남아요. 사용자에게 무슨 일인지 알려 줄 자리가 바로 catch 예요.',
    tips: ['catch 안을 비워 두지 않아요. 빨간 글만 사라지고 왜 안 되는지 알 수 없게 돼요.', 'forEach() 에 async 함수를 넣으면 밖에서 기다려 주지 않아요. for...of 로 바꿔야 try 로 잡혀요.', '여기 콘솔은 뒤에 붙은 글만 보여 줘요. 개발자 도구에서는 앞에 Uncaught (in promise) 가 붙어 나와요.'],
    html: `<p id="weather">날씨를 불러오는 중…</p>`,
    bad: `const weather = document.querySelector('#weather');

async function load() {
  throw new Error('날씨를 못 받았어요');
}

load();`,
    code: `const weather = document.querySelector('#weather');

async function load() {
  throw new Error('날씨를 못 받았어요');
}

load().catch((error) => {
  weather.textContent = error.message;
});`,
    says: ['Uncaught (in promise) Error: 날씨를 못 받았어요', 'Unhandled Promise Rejection: Error: 날씨를 못 받았어요', 'Uncaught (in promise) Error: 날씨를 못 받았어요'],
    err: '^(?![^]*(?:AbortError|TimeoutError))[^]*(?:\\(in promise\\)|Unhandled ?Promise ?Rejection|Error: 날씨를 못 받았어요)',
    see: ['async-error', 'promise-states', 'try-catch', 'await', 'global-error', 'msg-failed-fetch'],
    kw: '언컷 프라미스 캐치 빠뜨림 unhandled rejection 비동기 오류 async 에러 안 잡힘',
    mdn: 'Web/JavaScript/Guide/Using_promises',
  },
  {
    id: 'msg-abort', name: 'signal is aborted without reason', ko: '그만둔 요청', cat: 'msg', lv: 3, kind: 'msg',
    easy: '내가 abort() 로 그만두게 한 요청이 알려 주는 말이에요. 고장이 아니라 시킨 대로 멈췄다는 뜻이에요.',
    pro: 'signal 은 AbortController 가 요청에 건넨 신호예요. 그만두면 기다리던 프로미스가 AbortError 로 거부돼서 오류처럼 보여요. without reason 은 abort() 의 괄호에 까닭을 적지 않았다는 말이에요. catch 에서 error.name 이 AbortError 면 넘기고, 나머지만 사용자에게 알려요. AbortSignal.timeout() 의 시간이 다 되면 TimeoutError 라는 다른 이름으로 와요. 사파리는 이때도 AbortError 라고 하니 signal.reason.name 까지 봐요.',
    tips: ['검색 칸처럼 글을 칠 때마다 앞 요청을 그만두는 화면에서 늘 나요. 막으려 하지 말고 걸러서 넘겨요.', "abort('까닭') 으로 부르면 크롬과 파이어폭스는 그 까닭을 그대로 던져요. 이때는 signal.aborted 로 가려요."],
    html: '',
    bad: `const controller = new AbortController();

async function load() {
  await fetch('cities.json', { signal: controller.signal });
}

load();
controller.abort();`,
    code: `const controller = new AbortController();

async function load() {
  await fetch('cities.json', { signal: controller.signal });
}

load().catch((error) => {
  if (error.name !== 'AbortError') throw error;
  console.log('요청을 그만뒀어요');
});
controller.abort();`,
    says: ['AbortError: signal is aborted without reason', 'AbortError: Fetch is aborted', 'AbortError: The operation was aborted.'],
    err: 'signal is aborted without reason|Fetch is aborted|operation was aborted|aborted a request|signal timed out|operation timed out',
    see: ['abort-controller', 'abort-signal-timeout', 'abort-signal-any', 'async-error', 'fetch', 'msg-uncaught-promise'],
    kw: '어보트 AbortError 취소 요청 취소 TimeoutError 시간 초과 검색 중단',
    mdn: 'Web/API/AbortController/abort',
  },
  {
    id: 'msg-script-error', name: 'Script error.', ko: '가려진 남의 오류', cat: 'msg', lv: 3, kind: 'msg',
    easy: '다른 사이트에서 불러온 스크립트에서 오류가 났어요. 브라우저가 무슨 오류인지 가리고 이 말만 알려 준 거예요.',
    pro: 'window 의 error 이벤트로 오류를 모을 때 만나요. 다른 사이트의 속사정이 새지 않게 글과 줄 번호를 지운 거예요. 콘솔에는 진짜 글이 그대로 나오니 거기서 먼저 봐요. 모은 기록에도 진짜 글을 남기려면 둘이 맞아야 해요. script 에 crossorigin 을 적고, 그 서버도 CORS 를 허락해야 해요. 서버가 허락하지 않았는데 crossorigin 만 적으면 스크립트가 아예 막혀요.',
    tips: ['내가 넣은 적 없는 스크립트일 수도 있어요. 사용자의 확장 프로그램이 낸 오류도 이렇게 남곤 해요.', '그 파일을 내 서버에 두고 부르면 가려지지 않아요. 손댈 수 없는 것이면 모은 기록에서 걸러요.'],
    norun: true,
    bad: `window.onerror = (message) => console.log(message);

const map = document.createElement('script');
map.src = 'https://map.example.com/map.js';
document.head.append(map);`,
    code: `window.onerror = (message) => console.log(message);

const map = document.createElement('script');
map.src = 'https://map.example.com/map.js';
map.crossOrigin = 'anonymous';
document.head.append(map);`,
    says: ['Script error.', 'Script error.', 'Script error.'],
    err: '^(?:Uncaught )?Script error\\.?(?:\\s|$)',
    see: ['global-error', 'event-error', 'error-stack', 'html:attr-crossorigin', 'fetch-cors', 'msg-cors'],
    kw: '스크립트 에러 외부 스크립트 크로스오리진 오류 수집 센트리 sentry onerror 내용 없음',
    mdn: 'Web/HTML/Reference/Attributes/crossorigin',
  },
] satisfies JsEntry[]

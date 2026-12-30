// 오류 글 사전의 셋째 묶음: 문법과 엄격 모드, 숫자와 반복, 클래스와 속성, 화면 요소, 브라우저의 허락과 보안에서 나는 오류예요.
// 꼴은 msg.ts 와 같아요. says 는 [크롬 · 엣지, 사파리, 파이어폭스] 가 정말로 한 말을 그대로 옮긴 거예요
import type { JsEntry } from '../../types'

export default [
  {
    id: 'msg-unexpected-string', name: 'Unexpected string', ko: '엉뚱한 자리의 문자열', cat: 'msg', lv: 2, kind: 'msg',
    easy: '값이 끝난 자리에 문자열이 기호 없이 이어졌어요. 이어 붙일 것이면 사이에 + 를, 따로 넣을 것이면 쉼표를 적어요.',
    pro: "string 은 따옴표로 감싼 문자열이에요. 그 문자열은 대개 멀쩡하고, 바로 앞에 기호가 빠져 있어요. 크롬은 어느 문자열인지 안 알려 주지만 사파리는 그대로 보여 줘요. 배열에서 쉼표를 빠뜨려도 나요. 이때 파이어폭스는 'missing ] after element list' 라고 해요. console.log() 의 괄호 안이면 'missing ) after argument list' 라는 다른 글이 나와요.",
    tips: ['한 줄에 하나씩 적은 배열이면 오류가 난 줄의 윗줄 끝을 봐요. 쉼표는 거기에 빠져 있어요.', '값을 여럿 이을 때는 템플릿 리터럴이 편해요. `${city}는 맑아요.` 처럼 적으면 빠뜨릴 + 가 없어요.', '브라우저는 코드를 끝까지 읽은 뒤에 돌려요. 이 한 줄을 고칠 때까지 파일 전체가 멈춰 있어요.'],
    bad: `const city = '제주';

const text = city '는 맑아요.';
console.log(text);`,
    code: `const city = '제주';

const text = city + '는 맑아요.';
console.log(text);`,
    says: ['SyntaxError: Unexpected string', "SyntaxError: Unexpected string literal '는 맑아요.'. Expected ';' after variable declaration.", 'SyntaxError: unexpected token: string literal'],
    err: '^(?![^]*(?:JSON|an argument list))[^]*unexpected (?:string(?!\\w)|token: string literal)',
    see: ['op-string-concat', 'string-literal', 'template-literal', 'vs-plus-template', 'msg-unexpected-identifier', 'msg-missing-paren'],
    kw: '스트링 더하기 빠짐 플러스 빠뜨림 콤마 쉼표 안 찍음 글자 잇기 안됨 따옴표 오류',
    mdn: 'Web/JavaScript/Reference/Errors/Unexpected_token',
  },
  {
    id: 'msg-unexpected-number', name: 'Unexpected number', ko: '엉뚱한 자리의 숫자', cat: 'msg', lv: 2, kind: 'msg',
    easy: '숫자가 쉼표나 빈칸 때문에 둘로 끊겼어요. 120,000 은 쉼표를 빼고 120000 이나 120_000 으로 적어요.',
    pro: 'number 는 코드에 적은 숫자예요. const 줄에서 쉼표는 변수를 하나 더 만든다는 뜻이에요. 그래서 120 까지가 cost 의 값이 되고, 다음 변수의 이름이 올 자리에 000 이 나와서 걸려요. 파이어폭스의 missing variable name 이 바로 그 말이에요. 120 000 처럼 띄어 적어도, 배열에서 [18, 21 23] 처럼 쉼표를 빠뜨려도 크롬은 같은 글을 내요. 그 숫자를 안 쓰는 다른 줄까지 하나도 돌지 않아요.',
    tips: ['const 나 let 이 없는 줄이 더 위험해요. cost = 120,500 은 오류도 없이 cost 에 120 만 담아요.', '화면에 120,000 으로 보이려면 코드에는 그냥 적고 toLocaleString() 으로 바꿔 보여 줘요.', "이름에 든 숫자를 띄어 적어도 나와요. 'let day 1' 이 아니라 let day1 로 붙여요."],
    bad: `const cost = 120,000;

console.log(cost);`,
    code: `const cost = 120_000;

console.log(cost);`,
    says: ['SyntaxError: Unexpected number', "SyntaxError: Unexpected number '000'. Expected a parameter pattern or a ')' in parameter list.", 'SyntaxError: missing variable name, got numeric literal'],
    err: '^(?![^]*(?:JSON|an argument list))[^]*(?:unexpected (?:number(?!\\w)|token: numeric literal)|variable name, got numeric literal)',
    see: ['numeric-separator', 'number-literals', 'to-locale-string', 'const', 'why-parseint-comma', 'msg-unexpected-string'],
    kw: '넘버 천 단위 쉼표 콤마 가격 금액 띄어쓰기 빈칸 언더바 숫자 적기 안됨',
    mdn: 'Web/JavaScript/Reference/Errors/Unexpected_token',
  },
  {
    id: 'msg-destructure-target', name: 'Invalid destructuring assignment target', ko: '나눠 담을 곳이 틀림', cat: 'msg', lv: 3, kind: 'msg',
    easy: '객체를 풀어 담는 { } 에서 콜론 뒤에 변수가 아닌 값을 적었어요. 비었을 때 쓸 값은 콜론이 아니라 = 뒤에 적어요.',
    pro: 'destructuring 은 객체나 배열을 풀어 변수에 나눠 담는 일이고, target 은 담길 자리예요. 콜론 뒤는 담을 변수의 이름이 오는 자리라서 days: 3 은 days 를 꺼내 3 에 담으라는 말이 돼요. 배열을 풀 때 [start, end()] 처럼 함수를 부른 것을 두어도 막혀요. const 로 새로 만들면서 틀리면 사파리와 파이어폭스는 숫자나 문자열이 엉뚱한 자리에 있다고만 해요. 그래도 고칠 곳은 콜론 뒤예요.',
    tips: ['다른 이름과 기본값을 함께 적을 때는 { days: nights = 3 } 이에요. 콜론이 먼저, = 가 나중이에요.', '이미 만든 변수에 담는 줄은 ( ) 로 통째로 감싸요. { 로 시작하면 블록으로 읽혀서 다른 오류가 나요.'],
    bad: `const trip = { city: '제주' };
let city;
let days;

({ city, days: 3 } = trip);
console.log(city, days);`,
    code: `const trip = { city: '제주' };
let city;
let days;

({ city, days = 3 } = trip);
console.log(city, days);`,
    says: ['SyntaxError: Invalid destructuring assignment target', 'SyntaxError: Invalid destructuring assignment target.', 'SyntaxError: invalid destructuring target'],
    err: 'invalid destructuring (?:assignment )?target',
    see: ['destructuring-object', 'destructuring-array', 'default-parameters', 'make-swap', 'msg-destructure', 'msg-invalid-left'],
    kw: '구조분해오류 디스트럭처링 할당 기본값 안됨 콜론 등호 타겟 객체 풀기',
    mdn: 'Web/JavaScript/Reference/Operators/Destructuring',
  },
  {
    id: 'msg-bigint-decimal', name: 'The number x cannot be converted to a BigInt because it is not an integer', ko: '소수를 BigInt 로 바꿈', cat: 'msg', lv: 3, kind: 'msg',
    easy: 'BigInt 는 정수만 담는데 소수점이 붙은 수를 넣었어요. Math.round() 로 정수를 만든 다음에 BigInt() 에 넣어요.',
    pro: "'The number' 뒤가 넣은 값이에요. 45000 에 1.1 을 곱하면 49500 일 것 같지만 그렇지 않아요. 컴퓨터는 1.1 을 딱 맞게 담지 못해서 끝에 0.00000000001 이 남아요. 늘 반올림해서 보여 주던 값이면 이 글을 보고서야 소수인 줄 알게 돼요. 그 자리에 NaN 이나 Infinity 가 보이면 소수가 아니라 앞의 셈이 잘못된 거예요. 사파리는 어떤 값이었는지 말해 주지 않으니 넣기 전에 찍어 봐요.",
    tips: ['처음부터 BigInt 로 셈하면 소수가 안 생겨요. 45000n * 11n / 10n 은 딱 49500n 이에요.', '9007199254740991 을 넘는 수는 숫자로 적는 순간 끝자리가 달라질 수 있어요. 따옴표로 감싼 글로 넣어요.'],
    bad: `const cost = 45000 * 1.1;

console.log(BigInt(cost));`,
    code: `const cost = 45000 * 1.1;

console.log(BigInt(Math.round(cost)));`,
    says: ['RangeError: The number 49500.00000000001 cannot be converted to a BigInt because it is not an integer', 'RangeError: Not an integer', "RangeError: 49500.00000000001 can't be converted to BigInt because it isn't an integer"],
    err: "(?:cannot be converted to a|can't be converted to) BigInt because|^(?:Uncaught )?(?:RangeError: )?Not an integer(?!\\w)",
    see: ['bigint', 'math-round', 'floating-point', 'number-is-integer', 'number-max-safe', 'msg-bigint-text'],
    kw: '빅인트 소수점 정수 아님 반올림 변환 안됨 인티저 부가세 계산',
    mdn: 'Web/JavaScript/Reference/Errors/Cant_be_converted_to_BigInt_because_it_isnt_an_integer',
  },
  {
    id: 'msg-bigint-text', name: 'Cannot convert x to a BigInt', ko: 'BigInt 로 못 읽는 글', cat: 'msg', lv: 3, kind: 'msg',
    easy: '숫자가 아닌 글자가 섞인 문자열을 BigInt() 에 넣었어요. 쉼표나 단위를 지우고 숫자만 남겨서 넣어요.',
    pro: '\'Cannot convert\' 뒤가 넣은 문자열이에요. 못 읽는 글자가 하나만 있어도 멈춰요. NaN 을 돌려주는 Number() 나, 읽은 데까지만 돌려주는 parseInt() 와 달라요. 소수점이 든 1.5 도, 코드에서 쓰던 대로 n 을 붙인 123n 도 글로 넣으면 못 읽어요. 앞뒤의 빈칸은 괜찮고 빈 문자열은 오류 없이 0n 이 돼요. 이름은 SyntaxError 지만 문법 오류와 달리 이 줄에서 멈춰서, try 로 잡을 수 있어요.',
    tips: ['지우기 전에 소수점이 있는 글인지 봐요. 45,000.5 에서 숫자만 남기면 450005 가 돼요.', 'TypeError 로 나오면서 undefined 를 못 바꾼다고 하면 넣은 값이 비어 있어요. 값을 가져온 줄부터 봐요.'],
    bad: `const price = '45,000원';

const cost = BigInt(price);
console.log(cost * 3n);`,
    code: `const price = '45,000원';

const cost = BigInt(price.replace(/\\D/g, ''));
console.log(cost * 3n);`,
    says: ['SyntaxError: Cannot convert 45,000원 to a BigInt', 'SyntaxError: Failed to parse String to BigInt', 'SyntaxError: invalid BigInt syntax'],
    err: 'Cannot convert .* to a BigInt(?!\\w)|parse String to BigInt|invalid BigInt syntax|Invalid argument type in ToBigInt|can\'t convert .* to BigInt(?!\\w)',
    see: ['bigint', 'string-replace', 'regex-digit', 'number-convert', 'input-value', 'msg-bigint-decimal'],
    kw: '빅인트 문자열 변환 안됨 쉼표 콤마 원 단위 제거 숫자만 남기기 파싱',
    mdn: 'Web/JavaScript/Reference/Errors/Invalid_BigInt_syntax',
  },
  {
    id: 'msg-bigint-zero', name: 'Division by zero', ko: '0n 으로 나눔', cat: 'msg', lv: 3, kind: 'msg',
    easy: 'BigInt 를 0n 으로 나눴어요. 보통 숫자는 Infinity 가 되지만 BigInt 에는 그런 값이 없으니, 나누기 전에 0n 인지 봐요.',
    pro: 'division 은 나누기예요. 사파리가 말하는 divisor 는 나누는 쪽의 수예요. 나머지를 구하는 % 에서도 같은 글이 나와요. 0n 은 직접 적지 않아도 생겨요. BigInt 의 나눗셈은 소수점 아래를 버려서 1n / 2n 이 0n 이에요. 빈 입력 칸의 글을 BigInt() 에 넣어도 0n 이에요. 그러니 나누는 줄만 보지 말고, 나누는 수를 만든 줄까지 거슬러 올라가 봐요.',
    tips: ['숫자로 하던 셈을 BigInt 로 바꾼 뒤에 잘 나요. 전에는 Infinity 나 NaN 이 조용히 지나가던 자리예요.', '먼저 곱하고 나중에 나눠요. total / 100n * 3n 보다 total * 3n / 100n 이 덜 버려져요.'],
    bad: `const total = 90000n;
const people = 0n;

console.log(total / people);`,
    code: `const total = 90000n;
const people = 0n;

console.log(people > 0n ? total / people : '아직 아무도 없어요');`,
    says: ['RangeError: Division by zero', 'RangeError: 0 is an invalid divisor value.', 'RangeError: BigInt division by zero'],
    err: 'division by zero|0 is an invalid divisor',
    see: ['bigint', 'op-arithmetic', 'op-remainder', 'infinity', 'op-ternary', 'msg-bigint-mix'],
    kw: '빅인트 나누기 0 디비전 제로 나눗셈 오류 나머지 인원수 평균',
    mdn: 'Web/JavaScript/Reference/Errors/BigInt_division_by_zero',
  },
  {
    id: 'msg-super-outside', name: "'super' keyword unexpected here", ko: 'super 를 못 쓰는 자리', cat: 'msg', lv: 3, kind: 'msg',
    easy: '부모가 없는 클래스에서 super() 를 불렀어요. class 줄에 extends 와 부모 클래스의 이름을 빠뜨렸는지 봐요.',
    pro: 'keyword unexpected here 는 이 자리에 올 수 없는 낱말이라는 뜻이에요. 괄호를 붙인 super() 는 extends 가 있는 클래스의 constructor 에서만 돼요. super.show() 처럼 점을 붙이는 꼴은 클래스와 객체에 짧게 적은 메서드에서 돼요. 그래서 show: function () { } 로 적은 함수에서는 막혀요. 메서드 안에 또 만든 function 도 마찬가지예요. 파이어폭스는 괄호 꼴과 점 꼴을 나눠서 알려 줘요. 화살표 함수는 바깥 메서드의 super 를 그대로 써서 괜찮아요.',
    tips: ['메서드 안의 콜백에서 부모를 불러야 하면 function 을 화살표 함수로 바꿔요.', '이어받은 것이 없는 클래스면 super() 줄을 지워요. 다른 코드에서 옮겨 올 때 딸려 오곤 해요.', '코드를 읽는 동안 걸려서 클래스를 한 번도 안 써도 나요. 같은 파일의 다른 코드도 함께 멈춰요.'],
    bad: `class Trip {
  constructor(city) {
    this.city = city;
  }
}

class SeaTrip {
  constructor(city) {
    super(city);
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
    says: ["SyntaxError: 'super' keyword unexpected here", 'SyntaxError: super is not valid in this context.', 'SyntaxError: super() is only valid in derived class constructors'],
    err: "'super' keyword unexpected|super is not valid in this context|super\\(\\) is only valid in derived|super property accesses only valid within",
    see: ['super', 'extends', 'constructor', 'method', 'arrow-function', 'msg-super-first'],
    kw: '슈퍼 상속 익스텐즈 빠뜨림 부모 클래스 컨스트럭터 안됨 키워드 콜백',
    mdn: 'Web/JavaScript/Reference/Errors/Bad_super_call',
  },
  {
    id: 'msg-shorthand-init', name: 'Invalid shorthand property initializer', ko: '객체에 = 를 씀', cat: 'msg', lv: 2, kind: 'msg',
    easy: "객체의 이름과 값 사이에 콜론 대신 = 를 적었어요. 객체를 만들 때는 { city: '제주' } 처럼 콜론으로 이어요.",
    pro: 'shorthand property 는 { city } 처럼 이름만 적은 속성이에요. 거기에 initializer, 곧 = 와 값을 붙일 수 없다는 말이에요. 똑같이 생긴 { city = \'제주\' } 가 맞는 자리도 있어서 헷갈려요. const { city = \'제주\' } = trip 처럼 객체를 풀어 담을 때는 = 가 기본값을 뜻해요. 클래스의 { } 안에서도 콜론이 아니라 = 를 써요. 사파리와 파이어폭스는 콜론이 와야 한다고 바로 알려 줘요.',
    tips: ['변수를 묶어 객체로 옮길 때 잘 나요. 줄 끝의 세미콜론도 쉼표로 바꿔야 해요.', '크롬은 = 가 있는 줄을 가리켜요. 그 줄부터 아래로 = 가 더 있는지 한꺼번에 봐요.', '고칠 곳이 하나라도 남으면 화면이 처음 모습 그대로예요. 단추를 눌러도 아무 일이 없어요.'],
    bad: `const trip = {
  city = '제주',
  days = 3,
};

console.log(trip);`,
    code: `const trip = {
  city: '제주',
  days: 3,
};

console.log(trip);`,
    says: ['SyntaxError: Invalid shorthand property initializer', "SyntaxError: Unexpected token '='. Expected a ':' following the property name 'city'.", 'SyntaxError: missing : after property id'],
    err: "Invalid shorthand property|Expected a ':' following the property name|missing : after property id",
    see: ['object-literal', 'property-shorthand', 'op-assign', 'destructuring-object', 'class-fields', 'msg-unexpected-token'],
    kw: '쇼트핸드 이니셜라이저 콜론 등호 객체 만들기 안됨 이퀄 속성 초기화',
    mdn: 'Web/JavaScript/Reference/Errors/Missing_colon_after_property_id',
  },
  {
    id: 'msg-reserved-word', name: "Unexpected token 'class'", ko: '이름으로 쓴 예약어', cat: 'msg', lv: 2, kind: 'msg',
    easy: 'JS 가 문법에 쓰려고 맡아 둔 낱말을 변수 이름으로 적었어요. class 대신 seatClass 처럼 다른 이름을 지어요.',
    pro: '따옴표 안이 이름으로 쓴 낱말이에요. class, default, delete, new, this, in 같은 낱말은 변수나 함수의 이름이 될 수 없어요. 사파리와 파이어폭스는 변수 이름이 문제라고 또렷하게 말해 줘요. 객체의 속성 이름으로는 괜찮아서 ticket.class 는 맞아요. 그래서 객체를 풀어 담을 때 자주 걸려요. const { class } = ticket 은 안 돼요. 콜론 뒤에 새 이름을 적어 const { class: seat } = ticket 으로 받아요.',
    tips: ['따옴표 안이 else 나 catch 면 이름 문제가 아니에요. 그 앞에서 중괄호의 짝이 어긋났거나 세미콜론이 끼어든 거예요.', '편집기에서 변수 이름이 const 와 같은 색으로 보이면 예약어예요. 돌려 보기 전에 알 수 있어요.'],
    bad: `const class = '일반석';

console.log(class);`,
    code: `const seatClass = '일반석';

console.log(seatClass);`,
    says: ["SyntaxError: Unexpected token 'class'", "SyntaxError: Cannot use the keyword 'class' as a lexical variable name.", "SyntaxError: missing variable name, got keyword 'class'"],
    err: "Unexpected token '(?:class|default|delete|new|this|in|case|with|null|true|false|void|typeof|super)'|Cannot use the keyword '|destructuring syntax for keyword|variable name, got (?:keyword|reserved word|null|boolean) |\\w is an invalid identifier",
    see: ['reserved-words', 'naming', 'destructuring-object', 'html:attr-class', 'msg-strict-reserved', 'msg-unexpected-token'],
    kw: '예약어 키워드 변수 이름 안됨 클래스 디폴트 딜리트 이름 짓기 못 쓰는 낱말',
    mdn: 'Web/JavaScript/Reference/Errors/No_variable_name',
  },
  {
    id: 'msg-strict-reserved', name: 'Unexpected strict mode reserved word', ko: '엄격 모드의 예약어', cat: 'msg', lv: 3, kind: 'msg',
    easy: '엄격 모드에서만 막아 둔 낱말을 변수 이름으로 적었어요. package 대신 tourPackage 처럼 다른 이름을 써요.',
    pro: 'strict mode 는 엄격 모드, reserved word 는 예약어예요. implements, interface, let, package, private, protected, public, static, yield 아홉 낱말이 그래요. 보통 스크립트에서는 이름으로 써도 넘어가요. 그러다 파일을 모듈로 바꾸면 그때부터 이 글이 떠요. 모듈과 클래스 안은 적지 않아도 늘 엄격 모드예요. 크롬은 어느 낱말인지 말해 주지 않아요. 오류가 난 줄에서 위의 아홉을 찾거나 사파리나 파이어폭스로 열어 봐요.',
    tips: ["속성 이름은 그대로 둬도 돼요. trip.package 나 { package: '2박 3일' } 은 엄격 모드에서도 맞아요.", "eval 과 arguments 도 이름으로 못 써요. 이때는 'Unexpected eval or arguments in strict mode' 라고 나와요."],
    bad: `'use strict';
const package = '제주 2박 3일';

console.log(package);`,
    code: `'use strict';
const tourPackage = '제주 2박 3일';

console.log(tourPackage);`,
    says: ['SyntaxError: Unexpected strict mode reserved word', "SyntaxError: Cannot use the reserved word 'package' as a lexical variable name in strict mode.", 'SyntaxError: package is a reserved identifier'],
    err: "strict mode reserved word|reserved (?:word|name) '\\w+' (?:as .* )?in strict mode|(?:^|[\\s:])(?!await )\\S+ is a reserved identifier|unexpected eval or arguments|variable named (?:eval|arguments) in strict|'(?:eval|arguments)' can't be defined",
    see: ['strict-mode', 'reserved-words', 'module-script', 'naming', 'msg-reserved-word', 'msg-strict-octal'],
    kw: '스트릭트 엄격모드 예약어 모듈로 바꾼 뒤 안됨 패키지 인터페이스 프라이빗 변수명',
    mdn: 'Web/JavaScript/Reference/Errors/Reserved_identifier',
  },
  {
    id: 'msg-strict-delete', name: 'Delete of an unqualified identifier in strict mode.', ko: 'delete 로 변수를 지움', cat: 'msg', lv: 3, kind: 'msg',
    easy: 'delete 는 객체의 속성을 지우는 말인데 변수에 썼어요. 변수를 비우려면 null 을 넣고, 속성을 지우려면 delete trip.city 꼴로 적어요.',
    pro: 'unqualified 는 앞에 아무것도 붙지 않았다는 뜻이에요. trip.city 의 trip 처럼 어디에 든 것인지를 밝히지 않고 이름만 적었다는 말이에요. 엄격 모드가 아니면 오류 없이 false 를 돌려주고 변수는 그대로 남아요. 지운 줄 알고 넘어가기 쉬워서 엄격 모드에서는 막아요. 변수는 손으로 지울 일이 거의 없어요. 자기가 든 { } 가 끝나면 더는 쓸 수 없고, 쓰던 메모리도 브라우저가 알아서 치워요.',
    tips: ["Map 에 넣은 것은 delete 연산자가 아니라 map.delete('제주') 로 지워요.", '큰 배열을 일찍 놓아주고 싶으면 const 대신 let 으로 만들고, 다 쓴 뒤에 null 을 넣어요.'],
    bad: `'use strict';
let city = '제주';

delete city;
console.log(city);`,
    code: `'use strict';
let city = '제주';

city = null;
console.log(city);`,
    says: ['SyntaxError: Delete of an unqualified identifier in strict mode.', "SyntaxError: Cannot delete unqualified property 'city' in strict mode.", "SyntaxError: applying the 'delete' operator to an unqualified name is deprecated"],
    err: "delete (?:of an )?unqualified|'delete' operator to an unqualified",
    see: ['op-delete', 'scope', 'null', 'strict-mode', 'map', 'msg-delete-property'],
    kw: '딜리트 변수 삭제 안됨 지우기 없애기 메모리 비우기 언퀄리파이드',
    mdn: 'Web/JavaScript/Reference/Errors/Delete_in_strict_mode',
  },
  {
    id: 'msg-strict-octal', name: 'Octal literals are not allowed in strict mode.', ko: '0 으로 시작한 숫자', cat: 'msg', lv: 3, kind: 'msg',
    easy: '숫자 앞에 0 을 붙여 적었어요. 07 이 아니라 7 로 적고, 두 자리로 맞추는 일은 화면에 보여 줄 때 해요.',
    pro: 'octal literal 은 코드에 바로 적은 8진수예요. 옛 JS 는 0 으로 시작하는 수를 8진수로 읽었어요. 그래서 엄격 모드가 아니면 010 이 오류도 없이 8 이 돼요. 헷갈리기 쉬워서 엄격 모드와 모듈에서는 막아요. 08 과 09 는 8진수에 없는 숫자라 크롬이 달리 말해요. \'Decimals with leading zeros\' 로 시작하는 글이 그것이고, 고치는 법은 같아요. 8진수가 정말 필요하면 0o17 처럼 0o 를 붙여 적어요.',
    tips: ["화면에 07 로 보이려면 String(month).padStart(2, '0') 으로 글을 만들어요.", '전화번호처럼 0 으로 시작하는 번호는 따옴표로 감싸서 글로 담아요. 숫자로는 맨 앞의 0 을 못 담아요.', "글 안에 적은 '\\033' 도 8진수라 막혀요. '\\x1b' 로 바꾸면 같은 글자예요."],
    bad: `'use strict';
const month = 07;

console.log(\`\${month}월에 떠나요.\`);`,
    code: `'use strict';
const month = 7;

console.log(\`\${month}월에 떠나요.\`);`,
    says: ['SyntaxError: Octal literals are not allowed in strict mode.', 'SyntaxError: Decimal integer literals with a leading zero are forbidden in strict mode', 'SyntaxError: "0"-prefixed octal literals are deprecated; use the "0o" prefix instead'],
    err: "octal (?:literals|escape sequences) (?:are not allowed|are deprecated|can't be used)|decimals with leading zeros|with a leading zero are forbidden|only valid numeric escape in strict mode",
    see: ['number-literals', 'string-pad-start', 'strict-mode', 'string-escape', 'msg-strict-reserved', 'msg-unexpected-number'],
    kw: '8진수 팔진수 옥탈 앞에 0 붙이기 날짜 월 두 자리 전화번호 영으로 시작 안됨',
    mdn: 'Web/JavaScript/Reference/Errors/Deprecated_octal_literal',
  },
  {
    id: 'msg-duplicate-param', name: 'Duplicate parameter name not allowed in this context', ko: '같은 이름으로 두 번 받음', cat: 'msg', lv: 2, kind: 'msg',
    easy: '함수의 ( ) 안에 같은 이름을 두 번 적었어요. 받는 값마다 from 과 to 처럼 서로 다른 이름을 붙여요.',
    pro: "parameter 는 함수가 받는 값의 이름이고 duplicate 는 겹쳤다는 뜻이에요. 'in this context' 는 겹쳐도 봐주는 자리가 따로 있다는 말이에요. 화살표 함수와 메서드, 엄격 모드, 기본값이나 { } 로 풀어 받는 함수에서는 늘 막아요. 나머지 옛날식 function 은 오류 없이 뒤의 값만 남겨요. 서울과 제주를 넣어도 두 자리에 모두 제주가 나와서, 막아 주는 것보다 훨씬 찾기 어려워요.",
    tips: ['안 쓰는 값을 _ 로 적는 버릇도 두 개부터는 걸려요. (_day, _city) 처럼 이름을 붙여요.', '받는 값이 많아서 겹쳤다면 객체 하나로 받아요. 넣는 쪽에서도 무엇이 무엇인지 보여요.'],
    bad: `const move = (city, city) => {
  console.log(\`\${city}에서 \${city}로 가요.\`);
};

move('서울', '제주');`,
    code: `const move = (from, to) => {
  console.log(\`\${from}에서 \${to}로 가요.\`);
};

move('서울', '제주');`,
    says: ['SyntaxError: Duplicate parameter name not allowed in this context', "SyntaxError: Duplicate parameter 'city' not allowed in an arrow function.", 'SyntaxError: duplicate argument names not allowed in this context'],
    err: 'duplicate (?:parameter|argument names|formal argument)|Cannot declare a parameter named .* already been declared',
    see: ['parameters', 'arrow-function', 'idea-options-object', 'strict-mode', 'msg-already-declared', 'msg-rest-last'],
    kw: '매개변수 이름 겹침 중복 파라미터 인자 언더바 두 번 같은 이름',
    mdn: 'Web/JavaScript/Reference/Errors/Duplicate_parameter',
  },
  {
    id: 'msg-undefined-label', name: "Undefined label 'x'", ko: '없는 이름표로 나감', cat: 'msg', lv: 3, kind: 'msg',
    easy: "break 뒤에 적은 이름표를 찾지 못했어요. 끝낼 반복문 앞에 'outer:' 를 붙여 둬야 break outer 라고 쓸 수 있어요.",
    pro: 'label 은 반복문 앞에 붙이는 이름표예요. break outer 는 outer 가 붙은 반복문까지 한꺼번에 끝내라는 말이에요. 이름표는 지금 코드를 감싼 것 가운데서만 찾아요. forEach() 에 넘긴 콜백은 따로 된 함수라서, 바깥 반복문에 이름표가 있어도 없다고 나와요. 값을 돌려주려고 break city 라고 적어도 걸려요. break 뒤의 낱말은 모두 이름표로 읽어요. 값을 돌려주는 말은 return 이에요.',
    tips: ['겹친 반복을 함수 하나로 빼면 return 으로 한 번에 끝나요. 이름표가 필요 없어져요.', '파이어폭스는 어느 이름표인지 말해 주지 않아요. 철자와 대소문자가 같은지 눈으로 견줘요.'],
    bad: `const cities = ['서울', '부산'];
const days = [1, 2, 3];

for (const city of cities) {
  for (const day of days) {
    if (day === 2) break outer;
    console.log(city, day);
  }
}`,
    code: `const cities = ['서울', '부산'];
const days = [1, 2, 3];

outer: for (const city of cities) {
  for (const day of days) {
    if (day === 2) break outer;
    console.log(city, day);
  }
}`,
    says: ["SyntaxError: Undefined label 'outer'", "SyntaxError: Cannot use the undeclared label 'outer'.", 'SyntaxError: label not found'],
    err: 'Undefined label|undeclared label|label not found',
    see: ['label', 'break', 'continue', 'for-of', 'return', 'msg-break-outside'],
    kw: '라벨 레이블 이중 반복문 빠져나가기 이중 for 문 탈출 브레이크 아우터',
    mdn: 'Web/JavaScript/Reference/Errors/Label_not_found',
  },
  {
    id: 'msg-continue-outside', name: 'Illegal continue statement: no surrounding iteration statement', ko: '반복문 밖의 continue', cat: 'msg', lv: 2, kind: 'msg',
    easy: 'continue 를 감싼 반복문이 없어요. forEach() 의 콜백에서 이번 차례만 건너뛰려면 continue 대신 return 을 적어요.',
    pro: 'iteration statement 는 for, while, do...while 같은 반복문이에요. forEach() 는 함수를 여러 번 불러 줄 뿐 반복문이 아니에요. 차례마다 콜백을 새로 부르니, return 으로 그 콜백을 끝내면 다음 차례로 넘어가요. map() 에서는 달라요. return 만 적으면 건너뛰지 않고 그 칸에 undefined 가 들어가요. 뺄 것이 있으면 filter() 로 먼저 걸러요. switch 안에서도 break 와 달리 혼자서는 못 써요.',
    tips: ['도중에 그만둘 일도 있으면 for...of 로 바꿔요. continue 와 break 를 그대로 쓸 수 있어요.', "뒤에 'does not denote an iteration statement' 가 붙으면, 이름표를 반복문이 아닌 { } 에 붙인 거예요."],
    bad: `const cities = ['서울', '부산', '제주'];

cities.forEach((city) => {
  if (city === '부산') continue;
  console.log(city);
});`,
    code: `const cities = ['서울', '부산', '제주'];

cities.forEach((city) => {
  if (city === '부산') return;
  console.log(city);
});`,
    says: ['SyntaxError: Illegal continue statement: no surrounding iteration statement', "SyntaxError: 'continue' is only valid inside a loop statement.", 'SyntaxError: continue must be inside loop'],
    err: "Illegal continue statement|'continue' is only valid inside|continue must be inside|Cannot continue to the label",
    see: ['continue', 'array-for-each', 'array-filter', 'for-of', 'vs-for-foreach', 'why-foreach-return', 'msg-break-outside'],
    kw: '컨티뉴 포이치 건너뛰기 넘어가기 안됨 스킵 forEach 다음으로',
    mdn: 'Web/JavaScript/Reference/Errors/Bad_continue',
  },
  {
    id: 'msg-nullish-mix', name: "Unexpected token '||'", ko: '?? 와 || 를 섞음', cat: 'msg', lv: 3, kind: 'msg',
    easy: '?? 와 || 를 괄호 없이 한 식에 섞었어요. 먼저 볼 쪽을 ( ) 로 묶어서 차례를 정해 줘요.',
    pro: "두 연산자는 비었다고 보는 값이 달라요. ?? 는 null 과 undefined 만, || 는 0 과 '' 까지 비었다고 봐요. 그래서 0 ?? 5 || 7 은 앞을 묶으면 7, 뒤를 묶으면 0 이 돼요. JS 는 어느 쪽인지 짐작하지 않고 막아요. && 와 ?? 를 섞어도 마찬가지예요. 따옴표 안에는 섞은 것 가운데 뒤에 적은 기호가 나와요. 크롬만 까닭을 안 알려 줘요. 사파리와 파이어폭스는 괄호가 필요하다고 말해 줘요.",
    tips: ['if (a) || (b) 처럼 조건의 괄호를 일찍 닫아도 크롬은 같은 글을 내요. 조건 전체를 ( ) 하나로 감싸요.', '?? 만 쓰면 몇 개를 이어도 괄호가 필요 없어요. 빈 글까지 거를 때만 || 를 섞어요.'],
    bad: `const saved = null;
const typed = '';

const city = saved ?? typed || '서울';
console.log(city);`,
    code: `const saved = null;
const typed = '';

const city = (saved ?? typed) || '서울';
console.log(city);`,
    says: ["SyntaxError: Unexpected token '||'", "SyntaxError: Unexpected token '||'. Coalescing and logical operators used together in the same expression; parentheses must be used to disambiguate.", 'SyntaxError: cannot use `??` unparenthesized within `||` and `&&` expressions'],
    err: "Unexpected token '(?:\\|\\||\\?\\?|&&)'|Coalescing and logical operators|cannot use `\\?\\?` unparenthesized",
    see: ['op-nullish', 'op-or', 'vs-nullish-or', 'op-group', 'op-precedence', 'msg-unexpected-token'],
    kw: '물음표 두 개 널 병합 또는 연산자 섞기 괄호 빠짐 우선순위 기본값 안됨',
    mdn: 'Web/JavaScript/Reference/Errors/Cant_use_nullish_coalescing_unparenthesized',
  },
  {
    id: 'msg-regex-flags', name: 'Invalid regular expression flags', ko: '없는 정규식 플래그', cat: 'msg', lv: 2, kind: 'msg',
    easy: '정규식 뒤에 없는 플래그가 붙었어요. 정규식을 쓴 적이 없다면 / 로 시작하는 주소에 따옴표를 빠뜨린 거예요.',
    pro: "따옴표 없이 / 로 시작하면 JS 는 다음 / 까지를 정규식으로 읽어요. 그 바로 뒤의 글자는 flags, 곧 찾는 방식을 정하는 글자로 읽어요. 그래서 이 주소는 jeju 의 j 에서 걸려요. 파이어폭스는 걸린 글자까지 알려 줘요. 정규식을 적은 것이 맞다면 d, g, i, m, s, u, v, y 만 쓸 수 있어요. 대문자는 안 되고, 같은 글자를 두 번 적거나 u 와 v 를 함께 적어도 막혀요. new RegExp() 의 둘째 자리가 틀리면 'Invalid flags supplied' 로 시작해요.",
    tips: ['fetch(/api/trips) 처럼 괄호 안에서 빠뜨려도 같아요. 주소와 파일 경로는 늘 따옴표로 감싸요.', '다른 언어에서 빈칸을 무시하게 하는 x 플래그는 JS 에 없어요. 옮겨 온 정규식이면 x 와 안의 빈칸을 지워요.'],
    bad: `const photo = /trips/jeju.jpg;

console.log(photo);`,
    code: `const photo = '/trips/jeju.jpg';

console.log(photo);`,
    says: ['SyntaxError: Invalid regular expression flags', 'SyntaxError: Invalid regular expression: invalid flags', 'SyntaxError: invalid regular expression flag j'],
    err: 'Invalid regular expression(?:: invalid)? flags?(?!\\w)|Invalid flags supplied to RegExp',
    see: ['regex-flags', 'regex-literal', 'regex-constructor', 'string-literal', 'html:idea-url-path', 'msg-invalid-regex'],
    kw: '정규표현식 깃발 옵션 경로 주소 따옴표 빠짐 슬래시 빗금 이미지 파일 안됨',
    mdn: 'Web/JavaScript/Reference/Errors/Bad_regexp_flag',
  },
  {
    id: 'msg-typed-length', name: 'Invalid typed array length: x', ko: '버퍼를 넘는 칸 수', cat: 'msg', lv: 3, kind: 'msg',
    easy: '바이트 묶음에 남은 것보다 많은 칸을 달라고 했어요. 괄호의 셋째 값은 끝나는 자리가 아니라 칸 수이니, 몇 칸인지 세어 적어요.',
    pro: "length 뒤가 달라고 한 칸 수예요. typed array 는 숫자만 담는 형식화 배열이고, 괄호에는 바이트 묶음과 건너뛸 바이트, 칸 수를 차례로 적어요. 여기서는 5바이트에서 2바이트를 건너뛰었으니 세 칸이 끝이에요. new Uint8Array(-1) 처럼 음수를 넣어도 크롬은 같은 글을 내요. 그때 사파리는 'length cannot be negative' 라고 하고, 파이어폭스는 보통 배열의 칸 수가 틀렸을 때와 똑같이 말해요.",
    tips: ['끝나는 자리로 적고 싶으면 file.subarray(2, 5) 를 써요. 끝을 넘겨 적어도 오류 없이 있는 데까지만 줘요.', "'should be a multiple of 2' 로 끝나면 바이트 수나 건너뛴 바이트가 2 의 배수가 아닌 거예요. Uint16Array 는 한 칸이 2바이트라 5바이트를 못 나눠요."],
    bad: `const file = new Uint8Array([1, 3, 18, 21, 23]);

// 앞의 2바이트를 건너뛰고 온도만
const temps = new Uint8Array(file.buffer, 2, 5);
console.log(temps.join(' '));`,
    code: `const file = new Uint8Array([1, 3, 18, 21, 23]);

// 앞의 2바이트를 건너뛰고 온도만
const temps = new Uint8Array(file.buffer, 2, 3);
console.log(temps.join(' '));`,
    says: ['RangeError: Invalid typed array length: 5', 'RangeError: Length out of range of buffer', 'RangeError: attempting to construct out-of-bounds Uint8Array on ArrayBuffer'],
    err: 'invalid (?:typed array|array buffer) length|length out of range of buffer|construct out-of-bounds|length cannot be negative|should be a multiple of \\d|not a multiple of the element size',
    see: ['typed-array', 'typed-array-subarray', 'array-buffer', 'typed-array-kinds', 'msg-array-length', 'msg-dataview-bounds'],
    kw: '타입드 어레이 형식화배열 바이트 버퍼 길이 크기 넘침 음수 안됨',
    mdn: 'Web/JavaScript/Reference/Global_Objects/TypedArray',
  },
  {
    id: 'msg-dataview-bounds', name: 'Offset is outside the bounds of the DataView', ko: '바이트 끝을 넘어 읽음', cat: 'msg', lv: 3, kind: 'msg',
    easy: 'DataView 로 바이트 묶음의 끝을 넘어서 읽었어요. 반복문의 조건을 <= 로 적었는지, 한 번에 몇 바이트를 읽는지 봐요.',
    pro: 'offset 은 읽기 시작하는 바이트의 자리이고, bounds 는 묶음의 처음과 끝이에요. 시작하는 자리만 안쪽이어서는 모자라요. getInt16() 은 2바이트, getInt32() 는 4바이트가 그 자리부터 다 있어야 해요. 그래서 네 바이트짜리 묶음에서 getInt32(1) 은 자리가 안쪽인데도 걸려요. 배열은 끝을 넘으면 undefined 를 주지만 DataView 는 멈춰요. setInt16() 처럼 쓰는 것도 똑같이 막아요.',
    tips: ['남은 바이트는 view.byteLength - offset 으로 알아요. 파일이 중간에 잘려 왔을 때도 이것으로 걸러요.', '자리는 칸이 아니라 바이트로 세요. 2바이트짜리 수의 셋째 것은 2 가 아니라 4 에 있어요.'],
    bad: `const bytes = new Uint8Array([0, 18, 0, 23]);
const view = new DataView(bytes.buffer);

for (let i = 0; i <= bytes.length; i += 2) {
  console.log(view.getInt16(i));
}`,
    code: `const bytes = new Uint8Array([0, 18, 0, 23]);
const view = new DataView(bytes.buffer);

for (let i = 0; i < bytes.length; i += 2) {
  console.log(view.getInt16(i));
}`,
    says: ['RangeError: Offset is outside the bounds of the DataView', 'RangeError: Out of bounds access', 'RangeError: offset is outside the bounds of the DataView'],
    err: 'outside the bounds of the (?:DataView|buffer)|Out of bounds access|invalid (?:DataView|data view) length',
    see: ['data-view', 'data-view-get-set', 'array-buffer', 'typed-array', 'for', 'msg-typed-length'],
    kw: '데이터뷰 오프셋 범위 벗어남 바이너리 파일 읽기 버퍼 넘침 이진 자료',
    mdn: 'Web/JavaScript/Reference/Global_Objects/DataView',
  },
  {
    id: 'msg-generator-running', name: 'Generator is already running', ko: '돌고 있는 제너레이터', cat: 'msg', lv: 3, kind: 'msg',
    easy: '돌고 있는 제너레이터가 자기 자신을 또 돌리려고 했어요. 안에서 이어 갈 때는 함수를 다시 불러 새 제너레이터를 만들어요.',
    pro: 'generator 는 function* 을 불러서 받은 객체예요. 이 객체는 값 하나를 만드는 동안 next() 를 또 받지 못해요. yield* 와 for...of, 펼치기도 속으로는 next() 를 불러요. 그래서 여기의 yield* days 는 days 가 days 를 기다리는 꼴이 돼요. countdown(n - 1) 로 함수를 부르면 따로 도는 새 객체가 생겨서 괜찮아요. 안에서 부른 다른 함수가 바깥에 둔 그 객체를 건드려도 나요.',
    tips: ['function* 의 { } 안에 제너레이터를 담은 변수 이름이 보이면 거기가 까닭이에요.', 'async function* 에서는 이 오류가 나지 않아요. 부른 차례대로 줄을 세워 두었다가 하나씩 내줘요.'],
    bad: `function* countdown(n) {
  yield n;
  if (n > 1) yield* days;
}

const days = countdown(3);
console.log([...days]);`,
    code: `function* countdown(n) {
  yield n;
  if (n > 1) yield* countdown(n - 1);
}

const days = countdown(3);
console.log([...days]);`,
    says: ['TypeError: Generator is already running', 'TypeError: Generator is executing', 'TypeError: already executing generator'],
    err: 'Generator is (?:already running|executing)|already executing generator',
    see: ['generator', 'yield-star', 'generator-object', 'iterator', 'for-of', 'msg-call-stack'],
    kw: '제네레이터 생성기 일드 재귀 넥스트 next 두 번 실행중 안됨',
    mdn: 'Web/JavaScript/Reference/Errors/Already_executing_generator',
  },
  {
    id: 'msg-spread-iterable', name: 'Spread syntax requires ...iterable[Symbol.iterator] to be a function', ko: '객체를 ( ) 안에 펼침', cat: 'msg', lv: 2, kind: 'msg',
    easy: '함수의 ( ) 안에서 점 셋으로 객체를 펼쳤어요. 배열처럼 하나씩 꺼낼 수 있어야 하니 Object.values() 로 값을 뽑아 펼쳐요.',
    pro: 'Symbol.iterator 는 값을 하나씩 내주는 메서드의 이름이에요. 넣은 것에 그 메서드가 없어서 못 펼친다는 말이에요. 배열, 문자열, Map, Set 에는 있고 { } 로 만든 객체와 숫자에는 없어요. 이 긴 글에는 걸린 이름이 안 나와요. 오류가 난 줄에서 점 셋 바로 뒤를 찾아요. [...weather] 처럼 배열 안에 펼쳤을 때는 크롬도 weather is not iterable 이라고 말해요.',
    tips: ['객체를 통째로 넘기려던 것이면 점 셋을 빼요. show(trip) 으로 넘기고 받는 쪽에서 { city } 로 꺼내요.', '{ ...weather } 처럼 새 객체 안에 펼치는 것은 돼요. 이름까지 그대로 옮겨 담아요.'],
    bad: `const weather = { 서울: 18, 부산: 21, 제주: 23 };

console.log(Math.max(...weather));`,
    code: `const weather = { 서울: 18, 부산: 21, 제주: 23 };

console.log(Math.max(...Object.values(weather)));`,
    says: ['TypeError: Spread syntax requires ...iterable[Symbol.iterator] to be a function', 'TypeError: Spread syntax requires ...iterable[Symbol.iterator] to be a function', 'TypeError: weather is not iterable'],
    err: 'Spread syntax requires|weather is not iterable',
    see: ['op-spread', 'object-values', 'math-max', 'iterator', 'why-math-max-array', 'msg-not-iterable'],
    kw: '스프레드 전개 연산자 점 세개 이터러블 심볼 이터레이터 최댓값 객체 펼치기 안됨',
    mdn: 'Web/JavaScript/Reference/Operators/Spread_syntax',
  },
  {
    id: 'msg-entry-object', name: 'Iterator value x is not an entry object', ko: '[키, 값] 짝이 아님', cat: 'msg', lv: 3, kind: 'msg',
    easy: '객체나 Map 을 만들면서 [키, 값] 짝이 아닌 것을 넣었어요. Object.keys() 말고 Object.entries() 로 얻은 짝을 넣어요.',
    pro: "'Iterator value' 뒤가 걸린 항목이고, entry object 는 [키, 값] 짝이에요. 객체를 Object.keys() 로 풀면 이름만 남아서 다시 묶을 값이 없어요. Object.entries() 로 풀면 거르고 나서도 짝이 그대로예요. new Map(['서울', 18]) 도 같은 글을 내요. 짝의 목록을 받으니 [['서울', 18]] 처럼 대괄호가 두 겹이어야 해요. 사파리는 new Map() 에서 'Type error' 라고만 해서 알아보기 어려워요.",
    tips: ["걸린 것이 '서' 처럼 한 글자면 문자열을 넣은 거예요. new Map('서울', 18) 은 글자를 하나씩 꺼내 봐요.", '이름과 값이 다른 배열에 있으면 먼저 짝을 지어요. names.map((name, i) => [name, temps[i]]) 처럼 묶어요.'],
    bad: `const temps = { 서울: 18, 부산: 21, 제주: 23 };

const warm = Object.keys(temps).filter((city) => temps[city] > 20);
console.log(Object.fromEntries(warm));`,
    code: `const temps = { 서울: 18, 부산: 21, 제주: 23 };

const warm = Object.entries(temps).filter(([, temp]) => temp > 20);
console.log(Object.fromEntries(warm));`,
    says: ['TypeError: Iterator value 부산 is not an entry object', 'TypeError: Object.fromEntries requires the first iterable parameter yields objects', 'TypeError: iterable for Object.fromEntries should have array-like objects'],
    err: 'is not an entry object|iterable parameter yields objects|should have array-like objects|requires that an entry be an Object',
    see: ['object-from-entries', 'object-entries', 'object-keys', 'map', 'array-filter', 'msg-not-iterable'],
    kw: '이터레이터 엔트리 프롬엔트리 맵 만들기 대괄호 두 겹 키 값 쌍 안됨',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Object/fromEntries',
  },
  {
    id: 'msg-redefine-property', name: 'Cannot redefine property: x', ko: '잠긴 속성을 다시 정함', cat: 'msg', lv: 3, kind: 'msg',
    easy: 'Object.defineProperty() 로 만든 속성을 다시 정하려고 했어요. 또 정할 속성이면 처음에 configurable: true 를 적어 둬요.',
    pro: 'property 뒤가 다시 정하려던 이름이에요. defineProperty() 로 새로 만든 속성은 적지 않은 칸이 모두 false 예요. configurable 이 false 면 지울 수도, 설정을 바꿀 수도 없어요. 같은 코드가 두 번 돌 때 자주 만나요. 스크립트를 두 번 불러오면 첫 번째는 지나가고 두 번째가 걸려요. Object.freeze() 로 얼린 객체도 같은 글을 내요. window 의 location 처럼 브라우저가 잠가 둔 속성도 그래요.',
    tips: ["값만 바꿀 거면 writable: true 로 충분해요. 그러면 trip.city = '부산' 으로 넣을 수 있어요.", '내가 적은 적 없는 이름이면 확장 프로그램끼리 부딪힌 것일 수 있어요. 시크릿 창에서 다시 열어 봐요.'],
    bad: `const trip = {};
Object.defineProperty(trip, 'city', { value: '제주' });

Object.defineProperty(trip, 'city', { value: '부산' });
console.log(trip.city);`,
    code: `const trip = {};
Object.defineProperty(trip, 'city', { value: '제주', configurable: true });

Object.defineProperty(trip, 'city', { value: '부산' });
console.log(trip.city);`,
    says: ['TypeError: Cannot redefine property: city', 'TypeError: Attempting to change value of a readonly property.', 'TypeError: can\'t redefine non-configurable property "city"'],
    err: "Cannot redefine property|Attempting to change .* (?:readonly|unconfigurable) property|can't redefine non-configurable",
    see: ['object-define-property', 'object-get-own-property-descriptor', 'object-freeze', 'object-define-properties', 'msg-read-only', 'msg-descriptor-both'],
    kw: '리디파인 재정의 속성 두 번 정의 디파인프로퍼티 컨피규러블 확장 프로그램 충돌',
    mdn: 'Web/JavaScript/Reference/Errors/Cant_redefine_property',
  },
  {
    id: 'msg-descriptor-both', name: 'Invalid property descriptor. Cannot both specify accessors and a value or writable attribute', ko: '값과 get 을 함께 적음', cat: 'msg', lv: 3, kind: 'msg',
    easy: '속성 하나에 담아 둘 값(value)과 읽을 때 부를 함수(get)를 함께 적었어요. 둘 가운데 하나만 남겨요.',
    pro: 'accessors 는 get 과 set 을 함께 부르는 말이에요. 속성은 값을 담아 두거나 함수로 셈해 주거나 둘 가운데 하나라서 섞을 수 없어요. writable 은 담아 둔 값을 바꿔도 되는지 정하는 칸이에요. 그래서 get 옆에 writable: true 를 적어도 같은 글이 나와요. 셈한 속성에 값을 넣는 길도 열고 싶으면 writable 말고 set 을 적어요. enumerable 과 configurable 은 어느 쪽에나 쓸 수 있어요.',
    tips: ['처음 값이 필요하면 바깥 변수에 담아 두고, get 이 그 변수를 돌려주게 해요.', '설정 칸을 늘 다 적는 버릇이 있으면 잘 걸려요. get 을 적을 때는 value 와 writable 을 빼요.'],
    bad: `const trip = { days: 3 };

Object.defineProperty(trip, 'cost', {
  value: 0,
  get: () => trip.days * 40000,
});

console.log(trip.cost);`,
    code: `const trip = { days: 3 };

Object.defineProperty(trip, 'cost', {
  get: () => trip.days * 40000,
});

console.log(trip.cost);`,
    says: ['TypeError: Invalid property descriptor. Cannot both specify accessors and a value or writable attribute, #<Object>', "TypeError: Invalid property.  'value' present on property with getter or setter.", 'TypeError: property descriptors must not specify a value or be writable when a getter or setter has been specified'],
    err: "both specify accessors and a value|present on property with getter or setter|must not specify a value or be writable",
    see: ['object-define-property', 'getter-setter', 'object-define-properties', 'class-getter', 'object-get-own-property-descriptor', 'msg-redefine-property'],
    kw: '디스크립터 설명자 게터 밸류 라이터블 액세서 디파인프로퍼티 같이 못 씀',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Object/defineProperty',
  },
  {
    id: 'msg-weak-map-key', name: 'Invalid value used as weak map key', ko: 'WeakMap 에 글자 키', cat: 'msg', lv: 3, kind: 'msg',
    easy: 'WeakMap 의 키로 글자나 숫자를 넣었어요. 여기에는 객체만 키로 들어가니, 이름으로 찾을 거면 보통 Map 을 써요.',
    pro: "WeakMap 은 키로 쓴 객체를 아무도 안 쓰게 되면 그 짝까지 저절로 치워 줘요. 글자와 숫자는 객체처럼 만들어지고 사라지는 것이 아니라서, 언제 치울지 알 수 없어 받지 않아요. WeakSet 에 글자를 넣으면 끝이 'used in weak set' 으로 나와요. 막는 것은 넣을 때뿐이에요. get('jeju') 와 has('jeju') 는 오류 없이 undefined 와 false 를 줘요. Symbol() 로 만든 심볼은 되고, 어디서나 다시 꺼낼 수 있는 Symbol.for() 는 안 돼요.",
    tips: ['요소마다 무언가를 적어 두려는 것이면 WeakMap 이 맞아요. 요소의 id 말고 요소 자체를 키로 넣어요.', '몇 개 들었는지 세거나 차례로 꺼내야 하면 처음부터 Map 이에요. WeakMap 에는 size 도 forEach() 도 없어요.'],
    bad: `const visits = new WeakMap();

visits.set('jeju', 2);
console.log(visits.get('jeju'));`,
    code: `const visits = new Map();

visits.set('jeju', 2);
console.log(visits.get('jeju'));`,
    says: ['TypeError: Invalid value used as weak map key', 'TypeError: WeakMap keys must be objects or non-registered symbols', 'TypeError: WeakMap key "jeju" must be an object or an unregistered symbol'],
    err: 'used as weak map key|used in weak set|Weak(?:Map key|Set value).{0,60} must be (?:an )?objects?',
    see: ['weak-map', 'map', 'weak-set', 'weak-ref', 'map-vs-object', 'symbol-for'],
    kw: '위크맵 위크셋 약한 맵 키 문자열 숫자 객체만 메모리 안됨',
    mdn: 'Web/JavaScript/Reference/Errors/Key_not_weakly_held',
  },
  {
    id: 'msg-extends-value', name: 'Class extends value undefined is not a constructor or null', ko: '이어받을 클래스가 없음', cat: 'msg', lv: 2, kind: 'msg',
    easy: 'extends 뒤에 적은 것이 클래스가 아니에요. undefined 라고 나오면 이름의 철자와 대문자부터 견줘 봐요.',
    pro: "'extends value' 뒤가 그 자리에 정말로 온 값이에요. constructor 는 new 로 부를 수 있는 것을 말해요. 아예 없는 이름이면 is not defined 라고 나와요. 이 글은 travel.trip 처럼 점으로 꺼낸 것이 비었을 때 나와요. require() 로 서로를 불러오는 두 파일에서도 자주 나요. 먼저 도는 쪽에는 상대의 클래스가 아직 없어요. import 로 그러면 'before initialization' 으로 끝나는 다른 글이 나와요. 사파리는 온 값을 안 알려 줘요.",
    tips: ["'#<Object>' 로 나오면 클래스가 담긴 객체를 통째로 적은 거예요. travel 말고 travel.Trip 처럼 안의 것을 골라요.", '바로 위에 console.log(travel) 을 적어 봐요. 그 이름의 클래스가 정말 들었는지 보여요.'],
    bad: `const travel = {
  Trip: class {
    days = 2;
  },
};

class SeaTrip extends travel.trip {}
console.log(new SeaTrip().days);`,
    code: `const travel = {
  Trip: class {
    days = 2;
  },
};

class SeaTrip extends travel.Trip {}
console.log(new SeaTrip().days);`,
    says: ['TypeError: Class extends value undefined is not a constructor or null', 'TypeError: The superclass is not a constructor.', 'TypeError: class heritage travel.trip is not an object or null'],
    err: 'Class extends value|superclass is not a constructor|class heritage',
    see: ['extends', 'class', 'super', 'module-cycles', 'export-default', 'msg-not-constructor'],
    kw: '클래스 상속 익스텐즈 언디파인드 부모 클래스 순환 참조 임포트 안됨',
    mdn: 'Web/JavaScript/Reference/Classes/extends',
  },
  {
    id: 'msg-promise-resolver', name: 'Promise resolver x is not a function', ko: '함수를 안 준 Promise', cat: 'msg', lv: 2, kind: 'msg',
    easy: 'new Promise() 의 괄호에 함수가 아닌 것을 넣었어요. (resolve) => { } 를 넣고, 할 일은 그 { } 안에 적어요.',
    pro: "'resolver' 뒤가 함수 대신 온 값이에요. 숫자면 setTimeout() 이 돌려준 번호예요. 함수를 넘긴 것이 아니라, 그 자리에서 부르고 받은 값을 넘긴 거예요. '#<Promise>' 면 fetch() 처럼 이미 프로미스인 것을 또 감쌌어요. 감싸지 말고 그대로 await 해요. undefined 면 괄호가 비었거나, 돌려주는 것이 없는 함수를 불렀어요. 파이어폭스는 값 대신 괄호 안의 코드를 그대로 말해 줘요.",
    tips: ['resolve 를 한 번도 안 부르면 오류도 없이 영영 기다려요. 일이 끝나는 자리에서 꼭 불러요.', '몇 초 기다리는 일이면 sleep 함수를 하나 만들어 두고 await sleep(1000) 처럼 써요.'],
    bad: `const ready = new Promise(
  setTimeout(() => '출발해요', 1000),
);

ready.then((text) => console.log(text));`,
    code: `const ready = new Promise((resolve) => {
  setTimeout(() => resolve('출발해요'), 1000);
});

ready.then((text) => console.log(text));`,
    says: ['TypeError: Promise resolver 1 is not a function', 'TypeError: Promise constructor takes a function argument', 'TypeError: setTimeout(...) is not a function'],
    err: 'Promise resolver .* is not a function|Promise constructor takes a function|(?:setTimeout|fetch)\\(\\.\\.\\.\\) is not a function',
    see: ['promise', 'set-timeout', 'sleep', 'promise-resolve', 'promise-with-resolvers', 'msg-not-function'],
    kw: '프로미스 리졸버 리졸브 함수가 아님 셋타임아웃 기다리기 new Promise 안됨',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Promise/Promise',
  },
  {
    id: 'msg-currency-code', name: 'Invalid currency code : x', ko: '틀린 통화 이름', cat: 'msg', lv: 2, kind: 'msg',
    easy: "currency 에 통화의 정해진 이름이 아닌 것을 적었어요. 원은 'KRW', 달러는 'USD' 처럼 영어 세 글자로 적어요.",
    pro: "콜론 뒤가 내가 적은 값이에요. currency code 는 돈의 종류마다 정해 둔 세 글자 이름이라 '₩' 같은 기호도 안 돼요. 그런데 영어 세 글자이기만 하면 더 따지지 않아요. 있지도 않은 'WON' 도 오류 없이 지나가서 'WON 120,000.00' 이 나와요. 소문자 'krw' 는 맞게 읽어요. 파이어폭스는 한글을 '\\uC6D0' 같은 번호로 바꿔 보여 줘요. currency 를 아예 빼면 'Currency code is required' 라는 다른 글이 나와요.",
    tips: ['금액에 WON 이나 .00 이 붙어 나오면 이름을 잘못 적은 거예요. 원은 소수점 아래가 없어서 ₩120,000 으로 나와야 해요.', "120,000원 처럼 뒤에 붙이고 싶으면 cost.toLocaleString('ko-KR') + '원' 이면 돼요."],
    bad: `const won = new Intl.NumberFormat('ko-KR', {
  style: 'currency',
  currency: '원',
});

console.log(won.format(120000));`,
    code: `const won = new Intl.NumberFormat('ko-KR', {
  style: 'currency',
  currency: 'KRW',
});

console.log(won.format(120000));`,
    says: ['RangeError: Invalid currency code : 원', 'RangeError: currency is not a well-formed currency code', 'RangeError: invalid currency code in NumberFormat(): \\uC6D0'],
    err: 'Invalid currency code|well-formed currency code|Currency code is required|currency must be a string|undefined currency in NumberFormat',
    see: ['intl-number-currency', 'intl-number-format', 'to-locale-string', 'make-won', 'html:char-currency', 'msg-locale'],
    kw: '커런시 원화 돈 금액 표시 통화 코드 KRW USD 달러 안됨',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat/NumberFormat',
  },
  {
    id: 'msg-normalize-form', name: 'The normalization form should be one of NFC, NFD, NFKC, NFKD.', ko: '틀린 유니코드 꼴 이름', cat: 'msg', lv: 3, kind: 'msg',
    easy: "normalize() 에 없는 꼴의 이름을 적었어요. 'NFC' 처럼 대문자로 적거나, 괄호를 비우면 저절로 NFC 로 맞춰요.",
    pro: "normalization form 은 같은 글자를 어떤 꼴로 맞출지 정하는 이름이에요. 뒤에 적힌 넷만 받고, 소문자나 빈 문자열도 막아요. 'NFC' 는 '제' 를 한 글자로 모은 꼴이고, 'NFD' 는 ㅈ 과 ㅔ 로 나눈 꼴이에요. K 가 든 둘은 모양만 다른 글자까지 바꿔서 ㎏ 이 kg 이 돼요. 그래서 찾기에는 좋지만 보여 줄 글에는 쓰지 않아요. 사파리는 무엇을 적을 수 있는지 알려 주지 않으니 이 넷을 떠올려요.",
    tips: ['맥에서 온 파일 이름은 눈에 같아 보여도 === 로 다르다고 나올 수 있어요. 양쪽을 모두 normalize() 한 뒤에 견줘요.', "나뉜 한글인지 보려면 length 를 찍어 봐요. '제주' 가 2 가 아니라 4 로 나오면 나뉜 꼴이에요."],
    bad: `// 맥에서 온 파일 이름처럼 자모가 나뉜 글
const file = '제주.jpg'.normalize('NFD');

const name = file.normalize('nfc');
console.log(file.length, name.length);`,
    code: `// 맥에서 온 파일 이름처럼 자모가 나뉜 글
const file = '제주.jpg'.normalize('NFD');

const name = file.normalize('NFC');
console.log(file.length, name.length);`,
    says: ['RangeError: The normalization form should be one of NFC, NFD, NFKC, NFKD.', 'RangeError: argument does not match any normalization form', "RangeError: form must be one of 'NFC', 'NFD', 'NFKC', or 'NFKD'"],
    err: 'normalization form|form must be one of',
    see: ['string-normalize', 'string-length', 'op-strict-equal', 'string-locale-compare', 'html:idea-encoding'],
    kw: '노멀라이즈 정규화 한글 자모 분리 풀어쓰기 맥 파일 이름 깨짐',
    mdn: 'Web/JavaScript/Reference/Errors/Form_must_be_one_of',
  },
  {
    id: 'msg-code-point', name: 'Invalid code point NaN', ko: '없는 글자 번호', cat: 'msg', lv: 3, kind: 'msg',
    easy: 'String.fromCodePoint() 에 글자 번호가 아닌 것을 넣었어요. BE44 처럼 영어가 섞인 번호는 parseInt(code, 16) 으로 숫자로 바꿔 넣어요.',
    pro: "code point 는 글자마다 붙은 유니코드 번호이고, 그 뒤가 넣은 것을 숫자로 읽은 값이에요. 'BE44' 는 앞에 0x 가 없으면 10진수로 읽다가 실패해서 NaN 이 돼요. 번호는 0 부터 0x10FFFF 까지의 정수예요. 음수나 3.5 를 넣으면 NaN 자리에 그 수가 나와요. 사파리는 어떤 값이 틀렸는지 말하지 않아요. String.fromCharCode() 로 바꾸면 오류만 사라지고 엉뚱한 글자가 나와요. 그러면 까닭을 더 찾기 어려워요.",
    tips: ["'U+BE44' 처럼 앞에 두 글자가 붙어 있으면 떼고 바꿔요. parseInt(code.slice(2), 16) 이면 돼요.", "거꾸로 글자의 번호를 알고 싶으면 '비'.codePointAt(0).toString(16) 이에요. be44 가 나와요."],
    bad: `const code = 'BE44';

console.log(String.fromCodePoint(code));`,
    code: `const code = 'BE44';

console.log(String.fromCodePoint(parseInt(code, 16)));`,
    says: ['RangeError: Invalid code point NaN', 'RangeError: Arguments contain a value that is out of range of code points', 'RangeError: NaN is not a valid code point'],
    err: 'Invalid code point|is not a valid code point|out of range of code points',
    see: ['string-from-code-point', 'string-code-point', 'parse-int', 'string-from-char-code', 'html:char-numeric', 'msg-radix'],
    kw: '유니코드 번호 글자로 바꾸기 코드포인트 16진수 이모지 안됨',
    mdn: 'Web/JavaScript/Reference/Errors/Not_a_valid_code_point',
  },
  {
    id: 'msg-radix', name: 'toString() radix argument must be between 2 and 36', ko: '범위를 벗어난 진법', cat: 'msg', lv: 2, kind: 'msg',
    easy: "숫자의 toString() 괄호는 몇 진법으로 적을지 정하는 자리예요. 쉼표를 넣으려고 'ko-KR' 을 적었다면 toLocaleString() 으로 바꿔요.",
    pro: "radix 가 진법이에요. 2 면 0 과 1 로만 적고, 16 이면 색 번호처럼 9 다음에 a 부터 f 를 써요. 숫자 열 개와 영어 스물여섯 글자를 다 쓰면 끝이라 36 이 가장 커요. 'ko-KR' 은 숫자로 바꿀 수 없어서 0 으로 쳐요. 그래서 범위 밖이라고 나와요. 날짜의 toString() 은 괄호 안을 아예 안 봐요. 그래서 거기에 넣은 말은 오류도 없이 무시돼요.",
    tips: ['소수점 아래 한 자리로 줄이려던 것이면 toFixed(1) 이에요. toString(1) 은 1진법으로 읽혀서 막혀요.', '거꾸로 읽는 parseInt(text, 37) 은 오류를 안 내고 NaN 을 줘요. 그쪽은 결과를 꼭 확인해요.'],
    bad: `const cost = 120000;

console.log(cost.toString('ko-KR'));`,
    code: `const cost = 120000;

console.log(cost.toLocaleString('ko-KR'));`,
    says: ['RangeError: toString() radix argument must be between 2 and 36', 'RangeError: toString() radix argument must be between 2 and 36', 'RangeError: radix must be an integer at least 2 and no greater than 36'],
    err: 'radix (?:argument )?must be',
    see: ['to-string-radix', 'to-locale-string', 'to-fixed', 'parse-int', 'make-hex-rgb', 'msg-digits-range'],
    kw: '라딕스 투스트링 천 단위 쉼표 콤마 금액 2진수 16진수 안됨',
    mdn: 'Web/JavaScript/Reference/Errors/Bad_radix',
  },
  {
    id: 'msg-match-all-global', name: 'String.prototype.matchAll called with a non-global RegExp argument', ko: 'g 가 빠진 matchAll', cat: 'msg', lv: 2, kind: 'msg',
    easy: 'matchAll() 에 넣은 정규식에 g 플래그가 없어요. 맞는 곳을 모두 찾는 메서드라서 /\\d+/g 처럼 끝에 g 를 붙여요.',
    pro: "non-global 은 g 가 없다는 말이에요. g 는 처음 하나에서 멈추지 말고 끝까지 찾으라는 표시예요. 없으면 하나만 찾게 되어 이름의 all 과 어긋나니 미리 막아 줘요. replaceAll() 에 g 없는 정규식을 넣어도 이름만 바뀐 같은 글이 나와요. 정규식 대신 '18' 처럼 문자열을 넣으면 g 없이도 모두 찾아요. match() 와 replace() 는 막지 않고 처음 하나만 다뤄요.",
    tips: ["new RegExp(word) 로 만들었다면 둘째 자리에 적어요. new RegExp(word, 'g') 처럼 써요.", '정말 하나만 찾을 거면 g 를 붙이지 말고 match() 로 바꿔요.'],
    bad: `const text = '서울 18도, 부산 21도, 제주 23도';

const found = [...text.matchAll(/\\d+/)];
console.log(found.map((m) => m[0]));`,
    code: `const text = '서울 18도, 부산 21도, 제주 23도';

const found = [...text.matchAll(/\\d+/g)];
console.log(found.map((m) => m[0]));`,
    says: ['TypeError: String.prototype.matchAll called with a non-global RegExp argument', 'TypeError: String.prototype.matchAll argument must not be a non-global regular expression', 'TypeError: matchAll must be called with a global RegExp'],
    err: 'non-global (?:RegExp|regular expression)|must be called with a global RegExp',
    see: ['string-match-all', 'regex-global', 'string-replace-all', 'vs-match-all', 'regex-flags', 'msg-starts-with-regex'],
    kw: '매치올 리플레이스올 모두 찾기 플래그 g 빠짐 글로벌 정규식 안됨',
    mdn: 'Web/JavaScript/Reference/Errors/Requires_global_RegExp',
  },
  {
    id: 'msg-starts-with-regex', name: 'First argument to String.prototype.startsWith must not be a regular expression', ko: '정규식을 안 받는 메서드', cat: 'msg', lv: 2, kind: 'msg',
    easy: 'startsWith() 에 정규식을 넣었어요. 이 메서드는 적은 글자 그대로만 견주니, 정규식으로 보려면 test() 를 써요.',
    pro: "'String.prototype' 뒤가 부른 메서드의 이름이에요. includes() 와 endsWith() 도 똑같이 막아요. 나중에 정규식도 받을 수 있게 바꿀 때를 대비해서, 지금은 아예 멈추게 해 둔 거예요. 정규식에서는 ^ 가 글의 처음, $ 가 끝이에요. 고를 말이 여럿이면 (?: ) 로 묶어야 해요. 묶지 않은 /^jeju|busan/ 은 ^ 가 jeju 에만 걸려요. 그래서 busan 이 가운데 있어도 맞다고 나와요. indexOf() 는 막지 않고 조용히 -1 을 줘요.",
    tips: ["견줄 말이 두셋이면 정규식 없이도 돼요. ['jeju', 'busan'].some((p) => file.startsWith(p)) 처럼 써요.", "/jeju/i 로 대소문자를 가리지 않으려던 것이면 소문자로 바꿔서 견줘요. file.toLowerCase().startsWith('jeju') 처럼 써요."],
    bad: `const file = 'jeju-01.jpg';

console.log(file.startsWith(/jeju|busan/));`,
    code: `const file = 'jeju-01.jpg';

console.log(/^(?:jeju|busan)/.test(file));`,
    says: ['TypeError: First argument to String.prototype.startsWith must not be a regular expression', 'TypeError: Argument to String.prototype.startsWith cannot be a RegExp', "TypeError: Invalid type: first can't be a Regular Expression"],
    err: "First argument to .* must not be a regular expression|cannot be a RegExp|can't be a Regular Expression",
    see: ['string-starts-with', 'regex-test', 'regex-start-end', 'regex-or', 'string-includes', 'msg-match-all-global'],
    kw: '스타츠위드 인클루드 엔즈위드 정규표현식 시작하는지 첫 글자 확인 안됨',
    mdn: 'Web/JavaScript/Reference/Global_Objects/String/startsWith',
  },
  {
    id: 'msg-attribute-name', name: "'x' is not a valid attribute name.", ko: '못 쓰는 속성 이름', cat: 'msg', lv: 2, kind: 'msg',
    easy: 'setAttribute() 에 넣은 속성의 이름에 빈칸이 들었어요. 빈칸 자리에 하이픈을 넣어 data-day 처럼 적어요.',
    pro: "콜론 뒤에 따옴표로 감싼 것이 내가 넣은 이름이에요. HTML 은 빈칸이나 =, /, > 를 만나면 속성의 이름이 끝났다고 봐요. 그래서 이 넷은 이름에 넣을 수 없고, 빈 문자열도 안 돼요. 'data-day=3' 처럼 값까지 한꺼번에 적어도 여기서 걸려요. 이름은 첫째 자리에, 값은 둘째 자리에 나눠 넣어요. 조금 지난 브라우저는 '@click' 처럼 기호나 숫자로 시작하는 이름도 막아요. 파이어폭스는 어떤 이름이 틀렸는지 말하지 않으니 넣기 전에 찍어 봐요.",
    tips: ['변수에 담긴 이름이면 앞뒤에 빈칸이나 줄바꿈이 묻어 왔을 수 있어요. trim() 으로 떼고 넣어요.', 'data- 로 시작하는 속성은 card.dataset.day = 3 으로 넣는 쪽이 짧아요. 하이픈을 적을 일이 없어요.'],
    html: `<p id="card">제주</p>`,
    bad: `const card = document.querySelector('#card');

card.setAttribute('data day', '3');
console.log(card.outerHTML);`,
    code: `const card = document.querySelector('#card');

card.setAttribute('data-day', '3');
console.log(card.outerHTML);`,
    says: ["InvalidCharacterError: Failed to execute 'setAttribute' on 'Element': 'data day' is not a valid attribute name.", "InvalidCharacterError: Invalid attribute name: 'data day'", 'InvalidCharacterError: Element.setAttribute: Invalid attribute name'],
    err: 'is not a valid attribute name|Invalid attribute name',
    see: ['get-attribute', 'dataset', 'html:attr-data', 'vs-attribute-property', 'string-trim', 'msg-tag-name'],
    kw: '셋어트리뷰트 어트리뷰트 이름 빈칸 공백 띄어쓰기 데이터 속성 안됨',
    mdn: 'Web/API/Element/setAttribute',
  },
  {
    id: 'msg-tag-name', name: "The tag name provided ('x') is not a valid name.", ko: '꺾쇠까지 적은 태그', cat: 'msg', lv: 2, kind: 'msg',
    easy: "createElement() 에 태그의 이름 말고 다른 것까지 적었어요. '<li>' 가 아니라 'li' 처럼 이름만 넣어요.",
    pro: "괄호 안에 따옴표로 감싼 것이 내가 넣은 글이에요. createElement() 는 글을 HTML 로 읽지 않고, 그 이름의 빈 요소를 하나 만들 뿐이에요. 그래서 꺾쇠도, 이름 옆에 붙인 속성도 이름의 일부로 읽다가 걸려요. class 와 글자는 만든 다음에 className 과 textContent 로 채워요. 'li.rain' 처럼 점을 찍으면 오류도 없이 이름이 li.rain 인 엉뚱한 태그가 생겨요. 사파리는 무엇을 넣었는지 말해 주지 않아요.",
    tips: ["태그를 통째로 넣고 싶으면 bag.insertAdjacentHTML('beforeend', '<li>우산</li>') 을 써요.", '변수로 이름을 넣을 때는 값을 먼저 봐요. undefined 가 들어가면 오류 없이 undefined 라는 태그가 생겨요.'],
    html: `<ul id="bag">
  <li>지도</li>
</ul>`,
    bad: `const item = document.createElement('<li>');

item.textContent = '우산';
document.querySelector('#bag').append(item);`,
    code: `const item = document.createElement('li');

item.textContent = '우산';
document.querySelector('#bag').append(item);`,
    says: ["InvalidCharacterError: Failed to execute 'createElement' on 'Document': The tag name provided ('<li>') is not a valid name.", 'InvalidCharacterError: The string contains invalid characters.', 'InvalidCharacterError: Document.createElement: Invalid element name'],
    err: 'tag name provided .* is not a valid name|The string contains invalid characters|Invalid element name',
    see: ['create-element', 'insert-adjacent-html', 'append', 'class-list', 'msg-attribute-name', 'msg-append-child'],
    kw: '크리에이트 엘리먼트 태그 만들기 꺾쇠 괄호 요소 이름 InvalidCharacterError 안됨',
    mdn: 'Web/API/Document/createElement',
  },
  {
    id: 'msg-element-name', name: '"x" is not a valid custom element name', ko: '하이픈 없는 태그 이름', cat: 'msg', lv: 3, kind: 'msg',
    easy: '새로 만드는 태그의 이름에 하이픈이 없어요. weather-card 처럼 두 낱말을 하이픈으로 이어서 지어요.',
    pro: "custom element 는 내가 만든 태그예요. 하이픈은 HTML 에 원래 있는 태그와 갈라 주는 표시라서 하나는 꼭 있어야 해요. 나중에 HTML 에 weather 라는 태그가 생겨도 부딪히지 않아요. 첫 글자는 영어 소문자이고, 대문자는 어디에도 못 써요. 그래서 'Weather-Card' 와 '날씨-카드' 는 막히고 'weather-날씨' 는 돼요. 밑줄은 하이픈을 대신하지 못해요. 사파리는 무엇이 빠졌는지까지 짚어 줘요.",
    tips: ['HTML 에 적은 태그와 define() 에 적은 이름이 똑같아야 해요. 다르면 오류도 없이 빈 태그로 남아요.', '오류의 이름은 SyntaxError 지만 문법 오류와 달라요. 앞의 줄은 다 돌았고 define() 을 부른 줄에서 멈춘 거예요.'],
    html: `<weather-card></weather-card>`,
    bad: `class WeatherCard extends HTMLElement {
  connectedCallback() {
    this.textContent = '제주 23도';
  }
}

customElements.define('weather', WeatherCard);`,
    code: `class WeatherCard extends HTMLElement {
  connectedCallback() {
    this.textContent = '제주 23도';
  }
}

customElements.define('weather-card', WeatherCard);`,
    says: ['SyntaxError: Failed to execute \'define\' on \'CustomElementRegistry\': "weather" is not a valid custom element name', 'SyntaxError: Custom element name must contain a hyphen', "SyntaxError: CustomElementRegistry.define: 'weather' is not a valid custom element name"],
    err: 'is not a valid custom element name|Custom element name (?:must|cannot)',
    see: ['custom-elements', 'html:idea-web-components', 'shadow-dom', 'class', 'html:template', 'msg-element-defined'],
    kw: '커스텀 엘리먼트 웹 컴포넌트 새 태그 만들기 이름 규칙 디파인 안됨',
    mdn: 'Web/API/CustomElementRegistry/define',
  },
  {
    id: 'msg-element-defined', name: 'the name "x" has already been used with this registry', ko: '두 번 등록한 새 태그', cat: 'msg', lv: 3, kind: 'msg',
    easy: '같은 이름의 새 태그를 두 번 등록했어요. 등록하는 코드가 왜 두 번 도는지 보고, 이미 있으면 건너뛰게 해요.',
    pro: "registry 는 새 태그의 이름을 적어 두는 명단이에요. 한번 오른 이름은 지우거나 바꿀 수 없고, 페이지를 새로 열어야 비워져요. 같은 파일을 두 번 불러왔거나, 같은 부품이 든 라이브러리가 두 벌 들어 있을 때 나요. 고친 파일만 갈아 끼우는 개발 서버에서도 그 파일이 다시 돌면서 나와요. 이름은 다른데 클래스가 같으면 'this constructor has already been used' 라고 나와요.",
    tips: ['건너뛰면 먼저 등록한 것이 계속 쓰여요. 고친 내용이 안 보이면 페이지를 새로 고쳐요.', '파일 맨 바깥에서 한 번만 부르면 이런 일이 없어요. 함수나 반복문 안에 define() 이 들었는지 봐요.'],
    html: `<weather-card></weather-card>`,
    bad: `function setUp() {
  customElements.define('weather-card', class extends HTMLElement {
    connectedCallback() {
      this.textContent = '제주 23도';
    }
  });
}

setUp();
setUp();`,
    code: `function setUp() {
  if (customElements.get('weather-card')) return;

  customElements.define('weather-card', class extends HTMLElement {
    connectedCallback() {
      this.textContent = '제주 23도';
    }
  });
}

setUp();
setUp();`,
    says: ['NotSupportedError: Failed to execute \'define\' on \'CustomElementRegistry\': the name "weather-card" has already been used with this registry', 'NotSupportedError: Cannot define multiple custom elements with the same tag name', "NotSupportedError: CustomElementRegistry.define: 'weather-card' has already been defined as a custom element"],
    err: 'already been used with this registry|define multiple custom elements|already been defined as a custom element|have the same constructor',
    see: ['custom-elements', 'msg-element-name', 'html:idea-web-components', 'once', 'module-script', 'msg-already-declared'],
    kw: '커스텀 엘리먼트 웹 컴포넌트 중복 등록 두 번 디파인 레지스트리 NotSupportedError',
    mdn: 'Web/API/CustomElementRegistry/define',
  },
  {
    id: 'msg-dialog-open', name: 'The dialog is already open as a non-modal dialog, and therefore cannot be opened as a modal dialog.', ko: '이미 열린 대화 상자', cat: 'msg', lv: 2, kind: 'msg',
    easy: '벌써 열려 있는 dialog 에 showModal() 을 불렀어요. open 을 켠 줄을 지우거나, close() 로 닫고 나서 열어요.',
    pro: "modal 은 뒤쪽을 누를 수 없게 막는 창이고, non-modal 은 막지 않는 창이에요. open 을 켜거나 show() 를 부르면 막지 않는 창으로 열려요. 열린 채로는 막는 창으로 바꿀 수 없어서 멈춰요. HTML 의 dialog 태그에 open 을 적어 둔 채 showModal() 을 불러도 같아요. showModal() 로 연 창에 한 번 더 부르는 것은 괜찮아요. 예전 크롬은 그때도 막으면서 'cannot be opened modally' 로 끝나는 글을 냈어요.",
    tips: ["'The element is not in a Document' 라고 나오면 문서에 안 붙은 dialog 예요. append() 로 먼저 붙여요.", 'open 을 직접 켠 창은 뒤가 눌리고 Esc 로도 안 닫혀요. 여는 일은 showModal() 에, 닫는 일은 close() 에 맡겨요.'],
    html: `<dialog id="tip" aria-label="날씨 알림">
  <p>오후에 비가 와요</p>
  <form method="dialog"><button>닫기</button></form>
</dialog>`,
    bad: `const tip = document.querySelector('#tip');

tip.open = true;
tip.showModal();`,
    code: `const tip = document.querySelector('#tip');

tip.showModal();`,
    says: ["InvalidStateError: Failed to execute 'showModal' on 'HTMLDialogElement': The dialog is already open as a non-modal dialog, and therefore cannot be opened as a modal dialog.", 'InvalidStateError: Cannot call showModal() on an open non-modal dialog.', 'InvalidStateError: HTMLDialogElement.showModal: Cannot call showModal() on an open non-modal dialog.'],
    err: "dialog is already open as|on an open (?:non-)?modal dialog|already has an 'open' attribute",
    see: ['dialog-show-modal', 'html:dialog', 'html:make-modal', 'event-dialog-close', 'dialog-return-value', 'popover-api'],
    kw: '다이얼로그 모달 창 쇼모달 팝업 오픈 속성 InvalidStateError 안 열림',
    mdn: 'Web/API/HTMLDialogElement/showModal',
  },
  {
    id: 'msg-type-node', name: "parameter 1 is not of type 'Element'.", ko: '요소 대신 넣은 글자', cat: 'msg', lv: 2, kind: 'msg',
    easy: "요소를 넣을 자리에 '#city' 같은 글자를 넣었어요. document.querySelector('#city') 로 요소를 찾아서 넣어요.",
    pro: "'parameter 1' 은 괄호의 첫째 값이고, 끝의 'Element' 가 그 자리에 와야 할 종류예요. querySelector() 로 찾아 넣었는데도 나오면 못 찾아서 null 이 들어간 거예요. querySelectorAll() 로 찾은 목록을 통째로 넣어도 같은 글이 나와요. appendChild() 와 new FormData() 도 이 꼴로 말해요. 끝의 종류는 'Node' 나 'HTMLFormElement' 로 바뀌어요. 파이어폭스는 글자나 null 이 오면 종류는 말하지 않고, 객체가 아니라고만 해요.",
    tips: ['찾은 것이 null 이면 스크립트가 요소보다 먼저 돌았는지 봐요. script 태그에 defer 를 붙이면 순서가 맞아요.', '여러 개를 지켜보려면 목록을 돌며 하나씩 걸어요. cards.forEach((card) => observer.observe(card)) 처럼 써요.'],
    html: `<p id="city">제주 23도</p>`,
    bad: `const observer = new IntersectionObserver(([entry]) => {
  console.log('화면에 보여요?', entry.isIntersecting);
});

observer.observe('#city');`,
    code: `const observer = new IntersectionObserver(([entry]) => {
  console.log('화면에 보여요?', entry.isIntersecting);
});

observer.observe(document.querySelector('#city'));`,
    says: ["TypeError: Failed to execute 'observe' on 'IntersectionObserver': parameter 1 is not of type 'Element'.", "TypeError: Argument 1 ('target') to IntersectionObserver.observe must be an instance of Element", 'TypeError: IntersectionObserver.observe: Argument 1 is not an object.'],
    err: "parameter \\d is not of type 'Element'|(?:observe|getComputedStyle|contains|insertAdjacentElement|dispatchEvent|FormData)(?!\\w).{0,60}(?:is not of type|must be an instance of|Argument \\d (?:is not an object|does not implement))",
    see: ['intersection-observer', 'query-selector', 'get-computed-style', 'mutation-observer', 'form-data', 'msg-append-child'],
    kw: '옵저버 옵저브 겟컴퓨티드스타일 폼데이터 요소가 아님 널 타입 엘리먼트 안됨',
    mdn: 'Web/API/IntersectionObserver/observe',
  },
  {
    id: 'msg-dispatch-twice', name: 'The event is already being dispatched.', ko: '보내는 중에 또 보냄', cat: 'msg', lv: 3, kind: 'msg',
    easy: '리스너가 받은 이벤트를 그대로 다른 요소에 또 보냈어요. 클릭을 옮기는 일이면 big.click() 처럼 새로 일으켜요.',
    pro: "dispatched 는 이벤트가 요소들을 차례로 돌고 있다는 말이에요. 이벤트 객체는 지금 어느 요소에 있는지를 스스로 적고 다녀서, 도는 동안에는 다른 길로 못 가요. 클릭이 아니라면 새 객체를 만들어 보내요. new event.constructor(event.type, event) 로 베끼면 눌린 키나 좌표까지 따라와요. 사파리와 파이어폭스는 객체의 상태가 틀렸다고만 해요. 오류가 난 줄에 dispatchEvent() 가 있으면 이 까닭이에요.",
    tips: ['부모에게 알리려던 것이면 보낼 일이 없어요. 이벤트는 저절로 부모로 올라가니 부모에 리스너를 걸어요.', 'setTimeout() 으로 미루면 다 돈 뒤라 같은 객체도 보내져요. 그래도 isTrusted 는 false 로 바뀌어요.'],
    html: `<button id="big">크게 보기</button>
<button id="photo">제주 사진</button>`,
    bad: `const big = document.querySelector('#big');
const photo = document.querySelector('#photo');

big.addEventListener('click', () => console.log('크게 봐요'));
photo.addEventListener('click', (event) => big.dispatchEvent(event));

photo.click();`,
    code: `const big = document.querySelector('#big');
const photo = document.querySelector('#photo');

big.addEventListener('click', () => console.log('크게 봐요'));
photo.addEventListener('click', () => big.click());

photo.click();`,
    says: ["InvalidStateError: Failed to execute 'dispatchEvent' on 'EventTarget': The event is already being dispatched.", 'InvalidStateError: The object is in an invalid state.', 'InvalidStateError: An attempt was made to use an object that is not, or is no longer, usable'],
    err: 'event is already being dispatched|object is in an invalid state|object that is not, or is no longer, usable',
    see: ['dispatch-event', 'event-bubbling', 'custom-event', 'event-is-trusted', 'event-object', 'event-click'],
    kw: '디스패치 이벤트 다시 보내기 전달 넘기기 클릭 대신 누르기 InvalidStateError',
    mdn: 'Web/API/EventTarget/dispatchEvent',
  },
  {
    id: 'msg-canvas-tainted', name: 'Tainted canvases may not be exported.', ko: '남의 그림이 섞인 캔버스', cat: 'msg', lv: 3, kind: 'msg',
    easy: '다른 사이트의 그림을 그린 캔버스라서 그림 파일로 꺼내지 못해요. 주소를 넣기 전에 crossOrigin 을 켜고, 그 서버의 허락도 받아야 해요.',
    pro: "tainted 는 물들었다는 말이에요. 다른 사이트의 그림이 한 번이라도 그려지면 캔버스 전체에 이 표시가 붙어요. 그러면 화면에는 보여도 안을 읽는 일은 모두 막혀요. toDataURL() 과 toBlob(), getImageData() 가 그래요. 로그인한 사람만 보는 그림을 남의 페이지가 읽어 가지 못하게 하려는 거예요. crossOrigin 을 켠 그림은 서버가 Access-Control-Allow-Origin 헤더를 보내야만 떠요. file:// 로 연 페이지에서는 옆에 둔 그림도 남의 것으로 봐요.",
    tips: ['서버를 고칠 수 없으면 그림을 내 사이트에 옮겨 두고 같은 주소에서 불러요.', "getImageData() 의 글은 'tainted by cross-origin data' 로 끝나요. 까닭도 고치는 법도 같아요."],
    html: `<canvas id="card" width="240" height="120"></canvas>`,
    norun: true,
    module: true,
    bad: `const card = document.querySelector('#card');
const photo = new Image();

photo.src = 'https://photo.example.com/jeju.png';
await photo.decode();

card.getContext('2d').drawImage(photo, 0, 0);
console.log(card.toDataURL());`,
    code: `const card = document.querySelector('#card');
const photo = new Image();

photo.crossOrigin = 'anonymous';
photo.src = 'https://photo.example.com/jeju.png';
await photo.decode();

card.getContext('2d').drawImage(photo, 0, 0);
console.log(card.toDataURL());`,
    says: ["SecurityError: Failed to execute 'toDataURL' on 'HTMLCanvasElement': Tainted canvases may not be exported.", 'SecurityError: The operation is insecure.', 'SecurityError: The operation is insecure.'],
    err: 'Tainted canvases may not be exported|canvas has been tainted|The operation is insecure',
    see: ['canvas-to-data-url', 'canvas-draw-image', 'canvas-image-data', 'html:attr-crossorigin', 'idea-same-origin', 'msg-cors'],
    kw: '캔버스 이미지 저장 내려받기 투데이터유알엘 크로스 오리진 오염 안됨',
    mdn: 'Web/HTML/How_to/CORS_enabled_image',
  },
  {
    id: 'msg-play-interrupted', name: 'The play() request was interrupted by a call to pause().', ko: '틀자마자 멈춘 영상', cat: 'msg', lv: 2, kind: 'msg',
    easy: '영상이 시작되기도 전에 pause() 를 불렀어요. play() 앞에 await 를 붙여, 정말로 시작된 다음에 멈춰요.',
    pro: "play() 는 파일을 읽고 첫 장면이 나와야 끝나는 일이라 프로미스를 돌려줘요. 그 전에 pause() 가 끼어들면 AbortError 로 거부돼요. 끝이 'by a new load request' 면 기다리는 사이에 src 를 바꾸거나 load() 를 부른 거예요. 'removed from the document' 면 요소를 화면에서 지운 거예요. 어느 쪽이든 영상 파일이 망가진 것은 아니에요. 사파리는 fetch 를 그만뒀을 때와 비슷하게만 말하니, 오류가 난 곳에 play() 가 있는지 봐요.",
    tips: ['마우스를 올리면 틀고 내리면 멈추는 화면에서 잘 나요. 살짝 스치기만 해도 두 일이 겹쳐요.', "일부러 멈춘 것이면 넘겨도 되는 오류예요. catch 에서 error.name 이 'AbortError' 인 것만 걸러요."],
    html: `<video id="trip" src="jeju.mp4" muted width="240"></video>`,
    module: true,
    bad: `const trip = document.querySelector('#trip');

trip.play();
trip.pause();`,
    code: `const trip = document.querySelector('#trip');

await trip.play();
trip.pause();`,
    says: ['AbortError: The play() request was interrupted by a call to pause(). https://goo.gl/LdLk22', 'AbortError: The operation was aborted.', "AbortError: The fetching process for the media resource was aborted by the user agent at the user's request."],
    err: 'play\\(\\) request was interrupted|fetching process for the media resource was aborted|^AbortError: The operation was aborted\\.$',
    see: ['audio-play', 'media-element', 'html:video', 'media-playback', 'await', 'msg-not-allowed-play'],
    kw: '비디오 오디오 플레이 퍼즈 재생 멈춤 인터럽트 AbortError 영상 안 나옴',
    mdn: 'Web/API/HTMLMediaElement/play',
  },
  {
    id: 'msg-clipboard-focus', name: 'Document is not focused.', ko: '다른 창을 보는 중에 복사', cat: 'msg', lv: 2, kind: 'msg',
    easy: '페이지가 아닌 곳을 누르고 있는 사이에 복사하려고 했어요. 복사는 페이지 안의 단추를 눌렀을 때 하게 해요.',
    pro: "focused 는 누르는 키를 받고 있다는 말이에요. 개발자 도구의 콘솔에서 writeText() 를 부르면, 초점이 페이지가 아니라 콘솔에 있어서 나와요. 시간이 지난 뒤에 저절로 복사하게 했는데 그사이 다른 창을 봐도 그래요. 파이어폭스와 사파리는 초점보다 먼저, 사람이 눌러서 생긴 일인지를 따져요. 단추의 click 안에서 부르면 세 브라우저에서 모두 돼요. 사파리의 글은 소리를 저절로 틀다가 막혔을 때와 똑같아요.",
    tips: ['http 로 연 페이지에는 navigator.clipboard 가 없어서 undefined 를 읽었다는 글이 나와요. https 나 localhost 로 열어요.', '누른 다음에 자료를 받아 와서 복사하면 사파리가 막을 수 있어요. 복사할 글은 누르기 전에 준비해 둬요.'],
    html: `<button id="copy">준비물 복사</button>`,
    norun: true,
    bad: `const list = '우산, 물병, 지도';

navigator.clipboard.writeText(list);`,
    code: `const list = '우산, 물병, 지도';

document.querySelector('#copy').addEventListener('click', () => {
  navigator.clipboard.writeText(list);
});`,
    says: ["NotAllowedError: Failed to execute 'writeText' on 'Clipboard': Document is not focused.", 'NotAllowedError: The request is not allowed by the user agent or the platform in the current context, possibly because the user denied permission.', 'NotAllowedError: Clipboard write was blocked due to lack of user activation.'],
    err: 'Document is not focused|Clipboard (?:write|read) .*blocked|^NotAllowedError: The request is not allowed by the user agent or the platform in the current context, possibly because the user denied permission\\.$',
    see: ['clipboard', 'make-copy-button', 'document-has-focus', 'event-click', 'idea-https', 'msg-not-allowed-play'],
    kw: '클립보드 복사 붙여넣기 라이트텍스트 포커스 초점 콘솔 NotAllowedError 안됨',
    mdn: 'Web/API/Clipboard/writeText',
  },
  {
    id: 'msg-user-gesture', name: 'API can only be initiated by a user gesture.', ko: '저절로 켠 전체 화면', cat: 'msg', lv: 2, kind: 'msg',
    easy: '아무도 누르지 않았는데 전체 화면을 켜려고 했어요. requestFullscreen() 을 단추의 click 안으로 옮겨요.',
    pro: "user gesture 는 사람이 누르거나 키를 치는 일이에요. 열자마자 화면을 덮어 다른 사이트인 척하지 못하게, 이런 기능은 사람이 시작해야만 켜져요. 누르고 몇 초가 지나면 효력이 사라져요. 그래서 click 안이어도 오래 기다린 await 뒤에서 부르면 같은 글이 나와요. 크롬은 이 글을 노란 경고로 적고, 빨간 오류에는 'Permissions check failed' 라고만 해요. 달력을 펼치는 showPicker() 와 마우스를 가두는 requestPointerLock() 도 같은 규칙이에요.",
    tips: ['full.click() 으로 대신 눌러도 안 통해요. 브라우저는 사람이 정말로 누른 것만 쳐줘요.', "눌렀는데 'Disallowed by permissions policy' 가 나오면 iframe 안이에요. iframe 태그에 allow=\"fullscreen\" 을 적어요."],
    html: `<div id="map">제주 지도</div>
<button id="full">크게 보기</button>`,
    norun: true,
    bad: `const map = document.querySelector('#map');

map.requestFullscreen();`,
    code: `const map = document.querySelector('#map');
const full = document.querySelector('#full');

full.addEventListener('click', () => map.requestFullscreen());`,
    says: ["Failed to execute 'requestFullscreen' on 'Element': API can only be initiated by a user gesture.", 'TypeError: Cannot request fullscreen without transient activation.', 'TypeError: Fullscreen request denied'],
    err: 'initiated by a user gesture|Must be handling a user gesture|requires (?:a user gesture|user activation)|without transient activation|Fullscreen request denied|Permissions check failed|short running user-generated event handler',
    see: ['fullscreen', 'make-fullscreen', 'event-is-trusted', 'show-picker', 'pointer-lock', 'html:attr-allowfullscreen'],
    kw: '풀스크린 전체화면 유저 제스처 클릭 없이 저절로 자동 실행 막힘 안됨',
    mdn: 'Web/Security/User_activation',
  },
  {
    id: 'msg-location-denied', name: 'User denied Geolocation', ko: '위치 허락을 못 받음', cat: 'msg', lv: 2, kind: 'msg',
    easy: '사람이 위치를 알려 주지 않겠다고 했어요. 고장이 아니니, 도시를 직접 고르는 것처럼 다른 길을 보여 줘요.',
    pro: "던져지는 오류가 아니에요. getCurrentPosition() 의 둘째 함수가 받는 error.message 예요. 둘째 함수를 안 적으면 거절해도 콘솔이 조용해서 멈춘 것처럼 보여요. 까닭은 error.code 로 갈라요. 1 은 허락을 못 받음, 2 는 위치를 못 알아냄, 3 은 시간이 다 됨이에요. 크롬에서 한번 막아 두면 다시 불러도 묻지 않고 바로 1 이 와요. 그때는 사람이 주소창 옆의 사이트 설정에서 직접 풀어야 해요.",
    tips: ['열자마자 물으면 까닭을 몰라서 거절하기 쉬워요. ‘내 위치로 보기’ 같은 단추를 눌렀을 때 물어봐요.', "'Only secure origins are allowed' 라고 나오면 http 로 연 페이지예요. 묻지도 않고 막으니 https 로 바꿔요."],
    html: `<p id="note">날씨를 볼 도시를 찾고 있어요.</p>`,
    norun: true,
    bad: `const note = document.querySelector('#note');

navigator.geolocation.getCurrentPosition(
  ({ coords }) => (note.textContent = \`위도 \${coords.latitude}\`),
  (error) => console.error(error.message),
);`,
    code: `const note = document.querySelector('#note');

navigator.geolocation.getCurrentPosition(
  ({ coords }) => (note.textContent = \`위도 \${coords.latitude}\`),
  (error) => {
    if (error.code === 1) note.textContent = '도시를 직접 골라 주세요.';
    else console.error(error.message);
  },
);`,
    says: ['User denied Geolocation', 'User denied Geolocation', 'User denied geolocation prompt'],
    err: 'User denied geolocation|Only secure origins are allowed|permission to use Geolocation|Geolocation has been disabled',
    see: ['geolocation', 'permissions-api', 'idea-https', 'event-click', 'msg-user-gesture', 'msg-camera-missing'],
    kw: '지오로케이션 위치 권한 거부 허용 안 함 현재 위치 내 위치 GPS 안됨',
    mdn: 'Web/API/GeolocationPositionError/code',
  },
  {
    id: 'msg-camera-missing', name: 'Requested device not found', ko: '꽂혀 있지 않은 카메라', cat: 'msg', lv: 3, kind: 'msg',
    easy: '이 기기에서 카메라나 마이크를 찾지 못했어요. catch 로 받아서, 사진을 골라 올리는 것처럼 카메라 없이 쓰는 길을 보여 줘요.',
    pro: "device 는 카메라와 마이크를 함께 부르는 말이에요. video 와 audio 를 둘 다 켜 달라고 하면 하나만 없어도 통째로 거부돼요. 허락을 묻기도 전에 나오는 오류라서 거절당한 것과는 달라요. 사람이 거절하면 이름이 NotAllowedError 예요. 사파리는 맞는 기기가 없을 때 OverconstrainedError 라는 다른 이름을 써요. 파이어폭스의 글은 사파리가 요소를 끼워 넣다가 틀렸을 때 내는 글과 똑같아요. 오류가 난 줄에 getUserMedia() 가 있는지 봐요.",
    tips: ["무엇이 있는지는 enumerateDevices() 로 미리 볼 수 있어요. kind 가 'videoinput' 인 것이 카메라예요.", '이름이 NotReadableError 면 기기는 있는데 못 켠 거예요. 다른 프로그램이 쓰고 있는지 봐요.'],
    html: `<video id="view" autoplay muted width="240"></video>
<p id="note"></p>`,
    norun: true,
    module: true,
    bad: `const view = document.querySelector('#view');
const want = { video: true };

view.srcObject = await navigator.mediaDevices.getUserMedia(want);`,
    code: `const view = document.querySelector('#view');
const want = { video: true };

try {
  view.srcObject = await navigator.mediaDevices.getUserMedia(want);
} catch (error) {
  const note = document.querySelector('#note');
  note.textContent = '카메라가 없어요. 사진을 골라 주세요.';
}`,
    says: ['NotFoundError: Requested device not found', 'OverconstrainedError: Invalid constraint', 'NotFoundError: The object can not be found here.'],
    err: 'Requested device not found|OverconstrainedError|^NotFoundError: The object can not be found here\\.$',
    see: ['get-user-media', 'media-stream-track', 'try-catch', 'dom-exception', 'msg-location-denied', 'msg-insert-before'],
    kw: '카메라 마이크 웹캠 겟유저미디어 화상 NotFoundError 장치 없음 안 켜짐',
    mdn: 'Web/API/MediaDevices/getUserMedia',
  },
  {
    id: 'msg-websocket-connecting', name: 'Still in CONNECTING state.', ko: '이어지기 전에 보냄', cat: 'msg', lv: 3, kind: 'msg',
    easy: '서버와 이어지는 중인데 벌써 글을 보냈어요. open 이벤트가 온 다음에 send() 를 불러요.',
    pro: "CONNECTING 은 잇고 있는 중이라는 말이에요. new WebSocket() 은 이어질 때까지 기다려 주지 않아요. 그래서 바로 다음 줄의 send() 는 언제나 너무 일러요. 지금 상태는 live.readyState 에 번호로 있어요. 0 은 잇는 중, 1 은 열림, 2 는 닫는 중, 3 은 닫힘이에요. 닫힌 뒤에 보내면 오류도 없이 글이 버려져요. 크롬만 콘솔에 'already in CLOSING or CLOSED state' 라고 적어요. 사파리와 파이어폭스는 객체의 상태가 틀렸다고만 해요.",
    tips: ['단추로 보내는 화면이면 열리기 전까지 단추를 disabled 로 꺼 둬요. 일찍 눌러도 괜찮아져요.', '열리기 전에 생긴 글은 배열에 모아 두었다가 open 에서 차례로 보내요. 끊겨서 다시 이을 때도 그대로 써요.'],
    norun: true,
    bad: `const live = new WebSocket('wss://trip.example.com/live');

live.addEventListener('message', ({ data }) => console.log(data));
live.send('제주');`,
    code: `const live = new WebSocket('wss://trip.example.com/live');

live.addEventListener('message', ({ data }) => console.log(data));
live.addEventListener('open', () => live.send('제주'));`,
    says: ["InvalidStateError: Failed to execute 'send' on 'WebSocket': Still in CONNECTING state.", 'InvalidStateError: The object is in an invalid state.', 'InvalidStateError: An attempt was made to use an object that is not, or is no longer, usable'],
    err: 'Still in CONNECTING state|already in CLOSING or CLOSED state|^InvalidStateError: (?:The object is in an invalid state\\.|An attempt was made to use an object that is not, or is no longer, usable)$',
    see: ['websocket', 'vs-websocket-sse', 'event-online', 'event-source', 'dom-exception', 'msg-dispatch-twice'],
    kw: '웹소켓 소켓 연결 전에 보내기 센드 채팅 실시간 readyState InvalidStateError',
    mdn: 'Web/API/WebSocket/send',
  },
  {
    id: 'msg-body-used', name: 'body stream already read', ko: '두 번 읽은 응답', cat: 'msg', lv: 2, kind: 'msg',
    easy: '한 응답의 본문을 두 번 읽었어요. 본문은 한 번만 읽히니, 읽은 값을 변수에 담아 두고 그것을 다시 써요.',
    pro: "stream 은 흘러오는 자료예요. 브라우저는 본문을 흘려보내며 읽고 따로 남겨 두지 않아요. text() 와 json(), blob() 은 모두 끝까지 읽는 메서드라서 하나를 부르면 나머지는 읽을 것이 없어요. 무엇이 왔는지 보려고 text() 를 찍어 놓고, 바로 아래의 json() 에서 걸리는 일이 많아요. 꼭 두 번 읽어야 하면 읽기 전에 response.clone() 으로 똑같은 것을 하나 더 만들어요. 읽었는지는 response.bodyUsed 가 알려 줘요.",
    tips: ['text() 로 한 번만 읽고 JSON.parse(text) 로 바꿔도 돼요. 서버가 엉뚱한 글을 보냈을 때 그대로 보여서 좋아요.', '읽은 뒤에는 clone() 도 막혀요. 여러 함수가 함께 쓸 때는 응답 말고 읽은 값을 넘겨요.'],
    module: true,
    bad: `const response = new Response('{"city":"제주","temp":18}');

console.log(await response.text());
const weather = await response.json();
console.log(weather.city);`,
    code: `const response = new Response('{"city":"제주","temp":18}');

console.log(await response.clone().text());
const weather = await response.json();
console.log(weather.city);`,
    says: ["TypeError: Failed to execute 'json' on 'Response': body stream already read", 'TypeError: Body is disturbed or locked', 'TypeError: Response.json: Body has already been consumed.'],
    err: 'body stream (?:already read|is locked)|disturbed or locked|Body has already been (?:consumed|read)|Response body is already used|Request object that has already been used',
    see: ['response-object', 'response-json', 'fetch', 'fetch-stream-read', 'json-parse', 'await'],
    kw: '리스폰스 응답 본문 바디 두 번 읽기 제이슨 텍스트 이미 읽음 클론 안됨',
    mdn: 'Web/API/Response/bodyUsed',
  },
  {
    id: 'msg-get-body', name: 'Request with GET/HEAD method cannot have body.', ko: '본문을 실은 GET 요청', cat: 'msg', lv: 2, kind: 'msg',
    easy: '자료를 달라고만 하는 GET 요청에 body 를 넣었어요. 찾을 말은 주소 뒤에 ? 로 붙이고, 자료를 보내려던 것이면 method 를 POST 로 적어요.',
    pro: "method 를 적지 않은 fetch() 는 GET 으로 보내요. GET 과 HEAD 는 본문을 실을 수 없는 요청이에요. 조건을 주소에 적으면 그 주소를 저장해 두거나 남에게 보내도 같은 결과가 나와요. URLSearchParams 를 템플릿 리터럴에 넣으면 한글과 빈칸까지 주소에 맞는 글자로 바꿔 줘요. 어떤 서버는 GET 에 본문을 실으라고 안내하지만 브라우저로는 보낼 수 없어요. 그 서버가 POST 도 받는지 알아봐요.",
    tips: ["분명히 POST 를 적었다면 철자를 봐요. methods: 'POST' 처럼 틀린 이름은 아무 말 없이 무시되고 GET 이 돼요.", '비밀번호 같은 것은 주소에 붙이지 않아요. 주소는 방문 기록과 서버의 기록에 그대로 남아요.'],
    module: true,
    bad: `const response = await fetch('cities.json', {
  body: JSON.stringify({ city: '제주' }),
});

console.log(response.status);`,
    code: `const query = new URLSearchParams({ city: '제주' });
const response = await fetch(\`cities.json?\${query}\`);

console.log(response.status);`,
    says: ["TypeError: Failed to execute 'fetch' on 'Window': Request with GET/HEAD method cannot have body.", "TypeError: Request has method 'GET' and cannot have a body", 'TypeError: Window.fetch: HEAD or GET Request cannot have a body.'],
    err: "(?:GET/HEAD method|Request has method '\\w+' and|GET Request) cannot have (?:a )?body",
    see: ['fetch-options', 'idea-http-methods', 'url-search-params', 'fetch', 'html:vs-get-post', 'html:attr-method'],
    kw: '겟 포스트 요청 본문 바디 fetch 보내기 쿼리 주소에 붙이기 안됨',
    mdn: 'Web/API/RequestInit',
  },
  {
    id: 'msg-header-name', name: "Failed to construct 'Headers': Invalid name", ko: '빈칸이 든 헤더 이름', cat: 'msg', lv: 3, kind: 'msg',
    easy: '요청에 붙이는 헤더의 이름에 쓸 수 없는 글자가 들었어요. 영어와 숫자, 하이픈만 써서 X-City 처럼 지어요.',
    pro: "header 는 요청에 붙여 보내는 짧은 정보이고, name 은 그 정보의 이름이에요. 빈칸과 콜론, 괄호는 이름에 못 들어가요. fetch() 의 headers 에 바로 적어도 같은 말로 끝나요. 한글이 들면 글이 달라져요. 크롬은 'non ISO-8859-1 code point', 파이어폭스는 'ByteString' 을 말하고, 사파리는 'Type error' 라고만 해요. 값에 한글을 넣어도 그래요. 값은 encodeURIComponent() 로 바꿔 보내고 서버에서 되돌려요.",
    tips: ["끝이 'Invalid value' 면 이름이 아니라 값이 문제예요. 붙여 넣은 토큰의 가운데에 줄바꿈이 끼었는지 봐요.", '이름의 대문자와 소문자는 가리지 않아요. X-City 로 적어도 x-city 로 바뀌어 담겨요.'],
    bad: `const headers = new Headers({
  'X City': 'jeju',
});

console.log([...headers]);`,
    code: `const headers = new Headers({
  'X-City': 'jeju',
});

console.log([...headers]);`,
    says: ["TypeError: Failed to construct 'Headers': Invalid name", "TypeError: Invalid header name: 'X City'", 'TypeError: Headers constructor: x city is an invalid header name.'],
    err: "(?:'Headers'|'fetch' on 'Window'): Invalid (?:name|value)|Invalid header name|Header '.*' has invalid value|is an invalid header (?:name|value)|non ISO-8859-1 code point|ByteString because the character",
    see: ['headers', 'fetch-options', 'encode-uri-component', 'header-content-type', 'header-authorization', 'msg-get-body'],
    kw: '헤더 머리글 이름 한글 빈칸 공백 바이트스트링 ISO-8859-1 토큰 안됨',
    mdn: 'Web/API/Headers',
  },
  {
    id: 'msg-timeout', name: 'signal timed out', ko: '시간이 다 된 요청', cat: 'msg', lv: 2, kind: 'msg',
    easy: '정해 둔 시간 안에 답이 안 와서 요청을 그만뒀어요. AbortSignal.timeout(0) 은 끝없이 기다리라는 말이 아니라 바로 그만두라는 말이에요. 시간은 밀리초로 적으니 1초면 1000 이에요.',
    pro: "signal 은 요청을 멈추게 하는 신호이고, timed out 은 시간이 다 됐다는 말이에요. XMLHttpRequest 의 timeout 은 0 이면 끝없이 기다리지만, 여기의 0 은 0초예요. 시간을 맞게 적었는데도 나오면 서버가 느린 거예요. 오류의 이름이 TimeoutError 라서 내가 abort() 로 그만둔 것과 갈라낼 수 있어요. 사파리는 두 가지를 모두 AbortError 라고 하니 signal.reason.name 을 봐요. 답이 오기 시작한 뒤에도 시간은 흘러서, 큰 파일은 읽는 도중에 끊기기도 해요.",
    tips: ['시간을 안 정한 fetch() 는 서버가 조용하면 아주 오래 기다려요. 몇 초로 정해 두는 쪽이 나아요.', "error.name 이 'TimeoutError' 면 ‘다시 해 보기’ 단추를 보여 줘요. 한 번 더 부르면 되는 때가 많아요."],
    html: '',
    bad: `const show = (response) => console.log(response.status);

fetch('cities.json', { signal: AbortSignal.timeout(0) }).then(show);`,
    code: `const show = (response) => console.log(response.status);

fetch('cities.json', { signal: AbortSignal.timeout(1000) }).then(show);`,
    says: ['TimeoutError: signal timed out', 'AbortError: Fetch is aborted', 'TimeoutError: The operation timed out.'],
    err: 'signal timed out|The operation timed out|^AbortError: Fetch is aborted$',
    see: ['abort-signal-timeout', 'abort-controller', 'fetch', 'fetch-retry', 'make-timeout', 'msg-abort'],
    kw: '타임아웃 시간 초과 응답 느림 기다리기 요청 끊김 TimeoutError 밀리초',
    mdn: 'Web/API/AbortSignal/timeout_static',
  },
  {
    id: 'msg-csp-eval', name: 'Evaluating a string as JavaScript violates the following Content Security Policy directive', ko: '보안 규칙이 막은 eval', cat: 'msg', lv: 3, kind: 'msg',
    easy: '이 페이지의 보안 규칙(CSP)이 글을 코드로 바꿔 돌리는 일을 막았어요. eval() 을 빼고, JSON.parse() 처럼 그 일만 하는 메서드로 바꿔요.',
    pro: "Content Security Policy 는 무엇을 돌리고 어디서 불러와도 되는지를 서버가 함께 보내는 규칙이에요. directive 는 그 규칙의 한 줄이고, 걸린 줄은 글의 끝에 나와요. 글을 코드로 바꾸는 new Function() 도 같이 막혀요. 앞머리를 보면 무엇이 막혔는지 알아요. 'Executing inline script' 는 HTML 에 바로 적은 스크립트이고, 'Loading the script' 는 허락하지 않은 주소의 파일이에요. 예전 크롬은 'Refused to' 로 시작했어요. 규칙에 'unsafe-eval' 을 더하면 조용해지지만, 규칙을 둔 뜻이 사라져요.",
    tips: ['규칙은 응답의 Content-Security-Policy 헤더나 HTML 의 meta 태그에 있어요. 개발자 도구의 네트워크 창에서 봐요.', 'HTML 에 적은 onclick 도 막혀요. 스크립트 파일로 옮기고 addEventListener() 로 걸어요.'],
    norun: true,
    bad: `const text = '{ "city": "제주", "temp": 18 }';

console.log(eval(\`(\${text})\`));`,
    code: `const text = '{ "city": "제주", "temp": 18 }';

console.log(JSON.parse(text));`,
    says: ["EvalError: Evaluating a string as JavaScript violates the following Content Security Policy directive because 'unsafe-eval' is not an allowed source of script: script-src 'self'\".", "EvalError: Refused to evaluate a string as JavaScript because 'unsafe-eval' or 'trusted-types-eval' is not an allowed source of script in the following Content Security Policy directive: \"script-src 'self'\".", 'EvalError: call to eval() blocked by CSP'],
    err: 'Content[ -]Security[ -]Policy|blocked by CSP',
    see: ['idea-csp', 'header-csp', 'eval', 'json-parse', 'html:attr-nonce', 'csp-violation'],
    kw: '씨에스피 보안 정책 막힘 이벨 인라인 스크립트 unsafe-inline unsafe-eval 안됨',
    mdn: 'Web/HTTP/Guides/CSP',
  },
  {
    id: 'msg-mixed-content', name: 'This request has been blocked; the content must be served over HTTPS.', ko: 'https 에서 부른 http', cat: 'msg', lv: 2, kind: 'msg',
    easy: 'https 로 연 페이지에서 http 로 시작하는 주소를 불렀어요. 부르는 주소를 https 로 바꿔 적어요.',
    pro: "'Mixed Content' 는 잠긴 페이지에 안 잠긴 자료가 섞였다는 말이에요. 'The page at' 뒤가 내 페이지이고, 'insecure resource' 뒤가 고칠 주소예요. http 로 오는 자료는 오는 길에 누가 바꿔 놓아도 알 수 없어요. 그래서 fetch() 와 스크립트, 스타일시트, iframe 은 아예 막아요. 그림과 영상은 브라우저가 https 로 바꿔서 불러 봐요. 내 컴퓨터에서 http 로 볼 때는 멀쩡하다가 사이트에 올리면 나와요. 웹소켓도 ws:// 말고 wss:// 로 적어요.",
    tips: ['그 서버에 https 가 없으면 내 서버가 대신 받아서 넘겨주게 해요. 서버끼리는 http 여도 막지 않아요.', '고칠 주소가 여기저기 흩어져 있으면 CSP 에 upgrade-insecure-requests 를 적어요. 브라우저가 모두 https 로 바꿔 불러요.'],
    norun: true,
    module: true,
    bad: `const server = 'http://weather.example.com';

const response = await fetch(\`\${server}/today\`);`,
    code: `const server = 'https://weather.example.com';

const response = await fetch(\`\${server}/today\`);`,
    says: ["Mixed Content: The page at 'https://trip.example.com/' was loaded over HTTPS, but requested an insecure resource 'http://weather.example.com/today'. This request has been blocked; the content must be served over HTTPS.", '[blocked] The page at https://trip.example.com/ requested insecure content from http://weather.example.com/today. This content was blocked and must be served over HTTPS.', 'Blocked loading mixed active content “http://weather.example.com/today”'],
    err: 'Mixed Content|mixed (?:active|display) content|requested insecure content from|must be served over HTTPS',
    see: ['idea-https', 'fetch', 'websocket', 'idea-csp', 'html:idea-url-parts', 'msg-failed-fetch'],
    kw: '믹스드 콘텐츠 혼합 콘텐츠 보안 연결 자물쇠 http https 섞임 막힘',
    mdn: 'Web/Security/Mixed_content',
  },
  {
    id: 'msg-connection-refused', name: 'net::ERR_CONNECTION_REFUSED', ko: '꺼져 있는 서버', cat: 'msg', lv: 2, kind: 'msg',
    easy: '그 주소에서 기다리는 서버가 없어요. 서버를 켰는지, 코드에 적은 포트 번호가 켜 둔 것과 같은지부터 봐요.',
    pro: "refused 는 거절당했다는 말이에요. 컴퓨터까지는 갔는데, 그 포트에서 받아 주는 프로그램이 없어서 바로 돌아왔어요. localhost:3000 에서 3000 이 포트예요. 서버를 켰을 때 터미널에 찍힌 주소와 코드의 주소를 나란히 견줘 봐요. fetch() 가 던지는 오류에는 'Failed to fetch' 만 적혀서, 까닭은 콘솔의 이 줄에서 봐야 해요. 파이어폭스는 CORS 이야기로 시작해서 헷갈려요. 끝에 'did not succeed' 가 있으면 허락이 아니라 연결이 문제예요.",
    tips: ['휴대폰으로 열어 보는 중이면 localhost 는 그 휴대폰이에요. 서버가 도는 컴퓨터의 IP 주소로 적어요.', "터미널에 찍히는 'ECONNREFUSED' 도 같은 까닭이에요. 데이터베이스처럼 따로 켜는 서버가 꺼졌는지 봐요."],
    norun: true,
    module: true,
    bad: `// 터미널에는 localhost:3000 이라고 나와요
const server = 'http://localhost:8080';

const response = await fetch(\`\${server}/cities\`);`,
    code: `// 터미널에는 localhost:3000 이라고 나와요
const server = 'http://localhost:3000';

const response = await fetch(\`\${server}/cities\`);`,
    says: ['Failed to load resource: net::ERR_CONNECTION_REFUSED', 'Failed to load resource: Could not connect to the server.', 'Cross-Origin Request Blocked: The Same Origin Policy disallows reading the remote resource at http://localhost:8080/cities. (Reason: CORS request did not succeed). Status code: (null).'],
    err: 'CONNECTION_REFUSED|Could not connect to the server|CORS request did not succeed|ECONNREFUSED',
    see: ['idea-localhost', 'idea-ip-port', 'fetch-error', 'fetch', 'msg-failed-fetch', 'msg-cors'],
    kw: '로컬호스트 localhost 서버 연결 거부 포트 번호 접속 안됨 ECONNREFUSED 사이트에 연결할 수 없음',
    mdn: 'Web/HTTP/Guides/CORS/Errors/CORSDidNotSucceed',
  },
  {
    id: 'msg-resize-loop', name: 'ResizeObserver loop completed with undelivered notifications.', ko: '꼬리를 무는 크기 재기', cat: 'msg', lv: 3, kind: 'msg', manual: true,
    easy: '크기가 바뀌면 불리는 함수가 그 요소의 크기를 또 바꿨어요. 바꾸는 일을 requestAnimationFrame() 으로 다음 화면까지 미뤄요.',
    pro: "loop 는 바뀌어서 불리고, 불려서 또 바뀌는 고리예요. 브라우저는 한 화면을 그리다가 이 고리에 갇히지 않으려고 남은 알림(undelivered notifications)을 다음 화면으로 넘겨요. 그러면서 이 글을 남겨요. 그래서 화면은 대개 멀쩡하고 코드도 멈추지 않아요. try 로는 못 잡고 window 의 error 이벤트로만 와요. 예전 크롬은 'ResizeObserver loop limit exceeded' 라고 했어요. 쓴 적이 없는데 나오면 라이브러리나 확장 프로그램에서 난 거예요.",
    tips: ['높이를 너비에 맞추는 일이면 JS 없이 CSS 의 aspect-ratio 한 줄로 돼요.', '미뤄도 불릴 때마다 조금씩 커지는 코드면 끝나지 않아요. 바꿀 크기가 지금과 같으면 그만두게 해요.'],
    html: `<div id="card">제주 23도</div>`,
    css: `#card {
  width: 50%;
  background: #dbe1ff;
}`,
    bad: `const card = document.querySelector('#card');
const fit = () => (card.style.height = \`\${card.offsetWidth / 2}px\`);

window.addEventListener('error', (event) => console.log(event.message));
new ResizeObserver(fit).observe(card);`,
    code: `const card = document.querySelector('#card');
const fit = () => (card.style.height = \`\${card.offsetWidth / 2}px\`);

window.addEventListener('error', (event) => console.log(event.message));
new ResizeObserver(() => requestAnimationFrame(fit)).observe(card);`,
    says: ['ResizeObserver loop completed with undelivered notifications.', 'ResizeObserver loop completed with undelivered notifications.', 'ResizeObserver loop completed with undelivered notifications.'],
    err: 'ResizeObserver loop',
    see: ['resize-observer', 'request-animation-frame', 'css:aspect-ratio', 'idea-reflow', 'event-resize', 'event-error'],
    kw: '리사이즈 옵저버 루프 무한 반복 크기 변경 높이 맞추기 loop limit exceeded',
    mdn: 'Web/API/ResizeObserver',
  },
  {
    id: 'msg-passive-prevent', name: 'Unable to preventDefault inside passive event listener', ko: '막지 못한 스크롤', cat: 'msg', lv: 3, kind: 'msg',
    easy: '스크롤을 막으려고 preventDefault() 를 불렀지만, 막을 수 없게 걸린 리스너예요. 리스너를 걸 때 { passive: false } 를 함께 적어요.',
    pro: "passive 는 스크롤을 막지 않겠다는 약속이에요. 약속이 있으면 브라우저는 함수가 끝나기를 기다리지 않고 바로 화면을 굴려요. window 와 document, body 에 건 wheel, touchstart, touchmove 는 아무것도 안 적어도 이렇게 걸려요. 그래서 같은 코드가 안쪽 요소에서는 되고 window 에서는 안 돼요. 오류가 아니라 알림이라 함수의 나머지 줄은 그대로 돌아요. 사파리에서도 막히지 않는 것은 같은데, 콘솔에는 아무 글도 안 나와요.",
    tips: ['손가락으로 그리거나 끄는 칸이면 CSS 로 막아요. 그 요소에 touch-action: none 을 적으면 돼요.', '창을 띄운 동안 뒤쪽을 못 굴리게 하려던 것이면 body 에 overflow: hidden 을 줘요.'],
    norun: true,
    bad: `const stop = (event) => event.preventDefault();

window.addEventListener('wheel', stop);`,
    code: `const stop = (event) => event.preventDefault();

window.addEventListener('wheel', stop, { passive: false });`,
    says: ['Unable to preventDefault inside passive event listener due to target being treated as passive. See https://www.chromestatus.com/feature/6662647093133312', '(아무 글도 안 나와요)', 'Ignoring ‘preventDefault()’ call on event of type ‘wheel’ from a listener registered as ‘passive’.'],
    err: 'inside passive event listener|from a listener registered as .passive|^\\(아무 글도 안 나와요\\)$',
    see: ['listener-options', 'prevent-default', 'event-wheel', 'event-touch', 'css:touch-action', 'css:overflow-hidden'],
    kw: '패시브 리스너 프리벤트 디폴트 스크롤 막기 휠 터치 무시 안 막힘',
    mdn: 'Web/API/EventTarget/addEventListener',
  },
  {
    id: 'msg-history-origin', name: "A history state object with URL 'x' cannot be created", ko: '다른 사이트로 바꾼 주소', cat: 'msg', lv: 3, kind: 'msg',
    easy: 'pushState() 에 다른 사이트의 주소를 넣었어요. /jeju 처럼 내 사이트 안의 주소만 적고, 정말로 옮겨 가려면 location.href 에 넣어요.',
    pro: "URL 뒤가 넣은 주소이고, 'with origin' 뒤가 지금 사이트예요. pushState() 는 페이지를 새로 열지 않고 주소창만 바꿔요. 남의 주소도 적을 수 있으면 가짜 사이트가 진짜인 척하기 쉬워서 막아요. 앞의 https 와 포트 번호, www 까지 똑같아야 해요. trip.example.com 과 example.com 도 다른 사이트예요. replaceState() 도 마찬가지예요. 파이어폭스의 글은 남의 그림이 섞인 캔버스를 꺼낼 때와 똑같으니, 오류가 난 줄을 봐요.",
    tips: ["주소를 이어 붙이다가 '//jeju' 처럼 / 가 두 개가 됐는지 봐요. 브라우저는 jeju 라는 다른 사이트로 읽어요.", '짧게 적었는데도 나오면 HTML 에 base 태그가 있는지 봐요. 짧은 주소는 거기 적힌 사이트를 기준으로 읽어요.'],
    norun: true,
    bad: `const page = 'https://example.com/jeju';

history.pushState({ city: 'jeju' }, '', page);`,
    code: `const page = '/jeju';

history.pushState({ city: 'jeju' }, '', page);`,
    says: ["SecurityError: Failed to execute 'pushState' on 'History': A history state object with URL 'https://example.com/jeju' cannot be created in a document with origin 'https://trip.example.com' and URL 'https://trip.example.com/'.", 'SecurityError: Blocked attempt to use history.pushState() to change session history URL from https://trip.example.com/ to https://example.com/jeju. Protocols, domains, ports, usernames, and passwords must match.', 'SecurityError: The operation is insecure.'],
    err: 'history state object with URL|to change session history URL|^SecurityError: The operation is insecure\\.$',
    see: ['history', 'vs-href-push-state', 'idea-same-origin', 'event-popstate', 'html:base', 'msg-canvas-tainted'],
    kw: '히스토리 푸시스테이트 리플레이스스테이트 주소 바꾸기 SecurityError 다른 출처 안됨',
    mdn: 'Web/API/History/pushState',
  },
] satisfies JsEntry[]

// 배열 · 문자열 · 정규식 더 보기: 뒤에서 찾기, 언어에 맞는 글자 다루기, 정규식 깊이 쓰기
import type { JsEntry } from '../../types'

export default [
  {
    id: 'array-last-index-of', name: 'arr.lastIndexOf()', ko: '값의 마지막 자리 찾기', cat: 'array', lv: 2, kind: 'method', tok: ['lastIndexOf'],
    easy: '찾는 값이 배열에서 마지막으로 나오는 자리 번호를 알려 줘요. 뒤에서부터 찾고, 없으면 -1 을 돌려줘요.',
    pro: '뒤에서부터 === 로 견줘서 처음 맞는 자리를 돌려줘요. 그 자리는 앞에서부터 센 번호예요. === 로 견주니 NaN 은 찾지 못해요. 둘째 인수 fromIndex 를 주면 그 자리부터 앞쪽으로 거슬러 찾고, 음수는 length 를 더한 자리예요. 빈 칸은 건너뛰어요.',
    tips: ['indexOf(x) 와 lastIndexOf(x) 가 다르면 그 값이 두 번 이상 들어 있어요.', 'fromIndex 에 undefined 를 넘기면 0 으로 봐서 첫 칸만 살펴요. 줄 값이 없으면 인수를 아예 빼요.', '조건으로 뒤에서 찾으려면 findLastIndex() 를 써요.'],
    sig: 'arr.lastIndexOf(값, fromIndex)', params: [['값', '찾을 값'], ['fromIndex', '여기서부터 앞쪽으로 찾아요. 안 적으면 마지막 자리']], ret: '마지막으로 찾은 자리, 없으면 -1', mut: false,
    code: `const route = ['서울', '부산', '제주', '부산', '강릉'];

console.log(route.indexOf('부산'), route.lastIndexOf('부산'));
console.log(route.lastIndexOf('부산', 2));
console.log(route.lastIndexOf('부산', -1));
console.log(route.lastIndexOf('전주'));

const again = route.filter((city, i) => route.lastIndexOf(city) !== i);
console.log(again);

console.log([18, NaN].lastIndexOf(NaN));
console.log(route.lastIndexOf('부산', undefined));`,
    see: ['array-index-of', 'array-find-last-index', 'array-includes', 'string-last-index-of', 'array-find-last'],
    kw: '마지막 위치 뒤에서 찾기 거꾸로 찾기 중복 두 번 나온 값 라스트인덱스오브',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Array/lastIndexOf',
  },
  {
    id: 'array-find-last-index', name: 'arr.findLastIndex()', ko: '조건에 맞는 마지막 자리', cat: 'array', lv: 3, kind: 'method', since: 2022, tok: ['findLastIndex'],
    easy: '조건 함수를 뒤에서부터 값마다 불러서, 처음으로 참이 나온 값의 자리 번호를 돌려줘요. 없으면 -1 이에요.',
    pro: 'findIndex 와 같지만 마지막 인덱스부터 0 까지 거꾸로 돌아요. 콜백이 받는 인덱스도, 돌려주는 자리도 앞에서부터 센 번호예요. 빈 칸도 undefined 로 보고 콜백을 불러요. 예전에는 뒤집은 사본에서 findIndex 로 찾은 뒤 length - 1 - i 로 자리를 바꿔야 했어요. 값이 필요하면 짝인 findLast 를 써요.',
    tips: ['toReversed().findIndex() 로 찾은 자리는 뒤에서 센 번호라서 그대로 쓰면 틀려요.', '찾은 자리 뒤는 slice(i + 1) 로 꺼내요. 못 찾아 -1 이면 배열 전체가 나와요.', '같은 값을 뒤에서 찾을 때는 lastIndexOf() 가 더 짧아요.'],
    sig: 'arr.findLastIndex(fn)', params: [['fn(값, 인덱스, 배열)', '뒤에서부터 값마다 불리는 함수. 참을 돌려주면 그 자리를 찾은 거예요']], ret: '마지막으로 맞는 자리, 없으면 -1', mut: false,
    code: `const week = ['비', '맑음', '맑음', '비', '흐림', '맑음'];

const lastRain = week.findLastIndex((sky) => sky === '비');
console.log(lastRain, week.slice(lastRain + 1));
console.log(week.findLastIndex((sky) => sky === '눈'));

const back = week.toReversed().findIndex((sky) => sky === '비');
console.log(back, week.length - 1 - back);

week.findLastIndex((sky, i) => {
  console.log(i, sky);
  return sky === '흐림';
});`,
    see: ['array-find-last', 'array-find-index', 'array-last-index-of', 'array-to-reversed', 'array-slice'],
    kw: '뒤에서 찾기 마지막 위치 거꾸로 최근 마지막 인덱스 파인드라스트인덱스',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Array/findLastIndex',
  },
  {
    id: 'array-reduce-right', name: 'arr.reduceRight()', ko: '뒤에서부터 모으기', cat: 'array', lv: 3, kind: 'method',
    easy: 'reduce() 처럼 배열의 값을 모아 하나로 만들지만, 마지막 값부터 앞쪽으로 거꾸로 모아요.',
    pro: '콜백은 (모은 값, 지금 값, 인덱스, 배열)을 받고, 인덱스는 length - 1 부터 0 까지 줄어요. 처음 값을 안 주면 마지막 값을 처음 값으로 쓰고 그 앞 값부터 돌아요. 그래서 처음 값 없이 빈 배열에 쓰면 TypeError 가 나요. 빈 칸은 건너뛰어요. 함수 여럿을 오른쪽부터 차례로 겹쳐 부르는 함수 합성처럼, 차례가 결과를 바꾸는 일에 써요.',
    tips: ['더하기처럼 차례와 상관없는 일은 reduce() 와 결과가 같아요. 차례가 중요할 때만 써요.', 'toReversed().reduce() 와 모으는 차례는 같지만, 콜백이 받는 인덱스는 원래 자리예요.', '처음 값을 꼭 적어요. 빈 배열에서도 오류가 나지 않아요.'],
    sig: 'arr.reduceRight(fn, initialValue)', params: [['fn(모은 값, 지금 값, 인덱스, 배열)', '뒤에서부터 값마다 불리는 함수. 돌려준 값이 다음 회차의 모은 값이 돼요'], ['initialValue', '처음 모은 값. 꼭 주는 것이 좋아요']], ret: '다 모은 마지막 값', mut: false,
    code: `const route = ['서울', '부산', '제주'];

console.log(route.reduce((acc, city) => \`\${acc} > \${city}\`));
console.log(route.reduceRight((acc, city) => \`\${acc} > \${city}\`));

const steps = [(t) => \`\${t}도\`, Math.round];
console.log(steps.reduceRight((value, fn) => fn(value), 17.6));

route.reduceRight((acc, city, i) => {
  console.log(i, city);
  return acc;
}, '');`,
    see: ['array-reduce', 'array-to-reversed', 'array-reverse', 'higher-order', 'callback', 'msg-reduce-empty'],
    kw: '오른쪽부터 거꾸로 모으기 역순 누적 함수 합성 compose 파이프 리듀스라이트',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Array/reduceRight',
  },
  {
    id: 'array-of', name: 'Array.of()', ko: '넣은 값으로 배열 만들기', cat: 'array', lv: 3, kind: 'method',
    easy: '넣은 값들을 차례대로 담은 새 배열을 만들어요. 숫자 하나만 넣어도 그 숫자 하나가 든 배열이 돼요.',
    pro: 'new Array(3) 은 길이가 3 인 빈 배열이지만 Array.of(3) 은 [3] 이에요. new Array() 는 숫자 하나만 받으면 길이로 읽어서, 넣는 값의 개수에 따라 뜻이 바뀌어요. Array.of() 는 몇 개를 넣든 늘 값으로 담아요. 대개는 [ ] 리터럴이 더 짧아서 자주 쓰지는 않아요. Array 를 물려받은 클래스에서 부르면 그 클래스의 객체를 만들어요.',
    tips: ['new Array(-3) 이나 new Array(2.5) 는 RangeError 예요. Array.of() 는 그대로 담아요.', 'map(Array.of) 처럼 넘기면 자리 번호와 배열까지 함께 담겨요. (x) => [x] 처럼 감싸요.', '값이 이미 정해져 있으면 [3] 처럼 리터럴로 쓰는 편이 읽기 쉬워요.'],
    sig: 'Array.of(값1, 값2, …)', params: [['값1, 값2, …', '배열에 담을 값. 하나도 안 줘도 돼요']], ret: '넣은 값이 든 새 배열', mut: false,
    code: `console.log(new Array(3));
console.log(Array.of(3));

console.log(new Array(3, 4), Array.of(3, 4));
console.log(Array.of('제주'), Array.of());

try {
  new Array(-3);
} catch (e) {
  console.log(e.name);
}
console.log(Array.of(-3));

console.log(['서울', '부산'].map(Array.of));`,
    see: ['array-literal', 'array-from', 'array-fill', 'new', 'array-length'],
    kw: '배열 생성 배열 만들기 new Array 생성자 함정 값 하나 어레이 오브',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Array/of',
  },
  {
    id: 'array-from-async', name: 'Array.fromAsync()', ko: '기다려서 배열로 모으기', cat: 'array', lv: 3, kind: 'method', async: true, since: 2024,
    easy: '시간이 걸려 차례로 오는 값을 하나씩 기다려 모은 뒤, 배열로 만들어 줘요. 결과도 기다려야 해서 await 나 then() 으로 받아요.',
    pro: 'Array.from() 의 비동기판이에요. async 제너레이터 같은 비동기 이터러블은 for await...of 처럼 돌아요. 프로미스가 든 보통 이터러블이나 유사 배열은 값마다 await 한 뒤 담아요. 둘째 인수 mapFn 이 돌려준 값도 await 해요. 하나가 끝나야 다음 값을 꺼내서, 모두 한꺼번에 기다리는 Promise.all() 과 달라요. 도중에 하나라도 거부되면 돌려준 프로미스도 거부돼요.',
    tips: ['await 없이 받으면 배열이 아니라 프로미스가 담겨요. 콘솔에도 Promise 로 찍혀요.', '이미 만든 프로미스 여럿은 Promise.all() 로도 같은 배열을 얻어요. 하나씩 차례로 꺼내야 할 때 fromAsync 를 써요.', 'for await...of 로 돌며 push 하던 코드를 한 줄로 줄여 줘요.'],
    sig: 'Array.fromAsync(값, mapFn)', params: [['값', '비동기 이터러블, 프로미스가 든 배열 같은 이터러블, 유사 배열'], ['mapFn(값, 인덱스)', '값마다 불러 바꿀 함수. 돌려준 값도 기다려요. 안 줘도 돼요']], ret: '모은 새 배열을 주는 프로미스', mut: false,
    code: `const wait = (ms, value) => new Promise((ok) => setTimeout(ok, ms, value));

async function* forecast() {
  yield '맑음';
  await wait(1000);
  yield '비';
}

async function show() {
  console.log(Array.fromAsync(forecast()));
  console.log(await Array.fromAsync(forecast()));
  console.log(await Array.fromAsync([wait(500, 18), 21]));
  console.log(await Array.fromAsync(forecast(), (sky) => \`\${sky} 예보\`));
}

show();`,
    see: ['async-iteration', 'array-from', 'promise-all', 'await', 'generator'],
    kw: '비동기 배열 모으기 프로미스 배열 async generator 비동기 제너레이터 for await 어레이 프롬 어싱크',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Array/fromAsync',
  },
  {
    id: 'array-keys', name: 'arr.keys() · values()', ko: '자리나 값만 꺼내기', cat: 'array', lv: 3, kind: 'method', tok: ['keys', 'values'],
    easy: 'keys() 는 배열의 자리 번호만, values() 는 값만 하나씩 꺼내 주는 반복자를 돌려줘요. for...of 로 돌거나 [...] 로 펼쳐서 써요.',
    pro: "keys() 는 0 부터 length - 1 까지의 숫자를 차례로 내서, 빈 칸의 자리도 빠짐없이 나와요. Object.keys(arr) 는 빈 칸을 건너뛰고 '0' 같은 문자열을 줘서 달라요. values() 는 arr[Symbol.iterator] 와 같은 함수예요. for...of 가 배열을 돌 때 부르는 것이 바로 이것이에요. 반복자는 next() 를 부를 때마다 배열을 다시 읽어서, 도는 동안 더한 값도 나와요.",
    tips: ['[...Array(5).keys()] 는 [0, 1, 2, 3, 4] 를 만드는 짧은 꼴이에요.', '돌면서 같은 배열에 push 하면 반복자가 새 값까지 읽어서 끝나지 않을 수 있어요.', "Object.keys(arr) 는 '0', '1' 처럼 문자열을 줘요. 숫자 자리가 필요하면 keys() 를 써요."],
    sig: 'arr.keys() · arr.values()', ret: '자리 번호나 값을 차례로 내는 반복자', mut: false,
    code: `const days = ['맑음', , '비'];

console.log([...days.keys()]);
console.log(Object.keys(days));
console.log([...days.values()]);

console.log([...Array(5).keys()]);
console.log(Array.prototype.values === Array.prototype[Symbol.iterator]);

const cities = ['서울', '부산'];
for (const city of cities.values()) {
  if (city === '서울') cities.push('제주');
  console.log(city);
}`,
    see: ['array-entries', 'iterator', 'for-of', 'object-keys', 'op-spread', 'iterator-helpers'],
    kw: '인덱스만 값만 반복자 이터레이터 범위 만들기 range 0부터 n까지 숫자 목록 키즈 밸류즈',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Array/keys',
  },
  {
    id: 'array-copy-within', name: 'arr.copyWithin()', ko: '배열 안에서 베껴 쓰기', cat: 'array', lv: 3, kind: 'method',
    easy: '배열의 한 부분을 베껴서 같은 배열의 다른 자리에 덮어써요. 길이는 그대로이고 원래 배열이 바뀌어요.',
    pro: 'copyWithin(target, start, end) 는 start 부터 end 바로 앞까지를 target 자리부터 덮어써요. 음수는 뒤에서부터 세고, 넘치는 부분은 잘려서 length 는 그대로예요. 베낄 곳과 덮을 곳이 겹쳐도 미리 베껴 둔 것처럼 바르게 옮겨요. 바뀐 같은 배열을 돌려줘요. 형식화 배열에도 있어서, 큰 숫자 자료를 사본 없이 옮길 때 주로 써요.',
    tips: ['값을 끼워 넣지 않고 덮어써요. 끼워 넣으려면 splice() 를 써요.', '원본이 바뀌어요. 사본을 주는 짝 메서드가 없어서 [...arr].copyWithin() 처럼 써요.', '보통 배열에서는 드물고, Uint8Array 같은 형식화 배열에서 자료를 밀고 당길 때 많이 써요.'],
    sig: 'arr.copyWithin(target, start, end)', params: [['target', '덮어쓰기 시작할 자리'], ['start', '베끼기 시작할 자리. 안 적으면 0'], ['end', '이 자리 앞에서 베끼기를 멈춰요. 안 적으면 끝까지']], ret: '바뀐 같은 배열', mut: true,
    code: `const week = ['맑음', '흐림', '비', '눈', '맑음'];
week.copyWithin(0, 3);
console.log(week);

const temps = [18, 19, 20, 21, 22];
temps.copyWithin(1, 0, 3);
console.log(temps);

const plan = ['서울', '부산', '제주'];
const same = plan.copyWithin(-1, 0, 1);
console.log(same, same === plan, plan.length);

const bytes = new Uint8Array([1, 2, 3, 4]);
console.log(bytes.copyWithin(0, 2));`,
    see: ['array-fill', 'array-splice', 'array-slice', 'typed-array', 'array-with'],
    kw: '복사 덮어쓰기 자리 옮기기 배열 안 복사 memmove 밀기 카피위딘',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Array/copyWithin',
  },
  {
    id: 'typed-array', name: 'Uint8Array · Float64Array', ko: '숫자만 담는 배열', cat: 'array', lv: 3, kind: 'class',
    tok: ['Uint8Array', 'Uint8ClampedArray', 'Int8Array', 'Uint16Array', 'Int16Array', 'Uint32Array', 'Int32Array', 'Float32Array', 'Float64Array', 'BigInt64Array', 'BigUint64Array', 'ArrayBuffer', 'subarray', 'byteOffset'],
    easy: '한 가지 종류의 숫자만 정해진 칸 수로 담는 배열이에요. 이것을 형식화 배열이라고 해요. 그림, 소리, 파일 같은 바이트 자료를 빠르게 다룰 때 써요.',
    pro: 'Uint8Array 는 0~255 정수, Int16Array 는 부호 있는 16비트 정수를 담아요. Float64Array 는 보통 숫자와 같은 64비트 실수예요. 길이가 정해져 있어서 push, pop, splice 가 없고, 길이만 주면 모든 칸이 0 으로 시작해요. 범위를 넘는 값은 오류 없이 잘려서 Uint8Array 에서 256 은 0, -1 은 255 가 돼요. Uint8ClampedArray 는 0~255 안으로 눌러 담아요. 속은 ArrayBuffer 라는 바이트 덩어리라서, 여러 형식화 배열이 같은 버퍼를 나눠 볼 수 있어요.',
    tips: ['sort() 를 그냥 불러도 숫자 크기대로 줄 세워요. 문자열로 견주는 보통 배열과 달라요.', 'subarray() 는 같은 버퍼를 함께 보는 조각이고, slice() 는 따로 떼어 낸 사본이에요.', 'Array.isArray() 는 false 예요. 배열 메서드를 다 쓰려면 Array.from() 으로 바꿔요.'],
    sig: 'new Uint8Array(length) · new Uint8Array(배열) · new Uint8Array(buffer, byteOffset, length)', params: [['length', '칸 수. 모든 칸이 0 으로 채워져요'], ['배열', '처음 값을 담은 배열이나 이터러블'], ['buffer', '함께 볼 ArrayBuffer. byteOffset 은 시작 바이트 자리']], ret: '새 형식화 배열',
    code: `const bytes = new Uint8Array(3);
console.log(bytes);

bytes[0] = 255;
bytes[1] = 256;
bytes[2] = -1;
console.log(bytes);
console.log(Uint8ClampedArray.from([300, -5, 1.5]));

const temps = new Int8Array([18, -3, 25]);
console.log(temps.sort(), typeof temps.push);
console.log(Array.isArray(temps), Array.from(temps));

console.log(new TextEncoder().encode('제주'));`,
    see: ['text-encoder', 'blob-file', 'array-from', 'array-copy-within', 'get-random-values', 'array-buffer', 'data-view', 'float16-array'],
    kw: '형식화 배열 형식 배열 타입 배열 typed array 바이트 배열 바이너리 이진 자료 버퍼 Int16Array Float32Array 유인트에잇',
    mdn: 'Web/JavaScript/Reference/Global_Objects/TypedArray',
  },
  {
    id: 'string-at', name: 'str.at()', ko: '뒤에서도 세어 글자 꺼내기', cat: 'string', lv: 2, kind: 'method', since: 2022,
    easy: '자리 번호로 글자 하나를 꺼내요. 음수를 넣으면 뒤에서부터 세서, at(-1) 이 마지막 글자예요.',
    pro: "i 가 0 이상이면 str.at(i) 는 str[i] 와 같고, 음수면 str[str.length + i] 를 꺼내요. 범위를 벗어나면 undefined 예요. 넣은 값은 정수로 바꿔 써서 at(1.7) 은 at(1), at('3') 은 at(3) 과 같고, 안 주거나 숫자가 아니면 0 이 돼요. UTF-16 코드 단위로 세기 때문에 이모지 같은 대리 쌍 글자는 반쪽만 나올 수 있어요.",
    tips: ['str[-1] 은 undefined, charAt(-1) 은 빈 문자열이에요. 셋 가운데 뒤에서 셀 수 있는 것은 at() 뿐이에요.', '마지막 글자가 이모지면 at(-1) 은 반쪽이에요. [...str].at(-1) 로 꺼내요. ❤️ 나 국기처럼 여러 조각인 이모지는 Intl.Segmenter 로 나눠요.', '배열에도 같은 at() 이 있어서 쓰는 법이 똑같아요.'],
    sig: 'str.at(index)', params: [['index', '꺼낼 자리. 음수면 뒤에서부터 세요']], ret: '글자 하나(길이 1 문자열) 또는 undefined', mut: false,
    code: `const city = '강릉 바다';

console.log(city.at(0), city.at(-1), city.at(-2));
console.log(city.at(10));
console.log([city[-1], city.at(-1), city.charAt(-1)]);
console.log(city.at(1.7), city.at('3'), city.at());

const sky = '맑음🌞';
console.log(sky.length, sky.at(-1) === '🌞');
console.log([...sky].at(-1));`,
    see: ['string-index', 'string-char-at', 'array-at', 'string-slice', 'string-iterate'],
    kw: '마지막 글자 끝 글자 음수 인덱스 뒤에서 몇 번째 글자 한 글자 앳',
    mdn: 'Web/JavaScript/Reference/Global_Objects/String/at',
  },
  {
    id: 'string-char-at', name: 'str.charAt()', ko: '글자 하나 꺼내기', cat: 'string', lv: 2, kind: 'method',
    easy: '자리 번호에 있는 글자 하나를 돌려줘요. 그 자리에 글자가 없으면 undefined 가 아니라 빈 문자열을 돌려줘요.',
    pro: "charAt(i) 는 i 번째 UTF-16 코드 단위를 길이 1 인 문자열로 돌려줘요. 범위 밖이거나 음수면 빈 문자열('')이에요. 넣은 값은 정수로 바꿔 써서, 안 주거나 숫자가 아니면 0 이 되어 첫 글자를 줘요. str[i] 는 ES5(2009년)에서야 표준이 되어서, 그 전부터 있던 charAt() 이 옛 코드에 많아요. 요즘은 str[i] 나 at() 을 더 많이 써요.",
    tips: ['첫 글자를 대문자로 바꿀 때 charAt(0) 은 빈 문자열에서도 오류가 없어요. str[0] 은 undefined 라서 오류가 나요.', 'charAt(-1) 은 마지막 글자가 아니라 빈 문자열이에요. 뒤에서 세려면 at(-1) 을 써요.', '이모지 같은 대리 쌍 글자는 반쪽만 나와요. 글자 단위로는 [...str] 로 나눠요.'],
    sig: 'str.charAt(index)', params: [['index', '꺼낼 자리. 0부터 세요. 안 주면 0']], ret: '글자 하나 또는 빈 문자열', mut: false,
    code: `const city = '전주';

console.log(city.charAt(0), city.charAt(1));
console.log([city.charAt(5), city[5], city.at(5)]);
console.log([city.charAt(-1), city.at(-1)]);
console.log(city.charAt(), city.charAt(1.9));

const cap = (word) => word.charAt(0).toUpperCase() + word.slice(1);
console.log(cap('jeju'), [cap('')]);

try {
  ''[0].toUpperCase();
} catch (e) {
  console.log(e.name);
}`,
    see: ['string-index', 'string-at', 'string-code-point', 'string-to-upper-case', 'string-slice'],
    kw: '글자 하나 n번째 글자 몇 번째 문자 첫글자대문자 문자 꺼내기 차앳 캐릭터앳',
    mdn: 'Web/JavaScript/Reference/Global_Objects/String/charAt',
  },
  {
    id: 'string-last-index-of', name: 'str.lastIndexOf()', ko: '글자의 마지막 자리', cat: 'string', lv: 2, kind: 'method', tok: ['lastIndexOf'],
    easy: '찾는 글자가 마지막으로 나오는 자리 번호를 알려 줘요. 뒤에서부터 찾고, 없으면 -1 을 돌려줘요.',
    pro: '돌려주는 자리는 앞에서부터 센 번호예요. 둘째 인수 position 을 주면 그 자리나 그 앞에서 시작하는 것만 찾아요. 찾은 글자가 position 뒤로 이어져도 시작만 그 안이면 돼요. 음수는 0 으로 봐서 맨 앞에서 시작하는 것만 찾아요. 대소문자를 가리고, 정규식은 받지 않아요.',
    tips: ["확장자는 slice(lastIndexOf('.') + 1) 로 꺼내요. 점이 없으면 -1 + 1 이 0 이라 이름 전체가 나와요.", "대소문자를 가려요. 'JPG' 와 'jpg' 를 같이 찾으려면 먼저 toLowerCase() 로 맞춰요.", '배열의 lastIndexOf() 와 달리 position 에 undefined 를 넘겨도 끝까지 찾아요.'],
    sig: 'str.lastIndexOf(search, position)', params: [['search', '찾을 글자'], ['position', '이 자리나 그 앞에서 시작하는 것만 찾아요. 안 적으면 끝까지']], ret: '마지막으로 찾은 자리의 번호 또는 -1', mut: false,
    code: `const file = '제주.여행.사진.jpg';
const dot = file.lastIndexOf('.');
console.log(dot, file.indexOf('.'));
console.log(file.slice(dot + 1), file.slice(0, dot));

const path = '여행/2026/강릉/바다.png';
console.log(path.slice(path.lastIndexOf('/') + 1));

const memo = '비 온 뒤 맑음, 또 비';
console.log(memo.lastIndexOf('비'), memo.lastIndexOf('비', 10));
console.log(memo.lastIndexOf('눈'), memo.lastIndexOf('비', -5));

const plain = 'readme';
console.log(plain.slice(plain.lastIndexOf('.') + 1));`,
    see: ['string-index-of', 'string-slice', 'string-includes', 'string-search', 'array-last-index-of'],
    kw: '마지막 위치 뒤에서 찾기 확장자 파일 이름 경로 마지막 조각 라스트인덱스오브',
    mdn: 'Web/JavaScript/Reference/Global_Objects/String/lastIndexOf',
  },
  {
    id: 'string-search', name: 'str.search()', ko: '모양으로 자리 찾기', cat: 'string', lv: 2, kind: 'method',
    easy: '정규식에 맞는 글자가 처음 나오는 자리 번호를 알려 줘요. 없으면 -1 이에요. 정규식으로 찾는 indexOf() 라고 보면 돼요.',
    pro: "돌려주는 것은 맞은 자리 하나뿐이라서, 맞은 글자나 묶음이 필요하면 match() 나 exec() 를 써요. g 플래그를 붙여도 늘 맨 앞부터 찾고, 정규식의 lastIndex 도 바꾸지 않아요. 정규식이 아닌 값을 넣으면 new RegExp() 로 바꿔서 찾아요. 그래서 문자열 '.' 은 아무 글자에나 맞아요. 찾기 시작할 자리를 정하는 둘째 인수는 없어요.",
    tips: ['있는지만 볼 때는 re.test(str) 가 뜻이 더 분명해요.', "search('.') 는 마침표가 아니라 아무 글자나 찾아서 0 이에요. 글자 그대로 찾으려면 indexOf() 를 써요.", 'y 플래그가 붙은 정규식은 맨 앞 자리에서만 맞춰 봐요. 첫 글자부터 맞지 않으면 -1 이에요.'],
    sig: 'str.search(regexp)', params: [['regexp', '찾을 모양을 적은 정규식']], ret: '처음 맞은 자리의 번호 또는 -1', mut: false,
    code: `const memo = '제주 맑음, 기온 18도, 내일 비';

console.log(memo.search(/\\d+/));
console.log(memo.search(/눈|비/));
console.log(memo.search(/우박/));

console.log(memo.indexOf('.'), memo.search('.'));

const re = /\\d+/g;
console.log(memo.search(re), memo.search(re), re.lastIndex);

const at = memo.search(/\\d+도/);
console.log(memo.slice(at));`,
    see: ['string-index-of', 'string-match', 'regex-test', 'regex-exec', 'regex-last-index'],
    kw: '정규식 위치 정규식 검색 몇 번째 자리 처음 나오는 곳 서치',
    mdn: 'Web/JavaScript/Reference/Global_Objects/String/search',
  },
  {
    id: 'string-concat', name: 'str.concat()', ko: '문자열 이어 붙이기', cat: 'string', lv: 2, kind: 'method',
    easy: '문자열 뒤에 다른 문자열을 이어 붙인 새 문자열을 돌려줘요. 원래 문자열은 그대로예요.',
    pro: "넣은 값을 모두 문자열로 바꿔 차례대로 이어요. 배열은 쉼표로 이어진 글자가 되고, null 과 undefined 도 'null', 'undefined' 글자로 붙어요. 대개 + 나 템플릿 리터럴과 결과가 같아요. 다만 + 는 객체를 먼저 valueOf() 로 바꿔 보고, concat() 은 toString() 부터 써서 결과가 다를 수 있어요. 읽기 쉬워서 보통은 + 나 템플릿 리터럴을 더 많이 써요.",
    tips: ["''.concat(1, 2) 는 '12' 지만 1 + 2 + '' 는 '3' 이에요. concat() 은 늘 글자로만 이어요.", '배열의 concat() 과 이름만 같아요. 문자열의 concat() 은 늘 문자열을 돌려줘요.', '조각이 많으면 배열에 담아 join() 하는 편이 읽기 쉬워요.'],
    sig: 'str.concat(str1, str2, …)', params: [['str1, str2, …', '이어 붙일 값. 문자열이 아니면 문자열로 바꿔요']], ret: '이어 붙인 새 문자열', mut: false,
    code: `const city = '제주';

console.log(city.concat(' ', '여행'));
console.log(city.concat(' 기온 ', 18, '도'), city);

console.log(''.concat(1, 2), 1 + 2 + '');
console.log('준비물: '.concat(['우산', '모자']));
console.log('날씨: '.concat(null));

const temp = { valueOf: () => 18, toString: () => '18도' };
console.log('기온 ' + temp);
console.log('기온 '.concat(temp));`,
    see: ['op-string-concat', 'template-literal', 'array-join', 'string-convert', 'array-concat'],
    kw: '문자열 합치기 문자열연결 이어붙이기 붙이기 더하기 콘캣',
    mdn: 'Web/JavaScript/Reference/Global_Objects/String/concat',
  },
  {
    id: 'string-raw', name: 'String.raw', ko: '역슬래시 그대로 두기', cat: 'string', lv: 3, kind: 'method', tok: ['raw'],
    easy: '템플릿 리터럴 앞에 붙이면 \\n 같은 이스케이프를 풀지 않고 역슬래시를 글자 그대로 둬요. 폴더 경로나 정규식 패턴을 적을 때 편해요.',
    pro: "String.raw`…` 처럼 템플릿 리터럴 앞에 붙여 쓰는 태그 함수예요. \\n, \\t, \\u 같은 이스케이프를 풀지 않고 글자 그대로 두지만, ${ } 자리에는 보통처럼 값을 넣어요. 끝에 역슬래시 하나만 두면 닫는 백틱까지 이스케이프되어 문법 오류가 나요. 함수로 부를 때는 String.raw({ raw: ['a', 'b'] }, 1) 처럼 raw 배열과 사이에 넣을 값을 줘요.",
    tips: ['new RegExp(String.raw`\\d+도`) 처럼 쓰면 역슬래시를 두 번 적지 않아도 돼요.', 'C:\\users 처럼 \\u 뒤에 16진수가 없는 글은 보통 템플릿에서 문법 오류지만, String.raw 에서는 그대로 남아요.', "역슬래시로 끝나는 글은 String.raw 로 쓸 수 없어요. 끝의 '\\\\' 는 따로 이어 붙여요."],
    sig: 'String.raw`템플릿` · String.raw(strings, …values)', params: [['strings', '{ raw: [...] } 꼴의 객체. 태그로 쓰면 저절로 들어가요'], ['…values', '조각 사이에 넣을 값']], ret: '역슬래시를 그대로 둔 새 문자열', mut: false,
    code: `console.log(\`C:\\여행\\new\`);
console.log('C:\\\\여행\\\\new');
console.log(String.raw\`C:\\여행\\new\`);
console.log(String.raw\`\\n\`.length, \`\\n\`.length);

const city = '부산';
console.log(String.raw\`\${city}\\t\${18}도\`);

const re = new RegExp(String.raw\`(\\d+)도\`);
console.log(re.source, re.exec('기온 18도')[1]);

const parts = { raw: ['서울', '부산', '제주'] };
console.log(String.raw(parts, ' > ', ' > '));`,
    see: ['template-literal', 'tagged-template', 'string-escape', 'regex-constructor', 'string-literal'],
    kw: '원시 문자열 raw string 역슬래시 백슬래시 이스케이프 무시 윈도우 경로 태그 함수 로',
    mdn: 'Web/JavaScript/Reference/Global_Objects/String/raw',
  },
  {
    id: 'string-from-char-code', name: 'String.fromCharCode()', ko: '코드 단위로 글자 만들기', cat: 'string', lv: 3, kind: 'method', tok: ['fromCharCode', 'charCodeAt'],
    easy: '숫자 번호를 넣으면 그 번호의 글자로 된 문자열을 만들어요. 65 는 A 예요. 번호를 여러 개 넣으면 차례대로 이어 붙여요.',
    pro: '넣은 수마다 UTF-16 코드 단위 하나(0~65535)로 보고 글자를 만들어요. 65535 보다 큰 수는 65536 으로 나눈 나머지만 써서, 0x1F308 은 무지개가 아니라 엉뚱한 글자가 돼요. 이모지 같은 글자는 대리 쌍 두 수를 차례로 넣거나 String.fromCodePoint() 를 써요. 짝인 str.charCodeAt(i) 는 i 자리의 코드 단위 번호를 돌려줘요.',
    tips: ['번호 배열은 String.fromCharCode(...codes) 처럼 펼쳐 넣어요. 아주 긴 배열은 인수 개수 한도에 걸릴 수 있어요.', 'U+FFFF 를 넘는 글자를 번호 하나로 만들려면 String.fromCodePoint() 를 써요.', 'charCodeAt() 은 범위 밖이면 NaN 을 돌려줘요. 글자가 있는지 먼저 확인해요.'],
    sig: 'String.fromCharCode(code1, code2, …)', params: [['code1, code2, …', 'UTF-16 코드 단위 번호. 0 에서 65535 까지']], ret: '그 글자들로 된 새 문자열', mut: false,
    code: `console.log(String.fromCharCode(65, 66, 67));

const codes = [...'제주'].map((ch) => ch.charCodeAt(0));
console.log(codes);
console.log(String.fromCharCode(...codes));

console.log(String.fromCharCode(0x1f308) === '🌈');
console.log(String.fromCharCode(0x1f308).charCodeAt(0).toString(16));
console.log(String.fromCharCode(0xd83c, 0xdf08));
console.log(String.fromCodePoint(0x1f308));`,
    see: ['string-code-point', 'string-char-at', 'string-iterate', 'string-is-well-formed', 'string-escape', 'make-caesar'],
    kw: '문자 코드 아스키 ASCII 숫자를 글자로 유니코드 번호 프롬차코드 차코드앳',
    mdn: 'Web/JavaScript/Reference/Global_Objects/String/fromCharCode',
  },
  {
    id: 'string-is-well-formed', name: 'str.isWellFormed() · toWellFormed()', ko: '깨진 글자 없는지 확인', cat: 'string', lv: 3, kind: 'method', since: 2023, tok: ['isWellFormed', 'toWellFormed'],
    easy: '문자열 안에 반쪽만 남은 깨진 글자가 없는지 true 나 false 로 알려 줘요. toWellFormed() 는 깨진 글자를 � 로 바꾼 새 문자열을 줘요.',
    pro: '이모지 같은 글자는 대리 쌍(서로게이트 페어)이라는 두 칸으로 저장돼요. slice() 로 그 사이를 자르면 짝 없는 반쪽(외톨이 대리)이 남아요. isWellFormed() 는 이런 반쪽이 하나도 없으면 true 예요. toWellFormed() 는 반쪽마다 U+FFFD(�)로 바꿔요. encodeURIComponent() 는 반쪽이 있으면 URIError 를 던지고, TextEncoder 는 조용히 � 로 바꿔요.',
    tips: ["글자 수로 자를 때 [...str].slice(0, n).join('') 을 쓰면 이모지가 반쪽 나지 않아요.", '주소나 서버로 보내기 전에 isWellFormed() 로 확인하면 encodeURIComponent() 의 오류를 막을 수 있어요.', '한글과 영어만 든 문자열은 늘 true 예요. 대리 쌍은 U+FFFF 를 넘는 글자에만 생겨요.'],
    sig: 'str.isWellFormed() · str.toWellFormed()', ret: 'isWellFormed 는 true 또는 false, toWellFormed 는 고친 새 문자열', mut: false,
    code: `const memo = '제주 🌈 맑음';
console.log(memo.length, memo.isWellFormed());

const cut = memo.slice(0, 4);
console.log(cut.length, cut.isWellFormed());
console.log(cut.toWellFormed());

try {
  encodeURIComponent(cut);
} catch (e) {
  console.log(e.name);
}
console.log(encodeURIComponent(cut.toWellFormed()));

const safe = [...memo].slice(0, 4).join('');
console.log(safe, safe.isWellFormed());`,
    see: ['string-length', 'string-iterate', 'string-code-point', 'encode-uri-component', 'string-slice', 'text-encoder'],
    kw: '외톨이 대리 lone surrogate 서로게이트 대리 쌍 깨진 이모지 유효한 문자열 USVString URIError 웰폼드',
    mdn: 'Web/JavaScript/Reference/Global_Objects/String/isWellFormed',
  },
  {
    id: 'intl-segmenter', name: 'Intl.Segmenter', ko: '보이는 글자대로 나누기', cat: 'string', lv: 3, kind: 'class', since: 2024, tok: ['Segmenter'],
    easy: '문자열을 사람 눈에 보이는 글자, 낱말, 문장 단위로 나눠요. 국기 이모지나 자모로 나뉜 한글처럼 여러 조각으로 된 글자도 한 글자로 세요.',
    pro: "new Intl.Segmenter(locales, { granularity }) 로 만들고 segment(str) 로 나눠요. granularity 는 'grapheme'(보이는 글자, 기본값), 'word'(낱말), 'sentence'(문장) 가운데 하나예요. 결과는 for...of 로 도는 값이고, 조각마다 segment, index, input 이 들어 있어요. word 단위에서는 isWordLike 가 낱말인지 빈칸, 문장 부호인지 알려 줘요. containing(i) 는 i 자리가 든 조각 하나를 돌려줘요.",
    tips: ['글자 수 제한을 셀 때는 length 보다 grapheme 으로 센 수가 사람이 보는 수와 맞아요.', 'segment() 결과는 배열이 아니라서 length 가 없어요. [...결과] 로 펼쳐서 세요.', '낱말만 세려면 isWordLike 가 true 인 조각만 골라요. 빈칸과 문장 부호도 조각으로 나와요.'],
    sig: 'new Intl.Segmenter(locales, options)', params: [['locales', "'ko' 같은 언어 태그. 안 주면 브라우저 설정"], ['options', "{ granularity: 'grapheme' | 'word' | 'sentence' }"]], ret: 'segment(str) 메서드를 가진 객체',
    code: `const chars = new Intl.Segmenter('ko', { granularity: 'grapheme' });
const count = (str) => [...chars.segment(str)].length;

const flag = '제주🇰🇷';
const fromMac = '제주'.normalize('NFD');
console.log(flag.length, [...flag].length, count(flag));
console.log(fromMac.length, [...fromMac].length, count(fromMac));
console.log(chars.segment(flag).containing(3));

const words = new Intl.Segmenter('ko', { granularity: 'word' });
const memo = '내일은 비가 와요. 우산을 챙겨요!';
const list = [...words.segment(memo)].filter((s) => s.isWordLike);
console.log(list.map((s) => s.segment));

const sentences = new Intl.Segmenter('ko', { granularity: 'sentence' });
console.log([...sentences.segment(memo)].map((s) => s.segment));`,
    see: ['string-iterate', 'string-length', 'string-normalize', 'string-split', 'string-is-well-formed', 'intl-collator', 'make-shorten'],
    kw: '그래핌 grapheme 글자 수 세기 이모지 글자 수 낱말 나누기 단어 분리 문장 나누기 세그먼터 인틀',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Intl/Segmenter',
  },
  {
    id: 'intl-collator', name: 'Intl.Collator', ko: '언어별 견주기 도구', cat: 'string', lv: 3, kind: 'class', tok: ['Collator'],
    easy: '문자열을 그 나라 사전 차례로 견주는 도구를 만들어요. 한 번 만든 compare 를 sort() 에 넘기면 긴 목록도 빠르게 줄 세워요.',
    pro: "new Intl.Collator(locales, options) 의 compare(a, b) 는 localeCompare() 처럼 음수, 0, 양수를 돌려줘요. compare 는 그 객체에 묶인 함수라서 sort(collator.compare) 처럼 그대로 넘겨도 돼요. numeric: true 는 '사진10' 을 '사진9' 뒤로 보내요. sensitivity: 'base' 는 대소문자와 악센트를 무시하고 견줘요. usage: 'search' 는 줄 세우기가 아니라 같은 글자인지 찾을 때 쓰는 규칙이에요.",
    tips: ['같은 설정으로 여러 번 견줄 때는 하나를 만들어 다시 써요. localeCompare() 를 되풀이하는 것보다 빨라요.', "sensitivity: 'base' 로 만든 compare(a, b) === 0 은 대소문자를 무시한 같음 검사로도 써요.", "언어를 안 주면 브라우저 설정을 따라요. 결과가 사람마다 달라지지 않게 'ko' 를 꼭 적어요."],
    sig: 'new Intl.Collator(locales, options)', params: [['locales', "'ko' 같은 언어 태그. 안 주면 브라우저 설정"], ['options', '{ numeric, sensitivity, caseFirst, usage } 같은 설정']], ret: 'compare(a, b) 함수를 가진 객체',
    code: `const ko = new Intl.Collator('ko');
const cities = ['전주', '강릉', '서울', '부산', '제주'];
console.log(cities.toSorted(ko.compare));

const files = ['제주10.jpg', '제주9.jpg', '제주1.jpg'];
const natural = new Intl.Collator('ko', { numeric: true });
console.log(files.toSorted());
console.log(files.toSorted(natural.compare));

const loose = new Intl.Collator('en', { sensitivity: 'base' });
console.log(loose.compare('Seoul', 'seoul'), loose.compare('Jeju', 'Jéju'));
console.log(ko.compare('Seoul', 'seoul'), ko.compare('가람', '나래'));
console.log(ko.resolvedOptions().locale);`,
    see: ['string-locale-compare', 'array-sort', 'array-to-sorted', 'string-normalize', 'intl-segmenter'],
    kw: '정렬 가나다순 한글 정렬 자연 정렬 숫자 정렬 대소문자 무시 비교 콜레이터 콜레이션 인틀',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Intl/Collator',
  },
  {
    id: 'intl-list-format', name: 'Intl.ListFormat', ko: '목록을 말로 잇기', cat: 'string', lv: 3, kind: 'class', since: 2021, tok: ['ListFormat'],
    easy: "['서울', '부산', '제주'] 같은 목록을 '서울, 부산 및 제주' 처럼 그 나라 말에 맞는 한 줄로 이어 줘요.",
    pro: "new Intl.ListFormat(locales, options) 로 만들고 format(목록) 으로 이어요. type 은 'conjunction'(그리고, 기본값), 'disjunction'(또는), 'unit'(단위 나열) 가운데 하나예요. style 은 'long', 'short', 'narrow' 로 길이를 정해요. 쉼표를 어디에 찍고 마지막 앞에 무슨 말을 넣을지 언어마다 알아서 맞춰요. formatToParts() 는 낱말과 이음말을 조각으로 나눠 줘요.",
    tips: ['목록에 숫자가 섞이면 TypeError 가 나요. map(String) 으로 먼저 바꿔요.', '빈 목록은 빈 문자열, 하나뿐이면 그 값만 돌려줘요.', "join(', ') 로는 언어마다 다른 이음말을 넣기 어려워요. 여러 언어로 보여 줄 때 특히 좋아요."],
    sig: 'new Intl.ListFormat(locales, options)', params: [['locales', "'ko' 같은 언어 태그. 안 주면 브라우저 설정"], ['options', "{ type: 'conjunction' | 'disjunction' | 'unit', style: 'long' | 'short' | 'narrow' }"]], ret: 'format(목록) 메서드를 가진 객체',
    code: `const cities = ['서울', '부산', '제주'];

const and = new Intl.ListFormat('ko');
console.log(and.format(cities));
console.log(and.format(['우산', '모자']), [and.format([])]);

const or = new Intl.ListFormat('ko', { type: 'disjunction' });
console.log(\`\${or.format(['비', '눈'])} 소식이 있어요.\`);

const en = new Intl.ListFormat('en');
console.log(en.format(['Seoul', 'Busan', 'Jeju']));

try {
  and.format([18, 21]);
} catch (e) {
  console.log(e.name);
}`,
    see: ['array-join', 'intl-plural-rules', 'intl-number-format', 'intl-date-time-format', 'template-literal'],
    kw: '목록 이어 쓰기 및 그리고 또는 쉼표로 잇기 나열 리스트 포맷 인틀 국제화',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Intl/ListFormat',
  },
  {
    id: 'intl-plural-rules', name: 'Intl.PluralRules', ko: '수에 맞는 말 고르기', cat: 'string', lv: 3, kind: 'class', tok: ['PluralRules'],
    easy: '숫자에 따라 낱말 꼴을 바꿔야 할 때 써요. 영어의 1 day 와 2 days, 1st 와 2nd 처럼 그 수에 맞는 꼴의 이름을 알려 줘요.',
    pro: "new Intl.PluralRules(locales, options) 의 select(n) 은 'zero', 'one', 'two', 'few', 'many', 'other' 가운데 하나를 돌려줘요. 낱말이 아니라 꼴의 이름이라서, 꼴마다 쓸 낱말은 직접 정해 둬요. type: 'ordinal' 은 1st, 2nd 같은 차례 꼴을 골라요. 한국어는 수에 따라 꼴이 바뀌지 않아서 늘 'other' 예요. 언어마다 꼴의 수가 달라서 아랍어는 여섯 가지를 다 써요.",
    tips: ["select() 는 낱말이 아니라 'one' 같은 꼴 이름을 줘요. 꼴마다 쓸 낱말을 객체에 담아 골라 써요.", "영어 차례 꼴에서 11, 12, 13 은 'other'(th)예요. 끝자리만 보고 손으로 고르면 틀리기 쉬워요.", "'1.0 days' 처럼 소수 자리를 보일 때는 minimumFractionDigits 를 같이 줘야 꼴이 맞아요."],
    sig: 'new Intl.PluralRules(locales, options)', params: [['locales', "'en' 같은 언어 태그. 안 주면 브라우저 설정"], ['options', "{ type: 'cardinal' | 'ordinal' }. 기본은 개수를 세는 'cardinal'"]], ret: 'select(n) 메서드를 가진 객체',
    code: `const en = new Intl.PluralRules('en');
const word = { one: 'day', other: 'days' };
for (const n of [1, 2, 0]) {
  console.log(\`\${n} \${word[en.select(n)]} in Jeju\`);
}

const ord = new Intl.PluralRules('en', { type: 'ordinal' });
const end = { one: 'st', two: 'nd', few: 'rd', other: 'th' };
const nth = (n) => \`\${n}\${end[ord.select(n)]}\`;
console.log([1, 2, 3, 4, 11, 12, 21, 22].map(nth));

const ko = new Intl.PluralRules('ko');
console.log(ko.select(1), ko.select(2));

const ar = new Intl.PluralRules('ar');
console.log(ar.resolvedOptions().pluralCategories);`,
    see: ['intl-number-format', 'intl-list-format', 'intl-relative-time-format', 'template-literal'],
    kw: '복수형 단수 복수 영어 s 붙이기 서수 1st 2nd 3rd 차례 수사 plural ordinal 인틀 국제화',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Intl/PluralRules',
  },
  {
    id: 'regex-exec', name: 're.exec()', ko: '찾은 결과 자세히 꺼내기', cat: 'regex', lv: 2, kind: 'method', tok: ['exec'],
    easy: '정규식에 맞는 글자를 찾아, 맞은 글자와 묶음, 찾은 자리를 배열 하나에 담아 돌려줘요. 못 찾으면 null 이에요. g 를 붙이면 부를 때마다 다음 것을 찾아요.',
    pro: '결과 배열의 [0] 은 맞은 글자 전체, [1] 부터는 묶음 ( ) 이 잡은 글자예요. index 는 찾은 자리, input 은 살펴본 글, groups 는 이름 붙인 묶음이에요. d 플래그가 있으면 indices 에 [시작, 끝] 자리도 담겨요. g 나 y 가 있으면 lastIndex 자리부터 찾고 다음 자리를 기억해서, while 로 거듭 부르며 모두 꺼낼 수 있어요. 못 찾으면 null 을 주고 lastIndex 를 0 으로 되돌려요.',
    tips: ['g 가 없는 정규식으로 while 을 돌면 늘 첫 번째 것만 찾아서 끝나지 않아요.', '빈 글자에도 맞는 /x*/g 같은 정규식은 lastIndex 가 제자리라 while 이 끝나지 않아요. matchAll() 은 이것을 알아서 막아요.', '모두 꺼낼 때는 matchAll() 이 짧고 안전해요. 찾을 때마다 멈추거나 lastIndex 를 고칠 때 exec() 를 써요.'],
    sig: 're.exec(str)', params: [['str', '살펴볼 문자열']], ret: '찾은 결과 배열(index, input, groups 가 붙어요) 또는 null',
    code: `const re = /(?<city>\\S+) (?<temp>-?\\d+)도/dg;
const memo = '서울 -3도, 부산 8도, 제주 12도';

const m = re.exec(memo);
console.log(m[0], m[1], m.groups.temp, m.index);
console.log(m.indices[2], re.lastIndex);

let next;
while ((next = re.exec(memo)) !== null) {
  console.log(next.groups.city, Number(next.groups.temp), re.lastIndex);
}
console.log(re.lastIndex);

console.log(/눈/.exec(memo));`,
    see: ['regex-test', 'regex-groups', 'regex-last-index', 'string-match-all', 'regex-flags', 'while', 'regex-has-indices'],
    kw: '정규식실행 매치 결과 캡처 그룹 꺼내기 indices d 플래그 반복찾기 다음찾기 익젝',
    mdn: 'Web/JavaScript/Reference/Global_Objects/RegExp/exec',
  },
  {
    id: 'regex-constructor', name: 'new RegExp()', ko: '정규식을 글로 만들기', cat: 'regex', lv: 2, kind: 'class', tok: ['RegExp'],
    easy: '문자열로 정규식을 만들어요. 사용자가 적은 낱말이나 변수 값으로 찾을 모양을 그때그때 만들 때 써요.',
    pro: "pattern 은 문자열이라서 \\d 는 '\\\\d' 처럼 역슬래시를 두 번 적어요. 패턴이 틀리면 만들 때 SyntaxError 를 던지니, 사용자 입력으로 만들면 try...catch 로 감싸요. 정규식을 넣으면 그 패턴을 복사하고, 둘째 인수를 주면 플래그만 새로 정해요. new 를 붙이면 늘 새 객체예요. new 도 둘째 인수도 없이 RegExp(re) 로 부르면 넣은 정규식을 그대로 돌려줘요.",
    tips: ['사용자가 적은 글을 그대로 넣으면 . 이나 ( 가 특수 문자로 읽혀요. RegExp.escape() 로 막아요.', '패턴이 바뀌지 않으면 리터럴 /…/ 이 읽기 쉽고, 틀린 곳도 코드를 읽을 때 바로 알려 줘요.', 'g 정규식은 lastIndex 를 품고 있어요. 다른 곳에 넘길 때 new RegExp(re) 로 복사하면 서로 엉키지 않아요.'],
    sig: 'new RegExp(pattern, flags)', params: [['pattern', '패턴 문자열이나 복사할 정규식'], ['flags', "'g', 'i' 같은 플래그 글자. 정규식을 넣고 안 주면 그 플래그를 그대로 써요"]], ret: '새 정규식 객체',
    code: `const want = '부산';
const re = new RegExp(want + '\\\\s+(\\\\d+)도', 'g');
console.log(re);

const memo = '서울 18도 부산 21도 부산 19도';
console.log([...memo.matchAll(re)].map((m) => m[1]));

const loose = new RegExp(/seoul/, 'gi');
console.log(loose, 'Seoul, SEOUL'.match(loose));

const same = /비/g;
console.log(new RegExp(same) === same, RegExp(same) === same);

try {
  new RegExp('(맑음');
} catch (e) {
  console.log(e.name);
}`,
    see: ['regex-literal', 'regex-escape', 'regex-flags', 'string-raw', 'try-catch', 'string-escape', 'regex-source-flags'],
    kw: '정규식 생성자 동적 정규식 변수로 정규식 문자열로 정규식 정규식복사 플래그 바꾸기 레젝스프',
    mdn: 'Web/JavaScript/Reference/Global_Objects/RegExp/RegExp',
  },
  {
    id: 'regex-unicode', name: '\\p{…} · u · v', ko: '유니코드로 글자 찾기', cat: 'regex', lv: 3, since: 2020, kind: 'syntax', tok: ['unicode', 'unicodeSets'],
    easy: '정규식 끝에 u 나 v 를 붙이면 🌈 처럼 두 칸을 쓰는 글자를 한 글자로 봐요. \\p{Script=Hangul} 처럼 문자의 종류로 글자를 고를 수도 있어요.',
    pro: 'u 가 없으면 정규식은 UTF-16 칸 단위라서 . 이 이모지의 반쪽에 맞아요. u 를 붙이면 코드 포인트 단위로 보고, \\u{1F308} 표기와 \\p{…} 를 쓸 수 있어요. \\p{L} 은 모든 언어의 글자, \\p{N} 은 숫자, \\p{Script=Hangul} 은 한글이고, \\P{…} 는 그 반대예요. v 는 u 를 넓힌 것이에요. [\\p{L}--[a-z]] 같은 빼기와 && 겹치기, \\p{RGI_Emoji} 같은 여러 코드 포인트짜리 속성을 더해요. 두 모드는 엄격해서 /\\a/u 처럼 뜻 없는 이스케이프는 문법 오류예요.',
    tips: ['\\p{…} 는 u 나 v 플래그가 있어야 해요. 없으면 글자 p{L} 을 찾는 엉뚱한 정규식이 돼요.', '[가-힣] 은 ㅠ 같은 낱자를 빼요. 낱자까지 고르려면 \\p{Script=Hangul} 을 써요.', 'v 는 u 와 같이 붙일 수 없어요. 2023년부터 주요 브라우저가 모두 지원해요.'],
    code: `console.log(/^.$/.test('🌈'), /^.$/u.test('🌈'));
console.log('비🌈'.match(/./g).length, '비🌈'.match(/./gu));

const memo = '비와요 ㅠㅠ Rain ①';
console.log(memo.match(/[가-힣]+/g));
console.log(memo.match(/\\p{Script=Hangul}+/gu));
console.log(memo.match(/\\p{L}+/gu), memo.match(/\\p{N}/gu));

console.log('p{L}'.match(/\\p{L}/)[0]);
console.log('제주 trip'.match(/[\\p{L}--[a-z]]+/v)[0]);
console.log('맑음🌞 비🌧️'.match(/\\p{RGI_Emoji}/gv));`,
    see: ['regex-flags', 'regex-classes', 'string-iterate', 'string-code-point', 'regex-escape', 'intl-segmenter', 'regex-v-flag'],
    kw: '유니코드 속성 property escape 유니코드 플래그 unicodeSets 한글만 이모지 찾기 문자 종류 Script Hangul 집합 빼기',
    mdn: 'Web/JavaScript/Reference/Regular_expressions/Unicode_character_class_escape',
  },
  {
    id: 'regex-backreference', name: '\\1 · \\k<이름>', ko: '잡은 글자 다시 찾기', cat: 'regex', lv: 3, kind: 'syntax',
    easy: '( ) 로 잡은 글자를 같은 정규식 안에서 \\1 처럼 다시 가리켜요. 같은 글자가 거듭 나오는 곳이나, 짝이 맞는 따옴표를 찾을 때 써요.',
    pro: "\\1 은 첫째 묶음이 실제로 잡은 글자와 똑같은 글자에 맞아요. 모양이 아니라 그 글자 그대로라서 (\\d)\\1 은 '11' 에 맞고 '12' 에는 맞지 않아요. 이름 붙인 묶음은 \\k<이름> 으로 가리켜요. 아무것도 잡지 않은 묶음을 가리키면 빈 글자에 맞아서 늘 통과해요. i 플래그가 있으면 대소문자를 무시하고 견줘요. 바꿀 글에서는 \\1 이 아니라 $1 을 써요.",
    tips: ['\\1 은 패턴 안에서, $1 은 replace() 의 바꿀 글에서 써요. 자리를 바꿔 쓰면 엉뚱한 결과가 나와요.', '(\'|")(.*?)\\1 은 여는 따옴표와 같은 종류로 닫힌 글만 찾아요.', '묶음이 많으면 번호가 헷갈려요. (?<이름> ) 과 \\k<이름> 을 써요.'],
    code: `const memo = '비비 와요, 맑음 맑음, 눈';
console.log(memo.match(/(\\S)\\1/g));
console.log(memo.match(/(?<word>\\S+) \\k<word>/g));
console.log(memo.replace(/(\\S+) \\1/g, '$1'));

console.log(/(\\d)\\1/.test('11'), /(\\d)\\1/.test('12'));
console.log(/(\\w)\\1/.test('Aa'), /(\\w)\\1/i.test('Aa'));

const quote = /(['"])(.*?)\\1/g;
const text = \`"제주" 와 '부산' 그리고 "강릉'\`;
console.log([...text.matchAll(quote)].map((m) => m[2]));

console.log(/(비)?와요\\1/.test('와요'));`,
    see: ['regex-groups', 'regex-replace-fn', 'regex-quantifiers', 'regex-exec', 'string-match'],
    kw: '역참조 백레퍼런스 backreference 반복 글자 중복 낱말 같은 글자 두 번 따옴표 짝 named backreference',
    mdn: 'Web/JavaScript/Reference/Regular_expressions/Backreference',
  },
  {
    id: 'regex-replace-fn', name: 'str.replace(re, fn)', ko: '함수로 찾아 바꾸기', cat: 'regex', lv: 2, kind: 'method',
    easy: '바꿀 글 대신 함수를 넘기면 찾을 때마다 그 함수를 불러서, 돌려준 값으로 바꿔요. 찾은 숫자를 계산하거나 조건에 따라 다르게 바꿀 때 써요.',
    pro: '함수는 (찾은 글자, 묶음1, 묶음2, …, 자리, 원래 글) 을 받아요. 이름 붙인 묶음이 있으면 맨 끝에 groups 객체가 하나 더 와요. 묶음 수에 따라 인수의 자리가 달라지니 (...args) 로 받아 끝에서 세면 편해요. 돌려준 값은 문자열로 바뀌어 그대로 들어가고 $1 같은 표기는 풀지 않아요. g 가 없으면 처음 하나에만 불려요.',
    tips: ["return 을 빼먹으면 찾은 곳이 'undefined' 글자로 바뀌어요.", '돌려준 값의 $ 는 글자 그대로 들어가요. 바꿀 글에 $ 가 섞일 수 있으면 함수로 넘겨요.', 'replaceAll() 에도 같은 함수를 넘길 수 있어요. 정규식이면 g 가 꼭 있어야 해요.'],
    sig: 'str.replace(regexp, fn) · str.replaceAll(regexp, fn)', params: [['regexp', '찾을 모양. 모두 바꾸려면 g 를 붙여요'], ['fn(찾은 글자, 묶음…, 자리, 원래 글, groups)', '찾을 때마다 불리는 함수. 돌려준 값으로 바꿔요']], ret: '바꾼 새 문자열', mut: false,
    code: `const memo = '서울 18도, 부산 21도, 제주 23도';

const toF = (match, c) => \`\${Math.round(c * 1.8 + 32)}°F\`;
console.log(memo.replace(/(\\d+)도/g, toF));

const re = /(?<city>\\S+) (?<temp>\\d+)도/g;
const short = (...args) => {
  const { city, temp } = args.at(-1);
  return \`\${city[0]}\${temp}\`;
};
console.log(memo.replace(re, short));

let n = 0;
console.log('비, 비, 비'.replace(/비/g, () => \`\${++n}번째 비\`));
console.log('경비 5000원'.replace(/\\d+/, () => '$&'));
console.log('제주 맑음'.replace(/맑음/, () => {}));`,
    see: ['string-replace', 'string-replace-all', 'regex-groups', 'regex-backreference', 'callback', 'op-rest'],
    kw: '치환 함수 콜백 함수 동적 치환 찾아서 계산 바꾸기 대체 함수 리플레이스 콜백',
    mdn: 'Web/JavaScript/Reference/Global_Objects/String/replace#대체할_내용으로_함수_명시하기',
  },
  {
    id: 'regex-last-index', name: 're.lastIndex', ko: '다음에 찾을 자리', cat: 'regex', lv: 3, kind: 'prop', tok: ['lastIndex'],
    easy: 'g 나 y 플래그가 붙은 정규식이 다음 찾기를 시작할 자리 번호예요. 찾을 때마다 저절로 옮겨지고, 직접 값을 넣어 시작 자리를 정할 수도 있어요.',
    pro: 'exec() 와 test() 는 g 나 y 가 있을 때만 lastIndex 를 읽고 써요. 찾으면 찾은 글자 끝 자리로 옮기고, 못 찾으면 0 으로 되돌려요. g 는 lastIndex 부터 뒤쪽을 훑지만, y(sticky) 는 꼭 lastIndex 자리에서 시작하는 것만 맞아요. match() 와 replace() 는 g 가 있으면 0 부터 시작하고, search() 는 끝나면 원래 값으로 되돌려요. matchAll() 은 지금 lastIndex 자리부터 찾아요.',
    tips: ['함수 밖에 둔 g 정규식을 여러 번 test() 하면 앞의 lastIndex 가 남아 결과가 흔들려요. g 를 빼거나 0 으로 되돌려요.', 'y 와 lastIndex 를 같이 쓰면 글을 앞에서부터 조각내 읽는 분석기를 만들 수 있어요.', '직접 넣은 lastIndex 는 g 나 y 가 있을 때만 뜻이 있어요. 없으면 늘 처음부터 찾아요.'],
    code: `const memo = '서울 18도 부산 21도';

const g = /\\d+/g;
g.lastIndex = 5;
console.log(g.exec(memo)[0], g.lastIndex);
console.log(g.exec(memo), g.lastIndex);

const y = /\\d+/y;
y.lastIndex = 2;
console.log(y.test(memo), y.lastIndex);
y.lastIndex = 3;
console.log(y.exec(memo)[0], y.lastIndex);

const once = /\\d+/;
once.lastIndex = 9;
console.log(once.exec(memo)[0], once.lastIndex);`,
    see: ['regex-test', 'regex-exec', 'regex-flags', 'string-match-all', 'string-search', 'regex-sticky'],
    kw: '마지막 인덱스 다음 위치 sticky y 플래그 스티키 g 플래그 true false 번갈아 버그 토크나이저 분석기 라스트인덱스',
    mdn: 'Web/JavaScript/Reference/Global_Objects/RegExp/lastIndex',
  },
  {
    id: 'regex-escape', name: 'RegExp.escape()', ko: '정규식 특수 문자 막기', cat: 'regex', lv: 3, kind: 'method', since: 2025, tok: ['escape'],
    easy: '문자열 안의 . * ( 같은 정규식 특수 문자를 이스케이프해서, 글자 그대로 찾게 바꿔 줘요. 사용자가 적은 낱말로 정규식을 만들 때 써요.',
    pro: "돌려준 문자열을 new RegExp() 에 넣으면 원래 글자와 똑같은 글자에만 맞아요. ^ $ \\ . * + ? ( ) [ ] { } | / 는 앞에 \\ 를 붙이고, , - = < > # & ! % : ; @ ~ ' ` \" 와 빈칸은 \\x2d 같은 16진수 꼴로 바꿔요. 맨 앞 글자가 숫자나 영어 글자면 그것도 \\x 꼴로 바꿔요. 그래서 \\1 같은 패턴 바로 뒤에 이어 붙여도 뜻이 바뀌지 않아요. 문자열이 아니면 TypeError 예요.",
    tips: ["옛 브라우저까지 맞추려면 str.replace(/[.*+?^${}()|[\\]\\\\]/g, '\\\\$&') 로 막아요.", '결과는 사람이 읽기 어려운 꼴이에요. 화면에 보여 줄 글이 아니라 정규식에 넣을 조각으로만 써요.', "통째로 같은 글자만 바꿀 거라면 정규식 없이 replaceAll('(제주)', …) 처럼 문자열로 찾는 편이 쉬워요."],
    sig: 'RegExp.escape(str)', params: [['str', '글자 그대로 찾고 싶은 문자열']], ret: '정규식에 넣어도 안전한 새 문자열',
    code: `console.log(RegExp.escape('3.5도'));
console.log(RegExp.escape('(제주)'), RegExp.escape('서울-부산'));

const typed = '1+1';
console.log(new RegExp(typed).test('1+1'));
console.log(new RegExp(RegExp.escape(typed)).test('1+1'));

const word = '(제주)';
const memo = '여행지: (제주), 부산, (제주)';
const re = new RegExp(RegExp.escape(word), 'g');
console.log(memo.replace(re, '[$&]'));

try {
  RegExp.escape(18);
} catch (e) {
  console.log(e.name);
}`,
    see: ['regex-constructor', 'regex-literal', 'string-replace-all', 'regex-classes', 'string-escape', 'make-highlight-word'],
    kw: '이스케이프 특수 문자 막기 사용자 입력 정규식 주입 검색어 하이라이트 escapeRegExp 레젝스 이스케이프',
    mdn: 'Web/JavaScript/Reference/Global_Objects/RegExp/escape',
  },
] satisfies JsEntry[]

// 왜 안 되지? 둘째: 값 · 배열 · 함수에서 걸리는 것. bad 는 안 되는 코드, code 는 고친 코드예요. 둘이 찍는 것이 달라야 해요.
import type { JsEntry } from '../../types'

export default [
  {
    id: 'why-sort-mutates', name: '원래 목록까지 바뀌었어요', ko: '정렬이 원본을 바꿈', cat: 'why', lv: 2, kind: 'why',
    easy: '정렬한 목록만 따로 받았는데 원래 배열의 차례까지 달라졌어요. sort() 는 그 자리에서 고치니, 새 배열을 주는 toSorted() 로 바꿔요.',
    pro: '정렬한 줄은 멀쩡해 보이고, 같은 배열을 쓰는 다른 화면에서 티가 나서 찾기 어려워요. 결과를 다른 이름으로 받아도 배열은 여전히 하나예요. 가장 싼 것을 찾으려고 정렬한 뒤 [0] 을 꺼낼 때도 원본이 흐트러져요. 오래된 브라우저까지 챙기려면 [...cities].sort() 처럼 먼저 복사해요.',
    tips: ['reverse() 와 splice() 도 원본을 고쳐요. 짝이 되는 toReversed() 와 toSpliced() 는 새 배열을 줘요.', '정렬하기 전에 콘솔에 찍은 배열도 나중에 펼치면 정렬된 모습이에요. 펼친 순간의 값을 보여 주거든요.'],
    bad: `const cities = ['제주', '부산', '강릉'];

const list = cities.sort();
console.log('원래:', cities);
console.log('정렬:', list);`,
    code: `const cities = ['제주', '부산', '강릉'];

const list = cities.toSorted();
console.log('원래:', cities);
console.log('정렬:', list);`,
    see: ['array-sort', 'array-to-sorted', 'vs-sort-to-sorted', 'why-sort-number', 'why-copy-reference', 'array-reverse'],
    kw: '원본바뀜 원래배열바뀜 정렬하면바뀜 순서바뀜 원본유지 처음순서로 sort원본',
  },
  {
    id: 'why-object-object', name: '[object Object] 가 나와요', ko: '객체를 글자에 이음', cat: 'why', lv: 2, kind: 'why',
    easy: '객체를 글자 자리에 그대로 넣으면 내용 대신 [object Object] 가 보여요. 보여 주려는 속성을 trip.city 처럼 집어서 적어요.',
    pro: '글자가 필요한 자리에 객체가 오면 toString() 을 부르는데, 보통 객체는 늘 이 글을 돌려줘요. + 로 이을 때도, 템플릿 리터럴이나 textContent, alert() 에 넣을 때도 같아요. 내용을 통째로 보려면 JSON.stringify(trip, null, 2) 로 바꿔요. 콘솔에서는 + 대신 쉼표로 넘기면 객체를 펼쳐 볼 수 있어요.',
    tips: ['객체가 든 배열을 이으면 [object Object],[object Object] 가 돼요. map() 으로 이름만 뽑아 join() 으로 이어요.', 'fetch() 의 body 에 객체를 그대로 넣으면 서버도 [object Object] 라는 글을 받아요. JSON.stringify() 를 거쳐 보내요.', '[object Promise] 가 보이면 아직 안 끝난 일을 이은 거예요. await 로 기다린 값을 넣어요.'],
    bad: `const trip = { city: '제주', days: 3 };

console.log('여행: ' + trip);`,
    code: `const trip = { city: '제주', days: 3 };

console.log('여행: ' + trip.city);`,
    see: ['op-string-concat', 'json-stringify', 'object-to-string', 'template-literal', 'why-storage-object', 'why-await-missing'],
    kw: '오브젝트오브젝트 객체출력 객체내용안보임 객체를글자로 화면에객체 object나옴 내용보기',
  },
  {
    id: 'why-object-compare', name: '똑같은데 다르다고 해요', ko: '같은 객체인지만 봄', cat: 'why', lv: 2, kind: 'why',
    easy: '속이 똑같은 두 객체인데 거짓이 나오면, === 가 내용이 아니라 바로 그 객체인지를 본 거예요. id 처럼 하나뿐인 값을 꺼내서 견줘요.',
    pro: '{ } 를 적을 때마다 새 객체가 생겨요. 서버에서 같은 여행을 두 번 받아도 JSON 을 읽을 때마다 새로 만들어서 서로 달라요. 배열도 마찬가지라 [18, 21] === [18, 21] 은 거짓이에요. id 가 없으면 속성을 하나씩 모두 견주고, 안쪽까지 봐야 하면 그 일을 하는 함수를 따로 둬요.',
    tips: ['== 로 바꿔도 거짓이에요. 둘 다 객체면 == 도 같은 객체인지만 봐요.', '날짜(Date)도 객체예요. getTime() 으로 숫자를 꺼내서 견줘요.', 'React 에서 useEffect 의 의존 배열에 방금 만든 { } 가 들어 있으면 그릴 때마다 다시 돌아요.'],
    bad: `const trip = { id: 7, city: '제주' };
const my = { id: 7, city: '제주' };

const same = my === trip;
console.log(same);`,
    code: `const trip = { id: 7, city: '제주' };
const my = { id: 7, city: '제주' };

const same = my.id === trip.id;
console.log(same);`,
    see: ['op-equality', 'object-reference', 'make-deep-equal', 'object-is', 'why-includes-object', 'why-set-objects'],
    kw: '객체비교 배열비교 같은데false 객체비교안됨 내용비교 비교이상 두객체같은지',
  },
  {
    id: 'why-object-order', name: '넣은 차례가 뒤바뀌어요', ko: '숫자 이름을 먼저 놓음', cat: 'why', lv: 3, kind: 'why',
    easy: '31일을 먼저 넣었는데 1일부터 나오는 것은, 객체가 정수로 된 이름을 작은 수부터 놓아서예요. Map 이나 배열에 담으면 넣은 차례가 지켜져요.',
    pro: '글자 이름은 넣은 차례대로 나와요. 그래서 도시 이름을 쓸 때는 멀쩡하다가, 날짜나 번호를 이름으로 쓰는 날부터 어긋나요. 서버가 차례를 맞춰 보낸 자료도 이름이 id 면 JSON.parse() 로 읽는 순간 작은 id 부터 놓여요. 차례에 뜻이 있는 자료는 이름표 붙은 객체 하나보다 배열로 주고받아요.',
    tips: ["'31일' 이나 '01' 은 정수 꼴이 아니라서 글자 이름으로 쳐요. 이때는 넣은 차례가 지켜져요.", 'Map 을 JSON 으로 보낼 때는 [...plan] 으로 배열을 만들어요. Object.fromEntries() 로 바꾸면 또 뒤바뀌어요.'],
    bad: `// 31일은 눈, 다음 날인 1일은 비
const days = [[31, '눈'], [1, '비']];

const plan = Object.fromEntries(days);
console.log(plan);`,
    code: `// 31일은 눈, 다음 날인 1일은 비
const days = [[31, '눈'], [1, '비']];

const plan = new Map(days);
console.log(plan);`,
    see: ['property-order', 'map', 'map-vs-object', 'object-from-entries', 'json-parse'],
    kw: '객체순서 순서뒤바뀜 숫자키순서 키순서 객체순서바뀜 저절로정렬 순서안맞음 서버순서다름',
  },
  {
    id: 'why-plus-string', name: '1 + 1 이 11 이 돼요', ko: '글자로 이어 붙임', cat: 'why', lv: 2, kind: 'why',
    easy: '1 을 더했는데 2 가 아니라 11 이 나오면, 한쪽이 글자라서 더하지 않고 이어 붙인 거예요. Number() 로 숫자로 바꾼 다음 더해요.',
    pro: "+ 는 더하기와 글자 잇기를 함께 맡아요. 빼기, 곱하기, 나누기는 글자를 숫자로 바꿔 셈하니 '3' - 1 은 2 예요. 다른 셈은 맞는데 더하기만 이상하면 글자가 섞인 거예요. 입력 칸, localStorage, data-* 속성, 주소의 ?page=1 에서 온 값은 숫자처럼 보여도 모두 글자예요.",
    tips: ["콘솔에는 '1' 도 1 도 똑같이 1 로 찍혀요. 어느 쪽이 글자인지는 typeof 로 알아봐요.", "합계를 '' 로 시작하면 그 뒤로는 모두 이어 붙기만 해요. 0 으로 시작해요."],
    bad: `// 주소 뒤의 ?page=1 에서 꺼낸 값은 글자예요
const page = '1';

const next = page + 1;
console.log(next);`,
    code: `// 주소 뒤의 ?page=1 에서 꺼낸 값은 글자예요
const page = '1';

const next = Number(page) + 1;
console.log(next);`,
    see: ['op-string-concat', 'number-convert', 'type-conversion', 'why-input-plus', 'why-dataset-number', 'why-tofixed-string'],
    kw: '더하기이상 덧셈안됨 더하기이어붙여짐 이어붙여져요 1+1이11 숫자더하기이상 1+1=11 11나옴 숫자가글자로 합계이상 이어붙음 더하면붙음 숫자가글자처럼붙어요 더하기가안돼요',
  },
  {
    id: 'why-return-missing', name: '함수가 undefined 를 줘요', ko: 'return 이 없음', cat: 'why', lv: 2, kind: 'why',
    easy: '함수 안에서 셈은 다 했는데 받아 보면 undefined 예요. 셈한 값을 밖으로 내보내지 않은 것이니, 그 앞에 return 을 적어요.',
    pro: '끝까지 return 을 못 만난 함수는 undefined 를 돌려줘요. 오류가 아니라서 한참 뒤에야 화면에 NaN 이나 undefined 라는 글로 드러나요. if 안에만 return 이 있는 함수도 조건에 안 맞는 날에는 undefined 를 줘요. 그럴 때는 맨 끝에 나머지 경우의 return 을 하나 더 적어요.',
    tips: ['reduce() 에 넘긴 함수에 return 이 없으면 다음 번에 모은 값 대신 undefined 를 받아요.', '셈만 하고 버리는 줄은 ESLint 의 no-unused-expressions 규칙이 찾아 줘요.'],
    bad: `function toFahrenheit(temp) {
  temp * 1.8 + 32;
}

console.log(toFahrenheit(20));`,
    code: `function toFahrenheit(temp) {
  return temp * 1.8 + 32;
}

console.log(toFahrenheit(20));`,
    see: ['return', 'vs-return-log', 'why-return-newline', 'why-arrow-brace', 'undefined'],
    kw: 'undefined나옴 리턴값undefined 함수가undefined 함수undefined 리턴안함 반환안됨 함수결과없음 언디파인드 값이안나옴 함수값안받아짐',
  },
  {
    id: 'why-return-newline', name: '적어 둔 값이 안 돌아와요', ko: 'return 뒤 줄바꿈', cat: 'why', lv: 3, kind: 'why',
    easy: 'return 이 있는데도 undefined 가 나오면, 바로 뒤에서 줄을 바꿔 문장이 거기서 끝난 거예요. 돌려줄 값을 return 과 같은 줄에서 시작해요.',
    pro: 'return 은 값 없이 혼자 써도 되는 말이에요. 그래서 줄이 바뀌면 return; 으로 끊고, 아랫줄은 아무도 닿지 않는 코드로 남아요. 식이 길어 줄을 나누고 싶으면 return ( 까지 한 줄에 적고 다음 줄부터 이어요. throw 뒤에서 줄을 바꿨을 때는 조용히 지나가지 않고 SyntaxError 가 나요.',
    tips: ['편집기에서 return 아랫줄이 흐리게 보이면 닿지 않는 코드라는 뜻이에요.', '긴 HTML 을 돌려줄 때는 여는 백틱을 return 과 같은 줄에 적어요.'],
    bad: `function isGoodDay(temp, rain) {
  return
    temp > 15 && rain < 10;
}

console.log(isGoodDay(18, 0));`,
    code: `function isGoodDay(temp, rain) {
  return temp > 15 && rain < 10;
}

console.log(isGoodDay(18, 0));`,
    see: ['return', 'semicolon', 'op-group', 'why-return-missing', 'template-literal'],
    kw: '리턴줄바꿈 return엔터 returnundefined 반환안됨 줄나누기 세미콜론자동 값이안돌아옴',
  },
  {
    id: 'why-arrow-brace', name: '값이 모두 undefined 예요', ko: '{ } 안에 return 없음', cat: 'why', lv: 2, kind: 'why',
    easy: '새로 만든 배열이 undefined 로 가득해요. 화살표 뒤에 { } 를 두르면 값이 저절로 돌아가지 않으니, 중괄호를 벗기거나 안에 return 을 적어요.',
    pro: '=> 뒤에 식만 적으면 그 값이 바로 돌아가요. { 로 시작하면 여러 문장이 드는 몸통으로 읽어서 return 이 따로 있어야 해요. 흔한 때는 잘 되던 줄에 console.log() 를 끼우려고 { } 를 두른 날이에요. 저절로 돌아가던 값이 그때부터 말없이 사라져요.',
    tips: ['어느 메서드냐에 따라 모습이 달라요. filter() 는 빈 배열을, find() 는 undefined 를 주고, sort() 는 차례가 그대로예요.', 'ESLint 의 array-callback-return 규칙이 return 을 빠뜨린 콜백을 알려 줘요.'],
    bad: `const temps = [18, 21];

const texts = temps
  .map((t) => { t + '도'; });
console.log(texts);`,
    code: `const temps = [18, 21];

const texts = temps
  .map((t) => t + '도');
console.log(texts);`,
    see: ['arrow-function', 'array-map', 'why-arrow-object', 'why-return-missing', 'return', 'callback'],
    kw: 'map undefined 화살표함수안됨 중괄호 배열이undefined 리턴빠뜨림 map안됨 결과가undefined',
  },
  {
    id: 'why-arrow-object', name: '객체가 안 만들어져요', ko: '{ } 를 몸통으로 읽음', cat: 'why', lv: 2, kind: 'why',
    easy: '값마다 객체를 만들려 했는데 undefined 만 나오면, 화살표 뒤의 { 를 객체가 아니라 함수의 몸통으로 읽은 거예요. 객체를 괄호로 한 번 감싸요.',
    pro: '몸통으로 읽으면 city: 는 반복문 앞에 붙이는 이름표가 되고, c 는 하는 일 없이 지나가요. 문법에는 맞아서 오류도 안 나요. 콜론까지 적은 속성을 둘 넣으면 SyntaxError 가 나니 오히려 빨리 알아채요. 괄호 안은 값이 오는 자리라서 { 를 객체로 읽어요.',
    tips: ['오류 없이 undefined 만 나오면 => 바로 뒤를 봐요. 소괄호 없이 중괄호부터 나오면 몸통으로 읽은 거예요.', '펼쳐서 새 객체를 줄 때도 (t) => ({ ...t, days: 3 }) 처럼 감싸요. 괄호를 빼면 SyntaxError 예요.'],
    bad: `const trips = ['제주', '부산']
  .map((c) => { city: c });

console.log(trips[0]);`,
    code: `const trips = ['제주', '부산']
  .map((c) => ({ city: c }));

console.log(trips[0]);`,
    see: ['arrow-function', 'object-literal', 'why-arrow-brace', 'array-map', 'label', 'block'],
    kw: '화살표함수객체 화살표함수객체리턴 객체안만들어짐 객체반환안됨 map객체 괄호빠짐 undefined나옴 중괄호',
  },
  {
    id: 'why-foreach-await', name: '기다리지 않고 지나가요', ko: 'forEach 는 안 기다림', cat: 'why', lv: 2, kind: 'why',
    easy: '다 챙긴 다음 찍으려 했는데 빈 배열이 먼저 나와요. forEach() 는 넘긴 함수가 끝나기를 기다리지 않으니, for...of 로 바꿔서 하나씩 기다려요.',
    pro: 'await 가 멈추는 것은 그것이 적힌 함수 하나뿐이에요. forEach() 안에서는 값마다 불리는 작은 함수만 멈추고, 바깥의 pack() 은 곧장 다음 줄로 가요. for...of 로 바꾸면 await 가 pack() 안에 바로 놓여서 같이 멈춰요. 차례대로 할 까닭이 없으면 await Promise.all(list.map(…)) 이 더 빨라요.',
    tips: ['저장한 뒤 목록을 다시 불러왔는데 옛것이 보이면, 저장하는 반복이 forEach() 인지 봐요.', '바꾼 뒤에 SyntaxError 가 나면 바깥 함수 앞에 async 가 없는 거예요.'],
    bad: `const wait = (ms) => new Promise((done) => setTimeout(done, ms));

async function pack(list) {
  const bag = [];
  list.forEach(async (item) => {
    await wait(10);
    bag.push(item);
  });
  console.log(bag);
}

pack(['우산', '지도']);`,
    code: `const wait = (ms) => new Promise((done) => setTimeout(done, ms));

async function pack(list) {
  const bag = [];
  for (const item of list) {
    await wait(10);
    bag.push(item);
  }
  console.log(bag);
}

pack(['우산', '지도']);`,
    see: ['async-in-loops', 'for-of', 'await', 'promise-all', 'why-async-map', 'msg-await-outside'],
    kw: 'forEach async forEach await 안기다림 빈배열 반복문비동기 순서대로안됨 먼저실행됨',
  },
  {
    id: 'why-foreach-return', name: '찾았는데도 안 멈춰요', ko: '한 번만 끝내는 return', cat: 'why', lv: 2, kind: 'why',
    easy: '찾자마자 return 했는데도 끝까지 다 도는 것은, forEach() 안의 return 이 지금 차례만 끝내서예요. for...of 로 바꾸면 그 자리에서 함수가 끝나요.',
    pro: "넘겨준 화살표 함수는 바깥과 따로 떨어진 함수예요. 안에서 돌려준 ‘부산’ 은 forEach() 가 받아서 버리고, 바깥 함수는 맨 아래 return 까지 내려가요. 하나를 찾는 일이라면 trips.find((t) => t.sky === '비') 가 더 짧아요. 맞는 것이 나오면 스스로 멈추고, 끝까지 없으면 undefined 를 줘요.",
    tips: ['return false 를 적어도 안 멈춰요. 그렇게 멈추는 것은 jQuery 의 each() 예요.', 'Map, Set, NodeList 의 forEach() 도 똑같아요. 셋 다 for...of 로 돌 수 있어요.'],
    bad: `function rainyCity(trips) {
  trips.forEach((trip) => {
    if (trip.sky === '비') return trip.city;
  });
  return '비 오는 곳 없음';
}

console.log(rainyCity([
  { city: '서울', sky: '맑음' },
  { city: '부산', sky: '비' },
]));`,
    code: `function rainyCity(trips) {
  for (const trip of trips) {
    if (trip.sky === '비') return trip.city;
  }
  return '비 오는 곳 없음';
}

console.log(rainyCity([
  { city: '서울', sky: '맑음' },
  { city: '부산', sky: '비' },
]));`,
    see: ['vs-for-foreach', 'array-for-each', 'array-find', 'for-of', 'break', 'why-foreach-result'],
    kw: 'forEach멈추기 forEach return forEach break 중간에멈춤 안멈춤 반복문탈출 끝까지돎',
  },
  {
    id: 'why-foreach-result', name: '모은 결과가 undefined 예요', ko: '돌려주지 않는 forEach', cat: 'why', lv: 2, kind: 'why',
    easy: '왕복 요금으로 바꾼 배열을 받으려 했는데 undefined 예요. forEach() 는 일만 시키고 모아 주지 않으니, 바꾼 값이 필요하면 map() 을 써요.',
    pro: '뒤에 .filter() 나 .length 를 이어 쓰면 그 자리에서 TypeError 가 나요. 오류가 짚는 곳은 뒤쪽이라 앞의 forEach() 를 놓치기 쉬워요. 값을 바꿔 모을 때는 map(), 맞는 것만 남길 때는 filter(), 합계처럼 하나로 줄일 때는 reduce() 를 골라요.',
    tips: ['push() 도 새 배열을 주지 않아요. const next = bag.push(…) 로 받으면 늘어난 길이인 숫자가 들어와요.', '콘솔에 찍거나 저장만 할 거면 forEach() 가 맞아요. 돌려받은 값을 = 로 받고 있을 때만 의심해요.'],
    bad: `// 편도 요금을 왕복 요금으로
const roundTrip = [12000, 8000]
  .forEach((fare) => fare * 2);

console.log(roundTrip);`,
    code: `// 편도 요금을 왕복 요금으로
const roundTrip = [12000, 8000]
  .map((fare) => fare * 2);

console.log(roundTrip);`,
    see: ['array-map', 'vs-map-foreach', 'array-for-each', 'array-push', 'why-foreach-return', 'msg-read-undefined'],
    kw: 'forEach결과 forEach undefined forEach반환값 새배열안생김 배열이undefined map써야함',
  },
  {
    id: 'why-await-missing', name: '값 대신 Promise 가 나와요', ko: 'await 를 빠뜨림', cat: 'why', lv: 2, kind: 'why',
    easy: '받아 온 날씨 대신 Promise 가 찍히면, 아직 다 읽지 않은 것을 그대로 건네받은 거예요. 앞에 await 를 붙여서 끝날 때까지 기다려요.',
    pro: 'fetch() 와 json() 은 저마다 기다려야 해서 await 도 두 번 적어요. 둘째 것을 자주 빠뜨려요. 이때 data.city 를 꺼내면 오류 없이 undefined 라서, 서버가 빈 값을 보낸 줄 알기 쉬워요. 화면에 넣으면 [object Promise] 라는 글이 보여요. await 를 못 쓰는 곳에서는 then() 안에서 값을 받아요.',
    tips: ['if (checkLogin()) 처럼 조건에 넣으면 프로미스는 늘 참이라 누구나 지나가요. if (await checkLogin()) 으로 적어요.', '크롬 콘솔에는 Promise {<pending>} 으로 찍혀요. pending 은 아직 안 끝났다는 뜻이에요.', 'await 를 붙였더니 SyntaxError 가 나면 그 함수 앞에 async 를 적어요.'],
    bad: `const url = 'data:application/json,{"city":"제주","temp":18}';

async function show() {
  const res = await fetch(url);
  const data = res.json();
  console.log(data);
}

show();`,
    code: `const url = 'data:application/json,{"city":"제주","temp":18}';

async function show() {
  const res = await fetch(url);
  const data = await res.json();
  console.log(data);
}

show();`,
    see: ['await', 'response-json', 'async-function', 'promise', 'why-async-return', 'msg-await-outside'],
    kw: 'Promise나옴 pending 프로미스출력 값이안나옴 await빠짐 fetch결과안나옴 어웨이트',
  },
  {
    id: 'why-copy-reference', name: '복사했는데 같이 바뀌어요', ko: '같은 것을 가리킴', cat: 'why', lv: 2, kind: 'why',
    easy: '사본에만 모자를 넣었는데 원래 가방에도 모자가 들어갔어요. = 는 복사하지 않고 같은 배열에 이름만 하나 더 붙이니, [...bag] 으로 새로 만들어요.',
    pro: '숫자와 글자는 = 로 넘기면 따로 남는데, 배열과 객체는 어디에 있는지만 넘어가요. 함수에 넘길 때도 그래서, 안에서 push() 하면 바깥 배열이 늘어나요. 객체는 { ...trip }, Map 은 new Map(map), Set 은 new Set(set) 으로 복사해요. 이렇게 만든 사본은 맨 바깥 한 겹만 새것이에요.',
    tips: ['어디서 바꾸는지 모르겠으면 배열을 만든 줄 아래에 Object.freeze(bag) 을 잠깐 넣어요. push() 하는 줄에서 TypeError 가 나요.', 'React 의 상태 배열에 push() 하면 같은 배열이라 화면이 안 바뀌어요. [...list, item] 으로 새로 만들어 넣어요.'],
    bad: `const bag = ['우산', '지도'];

const copy = bag;
copy.push('모자');
console.log('원래:', bag);`,
    code: `const bag = ['우산', '지도'];

const copy = [...bag];
copy.push('모자');
console.log('원래:', bag);`,
    see: ['object-reference', 'array-copy', 'op-spread', 'why-shallow-copy', 'why-sort-mutates', 'object-freeze'],
    kw: '배열복사 복사안됨 원본바뀜 같이바뀜 참조 변수복사 push원본 객체복사',
  },
  {
    id: 'why-shallow-copy', name: '안쪽만 같이 바뀌어요', ko: '한 겹만 복사함', cat: 'why', lv: 2, kind: 'why',
    easy: '펼쳐서 복사했는데도 안에 든 배열이 같이 바뀌면, { ...trip } 이 맨 바깥 한 겹만 새로 만든 거예요. 안쪽까지 떼어 내려면 structuredClone() 을 써요.',
    pro: "도시 이름처럼 바깥 값만 고칠 때는 따로 바뀌어서 잘 복사한 줄 알아요. ‘처음으로’ 단추에 쓰려고 떠 둔 사본도 그래요. 되돌려도 안쪽은 고친 그대로예요. 고칠 곳이 정해져 있으면 그 칸만 새로 만들어도 돼요. { ...trip, bag: [...trip.bag, '지도'] } 로 적으면 가방은 새 배열이에요.",
    tips: ['slice(), filter(), Object.assign() 으로 만든 사본도 모두 한 겹이에요.', 'structuredClone() 이 DataCloneError 를 내면 안에 함수나 화면 요소처럼 복사할 수 없는 값이 든 거예요.'],
    bad: `const trip = { city: '제주', bag: ['우산'] };

const copy = { ...trip };
copy.bag.push('지도');
console.log('원래:', trip.bag);`,
    code: `const trip = { city: '제주', bag: ['우산'] };

const copy = structuredClone(trip);
copy.bag.push('지도');
console.log('원래:', trip.bag);`,
    see: ['vs-shallow-deep', 'structured-clone', 'object-copy', 'why-copy-reference', 'why-fill-shared', 'msg-not-cloneable'],
    kw: '얕은복사 깊은복사 안쪽배열바뀜 중첩객체 펼치기복사안됨 스프레드복사 객체안의배열',
  },
  {
    id: 'why-or-zero', name: '0 인데 기본값이 나와요', ko: '0 을 빈 값으로 봄', cat: 'why', lv: 2, kind: 'why',
    easy: '남은 자리가 0 인데 ‘확인 중’ 이 나오는 것은, || 가 0 도 없는 값으로 보고 오른쪽 것을 써서예요. ?? 로 바꾸면 정말로 없을 때만 기본값을 써요.',
    pro: 'if (seats) 나 seats ? 로 물어본 곳도 0 에서 똑같이 빗나가요. 그때는 seats != null 로 물어요. 함수의 매개변수에 기본값을 적어 두는 것도 방법이에요. 이 기본값은 undefined 일 때만 쓰여서 0 이 살아남아요. 대신 null 이 오면 null 그대로예요.',
    tips: ['시험할 때 0 을 꼭 넣어 봐요. 3 이나 12 로만 해 보면 이런 실수는 안 드러나요.', '음량 0, 할인 0원, 위도 0도처럼 0 에 뜻이 있는 값부터 의심해요.', 'React 에서 seats && 로 그리면 0 일 때 화면에 0 이 그대로 나와요. seats > 0 && 로 물어요.'],
    bad: `function seatText(seats) {
  return seats || '확인 중';
}

console.log('남은 자리', seatText(0));
console.log('남은 자리', seatText());`,
    code: `function seatText(seats) {
  return seats ?? '확인 중';
}

console.log('남은 자리', seatText(0));
console.log('남은 자리', seatText());`,
    see: ['op-nullish', 'vs-nullish-or', 'truthy-falsy', 'why-null-default', 'default-parameters', 'op-or'],
    kw: '0이안나옴 0이사라짐 0안나옴 0이기본값으로 0일때기본값 0일때이상 기본값나옴 영안나옴 물음표두개 제로',
  },
  {
    id: 'why-float-sum', name: '0.1 + 0.2 가 0.3 이 아니에요', ko: '2진수로 담긴 소수', cat: 'why', lv: 2, kind: 'why',
    easy: '비의 양을 더했더니 0.3 이 아니라 0.30000000000000004 가 나와요. 0.1 같은 소수는 컴퓨터에 딱 맞게 담기지 않으니, 보여 줄 때 toFixed() 로 자리를 맞춰요.',
    pro: '1 을 3 으로 나누면 0.333… 이 끝없이 이어지듯, 2진수로 적은 0.1 도 끝이 없어요. 53자리에서 끊어 담다 보니 그 차이가 더할 때 드러나요. 늘 티가 나지도 않아요. 0.1 + 0.3 은 0.4 로 나와서, 어떤 값에서만 고장 난 것처럼 보여요. 돈은 원처럼 가장 작은 단위의 정수로 셈하면 이런 일이 없어요.',
    tips: ['0.1 을 열 번 더하면 1 이 아니라 0.9999999999999999 예요. x !== 1 인 동안 도는 반복문은 끝나지 않아요.', '소수 둘이 같은지는 === 대신 Math.abs(a - b) < 0.000001 처럼 차이가 아주 작은지로 봐요.'],
    bad: `// 오전에 0.1mm, 오후에 0.2mm 내린 비
const rain = 0.1 + 0.2;

console.log(rain);`,
    code: `// 오전에 0.1mm, 오후에 0.2mm 내린 비
const rain = 0.1 + 0.2;

console.log(rain.toFixed(1));`,
    see: ['floating-point', 'to-fixed', 'why-tofixed-string', 'make-round-to', 'number-epsilon', 'vs-to-fixed-round'],
    kw: '0.30000000000000004 소수계산 0.1+0.2 소수점오차 계산틀림 부동소수점 소수더하기 자바스크립트계산이상',
  },
  {
    id: 'why-tofixed-string', name: '반올림한 뒤 셈이 이상해요', ko: 'toFixed 는 글자를 줌', cat: 'why', lv: 2, kind: 'why',
    easy: '2.46 을 반올림하고 1 을 더했더니 2.51 이 나오면, toFixed() 가 준 글자에 1 을 이어 붙인 거예요. 셈을 다 마친 다음 맨 끝에 써요.',
    pro: '숫자 2.5 에는 2.50 의 끝자리 0 을 담을 곳이 없어요. 그래서 자릿수를 맞춘 모습을 글자로 줘요. 곱하기나 빼기는 글자를 숫자로 바꿔 셈하고, 더하기만 이어 붙여요. 2.51 은 그럴듯한 숫자라 한참 뒤에 알아채요. 셈하는 중간에 꼭 반올림해야 하면 Number(km.toFixed(1)) 로 되돌려요.',
    tips: ["크기를 견줄 때도 틀려요. '10.0' > '9.5' 는 앞 글자부터 견줘서 거짓이에요.", 'toLocaleString() 도 글자를 줘요. 천부터는 쉼표까지 들어 있어서 Number() 로 되돌리면 NaN 이에요.'],
    bad: `// 2.46km 를 걷고 1km 를 더 걸었어요
let km = 2.46;

km = km.toFixed(1) + 1;
console.log(km);`,
    code: `// 2.46km 를 걷고 1km 를 더 걸었어요
let km = 2.46;

km = (km + 1).toFixed(1);
console.log(km);`,
    see: ['to-fixed', 'math-round', 'why-plus-string', 'why-float-sum', 'why-string-compare', 'vs-to-fixed-round'],
    kw: 'toFixed계산 toFixed더하기 반올림후계산 소수점반올림 문자열로나옴 자릿수맞추기 이어붙음',
  },
  {
    id: 'why-map-parseint', name: '첫 값 빼고 NaN 이 돼요', ko: '번호를 진법으로 읽음', cat: 'why', lv: 3, kind: 'why',
    easy: '글자로 된 기온을 숫자로 바꿨는데 첫 값만 맞아요. map() 이 함께 넘긴 자리 번호를 parseInt() 가 몇 진법인지로 읽은 것이니, map(Number) 로 바꿔요.',
    pro: "차례로 parseInt('18', 0), parseInt('21', 1), parseInt('25', 2) 를 부른 셈이에요. 0 은 안 적은 것으로 쳐서 10진수로 읽어요. 1진법은 없는 것이고, 2진법에는 2 라는 숫자가 없어서 둘 다 NaN 이에요. '18도' 처럼 단위가 붙은 글이라 parseInt() 가 꼭 있어야 하면 (t) => parseInt(t, 10) 으로 적어요.",
    tips: ["늘 NaN 만 나오지는 않아요. ['10', '10', '10'] 은 [10, NaN, 2] 가 돼서 더 헷갈려요.", '기본값이 있는 내 함수도 걸려요. addTax(price, rate = 0.1) 를 map(addTax) 로 넘기면 rate 에 번호가 들어가요.'],
    bad: `const temps = '18,21,25'
  .split(',')
  .map(parseInt);

console.log(temps);`,
    code: `const temps = '18,21,25'
  .split(',')
  .map(Number);

console.log(temps);`,
    see: ['parse-int', 'array-map', 'vs-parse-int-number', 'number-convert', 'callback', 'number-is-nan'],
    kw: 'map parseInt NaN나옴 문자열배열숫자로 배열숫자변환 숫자로안바뀜 진법 콜백인덱스',
  },
  {
    id: 'why-map-length', name: '개수가 undefined 예요', ko: '개수는 size 에 있음', cat: 'why', lv: 2, kind: 'why',
    easy: '도시를 둘 담았는데 개수가 undefined 면, Map 에 없는 length 를 물은 거예요. Map 과 Set 의 개수는 temps.size 처럼 size 로 물어요.',
    pro: 'length 는 배열과 글자처럼 번호가 붙은 것에 있어요. 없는 속성을 읽어도 오류는 안 나요. 그래서 if (temps.length > 0) 은 조용히 거짓이 돼요. 담긴 것이 있는데도 화면에는 ‘아직 없어요’ 가 보여요. 배열로 쓰던 것을 Map 이나 Set 으로 바꾼 날에 자주 생기니, 그때 .length 를 모두 찾아서 고쳐요.',
    tips: ['객체 { } 에는 둘 다 없어요. Object.keys(trip).length 로 세요.', 'size 는 읽기만 돼요. 배열은 length = 0 으로도 비우지만, 여기서는 clear() 를 불러요.', 'temps.keys() 가 주는 것은 배열이 아니라 length 가 없어요. [...temps.keys()] 로 펼친 다음 세요.'],
    bad: `const temps = new Map([['서울', 18], ['부산', 21]]);

console.log(temps.length);`,
    code: `const temps = new Map([['서울', 18], ['부산', 21]]);

console.log(temps.size);`,
    see: ['map', 'set', 'array-length', 'vs-length-size', 'object-keys', 'make-is-empty'],
    kw: 'Map개수 Set개수 맵길이 length안됨 갯수세기 개수안나옴 맵크기 셋크기',
  },
  {
    id: 'why-empty-array-true', name: '비었는데 있다고 나와요', ko: '빈 배열도 참으로 침', cat: 'why', lv: 2, kind: 'why',
    easy: '가방이 비었는데 ‘챙긴 게 있어요’ 라고 나와요. if 는 배열이 있기만 하면 안이 비었어도 참으로 치니, bag.length > 0 으로 물어요.',
    pro: '못 찾았을 때 주는 것이 메서드마다 달라서 걸려요. find() 와 querySelector() 는 undefined 나 null 을 주니 if 로 걸러져요. filter() 와 querySelectorAll() 은 빈 목록을 줘서 그냥 지나가요. 배열이 아예 없을 수도 있으면 bag?.length 로 한 번에 물어요. 없으면 undefined, 비었으면 0 이라 둘 다 거짓이에요.',
    tips: ['빈 객체 { } 도 참이에요. Object.keys(trip).length 로 세어 봐요.', "저장소에서 꺼낸 '[]' 는 두 글자짜리 글이라 역시 참이에요. JSON.parse() 로 배열로 바꾼 다음 세요."],
    bad: `const bag = [];

if (bag) {
  console.log('챙긴 게 있어요');
} else {
  console.log('가방이 비었어요');
}`,
    code: `const bag = [];

if (bag.length > 0) {
  console.log('챙긴 게 있어요');
} else {
  console.log('가방이 비었어요');
}`,
    see: ['truthy-falsy', 'array-length', 'make-is-empty', 'op-optional-chaining', 'query-selector-all', 'why-or-zero'],
    kw: '빈배열 빈배열확인 배열비었는지 if배열 빈목록 비었는지 안걸러짐 empty',
  },
  {
    id: 'why-nan-compare', name: '걸렀는데 NaN 이 나와요', ko: 'NaN 은 자기와도 다름', cat: 'why', lv: 2, kind: 'why',
    easy: '숫자가 아니면 막으려 했는데 그냥 지나가는 것은, NaN 이 자기 자신과 견줘도 다르다고 나와서예요. === 대신 Number.isNaN() 으로 물어요.',
    pro: '크고 작은지를 물어도 모두 거짓이에요. temp < -50 이면 막고 temp > 60 이면 막게 해도 NaN 은 둘 다 빠져나가요. 그래서 이상한 값을 막는 것보다 맞는 값만 들이는 쪽이 안전해요. temp >= -50 && temp <= 60 일 때만 지나가게 하면 NaN 은 저절로 막혀요. switch 의 case NaN 에도 걸리지 않아요.',
    tips: ['빈칸은 NaN 이 아니라 0 으로 바뀌어서 이 조건에 안 걸려요. 비었는지는 따로 물어요.', 'NaN 을 JSON 으로 보내면 null 이 돼요. 서버에 까닭 모를 null 이 쌓이면 셈이 틀린 곳부터 찾아요.'],
    bad: `const temp = Number('열여덟');

if (temp === NaN) {
  console.log('숫자로 적어 주세요');
} else {
  console.log(\`\${temp}도\`);
}`,
    code: `const temp = Number('열여덟');

if (Number.isNaN(temp)) {
  console.log('숫자로 적어 주세요');
} else {
  console.log(\`\${temp}도\`);
}`,
    see: ['number-is-nan', 'vs-is-nan', 'number-convert', 'op-equality', 'why-number-empty', 'object-is'],
    kw: 'NaN비교 NaN===NaN NaN확인 NaN안걸림 isNaN NaN거르기 숫자아님 NaN도 난',
  },
  {
    id: 'why-includes-object', name: '분명히 있는데 없다고 해요', ko: '새 객체로 찾음', cat: 'why', lv: 2, kind: 'why',
    easy: '목록에 제주가 있는데 includes() 가 없다고 하는 것은, 찾으려고 적은 { } 가 생김새만 같은 새 객체라서예요. some() 에 조건을 적어서 속성으로 찾아요.',
    pro: '즐겨찾기에 이미 담았는지 이렇게 물으면 늘 없다고 해서, 누를 때마다 같은 것이 또 담겨요. 찾은 객체를 꺼내 쓸 거면 find(), 몇 번째인지 알아야 하면 findIndex() 에 같은 조건을 적어요. 하나하나 자주 물어볼 목록이면 id 만 모은 Set 을 만들어 두고 has(id) 로 묻는 편이 빨라요.',
    tips: ['서버에서 목록을 다시 받으면 모두 새 객체라, 앞서 골라 둔 객체도 못 찾아요. 객체 대신 id 를 기억해 둬요.', "숫자와 글자도 다르게 봐요. [18, 21].includes('18') 은 거짓이에요."],
    bad: `const going = [{ city: '제주' }, { city: '부산' }]
  .includes({ city: '제주' });

console.log(going);`,
    code: `const going = [{ city: '제주' }, { city: '부산' }]
  .some((t) => t.city === '제주');

console.log(going);`,
    see: ['array-includes', 'array-some', 'array-find', 'why-object-compare', 'why-set-objects', 'vs-index-of-includes'],
    kw: 'includes안됨 includes객체 있는데없음 배열에서객체찾기 indexOf객체 객체포함 이미담았는지',
  },
  {
    id: 'why-for-in-index', name: '번호에 더하니 01 이 돼요', ko: '번호가 글자로 나옴', cat: 'why', lv: 2, kind: 'why',
    easy: '번호에 1 을 더해 며칠째인지 적었는데 01일째, 11일째가 나와요. for...in 이 주는 번호는 글자라서 이어 붙으니, for...of 와 keys() 로 숫자를 받아요.',
    pro: 'for...in 은 값이 아니라 속성의 이름을 꺼내고, 이름은 늘 글자예요. days[i] 로 값을 꺼내거나 i * 2 를 셈할 때는 맞게 나와서, 더하기를 쓰는 날에야 드러나요. 번호와 값을 함께 받으려면 for (const [i, sky] of days.entries()) 로 적어요. 이때 i 는 숫자예요.',
    tips: ['첫 줄만 다르게 하려고 적은 if (i === 0) 도 안 걸려요. 글자 0 과 숫자 0 은 다르다고 봐요.', 'Object.keys(days) 와 Object.entries(days) 가 주는 번호도 글자예요. days.entries() 와 헷갈리지 않아요.'],
    bad: `const days = ['맑음', '비'];

for (const i in days) {
  console.log(\`\${i + 1}일째 \${days[i]}\`);
}`,
    code: `const days = ['맑음', '비'];

for (const i of days.keys()) {
  console.log(\`\${i + 1}일째 \${days[i]}\`);
}`,
    see: ['for-in', 'vs-for-of-in', 'array-keys', 'array-entries', 'for-of', 'why-plus-string'],
    kw: 'for in forin번호 forin인덱스문자열 배열번호 인덱스문자열 번호이상 01나옴 인덱스더하기 순번매기기 반복문번호',
  },
  {
    id: 'why-assign-in-if', name: '조건이 안 맞아도 실행돼요', ko: '= 를 하나만 적음', cat: 'why', lv: 2, kind: 'why',
    easy: '맑은 날인데 ‘우산을 챙겨요’ 가 나오면, 같은지 묻지 않고 = 로 비를 넣어 버린 거예요. 견줄 때는 === 를 적어요.',
    pro: '넣은 값이 그대로 조건이 돼요. 그래서 한 글자라도 든 글을 넣으면 늘 참이고, if (count = 0) 이면 늘 거짓이에요. 더 큰 탈은 변수까지 바뀌는 거예요. 위의 sky 도 조건을 지나고 나면 맑음이 아니라 비예요. 바뀔 일이 없는 값을 const 로 만들어 두면 이런 실수를 그 자리에서 TypeError 로 알려 줘요.',
    tips: ["콜백 안에서도 생겨요. trips.filter((t) => t.sky = '비') 는 하나도 안 걸러 내고 목록의 날씨를 모두 비로 바꿔 놓아요.", '조건 안에서 일부러 값을 넣을 때는 while ((m = re.exec(text))) 처럼 괄호를 한 겹 더 둘러요. 실수가 아니라는 표시예요.'],
    bad: `let sky = '맑음';

if (sky = '비') {
  console.log('우산을 챙겨요');
} else {
  console.log('모자를 챙겨요');
}
console.log(sky);`,
    code: `let sky = '맑음';

if (sky === '비') {
  console.log('우산을 챙겨요');
} else {
  console.log('모자를 챙겨요');
}
console.log(sky);`,
    see: ['op-assign', 'op-equality', 'vs-equality', 'if', 'truthy-falsy', 'msg-const-assign'],
    kw: 'if항상참 if항상실행 if늘참 조건문안됨 등호하나 조건안먹힘 else안됨 if안됨 비교안됨',
  },
  {
    id: 'why-const-array', name: '막아 둔 배열이 바뀌어요', ko: 'const 는 이름만 묶음', cat: 'why', lv: 2, kind: 'why',
    easy: 'const 로 만든 배열인데 안의 값이 바뀌는 것은, const 가 그 이름에 다른 것을 다시 넣는 일만 막아서예요. 안에 든 값까지 지키려면 Object.freeze() 로 얼려요.',
    pro: 'cities = [] 처럼 통째로 갈아 끼우는 것만 막혀요. 칸에 넣기, push(), sort() 는 모두 지나가요. 얼린 배열에 push() 를 부르면 TypeError 가 나요. 칸에 바로 넣는 것은 조금 달라요. 모듈처럼 엄격 모드인 곳에서는 오류가 나고, 아니면 말없이 무시돼요. 고치는 대신 늘 새 배열을 만들어 쓰면 얼릴 일도 줄어요.',
    tips: ['누가 바꾸는지 모르겠으면 sort(), reverse(), splice() 를 부르는 곳부터 봐요. 셋 다 받은 배열을 그 자리에서 고쳐요.', '배열 안에 든 객체는 따로 얼려야 해요. 겉만 얼린 배열에서도 cities[0].name 은 바뀌어요.'],
    bad: `const cities = ['서울', '부산'];

cities[0] = '제주';
console.log(cities);`,
    code: `const cities = Object.freeze(['서울', '부산']);

cities[0] = '제주';
console.log(cities);`,
    see: ['const', 'object-freeze', 'object-reference', 'idea-immutability', 'why-sort-mutates', 'why-copy-reference'],
    kw: 'const바뀜 const배열 const객체 상수가바뀜 const안막힘 배열고정 못바꾸게 얼리기',
  },
  {
    id: 'why-null-default', name: '기본값 대신 null 이 나와요', ko: 'null 도 넣은 값', cat: 'why', lv: 2, kind: 'why',
    easy: '날씨가 비면 ‘모름’ 이라고 적으려 했는데 null 이 나와요. = 로 적은 기본값은 undefined 일 때만 쓰이니, null 까지 바꾸려면 ?? 로 적어요.',
    pro: '서버에서 받은 자료가 대개 이래요. JSON 에는 undefined 가 없어서 빈 값이 null 로 와요. null 은 비었다고 일부러 적어 넣은 값이라, 함수의 매개변수에 적어 둔 기본값도 그냥 지나쳐요. 부르는 쪽에서 show(day.sky ?? undefined) 로 넘기면 받는 함수의 기본값이 다시 쓰여요.',
    tips: ["빈 글 '' 은 ?? 로도 안 바뀌어요. 빈 글까지 ‘모름’ 으로 적으려면 || 를 써요.", 'const { hotel: { name } = {} } = trip 처럼 겹쳐서 꺼낼 때도 같아요. hotel 이 null 이면 {} 를 안 쓰고 TypeError 를 내요.'],
    bad: `const day = JSON.parse('{ "temp": 18, "sky": null }');

const { sky = '모름' } = day;
console.log(sky);`,
    code: `const day = JSON.parse('{ "temp": 18, "sky": null }');

const sky = day.sky ?? '모름';
console.log(sky);`,
    see: ['default-parameters', 'destructuring-object', 'op-nullish', 'vs-null-undefined', 'why-or-zero', 'msg-destructure'],
    kw: 'null나옴 기본값안먹힘 기본값안들어감 구조분해기본값 서버null 디폴트값 널',
  },
  {
    id: 'why-switch-fall', name: '아래 것까지 다 실행돼요', ko: 'break 를 빠뜨림', cat: 'why', lv: 2, kind: 'why',
    easy: '비 오는 날인데 눈 오는 날의 장갑까지 챙기면, 맞는 case 에서 멈추지 않고 아래로 쭉 내려간 거예요. 갈래마다 끝에 break 를 적어요.',
    pro: "한번 들어간 다음에는 아래 case 의 값을 다시 견주지 않아요. 변수에 값을 넣는 switch 에 break 가 하나도 없으면, 무엇을 고르든 맨 아래 갈래의 값이 남아요. 함수 안에서는 갈래마다 return 하면 빠뜨릴 일이 없어요. 값 하나만 고르는 일이면 { '비': '우산', '눈': '장갑' }[sky] 처럼 객체에서 꺼내도 돼요.",
    tips: ['default 를 맨 위에 적으면 거기서도 아래로 내려가요. 맨 끝이 아니면 default 에도 break 가 있어야 해요.', '일부러 내려보낼 때는 그 자리에 falls through 라고 주석을 달아요. ESLint 의 no-fallthrough 규칙도 이 표시를 알아봐요.'],
    bad: `const sky = '비';
const bag = [];

switch (sky) {
  case '비':
    bag.push('우산');
  case '눈':
    bag.push('장갑');
    break;
}
console.log(bag);`,
    code: `const sky = '비';
const bag = [];

switch (sky) {
  case '비':
    bag.push('우산');
    break;
  case '눈':
    bag.push('장갑');
    break;
}
console.log(bag);`,
    see: ['switch', 'break', 'vs-switch-object', 'idea-lookup-table', 'return'],
    kw: 'switch안됨 case다실행 break빠짐 스위치문 여러개실행 폴스루 fallthrough 마지막값만',
  },
  {
    id: 'why-number-empty', name: '안 적었는데 0 이 돼요', ko: '빈 글을 0 으로 읽음', cat: 'why', lv: 2, kind: 'why',
    easy: '칸을 비워 뒀는데 0도라고 나오는 것은, Number() 가 빈 글을 0 으로 읽어서예요. parseFloat() 로 바꾸면 읽을 숫자가 없을 때 NaN 을 줘서 조건에 걸려요.',
    pro: "띄어쓰기만 적은 글과 null 도 0 이 돼요. 0도는 있을 법한 기온이라 잘못된 줄 모르고 저장돼요. 다만 parseFloat() 는 '18도' 도 18 로 읽어요. 숫자만 받아야 하면 typed.trim() === '' 로 빈 글을 먼저 막고 Number() 로 바꿔요. type=\"number\" 칸이라면 valueAsNumber 가 편해요. 빈칸일 때 NaN 을 줘요.",
    tips: ['type="number" 칸에 숫자가 아닌 것을 적어도 value 는 빈 글이에요. 안 적은 것과 잘못 적은 것이 똑같아 보여요.', '서버에는 안 적은 칸을 null 로 보내요. 0 으로 보내면 나중에 낸 평균까지 틀려요.'],
    bad: `const typed = '';
const temp = Number(typed);

if (Number.isNaN(temp)) {
  console.log('기온을 적어 주세요');
} else {
  console.log(\`\${temp}도\`);
}`,
    code: `const typed = '';
const temp = parseFloat(typed);

if (Number.isNaN(temp)) {
  console.log('기온을 적어 주세요');
} else {
  console.log(\`\${temp}도\`);
}`,
    see: ['number-convert', 'parse-float', 'vs-parse-int-number', 'value-as-number', 'why-nan-compare', 'why-parseint-comma'],
    kw: '빈칸0 빈칸이0 빈문자열0 입력안함 0으로저장 Number빈값 빈값체크 안적은칸 빈입력',
  },
  {
    id: 'why-parseint-comma', name: '1,200 이 1 이 돼요', ko: '쉼표에서 읽기를 멈춤', cat: 'why', lv: 2, kind: 'why',
    easy: '1,200원을 숫자로 바꿨는데 1 이 나와요. parseInt() 는 숫자가 아닌 쉼표를 만나면 거기서 멈추니, 바꾸기 전에 쉼표를 모두 지워요.',
    pro: '멈췄다고 알려 주지 않아서 위험해요. NaN 이 아니라 1 이라서 잘못 적은 값을 거르는 조건도 지나가고, 천 배 넘게 작은 돈이 저장돼요. 화면에 적은 금액을 도로 읽지 않는 것이 가장 좋아요. 셈할 숫자는 변수나 data-fee 속성에 그대로 두고, 쉼표는 보여 줄 때만 toLocaleString() 으로 붙여요.',
    tips: ["Number('1,200') 은 NaN 이에요. 틀렸다는 것이 바로 보여서 이쪽이 안전해요.", '나라마다 적는 법이 달라요. 독일에서는 1.200,50 처럼 점과 쉼표의 자리가 서로 바뀌어요.', "띄어쓰기나 ₩ 까지 한꺼번에 지우려면 replace(/[^\\d.-]/g, '') 를 써요."],
    bad: `function toNumber(text) {
  return parseInt(text, 10);
}

console.log(toNumber('1,200원'));`,
    code: `function toNumber(text) {
  return parseInt(text.replaceAll(',', ''), 10);
}

console.log(toNumber('1,200원'));`,
    see: ['parse-int', 'vs-parse-int-number', 'string-replace-all', 'make-won', 'to-locale-string', 'find-money'],
    kw: '쉼표숫자 쉼표숫자변환 콤마숫자 금액변환 천단위쉼표 parseInt쉼표 콤마제거 돈계산이상 1만나옴',
  },
  {
    id: 'why-string-compare', name: '10 이 9 보다 작다고 해요', ko: '앞 글자부터 견줌', cat: 'why', lv: 2, kind: 'why',
    easy: '10도가 9도보다 춥다고 나오면, 둘 다 글자라서 맨 앞의 1 과 9 만 견주고 끝난 거예요. Number() 로 바꾼 다음 견줘요.',
    pro: "자릿수가 같으면 우연히 맞아서 늦게 알아채요. '18' 과 '21' 은 글자로 견줘도 답이 같거든요. 한쪽만 숫자여도 숫자로 바꿔 견주니, temp > 9 처럼 숫자를 직접 적은 곳은 맞게 나와요. 틀리는 곳은 최저와 최고처럼 입력 칸 둘을 서로 견주는 자리예요.",
    tips: ['type="number" 칸도 value 는 글자예요. 숫자 칸이라고 마음 놓지 않아요.', "날짜는 '2026-01-09' 처럼 0 을 채워 적으면 글자로 견줘도 맞아요. '2026-1-9' 로 적으면 틀려요.", "버전 번호는 a.localeCompare(b, 'ko', { numeric: true }) 로 견줘요. '1.10' 이 '1.9' 보다 뒤에 와요."],
    bad: `// 입력 칸에서 온 기온은 글자예요
function isColder(a, b) {
  return a < b;
}

console.log('10도가 9도보다 추워요:', isColder('10', '9'));`,
    code: `// 입력 칸에서 온 기온은 글자예요
function isColder(a, b) {
  return Number(a) < Number(b);
}

console.log('10도가 9도보다 추워요:', isColder('10', '9'));`,
    see: ['op-compare', 'number-convert', 'why-sort-number', 'string-locale-compare', 'why-plus-string', 'input-value'],
    kw: '숫자비교이상 문자열숫자비교 크기비교 대소비교안됨 문자열비교 최소최대비교 버전비교 10이9보다작음',
  },
  {
    id: 'why-delete-hole', name: '지웠는데 길이가 그대로예요', ko: '빈 칸만 남김', cat: 'why', lv: 2, kind: 'why',
    easy: '지도를 지웠는데 개수가 여전히 3 이에요. delete 는 값만 없애고 빈 칸을 남기니, 뒤의 것까지 앞으로 당기는 splice() 로 지워요.',
    pro: 'delete 는 객체의 속성을 지우는 말이에요. 배열의 1번 자리도 이름이 1 인 속성으로 보고 그것만 지워요. 뒤의 것을 당기거나 length 를 고치는 일은 하지 않아요. 몇 번째인지 모르고 값으로 지울 때는 bag.filter((x) => x !== \'지도\') 로 그것만 뺀 새 배열을 만들어요.',
    tips: ['빈 칸이 남은 배열을 for...of 로 그리면 undefined 라고 적힌 줄이 하나 끼어요.', 'JSON 으로 보내면 빈 칸이 null 로 바뀌어요. 저장한 목록에 null 이 섞여 있으면 delete 를 찾아봐요.', '크롬 콘솔에서는 빈 칸이 empty 라고 나와요.'],
    bad: `const bag = ['우산', '지도', '모자'];

delete bag[1];
console.log(bag.length, bag);`,
    code: `const bag = ['우산', '지도', '모자'];

bag.splice(1, 1);
console.log(bag.length, bag);`,
    see: ['op-delete', 'array-splice', 'array-holes', 'make-remove-item', 'why-splice-loop', 'array-length'],
    kw: 'delete배열 배열삭제 길이그대로 길이안줄어듦 빈칸남음 배열에서지우기 empty undefined남음 요소삭제',
  },
  {
    id: 'why-math-max-array', name: '가장 큰 값이 NaN 이에요', ko: '배열째로 넣음', cat: 'why', lv: 2, kind: 'why',
    easy: '가장 높은 기온을 물었는데 NaN 이 나오면, 숫자를 하나씩 받는 Math.max() 에 배열을 통째로 넣은 거예요. 앞에 ... 을 붙여 펼쳐서 넣어요.',
    pro: "배열을 숫자로 바꾸려면 먼저 '18,25,21' 이라는 글이 되고, 쉼표가 든 글은 숫자가 못 돼요. 그런데 값이 하나뿐인 배열은 그 값이, 빈 배열은 0 이 나와요. 자료가 적은 첫날에는 맞는 듯 보이다가 둘째 날부터 틀리는 까닭이에요. 객체가 든 목록이면 days.map((d) => d.temp) 로 숫자만 뽑은 다음 펼쳐요.",
    tips: ['펼쳤는데도 NaN 이면 숫자로 못 읽는 값이 하나 섞인 거예요. 콘솔에 배열을 찍어 undefined 나 글자가 없는지 봐요.', 'bag.push(more) 도 배열째 한 칸에 들어가요. 하나씩 넣으려면 bag.push(...more) 로 적어요.'],
    bad: `const temps = [18, 25, 21];

const max = Math.max(temps);
console.log(max);`,
    code: `const temps = [18, 25, 21];

const max = Math.max(...temps);
console.log(max);`,
    see: ['math-max', 'op-spread', 'make-min-max', 'array-reduce', 'array-push', 'why-nan-compare'],
    kw: 'Math.max배열 최댓값NaN 최대값안나옴 최솟값NaN 가장큰값 배열최대값 최고기온 펼치기빠짐',
  },
  {
    id: 'why-array-holes', name: '채웠는데 빈 칸뿐이에요', ko: 'map 이 빈 칸을 지나침', cat: 'why', lv: 3, kind: 'why',
    easy: '며칠째인지 적으려던 세 칸이 빈 칸으로 남는 것은, new Array(3) 이 길이만 3 이라 map() 이 그냥 지나가서예요. [...new Array(3)] 으로 펼치면 칸마다 들러요.',
    pro: '넘긴 함수는 한 번도 불리지 않아요. 그 안에 console.log() 를 넣어도 조용해서 더 헷갈려요. 불러오는 동안 보여 줄 회색 칸을 이렇게 그리면 화면에 아무것도 안 나와요. 펼친 배열에는 undefined 라는 값이 들어서 map() 이 칸마다 들러요. Array.from({ length: 3 }, (_, i) => i + 1) 로 만들면서 바로 채워도 돼요.',
    tips: ["빈 배열에 days[5] = '비' 를 넣으면 길이가 6 이 되고, 앞의 다섯은 빈 칸이에요. 번호가 띄엄띄엄하면 Map 에 담아요.", '숫자를 둘 넣으면 뜻이 달라요. new Array(3, 4) 는 빈 칸 없이 3 과 4 가 든 배열이에요.'],
    bad: `const days = new Array(3)
  .map((_, i) => \`\${i + 1}일째\`);

console.log(days);`,
    code: `const days = [...new Array(3)]
  .map((_, i) => \`\${i + 1}일째\`);

console.log(days);`,
    see: ['array-holes', 'array-from', 'array-fill', 'make-range', 'array-map', 'why-fill-shared'],
    kw: 'new Array map안됨 빈배열map 배열만들기안됨 empty 칸채우기안됨 횟수만큼만들기 스켈레톤 안그려짐',
  },
  {
    id: 'why-fill-shared', name: '한 칸만 바꿨는데 다 바뀌어요', ko: '같은 배열을 나눠 씀', cat: 'why', lv: 2, kind: 'why',
    easy: '첫 가방에만 우산을 넣었는데 둘째 가방에도 있어요. fill([]) 은 배열 하나를 모든 칸에 나눠 놓으니, map() 안에 [] 를 적어 칸마다 새로 만들어요.',
    pro: 'fill() 은 [] 를 칸 수만큼 만들지 않아요. 부를 때 한 번 만든 것을 칸마다 똑같이 놓아서 bags[0] === bags[1] 이 참이에요. map() 에 넘긴 함수는 칸마다 따로 불려서 그때마다 [] 가 새로 생겨요. Array.from({ length: 2 }, () => []) 로 한 번에 적어도 같아요. 숫자나 글자로 채울 때는 이런 일이 없어요.',
    tips: ['오목판을 fill(new Array(3).fill(0)) 으로 만들면 돌을 하나만 놓아도 세로로 한 줄이 다 놓여요.', '처음 값을 변수 하나에 담아 여러 곳에 넣어도 똑같아요. 부를 때마다 새로 만들어 주는 함수로 바꿔요.'],
    bad: `const bags = new Array(2)
  .fill([]);

bags[0].push('우산');
console.log(bags);`,
    code: `const bags = new Array(2)
  .fill().map(() => []);

bags[0].push('우산');
console.log(bags);`,
    see: ['array-fill', 'array-from', 'object-reference', 'make-table-fill', 'why-copy-reference', 'why-array-holes'],
    kw: 'fill배열 이차원배열 2차원배열 fill객체 같이바뀜 전부바뀜 한줄다바뀜 배열초기화',
  },
  {
    id: 'why-splice-loop', name: '지우다가 하나씩 빠뜨려요', ko: '지운 자리로 당겨짐', cat: 'why', lv: 2, kind: 'why',
    easy: '비 오는 날을 모두 지웠는데 하나가 남으면, 지운 자리로 당겨진 다음 것을 보지 않고 넘어간 거예요. 도는 중에 지우지 말고 filter() 로 남길 것만 모아요.',
    pro: '비 오는 날이 잇달아 있을 때만 남아요. 하루씩 떨어져 있으면 다 지워져서 시험할 때 놓치기 쉬워요. i 를 하나씩 늘리는 for 문에서 지워도 똑같아요. 꼭 그 배열에서 지워야 하면 for (let i = list.length - 1; i >= 0; i--) 로 뒤에서부터 돌아요. 뒤를 지워도 앞쪽 번호는 그대로예요.',
    tips: ['for (const li of ul.children) li.remove() 는 반만 지워요. children 은 지울 때마다 줄어드는 목록이라 [...ul.children] 로 떠 두고 돌아요.', 'Map 과 Set 은 for...of 로 돌면서 지워도 건너뛰지 않아요.'],
    bad: `let list = ['비', '비', '맑음'];

list.forEach((sky, i) => {
  if (sky === '비') list.splice(i, 1);
});
console.log(list);`,
    code: `let list = ['비', '비', '맑음'];

list = list.filter((sky) => {
  return sky !== '비';
});
console.log(list);`,
    see: ['array-splice', 'array-filter', 'make-remove-item', 'why-delete-hole', 'vs-node-list-array', 'array-for-each'],
    kw: '반복문삭제 for문삭제 배열여러개삭제 splice건너뜀 하나남음 다안지워짐 돌면서지우기 일부만삭제',
  },
  {
    id: 'why-result-ignored', name: '바꿨는데 글자가 그대로예요', ko: '새 글을 안 받음', cat: 'why', lv: 2, kind: 'why',
    easy: '대문자로 바꾸라고 했는데 여전히 cju 예요. 글자의 메서드는 원래 글은 두고 바꾼 글을 새로 주니, 돌려받은 것을 = 로 다시 담아요.',
    pro: '글자는 한번 만들면 고칠 수 없는 값이라 trim(), replace(), slice() 도 모두 새 글을 줘요. 배열은 섞여 있어서 헷갈려요. push(), sort(), splice() 는 그 자리에서 고쳐요. map(), filter(), concat() 은 새 배열을 줘요. 처음 쓰는 메서드면 부른 뒤에 원래 것을 콘솔에 찍어 봐요. 그대로면 돌려받은 것을 담아야 해요.',
    tips: ["첫 글자만 바꾸려고 code[0] = 'C' 로 적어도 말없이 무시돼요. 엄격 모드에서는 TypeError 가 나요.", '날짜는 거꾸로예요. setDate() 는 그 자리에서 고치고 숫자를 돌려줘요. day = day.setDate(5) 로 적으면 날짜 대신 숫자가 담겨요.'],
    bad: `// 제주 공항을 줄여 적는 세 글자
let code = 'cju';

code.toUpperCase();
console.log(code);`,
    code: `// 제주 공항을 줄여 적는 세 글자
let code = 'cju';

code = code.toUpperCase();
console.log(code);`,
    see: ['string-to-upper-case', 'string-replace', 'string-trim', 'why-sort-mutates', 'why-replace-first', 'date-set'],
    kw: 'replace안됨 trim안됨 toUpperCase안됨 글자안바뀜 문자열안바뀜 바꿨는데그대로 대문자안됨 적용안됨',
  },
  {
    id: 'why-spread-order', name: '내가 정한 값이 사라져요', ko: '기본값이 뒤에서 덮음', cat: 'why', lv: 2, kind: 'why',
    easy: '7일로 정해 뒀는데 3일이 나오는 것은, 펼쳐서 합칠 때 같은 이름은 뒤에 적은 것이 이겨서예요. 기본값을 앞에, 내가 정한 값을 뒤에 적어요.',
    pro: '정한 값이 기본값과 우연히 같으면 차례가 틀려도 티가 안 나요. 차례를 바로잡아도 사라질 때가 있어요. my 가 { days: undefined } 면 3 이 지워지고 undefined 가 들어가요. 펼치기는 그 이름이 있는지만 보고, 값이 비었는지는 안 봐요. 안 고른 칸은 아예 빼고 넘기거나 my.days ?? app.days 처럼 하나씩 골라요.',
    tips: ['React 에서도 뒤가 이겨요. 받은 속성을 {...props} 로 펼친 뒤에 size="s" 를 적으면, 밖에서 무엇을 넘겨도 늘 s 예요.', '안에 든 객체는 섞이지 않고 통째로 갈려요. 뒤쪽 객체에 { map: { zoom: 5 } } 가 있으면 앞쪽 map 의 다른 칸은 모두 사라져요.'],
    bad: `// 앱이 정한 기본값과 내가 고른 값
const app = { days: 3, unit: '섭씨' };
const my = { days: 7 };

const all = { ...my, ...app };
console.log(all);`,
    code: `// 앱이 정한 기본값과 내가 고른 값
const app = { days: 3, unit: '섭씨' };
const my = { days: 7 };

const all = { ...app, ...my };
console.log(all);`,
    see: ['op-spread', 'object-assign', 'vs-assign-spread', 'make-deep-merge', 'idea-options-object', 'why-shallow-copy'],
    kw: '기본값이덮어씀 기본값덮어씀 스프레드순서 펼치기순서 설정안먹힘 옵션안먹힘 합치기순서 내설정사라짐',
  },
  {
    id: 'why-key-variable', name: '변수 이름이 그대로 들어가요', ko: '대괄호를 빠뜨림', cat: 'why', lv: 2, kind: 'why',
    easy: '제주라는 이름 대신 city 라는 이름이 들어가면, 콜론 앞에 적은 것을 변수로 읽지 않은 거예요. [city] 로 감싸면 변수에 든 값이 이름이 돼요.',
    pro: '칸이 여럿인 입력 화면에서 자주 걸려요. 고친 칸의 이름과 값을 name, value 로 받아서 { ...form, name: value } 로 적었다고 해 봐요. 어느 칸을 고쳐도 name 한 곳에만 담겨요. { ...form, [name]: value } 로 적어야 그 칸이 바뀌어요. 대괄호 안에는 식도 적을 수 있어서 [`day${i}`] 처럼 번호를 붙인 이름도 만들어요.',
    tips: ['이미 만든 객체에 넣을 때는 temps[city] = 18 로 적어요. 점을 찍어 temps.city = 18 로 적으면 또 city 라는 이름이에요.', '대괄호에 객체를 넣으면 이름이 모두 [object Object] 가 돼서 서로 덮어써요. 객체를 이름으로 쓰려면 Map 에 담아요.'],
    bad: `const city = '제주';

const temps = { city: 18 };
console.log(temps);`,
    code: `const city = '제주';

const temps = { [city]: 18 };
console.log(temps);`,
    see: ['object-literal', 'why-dot-variable', 'property-access', 'property-shorthand', 'object-from-entries', 'make-count-by'],
    kw: '변수를키로 키에변수 객체키변수 동적키 속성이름변수 대괄호키 계산된속성 name으로만들어감',
  },
  {
    id: 'why-dot-variable', name: '있는 값인데 undefined 예요', ko: '점 뒤는 이름으로 읽음', cat: 'why', lv: 2, kind: 'why',
    easy: '여행에 city 가 분명히 있는데 undefined 가 나와요. trip.key 는 이름이 key 인 속성을 찾으니, 변수에 든 이름으로 꺼내려면 trip[key] 로 적어요.',
    pro: '없는 이름을 물어도 오류가 안 나서, 값이 비었다고 여기고 서버부터 뒤지기 쉬워요. 누른 제목에 따라 정렬할 칸을 고르거나, for...in 으로 이름을 하나씩 꺼낼 때 만나요. 그때 이름은 늘 변수에 들어 있어서 점으로는 못 꺼내요. 구조 분해에서도 const { [key]: value } = trip 처럼 대괄호로 감싸요.',
    tips: ["대괄호로 바꿨는데도 undefined 면 따옴표를 봐요. trip['key'] 는 trip.key 와 똑같은 말이에요.", "점이 든 이름은 한 번에 안쪽까지 못 가요. trip['hotel.name'] 은 hotel.name 이라는 속성 하나를 찾아요."],
    bad: `const trip = { city: '제주', days: 3 };
const key = 'city';

console.log(trip.key);`,
    code: `const trip = { city: '제주', days: 3 };
const key = 'city';

console.log(trip[key]);`,
    see: ['property-access', 'vs-dot-bracket', 'why-key-variable', 'make-get-path', 'for-in', 'undefined'],
    kw: '객체변수로접근 변수로접근 동적접근 속성undefined 점표기변수 대괄호표기 undefined나옴 변수로꺼내기 키로꺼내기',
  },
  {
    id: 'why-set-objects', name: '겹친 것이 안 지워져요', ko: '객체는 저마다 다름', cat: 'why', lv: 2, kind: 'why',
    easy: '제주를 하나만 남기려고 Set 에 담았는데 둘 다 남는 것은, 속이 같아도 따로 만든 객체는 다른 것으로 봐서예요. trip.city 처럼 글자나 숫자를 꺼내서 담아요.',
    pro: '글자와 숫자는 값이 같으면 하나로 쳐요. 객체는 따로 만든 것이면 속이 같아도 남남이에요. 도시마다 여행을 객체째로 하나씩 남기고 싶으면 도시를 이름으로 삼아 Map 에 담아요. [...new Map(trips.map((t) => [t.city, t])).values()] 는 같은 도시 가운데 맨 뒤의 여행을 남겨요.',
    tips: ['다음 쪽을 불러와 이어 붙인 목록에 같은 여행이 두 번 보이면 이것부터 봐요. 받을 때마다 모두 새 객체예요.', "좌표를 visited.add([3, 5]) 로 담으면 visited.has([3, 5]) 는 늘 거짓이에요. 배열도 객체라서 '3,5' 같은 글로 바꿔 담아요."],
    bad: `const trips = [{ city: '제주' }, { city: '제주' }];
const cities = new Set();

for (const trip of trips) {
  cities.add(trip);
}
console.log([...cities]);`,
    code: `const trips = [{ city: '제주' }, { city: '제주' }];
const cities = new Set();

for (const trip of trips) {
  cities.add(trip.city);
}
console.log([...cities]);`,
    see: ['set', 'set-add', 'make-unique', 'map', 'why-object-compare', 'why-includes-object'],
    kw: 'Set객체 중복제거안됨 객체중복제거 중복안없어짐 겹침제거 배열객체중복 유니크 두번나옴',
  },
  {
    id: 'why-regex-global', name: '같은 글인데 답이 바뀌어요', ko: 'g 가 자리를 기억함', cat: 'why', lv: 3, kind: 'why',
    easy: '똑같은 메모를 두 번 물었는데 한 번은 참, 한 번은 거짓이에요. g 를 붙인 정규식은 찾은 자리를 기억했다가 그 뒤부터 찾으니, 들어 있는지만 볼 때는 g 를 빼요.',
    pro: '기억하는 곳은 정규식의 lastIndex 예요. 찾고 나면 5 가 되는데, 그 뒤에는 글이 없으니 거짓을 주고 0 으로 돌아가요. 함수 안에 적은 정규식은 부를 때마다 새것이라 멀쩡해요. 여러 곳에서 쓰려고 함수 밖으로 꺼낸 날부터 답이 오락가락해요. 모두 찾거나 모두 바꿀 때만 g 를 붙여요.',
    tips: ['filter((m) => rain.test(m)) 로 고르면 맞는 메모가 군데군데 빠져요. 누를 때마다 통과했다 막혔다 하는 입력 검사도 이것부터 봐요.', "정해진 낱말 하나면 memo.includes('비') 로 충분해요. 몇 번을 물어도 답이 같아요."],
    bad: `const rain = /비/g;
const memo = '오후에 비';

console.log(rain.test(memo), rain.test(memo));`,
    code: `const rain = /비/;
const memo = '오후에 비';

console.log(rain.test(memo), rain.test(memo));`,
    see: ['regex-test', 'regex-last-index', 'regex-global', 'regex-flags', 'vs-test-match-exec', 'string-includes'],
    kw: '정규식test번갈아 정규식번갈아 정규식truefalse 정규식이상 정규식한번만됨 lastIndex g플래그 됐다안됐다 정규식검사안됨',
  },
  {
    id: 'why-replace-first', name: '맨 앞 하나만 바뀌어요', ko: '처음 하나만 찾음', cat: 'why', lv: 2, kind: 'why',
    easy: '하이픈을 모두 지우려 했는데 하나가 남으면, replace() 가 맨 처음 것 하나만 바꾼 거예요. 모두 바꾸려면 replaceAll() 을 써요.',
    pro: "찾는 글자가 하나뿐인 글로 시험하면 맞게 나와서 그대로 지나가요. 옛 코드에서는 replace(/-/g, '') 처럼 g 를 붙인 정규식으로 적어요. 점을 찾을 때는 /\\./g 처럼 역슬래시까지 있어야 해요. 빼먹으면 점이 아무 글자나 뜻해서 글자를 모두 바꿔 버려요. replaceAll() 에 정규식을 넣을 때도 g 가 없으면 TypeError 가 나요.",
    tips: ["금액의 쉼표도 그래요. '1,234,567'.replace(',', '') 는 1234,567 이라, 백만 원이 넘어야 틀린 것이 보여요.", "두 칸짜리 빈칸을 한 칸으로 모두 바꿔도, 셋이 이어진 곳에는 둘이 남아요. 몇 칸이든 하나로 만들려면 replace(/ +/g, ' ') 를 써요."],
    bad: `let tel = '010-1234-5678';

tel = tel.replace('-', '');
console.log(tel);`,
    code: `let tel = '010-1234-5678';

tel = tel.replaceAll('-', '');
console.log(tel);`,
    see: ['string-replace', 'string-replace-all', 'vs-replace-all', 'why-result-ignored', 'regex-global', 'why-parseint-comma'],
    kw: 'replace하나만 replace한번만 전부바꾸기 모두바꾸기 하나만바뀜 하이픈제거 다안바뀜 전체치환',
  },
  {
    id: 'why-emoji-length', name: '이모지 하나가 두 글자예요', ko: 'UTF-16 칸 수를 셈', cat: 'why', lv: 2, kind: 'why',
    easy: '무지개를 하나 적었는데 length 가 2 인 것은, 눈에 보이는 글자가 아니라 글자를 담은 칸을 세서예요. [...sky] 로 펼쳐서 세면 1 이 나와요.',
    pro: '글자는 16비트짜리 칸에 담겨요. 한글과 영어는 한 칸이면 되는데 이모지는 대개 두 칸을 써요. 펼치면 글자마다 매긴 번호대로 나뉘어서 무지개는 하나가 돼요. 그래도 여럿을 이어 만든 이모지는 더 나와요. 국기는 2, 세 식구 이모지는 5 예요. 보이는 대로 세려면 Intl.Segmenter 를 써요.',
    tips: ["slice(0, 10) 으로 자르면 이모지가 반으로 갈려 깨진 글자가 남을 수 있어요. [...text].slice(0, 10).join('') 으로 잘라요.", '입력 칸의 maxlength 도 칸 수로 세요. maxlength="5" 인 칸에는 무지개가 둘까지만 들어가요.'],
    bad: `const sky = '🌈';

console.log(sky.length);`,
    code: `const sky = '🌈';

console.log([...sky].length);`,
    see: ['string-length', 'string-iterate', 'intl-segmenter', 'make-char-counter', 'make-count-char', 'string-split'],
    kw: '이모지길이 이모지글자수 글자수이상 글자수두개 length이상 이모지깨짐 글자수세기 이모티콘',
  },
] satisfies JsEntry[]

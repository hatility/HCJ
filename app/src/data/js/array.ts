// 배열: 여러 값을 줄 세워 담아요
import type { JsEntry } from '../../types'

export default [
  {
    id: 'array-literal', name: '[ ] 배열', ko: '값을 줄 세워 담기', cat: 'array', lv: 1, kind: 'syntax',
    easy: '대괄호 [ ] 안에 값을 쉼표로 나눠 적으면 배열이 만들어져요. 여러 값을 차례대로 한 변수에 담을 때 써요.',
    pro: "배열 리터럴은 Array 객체를 만들어요. 숫자, 문자열, 객체처럼 종류가 다른 값을 섞어 담을 수 있고, 길이는 넣고 빼는 대로 늘고 줄어요. 쉼표 사이를 비우면([1, , 3]) 빈 칸이 있는 희소 배열이 되고, 맨 끝의 쉼표 하나는 무시돼요. typeof 는 'object' 라서 배열인지는 Array.isArray 로 가려요.",
    tips: ['const 로 만든 배열도 안의 값은 바꿀 수 있어요. 막히는 것은 변수에 다른 배열을 다시 넣는 것뿐이에요.', '안의 값이 같아도 배열끼리 === 로 견주면 false 예요. 같은 배열을 가리킬 때만 true 예요.', 'new Array(3) 은 [3] 이 아니라 빈 칸 셋짜리 배열이에요. 배열은 [ ] 로 만들어요.'],
    sig: '[값1, 값2, …]',
    code: `const cities = ['서울', '부산', '제주'];
console.log(cities);
console.log(cities[0], cities.length);

const today = ['제주', 18, true];
console.log(today);

const empty = [];
console.log(empty, empty.length);

console.log(typeof cities);
console.log(Array.isArray(cities));
console.log(['서울'] === ['서울']);`,
    see: ['array-index', 'array-length', 'array-push', 'array-is-array', 'for-of', 'const', 'array-holes'],
    kw: '대괄호 리스트 list 목록 어레이 array 여러 값 묶음',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Array',
  },
  {
    id: 'array-length', name: 'arr.length', ko: '든 값의 개수', cat: 'array', lv: 1, kind: 'prop', tok: ['length'],
    easy: '배열에 값이 몇 개 들어 있는지 알려 줘요. 자리 번호는 0 부터 세서, 마지막 값의 자리는 length - 1 이에요.',
    pro: 'length 는 늘 가장 큰 인덱스보다 커요. 빈 칸이 없으면 든 값의 개수와 같지만, 빈 칸이 있으면 실제로 든 값보다 클 수 있어요. 값을 넣어 바꿀 수도 있는데, 줄이면 뒤쪽 값이 잘려 나가고 늘리면 빈 칸이 생겨요. arr.length = 0 은 그 자리에서 배열을 비우는 흔한 방법이에요.',
    tips: ['length 는 속성이라 괄호 없이 써요. arr.length() 는 오류예요.', '마지막 값은 arr[arr.length - 1] 이에요. arr.at(-1) 로도 꺼낼 수 있어요.', 'arr.length = 0 으로 비우면 같은 배열을 가리키는 다른 변수에서도 비어 보여요.'],
    code: `const packList = ['우산', '충전기', '물병'];
console.log(packList.length);
console.log(packList[packList.length - 1]);

packList.push('지도');
console.log(packList.length);

packList.length = 2;
console.log(packList);

packList.length = 0;
console.log(packList, packList.length);`,
    see: ['array-index', 'array-at', 'array-push', 'array-literal', 'string-length', 'for', 'array-holes'],
    kw: '배열길이 배열개수 개수세기 길이 개수 몇 개 크기 사이즈 size count 렝스 비우기 배열비우기 배열이안비워져요',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Array/length',
  },
  {
    id: 'array-index', name: 'arr[0]', ko: '자리 번호로 꺼내기', cat: 'array', lv: 1, kind: 'syntax',
    easy: '배열의 값은 0 부터 세는 자리 번호로 꺼내요. 이 번호를 인덱스라고 해요. 첫 값은 arr[0], 둘째 값은 arr[1] 이에요.',
    pro: "인덱스는 0 부터 length - 1 까지예요. 없는 자리를 읽으면 오류 없이 undefined 를 돌려줘요. arr[-1] 은 뒤에서 세지 않고 '-1' 이라는 이름의 속성을 찾아서 undefined 예요. 길이보다 먼 자리에 값을 넣으면 그 사이가 빈 칸이 되고 length 가 늘어나요.",
    tips: ['뒤에서 세려면 arr.at(-1) 이나 arr[arr.length - 1] 을 써요.', '없는 자리를 읽어도 오류가 나지 않아요. undefined 가 나오면 인덱스부터 확인해요.', 'const 로 만든 배열도 arr[0] = 값 으로 안의 값을 바꿀 수 있어요.'],
    sig: 'arr[index]', ret: '그 자리의 값, 없으면 undefined',
    code: `const cities = ['서울', '부산', '제주'];

console.log(cities[0]);
console.log(cities[2]);
console.log(cities[3]);
console.log(cities[-1]);

cities[1] = '강릉';
console.log(cities);

cities[4] = '전주';
console.log(cities, cities.length);`,
    see: ['array-at', 'array-length', 'array-literal', 'array-with', 'destructuring-array', 'string-index'],
    kw: '인덱스 index 번호 자리 첫 번째 몇 번째 대괄호 꺼내기 접근 바꾸기',
    mdn: 'Web/JavaScript/Guide/Indexed_collections#referring_to_array_elements',
  },
  {
    id: 'array-at', name: 'arr.at()', ko: '뒤에서도 세어 꺼내기', cat: 'array', lv: 2, kind: 'method', since: 2022,
    easy: '자리 번호로 값 하나를 꺼내요. 음수를 넣으면 뒤에서부터 세서, at(-1) 이 마지막 값이에요.',
    pro: 'i 가 0 이상이면 at(i) 는 arr[i] 와 같아요. 음수면 arr[arr.length + i] 를 꺼내요. 범위를 벗어나면 undefined 를 돌려줘요. 넣은 수는 소수점 아래를 버리고 써서 at(1.5) 는 at(1) 과 같아요. 문자열에도 같은 메서드가 있어요.',
    tips: ['값을 꺼낼 때만 써요. 한 칸을 바꾼 사본이 필요하면 with() 를 써요.', '오래된 브라우저까지 맞춰야 하면 arr[arr.length - 1] 을 써요.'],
    sig: 'arr.at(index)', params: [['index', '꺼낼 자리. 음수면 뒤에서부터 세요']], ret: '그 자리의 값, 없으면 undefined', mut: false,
    code: `const cities = ['서울', '부산', '제주', '강릉'];

console.log(cities.at(0));
console.log(cities.at(-1));
console.log(cities.at(-2));
console.log(cities.at(10));

console.log(cities[cities.length - 1]);
console.log(cities[-1]);
console.log('제주 여행'.at(-1));`,
    see: ['array-index', 'array-length', 'array-with', 'array-slice', 'string-index'],
    kw: '마지막 값 끝 뒤에서 음수 인덱스 맨 끝 last 앳',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Array/at',
  },
  {
    id: 'array-push', name: 'arr.push()', ko: '끝에 더하기', cat: 'array', lv: 1, kind: 'method',
    easy: '배열의 끝에 값을 더해요. 원래 배열이 바뀌고, 더한 뒤의 길이를 돌려줘요.',
    pro: '값을 여러 개 넣으면 넣은 차례대로 끝에 붙어요. 돌려주는 값은 새 배열이 아니라 바뀐 length 예요. 배열을 넣으면 그 배열이 통째로 한 칸에 들어가요. 끝에서 넣고 빼는 push 와 pop 은 앞쪽 값을 옮기지 않아서 빨라요.',
    tips: ['const list = arr.push(값) 처럼 받으면 배열이 아니라 길이가 담겨요.', '다른 배열의 값을 하나씩 넣으려면 push(...other) 처럼 펼쳐서 넣어요.', '원본을 두고 새 배열을 만들려면 [...arr, 값] 을 써요.'],
    sig: 'arr.push(값1, 값2, …)', params: [['값1, 값2, …', '끝에 더할 값. 여러 개 넣어도 돼요']], ret: '바뀐 뒤의 길이 (length)', mut: true,
    code: `const packList = ['우산', '충전기'];

const length = packList.push('물병');
console.log(length);
console.log(packList);

packList.push('지도', '모자');
console.log(packList);

const cities = ['서울'];
cities.push(['부산', '제주']);
console.log(cities);
cities.push(...['강릉', '전주']);
console.log(cities);`,
    see: ['array-pop', 'array-unshift', 'array-concat', 'array-length', 'op-spread', 'vs-push-concat'],
    kw: '추가 더하기 넣기 끝에 붙이기 append add 푸시 배열추가 요소추가 배열에추가 배열에넣기',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Array/push',
  },
  {
    id: 'array-pop', name: 'arr.pop()', ko: '끝에서 꺼내기', cat: 'array', lv: 2, kind: 'method',
    easy: '배열의 마지막 값을 빼내서 돌려줘요. 원래 배열에서는 그 값이 사라져요.',
    pro: '마지막 값을 지우고 length 를 1 줄인 뒤, 지운 값을 돌려줘요. 빈 배열에 쓰면 오류 없이 undefined 를 돌려줘요. push 와 짝을 지으면 나중에 넣은 것을 먼저 꺼내는 스택(쌓기)이 돼요.',
    tips: ['undefined 를 돌려받았다고 꼭 빈 배열은 아니에요. 비었는지는 length 로 확인해요.', '원본을 두고 마지막 값만 보려면 at(-1) 을 써요.', '마지막 하나를 뺀 새 배열이 필요하면 slice(0, -1) 을 써요.'],
    sig: 'arr.pop()', ret: '빼낸 마지막 값, 비었으면 undefined', mut: true,
    code: `const packList = ['우산', '충전기', '물병'];

const last = packList.pop();
console.log(last);
console.log(packList);

packList.pop();
packList.pop();
console.log(packList);
console.log(packList.pop());`,
    see: ['array-push', 'array-shift', 'array-at', 'array-splice', 'array-slice', 'make-stack'],
    kw: '빼기 마지막 꺼내기 제거 삭제 스택 stack 팝',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Array/pop',
  },
  {
    id: 'array-shift', name: 'arr.shift()', ko: '앞에서 꺼내기', cat: 'array', lv: 2, kind: 'method',
    easy: '배열의 첫 값을 빼내서 돌려줘요. 남은 값들은 한 칸씩 앞으로 당겨져요.',
    pro: '첫 값을 지우고 나머지 값의 인덱스를 하나씩 당긴 뒤, 지운 값을 돌려줘요. 빈 배열이면 undefined 를 돌려줘요. 뒤의 값을 모두 옮겨야 해서 아주 큰 배열에서 되풀이하면 느려질 수 있어요. push 와 짝을 지으면 먼저 넣은 것을 먼저 꺼내는 큐(줄 서기)가 돼요.',
    tips: ['for...of 로 도는 중에 shift 하면 값을 건너뛰어요. 모두 꺼낼 때는 while (arr.length) 로 돌아요.', '큰 배열을 앞에서부터 읽기만 할 거라면 shift 말고 인덱스를 늘려 가며 읽어요.'],
    sig: 'arr.shift()', ret: '빼낸 첫 값, 비었으면 undefined', mut: true,
    code: `const queue = ['봄', '여름', '가람'];

const first = queue.shift();
console.log(first);
console.log(queue);

queue.push('나래');
console.log(queue);

while (queue.length) {
  console.log(queue.shift() + ' 님 차례예요');
}
console.log(queue);`,
    see: ['array-unshift', 'array-pop', 'array-push', 'array-splice', 'while', 'make-queue'],
    kw: '첫 번째 빼기 맨 앞 제거 큐 queue 대기열 시프트',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Array/shift',
  },
  {
    id: 'array-unshift', name: 'arr.unshift()', ko: '앞에 더하기', cat: 'array', lv: 2, kind: 'method',
    easy: '배열의 맨 앞에 값을 더해요. 원래 있던 값들은 한 칸씩 뒤로 밀려나요.',
    pro: '여러 값을 한 번에 넣으면 적은 차례 그대로 맨 앞에 붙어요. unshift(a, b) 는 [a, b, …] 가 돼요. a 와 b 를 하나씩 넣으면 [b, a, …] 예요. 돌려주는 값은 바뀐 length 예요. 모든 값을 뒤로 옮겨야 해서 큰 배열에서 되풀이하면 느려질 수 있어요.',
    tips: ['돌려받는 값은 새 배열이 아니라 길이예요.', '하나씩 여러 번 넣으면 넣은 차례가 거꾸로 쌓여요.', '원본을 두고 앞에 더한 새 배열은 [값, ...arr] 로 만들어요.'],
    sig: 'arr.unshift(값1, 값2, …)', params: [['값1, 값2, …', '앞에 더할 값. 적은 차례대로 붙어요']], ret: '바뀐 뒤의 길이 (length)', mut: true,
    code: `const cities = ['제주'];

const length = cities.unshift('부산');
console.log(length);
console.log(cities);

cities.unshift('서울', '강릉');
console.log(cities);

const route = ['제주'];
route.unshift('서울');
route.unshift('강릉');
console.log(route);`,
    see: ['array-shift', 'array-push', 'array-splice', 'array-concat', 'op-spread'],
    kw: '앞에 추가 맨 앞 넣기 처음에 붙이기 prepend 언시프트',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Array/unshift',
  },
  {
    id: 'array-slice', name: 'arr.slice()', ko: '일부를 잘라 새 배열', cat: 'array', lv: 2, kind: 'method',
    easy: '배열에서 어디부터 어디 앞까지를 잘라 새 배열로 돌려줘요. 원래 배열은 그대로예요.',
    pro: 'slice(start, end) 는 start 부터 end 바로 앞까지를 담아요. 음수는 뒤에서부터 세고, end 를 안 적으면 끝까지예요. 인수 없이 부르면 배열 전체의 얕은 사본을 만들어요. 이름이 비슷한 splice 는 원본에서 값을 지우고 끼워 넣어요. 원본을 바꾸는지가 둘의 가장 큰 차이예요.',
    tips: ['slice 는 원본을 그대로 두고, splice 는 원본을 바꿔요. p 하나 차이라 헷갈리기 쉬워요.', 'slice(-2) 는 마지막 두 값이에요.', 'slice() 로 만든 사본도 얕은 복사예요. 안에 든 객체는 원본과 같은 것을 가리켜요.'],
    sig: 'arr.slice(start, end)', params: [['start', '자르기 시작할 자리. 안 적으면 0'], ['end', '이 자리 앞에서 멈춰요. 안 적으면 끝까지']], ret: '잘라 낸 값이 든 새 배열', mut: false,
    code: `const cities = ['서울', '부산', '제주', '강릉', '전주'];

console.log(cities.slice(1, 3));
console.log(cities.slice(2));
console.log(cities.slice(-2));
console.log(cities.slice(3, 1));

const copy = cities.slice();
console.log(copy === cities);
console.log(cities);`,
    see: ['array-splice', 'array-to-spliced', 'array-copy', 'array-at', 'string-slice', 'make-rotate'],
    kw: '자르기 부분 일부 범위 복사 슬라이스',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Array/slice',
  },
  {
    id: 'array-splice', name: 'arr.splice()', ko: '빼고 끼워 넣기', cat: 'array', lv: 2, kind: 'method',
    easy: '배열의 가운데에서 값을 지우거나 새 값을 끼워 넣어요. 원래 배열이 바뀌고, 지운 값들을 배열로 돌려줘요.',
    pro: 'start 자리에서 deleteCount 개를 지우고, 그 자리에 items 를 끼워 넣어요. deleteCount 가 0 이면 지우지 않고 끼워 넣기만 해요. deleteCount 를 안 적으면 start 부터 끝까지 지워요. 돌려주는 값은 지운 값의 배열이라, 지운 것이 없으면 빈 배열이에요. 원본을 두려면 toSpliced 를 써요.',
    tips: ['돌려받는 값은 바뀐 배열이 아니라 지운 값들이에요.', 'splice(i, 1) 은 i 자리의 값 하나만 지워요. 1 을 빼먹으면 그 뒤가 모두 지워져요.', '앞에서부터 돌며 splice 로 지우면 값을 건너뛰어요. 뒤에서부터 돌거나 filter 를 써요.'],
    sig: 'arr.splice(start, deleteCount, 값1, …)', params: [['start', '바꾸기 시작할 자리. 음수면 뒤에서부터 세요'], ['deleteCount', '지울 개수. 안 적으면 끝까지 지워요'], ['값1, …', '그 자리에 끼워 넣을 값. 안 줘도 돼요']], ret: '지운 값이 든 배열', mut: true,
    code: `const cities = ['서울', '부산', '제주', '강릉'];

const removed = cities.splice(1, 2);
console.log(removed);
console.log(cities);

cities.splice(1, 0, '전주');
console.log(cities);

const replaced = cities.splice(0, 1, '부산', '제주');
console.log(replaced);
console.log(cities);`,
    see: ['array-slice', 'array-to-spliced', 'array-filter', 'array-find-index', 'array-index-of', 'make-capital-quiz'],
    kw: '배열삭제 배열요소삭제 삭제 지우기 제거 끼워넣기 중간에 넣기 교체 바꾸기 스플라이스',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Array/splice',
  },
  {
    id: 'array-concat', name: 'arr.concat()', ko: '배열 이어 붙이기', cat: 'array', lv: 2, kind: 'method',
    easy: '배열 뒤에 다른 배열이나 값을 이어 붙인 새 배열을 만들어요. 원래 배열들은 그대로예요.',
    pro: '넣은 값이 배열이면 한 겹만 풀어서 붙이고, 배열이 아닌 값은 한 칸에 그대로 붙여요. 배열 안의 배열은 풀지 않아요. 결과는 얕은 사본이라서 안에 든 객체는 원본과 같은 것을 가리켜요. 요즘은 [...a, ...b] 처럼 펼치기로 같은 일을 많이 해요.',
    tips: ['원본을 바꾸지 않아요. 돌려받은 새 배열을 변수에 담아 써요.', '문자열은 다르게 다뤄요. concat 은 한 칸에 통째로 넣고, 펼치기는 글자 하나씩 넣어요.'],
    sig: 'arr.concat(값1, 값2, …)', params: [['값1, 값2, …', '이어 붙일 배열이나 값']], ret: '이어 붙인 새 배열', mut: false,
    code: `const north = ['서울', '강릉'];
const south = ['부산', '제주'];

const all = north.concat(south);
console.log(all);
console.log(north, south);

console.log(north.concat('전주', ['부산', ['제주']]));
console.log([...north, ...south]);`,
    see: ['op-spread', 'array-push', 'array-flat', 'array-join', 'array-copy'],
    kw: '합치기 병합 merge 두 배열 붙이기 콘캣 배열연결',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Array/concat',
  },
  {
    id: 'array-join', name: 'arr.join()', ko: '이어서 문자열로', cat: 'array', lv: 2, kind: 'method',
    easy: '배열의 값들을 이어 붙여 문자열 하나로 만들어요. 사이에 넣을 글자를 정할 수 있고, 안 정하면 쉼표가 들어가요.',
    pro: "구분자를 안 주면 쉼표(',')로 이어요. 쉼표 뒤에 띄어쓰기는 없어요. 값마다 문자열로 바꿔 잇는데, null 과 undefined 는 빈 문자열이 돼요. 값이 하나면 구분자 없이 그 값만, 빈 배열이면 빈 문자열을 돌려줘요. 문자열을 배열로 나누는 split 과 짝이에요.",
    tips: ["join() 과 join('') 은 달라요. 아무것도 안 넣으면 쉼표로 잇고, 빈 문자열을 넣으면 붙여 써요.", "객체가 든 배열을 이으면 '[object Object]' 가 나와요. map 으로 글자를 먼저 꺼내요."],
    sig: 'arr.join(separator)', params: [['separator', "값 사이에 넣을 문자열. 안 적으면 ','"]], ret: '이어 붙인 문자열', mut: false,
    code: `const cities = ['서울', '부산', '제주'];

console.log(cities.join());
console.log(cities.join(', '));
console.log(cities.join(' - '));
console.log(cities.join(''));
console.log(cities);

console.log(['맑음', null, '비'].join('/'));
console.log('우산,모자'.split(',').join(' 그리고 '));`,
    see: ['string-split', 'array-map', 'array-concat', 'template-literal', 'array-to-reversed'],
    kw: '합치기 문자열로 구분자 쉼표 콤마 붙이기 조인',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Array/join',
  },
  {
    id: 'array-reverse', name: 'arr.reverse()', ko: '차례 뒤집기', cat: 'array', lv: 2, kind: 'method',
    easy: '배열의 차례를 거꾸로 뒤집어요. 새 배열을 만들지 않고 원래 배열이 바뀌어요.',
    pro: '그 자리에서 뒤집고, 뒤집은 같은 배열을 돌려줘요. 그래서 const b = a.reverse() 를 하면 a 와 b 는 같은 배열이고 둘 다 뒤집혀 있어요. 원본을 두고 뒤집은 사본이 필요하면 toReversed() 나 [...a].reverse() 를 써요.',
    tips: ['돌려받은 배열을 새 배열로 알기 쉬워요. 원본도 같이 뒤집혀 있어요.', "문자열에는 reverse 가 없어요. [...str].reverse().join('') 으로 뒤집어요."],
    sig: 'arr.reverse()', ret: '뒤집은 같은 배열', mut: true,
    code: `const cities = ['서울', '부산', '제주'];

const reversed = cities.reverse();
console.log(reversed);
console.log(cities);
console.log(reversed === cities);

const temps = [18, 21, 25];
const back = [...temps].reverse();
console.log(back, temps);

console.log([...'여행'].reverse().join(''));`,
    see: ['array-to-reversed', 'array-sort', 'array-copy', 'op-spread', 'array-join'],
    kw: '뒤집기 거꾸로 역순 반대로 리버스',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Array/reverse',
  },
  {
    id: 'array-sort', name: 'arr.sort()', ko: '줄 세우기', cat: 'array', lv: 2, kind: 'method',
    easy: '배열의 값을 차례대로 줄 세워요. 원래 배열의 차례가 바뀌어요.',
    pro: '비교 함수를 안 주면 값을 문자열로 바꿔 UTF-16 코드 순서로 견줘서, 숫자 10 이 9 보다 앞에 와요. 비교 함수가 음수를 주면 a 가 앞, 양수면 b 가 앞, 0 이면 그대로예요. 같은 값끼리의 차례는 지켜져요(안정 정렬).',
    tips: ['숫자는 꼭 (a, b) => a - b 를 넣어요.', "한글은 (a, b) => a.localeCompare(b, 'ko') 로 견줘요.", '원본이 바뀌어요. 그대로 두려면 toSorted() 나 [...arr].sort() 를 써요.'],
    sig: 'arr.sort(compare)', params: [['compare(a, b)', '두 값을 견주는 함수. 음수를 주면 a 가 앞에 와요. 안 줘도 돼요']], ret: '줄 세운 같은 배열', mut: true,
    code: `const temps = [18, -3, 9, 25];

temps.sort();
console.log(temps);

temps.sort((a, b) => a - b);
console.log(temps);

const cities = ['제주', '서울', '강릉', '부산'];
cities.sort((a, b) => a.localeCompare(b, 'ko'));
console.log(cities);`,
    see: ['array-to-sorted', 'array-reverse', 'string-locale-compare', 'array-copy', 'make-merge-sort'],
    kw: '정렬 숫자정렬 순서 오름차순 내림차순 소트 순서대로 배열정렬',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Array/sort',
  },
  {
    id: 'array-to-sorted', name: 'arr.toSorted()', ko: '줄 세운 사본', cat: 'array', lv: 2, kind: 'method', since: 2023,
    easy: 'sort() 처럼 줄 세우지만, 원래 배열은 그대로 두고 줄 세운 새 배열을 돌려줘요.',
    pro: '비교 함수 규칙은 sort 와 같아요. 안 주면 값을 문자열로 바꿔 UTF-16 코드 순서로 견줘요. [...arr].sort() 를 한 번에 쓰는 꼴이에요. 빈 칸은 undefined 로 채워 돌려줘요. toReversed, toSpliced, with 와 함께 들어온 한 식구예요. 모두 원본 대신 사본을 바꿔요.',
    tips: ['숫자는 sort 처럼 (a, b) => a - b 를 꼭 넣어요.', '원본을 바꾸지 않으니 돌려받은 새 배열을 변수에 담아 써요.', '오래된 브라우저까지 맞춰야 하면 [...arr].sort() 로 써요.'],
    sig: 'arr.toSorted(compare)', params: [['compare(a, b)', '두 값을 견주는 함수. 음수를 주면 a 가 앞에 와요. 안 줘도 돼요']], ret: '줄 세운 새 배열', mut: false,
    code: `const temps = [18, -3, 25, 9];

const sorted = temps.toSorted((a, b) => a - b);
console.log(sorted);
console.log(temps);

console.log(temps.toSorted());

const cities = ['제주', '강릉', '서울'];
const byName = cities.toSorted((a, b) => a.localeCompare(b, 'ko'));
console.log(byName, cities);`,
    see: ['array-sort', 'array-to-reversed', 'array-to-spliced', 'array-with', 'array-copy'],
    kw: '정렬 복사 새 배열 원본 유지 불변 오름차순 투소티드',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Array/toSorted',
  },
  {
    id: 'array-to-reversed', name: 'arr.toReversed()', ko: '뒤집은 사본', cat: 'array', lv: 2, kind: 'method', since: 2023,
    easy: '배열의 차례를 거꾸로 뒤집은 새 배열을 돌려줘요. reverse() 와 달리 원래 배열은 그대로예요.',
    pro: '[...arr].reverse() 와 같은 결과를 사본 하나로 만들어요. 빈 칸은 undefined 로 채워져서 결과에는 빈 칸이 없어요. 얕은 사본이라서 안에 든 객체는 원본과 같은 것을 가리켜요.',
    tips: ['원본을 바꾸지 않으니 돌려받은 새 배열을 변수에 담아 써요.', '오래된 브라우저까지 맞춰야 하면 [...arr].reverse() 를 써요.'],
    sig: 'arr.toReversed()', ret: '뒤집은 새 배열', mut: false,
    code: `const route = ['서울', '강릉', '부산'];

const back = route.toReversed();
console.log(back);
console.log(route);

route.reverse();
console.log(route);`,
    see: ['array-reverse', 'array-to-sorted', 'array-to-spliced', 'array-with', 'array-copy'],
    kw: '뒤집기 거꾸로 역순 복사 새 배열 원본 유지 불변',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Array/toReversed',
  },
  {
    id: 'array-to-spliced', name: 'arr.toSpliced()', ko: '빼고 끼운 사본', cat: 'array', lv: 3, kind: 'method', since: 2023,
    easy: 'splice() 처럼 값을 지우거나 끼워 넣지만, 원래 배열은 그대로 두고 바뀐 새 배열을 돌려줘요.',
    pro: '넣는 값은 splice 와 같아요. 다른 점은 돌려주는 값이에요. splice 는 지운 값들을 주지만, toSpliced 는 바뀐 뒤의 배열 전체를 새로 만들어 줘요. 지운 값도 필요하면 slice 로 따로 꺼내요. 빈 칸은 undefined 로 채워져요.',
    tips: ['splice 와 돌려주는 값이 달라요. 지운 값이 아니라 새 배열 전체예요.', '오래된 브라우저까지 맞춰야 하면 [...arr] 로 복사한 뒤 splice 를 써요.'],
    sig: 'arr.toSpliced(start, deleteCount, 값1, …)', params: [['start', '바꾸기 시작할 자리. 음수면 뒤에서부터 세요'], ['deleteCount', '지울 개수. 안 적으면 끝까지 지워요'], ['값1, …', '그 자리에 끼워 넣을 값. 안 줘도 돼요']], ret: '바뀐 새 배열', mut: false,
    code: `const cities = ['서울', '부산', '제주', '강릉'];

const fewer = cities.toSpliced(1, 2);
console.log(fewer);

const more = cities.toSpliced(1, 0, '전주');
console.log(more);

const swapped = cities.toSpliced(-1, 1, '전주');
console.log(swapped);
console.log(cities);`,
    see: ['array-splice', 'array-slice', 'array-to-sorted', 'array-with', 'array-filter'],
    kw: '삭제 끼워넣기 중간에 넣기 복사 새 배열 원본 유지 불변',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Array/toSpliced',
  },
  {
    id: 'array-with', name: 'arr.with()', ko: '한 칸 바꾼 사본', cat: 'array', lv: 3, kind: 'method', since: 2023,
    easy: '한 자리의 값만 바꾼 새 배열을 돌려줘요. arr[i] = 값 과 달리 원래 배열은 그대로예요.',
    pro: 'with(index, value) 는 index 자리만 value 로 바꾼 사본을 만들어요. 음수 index 는 뒤에서부터 세요. at 은 범위를 벗어나면 undefined 를 주지만, with 는 RangeError 를 던져요. 빈 칸은 undefined 로 채워져요.',
    tips: ['없는 자리를 넣으면 오류가 나요. 끝에 더하려면 [...arr, 값] 을 써요.', '부를 때마다 배열 전체를 복사해요. 여러 칸을 바꿀 때는 사본 하나를 만들어 고쳐요.'],
    sig: 'arr.with(index, value)', params: [['index', '바꿀 자리. 음수면 뒤에서부터 세요'], ['value', '그 자리에 넣을 값']], ret: '한 칸이 바뀐 새 배열', mut: false,
    code: `const week = ['맑음', '흐림', '비'];

const fixed = week.with(1, '맑음');
console.log(fixed);
console.log(week);

console.log(week.with(-1, '눈'));

try {
  week.with(3, '눈');
} catch (e) {
  console.log(e.name);
}`,
    see: ['array-index', 'array-at', 'array-to-spliced', 'array-to-sorted', 'array-copy'],
    kw: '한 칸 바꾸기 교체 수정 복사 새 배열 원본 유지 불변 위드',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Array/with',
  },
  {
    id: 'array-index-of', name: 'arr.indexOf()', ko: '값의 자리 찾기', cat: 'array', lv: 2, kind: 'method', tok: ['indexOf'],
    easy: '찾는 값이 배열의 몇 번째 자리에 있는지 알려 줘요. 없으면 -1 을 돌려줘요.',
    pro: '앞에서부터 === 로 견줘서 처음 맞는 자리를 돌려줘요. 그래서 NaN 은 찾지 못하고, 생김새가 같은 다른 객체도 찾지 못해요. 둘째 인수로 찾기 시작할 자리를 줄 수 있어요. 뒤에서부터 찾으려면 lastIndexOf 를, 조건으로 찾으려면 findIndex 를 써요.',
    tips: ['if (arr.indexOf(x)) 는 첫 자리(0)에서 거짓이 돼요. 있는지만 볼 때는 includes 를 써요.', 'NaN 은 indexOf 로 찾을 수 없어요. includes 나 findIndex(Number.isNaN) 을 써요.'],
    sig: 'arr.indexOf(값, fromIndex)', params: [['값', '찾을 값'], ['fromIndex', '찾기 시작할 자리. 안 적으면 0']], ret: '처음 찾은 자리, 없으면 -1', mut: false,
    code: `const cities = ['서울', '부산', '제주', '부산'];

console.log(cities.indexOf('부산'));
console.log(cities.indexOf('부산', 2));
console.log(cities.lastIndexOf('부산'));
console.log(cities.indexOf('전주'));

console.log([18, NaN].indexOf(NaN));
console.log([18, NaN].includes(NaN));

if (cities.indexOf('서울') !== -1) {
  console.log('서울이 있어요');
}`,
    see: ['array-includes', 'array-find-index', 'array-find', 'string-index-of', 'op-equality', 'make-linear-search'],
    kw: '찾기 위치 자리 몇 번째 검색 인덱스오브 lastIndexOf 몇번째인지',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Array/indexOf',
  },
  {
    id: 'array-includes', name: 'arr.includes()', ko: '들어 있는지 확인', cat: 'array', lv: 1, kind: 'method',
    easy: '배열에 찾는 값이 들어 있는지 알려 줘요. 있으면 true, 없으면 false 예요.',
    pro: 'SameValueZero 방식으로 견줘요. === 와 거의 같지만 NaN 도 찾을 수 있어요. 객체는 생김새가 아니라 같은 객체인지로 견줘요. 둘째 인수로 찾기 시작할 자리를 줄 수 있어요. 자리까지 알아야 하면 indexOf 를 써요.',
    tips: ["글자가 똑같아야 찾아요. '서울 ' 처럼 띄어쓰기가 붙어 있으면 못 찾아요.", '조건으로 찾으려면 some 을 써요. arr.some((t) => t > 25) 처럼요.', '값이 아주 많고 자주 찾는다면 Set 에 담아 has 로 찾는 편이 빨라요.'],
    sig: 'arr.includes(값, fromIndex)', params: [['값', '찾을 값'], ['fromIndex', '찾기 시작할 자리. 안 적으면 0']], ret: 'true 또는 false', mut: false,
    code: `const packList = ['우산', '충전기', '물병'];

console.log(packList.includes('우산'));
console.log(packList.includes('모자'));

if (!packList.includes('지도')) {
  packList.push('지도');
}
console.log(packList);

console.log([18, NaN].includes(NaN));
console.log([18, NaN].indexOf(NaN));`,
    see: ['array-index-of', 'array-some', 'array-find', 'string-includes', 'set'],
    kw: '포함 있는지 존재 여부 찾기 contains has 인클루드',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Array/includes',
  },
  {
    id: 'array-find', name: 'arr.find()', ko: '조건에 맞는 첫 값', cat: 'array', lv: 2, kind: 'method',
    easy: '조건 함수를 앞에서부터 값마다 불러서, 처음으로 참이 나온 값을 돌려줘요. 하나도 없으면 undefined 예요.',
    pro: '콜백은 (값, 인덱스, 배열)을 받고, 참 같은 값을 돌려주는 순간 멈춰요. 돌려주는 값은 사본이 아니라 배열에 든 바로 그 값이에요. 그래서 찾은 객체를 고치면 원본도 바뀌어요. 빈 칸도 undefined 로 보고 콜백을 불러요. 자리가 필요하면 findIndex, 맞는 것을 모두 모으려면 filter 를 써요.',
    tips: ['못 찾으면 undefined 라서 바로 .city 를 읽으면 오류가 나요. ?. 를 붙여요.', '맞는 값이 여럿이어도 첫 값 하나만 줘요. 모두 필요하면 filter 를 써요.'],
    sig: 'arr.find(fn)', params: [['fn(값, 인덱스, 배열)', '값마다 불리는 함수. 참을 돌려주면 그 값을 찾은 거예요']], ret: '처음 찾은 값, 없으면 undefined', mut: false,
    code: `const forecast = [
  { city: '서울', sky: '흐림', temp: 12 },
  { city: '부산', sky: '맑음', temp: 18 },
  { city: '제주', sky: '맑음', temp: 21 },
];

const sunny = forecast.find((day) => day.sky === '맑음');
console.log(sunny);

const snowy = forecast.find((day) => day.sky === '눈');
console.log(snowy?.city ?? '눈 오는 곳이 없어요');

sunny.temp = 20;
console.log(forecast[1]);`,
    see: ['array-find-index', 'array-find-last', 'array-filter', 'array-some', 'array-includes', 'op-optional-chaining'],
    kw: '배열찾기 배열에서찾기 찾기 검색 첫 번째 하나 조건 객체 찾기 파인드',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Array/find',
  },
  {
    id: 'array-find-index', name: 'arr.findIndex()', ko: '조건에 맞는 첫 자리', cat: 'array', lv: 2, kind: 'method',
    easy: '조건 함수를 앞에서부터 불러서, 처음으로 참이 나온 값의 자리 번호를 돌려줘요. 없으면 -1 이에요.',
    pro: 'find 와 같은 방식으로 돌지만 값 대신 인덱스를 돌려줘요. find 는 못 찾으면 undefined, findIndex 는 -1 이에요. 찾은 자리를 splice 나 with 에 넘겨 지우거나 바꿀 때 많이 써요. 같은 값을 찾는 indexOf 와 달리 조건으로 찾아서 NaN 이나 객체도 찾을 수 있어요.',
    tips: ['못 찾으면 -1 이에요. 확인하지 않고 splice(-1, 1) 에 넘기면 마지막 값이 지워져요.', '찾은 자리가 0 이면 if (i) 는 거짓이에요. i !== -1 로 확인해요.'],
    sig: 'arr.findIndex(fn)', params: [['fn(값, 인덱스, 배열)', '값마다 불리는 함수. 참을 돌려주면 그 자리를 찾은 거예요']], ret: '처음 찾은 자리, 없으면 -1', mut: false,
    code: `const temps = [12, 18, 21, 25];

const warm = temps.findIndex((t) => t >= 20);
console.log(warm, temps[warm]);

console.log(temps.findIndex((t) => t >= 30));
console.log(temps.find((t) => t >= 30));

const cities = ['서울', '부산', '제주'];
const i = cities.findIndex((city) => city.startsWith('부'));
if (i !== -1) {
  cities.splice(i, 1);
}
console.log(cities);`,
    see: ['array-find', 'array-index-of', 'array-find-last', 'array-splice', 'array-with'],
    kw: '찾기 위치 자리 몇 번째 조건 인덱스 파인드인덱스',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Array/findIndex',
  },
  {
    id: 'array-find-last', name: 'arr.findLast()', ko: '뒤에서부터 찾기', cat: 'array', lv: 3, kind: 'method', since: 2022, tok: ['findLast'],
    easy: '조건 함수를 뒤에서부터 값마다 불러서, 처음으로 참이 나온 값을 돌려줘요. 마지막으로 맞는 값을 찾을 때 써요.',
    pro: 'find 와 같지만 마지막 인덱스부터 거꾸로 돌아요. 없으면 undefined 를 돌려줘요. 자리가 필요하면 짝인 findLastIndex 를 쓰고, 못 찾으면 -1 이에요. 예전처럼 [...arr].reverse().find() 로 쓰지 않아도 되니 사본을 만들 일이 없어요.',
    tips: ['최근 기록처럼 뒤에 쌓이는 자료에서 마지막 것을 찾을 때 좋아요.', 'arr.reverse().find() 로 쓰면 원본까지 뒤집혀요. findLast 를 써요.'],
    sig: 'arr.findLast(fn)', params: [['fn(값, 인덱스, 배열)', '뒤에서부터 값마다 불리는 함수. 참을 돌려주면 그 값을 찾은 거예요']], ret: '마지막으로 맞는 값, 없으면 undefined', mut: false,
    code: `const days = [
  { date: '6월 1일', sky: '비' },
  { date: '6월 2일', sky: '맑음' },
  { date: '6월 3일', sky: '비' },
  { date: '6월 4일', sky: '흐림' },
];

console.log(days.find((day) => day.sky === '비').date);
console.log(days.findLast((day) => day.sky === '비').date);
console.log(days.findLastIndex((day) => day.sky === '비'));
console.log(days.findLast((day) => day.sky === '눈'));`,
    see: ['array-find', 'array-find-index', 'array-filter', 'array-to-reversed', 'array-at'],
    kw: '뒤에서 찾기 마지막 최근 거꾸로 파인드라스트 findLastIndex',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Array/findLast',
  },
  {
    id: 'array-filter', name: 'arr.filter()', ko: '골라 담은 새 배열', cat: 'array', lv: 1, kind: 'method',
    easy: '조건 함수가 참을 돌려준 값만 골라 새 배열에 담아요. 원래 배열은 그대로예요.',
    pro: '콜백은 (값, 인덱스, 배열)을 받고, 참 같은 값을 돌려주면 그 값이 새 배열에 들어가요. 맞는 것이 없으면 빈 배열을 돌려줘요. 빈 칸은 건너뛰어요. 새 배열은 얕은 사본이라서 안에 든 객체는 원본과 같은 것을 가리켜요.',
    tips: ['하나만 찾을 때는 filter(…)[0] 보다 find 가 나아요. 찾는 순간 멈춰요.', "filter(Boolean) 은 0, '', null 같은 거짓 같은 값을 한 번에 걸러요.", '중괄호를 쓴 화살표 함수에서 return 을 빼먹으면 아무것도 남지 않아요.'],
    sig: 'arr.filter(fn)', params: [['fn(값, 인덱스, 배열)', '값마다 불리는 함수. 참을 돌려주면 그 값을 남겨요']], ret: '골라 낸 값이 든 새 배열', mut: false,
    code: `const temps = [12, 18, -3, 25, 9];

const warm = temps.filter((t) => t >= 15);
console.log(warm);
console.log(temps);

console.log(temps.filter((t) => t > 30));

const cities = ['서울', '', '제주', null, '전주'];
console.log(cities.filter(Boolean));`,
    see: ['array-map', 'array-find', 'array-reduce', 'array-some', 'truthy-falsy', 'callback'],
    kw: '거르기 걸러내기 고르기 추리기 골라내기 조건 검색 필터',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Array/filter',
  },
  {
    id: 'array-map', name: 'arr.map()', ko: '하나씩 바꿔 새 배열', cat: 'array', lv: 1, kind: 'method',
    easy: '배열의 값을 하나씩 꺼내 함수에 넣고, 돌려받은 값을 모아 새 배열을 만들어요. 길이는 원래 배열과 같아요.',
    pro: '콜백은 (값, 인덱스, 배열)을 받아요. 원본은 그대로 두고 새 배열을 돌려주며, 빈 칸(희소 배열)은 건너뛰어요. 돌려받은 값을 쓰지 않을 거라면 forEach 나 for...of 가 맞아요.',
    tips: ['콜백에서 return 을 빼먹으면 undefined 만 든 배열이 돼요.', "['1', '2'].map(parseInt) 는 인덱스가 둘째 인수로 들어가서 엉뚱한 값이 나와요.", '화살표 함수에서 객체를 바로 돌려줄 때는 ({ }) 처럼 괄호로 감싸요.'],
    sig: 'arr.map(fn)', params: [['fn(값, 인덱스, 배열)', '값마다 한 번씩 불리는 함수. 돌려준 값이 새 배열에 담겨요']], ret: '같은 길이의 새 배열', mut: false,
    code: `const temps = [18, 21, -3];

const warmer = temps.map((temp) => temp + 2);
console.log(warmer);

const cities = ['서울', '부산', '강릉'];
const labels = cities.map((city, i) => \`\${city} \${temps[i]}도\`);
console.log(labels);

console.log(temps);`,
    see: ['array-for-each', 'array-filter', 'array-reduce', 'array-flat-map', 'arrow-function', 'callback', 'make-running-total'],
    kw: '맵 변환 바꾸기 각각 매핑',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Array/map',
  },
  {
    id: 'array-for-each', name: 'arr.forEach()', ko: '하나씩 돌며 일하기', cat: 'array', lv: 1, kind: 'method',
    easy: '배열의 값을 하나씩 꺼내 함수에 넣어 불러요. 값마다 같은 일을 할 때 써요.',
    pro: '콜백은 (값, 인덱스, 배열)을 받고, forEach 자체는 늘 undefined 를 돌려줘요. 중간에 멈출 방법이 없어서 break 와 continue 를 쓸 수 없어요. 콜백 안의 return 은 그 회차만 끝내요. 빈 칸은 건너뛰고, async 콜백을 넣어도 기다려 주지 않아요.',
    tips: ['중간에 멈춰야 하면 for...of 와 break 를 쓰거나, some 이나 find 를 써요.', '아무것도 돌려주지 않아요. 바꾼 값을 모은 새 배열이 필요하면 map 을 써요.', 'await 로 하나씩 기다려야 하면 forEach 말고 for...of 를 써요.'],
    sig: 'arr.forEach(fn)', params: [['fn(값, 인덱스, 배열)', '값마다 한 번씩 불리는 함수']], ret: '없음 (undefined)', mut: false,
    code: `const cities = ['서울', '부산', '제주'];

cities.forEach((city, i) => {
  console.log(i + 1, city);
});

const result = cities.forEach((city) => city + ' 여행');
console.log(result, cities);

cities.forEach((city) => {
  if (city === '부산') return;
  console.log(city + ' 날씨를 봐요');
});`,
    see: ['for-of', 'array-map', 'array-some', 'break', 'callback', 'array-entries', 'async-in-loops'],
    kw: '반복 돌기 순회 각각 하나씩 루프 loop 포이치',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Array/forEach',
  },
  {
    id: 'array-reduce', name: 'arr.reduce()', ko: '하나로 모으기', cat: 'array', lv: 2, kind: 'method',
    easy: '배열의 값을 앞에서부터 하나씩 모아 값 하나로 만들어요. 합계, 개수 세기처럼 여러 값을 모아 하나를 낼 때 써요.',
    pro: '콜백은 (모은 값, 지금 값, 인덱스, 배열)을 받고, 돌려준 값이 다음 회차의 모은 값이 돼요. 둘째 인수(처음 값)를 주면 거기서 시작해요. 안 주면 첫 값을 처음 값으로 쓰고 둘째 값부터 돌아요. 그래서 처음 값 없이 빈 배열에 쓰면 TypeError 가 나요. 뒤에서부터 모으려면 reduceRight 를 써요.',
    tips: ['처음 값을 꼭 적어요. 빈 배열에서도 오류가 없고, 모은 값의 종류도 분명해져요.', '콜백에서 모은 값을 return 하지 않으면 다음 회차에 undefined 가 들어가요.', '합계처럼 단순한 일은 for...of 가 더 읽기 쉬울 때도 있어요.'],
    sig: 'arr.reduce(fn, initialValue)', params: [['fn(모은 값, 지금 값, 인덱스, 배열)', '값마다 불리는 함수. 돌려준 값이 다음 회차의 모은 값이 돼요'], ['initialValue', '처음 모은 값. 꼭 주는 것이 좋아요']], ret: '다 모은 마지막 값', mut: false,
    code: `const costs = [35000, 52000, 18000];
const total = costs.reduce((sum, cost) => sum + cost, 0);
console.log(total, costs);

const week = ['맑음', '비', '맑음', '흐림'];
const counts = week.reduce((tally, sky) => {
  tally[sky] = (tally[sky] ?? 0) + 1;
  return tally;
}, {});
console.log(counts);

try {
  [].reduce((sum, cost) => sum + cost);
} catch (e) {
  console.log(e.name);
}`,
    see: ['array-map', 'array-filter', 'array-for-each', 'object-group-by', 'callback', 'higher-order', 'math-sum-precise', 'array-reduce-right'],
    kw: '합계 총합 누적 더하기 모으기 집계 sum 리듀스 reduceRight 배열합 모두더하기',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Array/reduce',
  },
  {
    id: 'array-some', name: 'arr.some()', ko: '하나라도 맞는지', cat: 'array', lv: 2, kind: 'method',
    easy: '조건에 맞는 값이 하나라도 있으면 true 를 돌려줘요. 하나도 없으면 false 예요.',
    pro: '앞에서부터 콜백을 부르다가 참 같은 값이 나오는 순간 멈추고 true 를 돌려줘요. 빈 배열에서는 콜백을 한 번도 부르지 않고 false 를 돌려줘요. 빈 칸은 건너뛰어요. 같은 값이 있는지만 볼 때는 includes 가 더 짧아요.',
    tips: ['빈 배열은 늘 false 예요.', '같은 값을 찾을 때는 includes, 조건으로 찾을 때는 some 을 써요.'],
    sig: 'arr.some(fn)', params: [['fn(값, 인덱스, 배열)', '값마다 불리는 함수. 참이 나오면 거기서 멈춰요']], ret: 'true 또는 false', mut: false,
    code: `const week = ['맑음', '흐림', '비', '맑음'];

console.log(week.some((sky) => sky === '비'));
console.log(week.some((sky) => sky === '눈'));

const temps = [12, 18, -3];
temps.some((t) => {
  console.log('본 값', t);
  return t >= 18;
});

console.log(temps.some((t) => t < 0));
console.log([].some((t) => t < 0));`,
    see: ['array-every', 'array-includes', 'array-find', 'array-filter', 'op-logical'],
    kw: '하나라도 있는지 조건 확인 존재 여부 any 썸',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Array/some',
  },
  {
    id: 'array-every', name: 'arr.every()', ko: '모두 맞는지', cat: 'array', lv: 2, kind: 'method',
    easy: '배열의 모든 값이 조건에 맞으면 true 를 돌려줘요. 하나라도 어긋나면 false 예요.',
    pro: '앞에서부터 콜백을 부르다가 거짓 같은 값이 나오는 순간 멈추고 false 를 돌려줘요. 빈 배열에서는 콜백을 부르지 않고 true 를 돌려줘요. 어긋나는 값이 하나도 없으니 참으로 보는 거예요. 빈 칸은 건너뛰어요.',
    tips: ['빈 배열은 늘 true 예요. 비어 있으면 안 되는 자료는 length 도 함께 확인해요.', 'arr.every(fn) 은 !arr.some((x) => !fn(x)) 와 같아요. 읽기 쉬운 쪽을 골라요.'],
    sig: 'arr.every(fn)', params: [['fn(값, 인덱스, 배열)', '값마다 불리는 함수. 거짓이 나오면 거기서 멈춰요']], ret: 'true 또는 false', mut: false,
    code: `const packList = [
  { name: '우산', done: true },
  { name: '충전기', done: true },
  { name: '물병', done: false },
];

console.log(packList.every((item) => item.done));

packList[2].done = true;
console.log(packList.every((item) => item.done));

const temps = [18, 21, 25];
console.log(temps.every((t) => t > 0));
console.log([].every((t) => t > 100));`,
    see: ['array-some', 'array-filter', 'array-includes', 'array-find', 'op-logical'],
    kw: '모두 전부 다 맞는지 조건 확인 검사 all 에브리',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Array/every',
  },
  {
    id: 'array-flat', name: 'arr.flat()', ko: '겹친 배열 펴기', cat: 'array', lv: 2, kind: 'method',
    easy: '배열 안에 든 배열을 풀어서 한 겹짜리 새 배열로 만들어요. 몇 겹까지 풀지 정할 수 있어요.',
    pro: '깊이를 안 주면 1 이라서 한 겹만 풀어요. 끝까지 풀려면 flat(Infinity) 를 써요. 빈 칸은 없애고, 배열이 아닌 값은 그대로 둬요. 원본은 그대로 두고 새 배열을 돌려줘요.',
    tips: ['flat() 은 한 겹만 풀어요. 두 겹 이상 겹쳐 있으면 깊이를 적어요.', '빈 칸이 사라져서 길이가 줄 수 있어요.', 'map 한 뒤 바로 flat() 할 거라면 flatMap 이 한 번에 해요.'],
    sig: 'arr.flat(depth)', params: [['depth', '몇 겹까지 풀지. 안 적으면 1']], ret: '펴진 새 배열', mut: false,
    code: `const trips = [['서울', '부산'], ['제주'], ['강릉', ['전주']]];

console.log(trips.flat());
console.log(trips.flat(2));
console.log(trips);

const temps = [18, [21, [25, [-3]]]];
console.log(temps.flat(Infinity));
console.log(['맑음', , '비'].flat());`,
    see: ['array-flat-map', 'array-concat', 'array-map', 'op-spread', 'array-reduce'],
    kw: '평탄화 펴기 펼치기 중첩 배열 2차원 풀기 flatten 플랫',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Array/flat',
  },
  {
    id: 'array-flat-map', name: 'arr.flatMap()', ko: '바꾸고 한 겹 펴기', cat: 'array', lv: 3, kind: 'method',
    easy: 'map() 처럼 값마다 함수를 불러 바꾼 뒤, 결과를 한 겹 펴서 새 배열로 돌려줘요.',
    pro: 'arr.map(fn).flat() 과 결과가 같지만 한 번에 돌아요. 펴는 깊이는 늘 1 이라서 콜백이 돌려준 배열 안의 배열은 그대로 남아요. 콜백이 빈 배열을 돌려주면 그 값은 빠지고, 값이 여럿 든 배열을 돌려주면 그만큼 늘어나요. 그래서 거르기와 바꾸기를 한 번에 할 수 있어요.',
    tips: ['깊이를 바꿀 수 없어요. 더 깊게 펴려면 map 뒤에 flat(깊이) 를 써요.', '[] 를 돌려주면 그 값을 빼고, [a, b] 를 돌려주면 둘로 늘려요.'],
    sig: 'arr.flatMap(fn)', params: [['fn(값, 인덱스, 배열)', '값마다 불리는 함수. 배열을 돌려주면 한 겹 풀어서 담겨요']], ret: '바꾸고 편 새 배열', mut: false,
    code: `const trips = [
  { city: '제주', packList: ['우산', '모자'] },
  { city: '강릉', packList: ['충전기'] },
];

console.log(trips.map((trip) => trip.packList));
console.log(trips.flatMap((trip) => trip.packList));

const temps = [18, -3, 25];
const warm = temps.flatMap((t) => (t > 0 ? [t] : []));
console.log(warm);
console.log(temps);`,
    see: ['array-map', 'array-flat', 'array-filter', 'array-reduce', 'callback'],
    kw: '펴기 변환 중첩 풀기 map flat 플랫맵',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Array/flatMap',
  },
  {
    id: 'array-fill', name: 'arr.fill()', ko: '같은 값으로 채우기', cat: 'array', lv: 2, kind: 'method',
    easy: '배열의 칸을 같은 값으로 채워요. 원래 배열이 바뀌고, 채운 같은 배열을 돌려줘요.',
    pro: 'fill(value, start, end) 는 start 부터 end 바로 앞까지를 value 로 바꿔요. 음수는 뒤에서부터 세요. new Array(3).fill(0) 처럼 빈 칸 배열을 채우는 데 많이 써요. 객체를 넣으면 모든 칸이 같은 객체 하나를 가리켜요. 그래서 한 칸을 고치면 모든 칸이 바뀐 것처럼 보여요.',
    tips: ['fill([]) 은 같은 배열 하나를 모든 칸이 나눠 써요. 칸마다 따로 만들려면 Array.from({ length: 3 }, () => []) 를 써요.', '길이는 바뀌지 않아요. 빈 배열 [] 에 fill 하면 아무것도 채워지지 않아요.'],
    sig: 'arr.fill(value, start, end)', params: [['value', '채울 값'], ['start', '채우기 시작할 자리. 안 적으면 0'], ['end', '이 자리 앞에서 멈춰요. 안 적으면 끝까지']], ret: '채운 같은 배열', mut: true,
    code: `const week = new Array(5).fill('맑음');
console.log(week);

week.fill('비', 2, 4);
console.log(week);

const days = new Array(3).fill([]);
days[0].push('우산');
console.log(days);

const lists = Array.from({ length: 3 }, () => []);
lists[0].push('우산');
console.log(lists);`,
    see: ['array-from', 'array-literal', 'array-copy', 'object-reference', 'array-map', 'make-sand'],
    kw: '채우기 초기화 같은 값 기본값 만들기 필',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Array/fill',
  },
  {
    id: 'array-from', name: 'Array.from()', ko: '배열로 바꾸기', cat: 'array', lv: 2, kind: 'method',
    easy: '배열처럼 생긴 값이나 하나씩 꺼낼 수 있는 값을 진짜 배열로 바꿔요. 둘째 인수로 함수를 주면 값마다 바꿔서 담아요.',
    pro: '반복 가능한 값(문자열, Set, Map, NodeList)을 받아 새 배열을 만들어요. length 가 있는 유사 배열 객체도 받아요. Array.from({ length: 3 }, (_, i) => i) 는 [0, 1, 2] 를 만들어요. 둘째 인수 함수는 (값, 인덱스)를 받아요. Array.from(값).map(fn) 과 결과는 같지만 중간 배열을 만들지 않아요. 만든 배열은 얕은 사본이에요.',
    tips: ['length 만 있는 객체는 펼치기 [...값] 로는 못 바꿔요. Array.from 만 받아요.', "split('') 은 이모지 하나를 둘로 쪼갤 수 있어요. Array.from 은 코드 포인트 단위로 나눠서 대개 한 칸에 담아요.", 'NodeList 에는 map, filter 가 없어요. Array.from 으로 바꿔서 써요.'],
    sig: 'Array.from(값, fn)', params: [['값', '배열로 바꿀 값. 문자열, Set, 유사 배열 객체 같은 것'], ['fn(값, 인덱스)', '값마다 불러 바꿀 함수. 안 줘도 돼요']], ret: '새 배열', mut: false,
    code: `console.log(Array.from('제주도'));

const visited = new Set(['서울', '부산', '서울']);
console.log(Array.from(visited));

console.log(Array.from({ length: 3 }, (_, i) => i));

const days = Array.from({ length: 3 }, (_, i) => i + 1 + '일째');
console.log(days);

const temps = [18, 21];
console.log(Array.from(temps, (t) => t + 1), temps);`,
    see: ['array-is-array', 'op-spread', 'set', 'node-list', 'array-fill', 'array-map', 'array-like', 'array-of'],
    kw: '배열로 변환 유사 배열 array-like 범위 만들기 range 숫자 목록 어레이 프롬',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Array/from',
  },
  {
    id: 'array-is-array', name: 'Array.isArray()', ko: '배열인지 확인', cat: 'array', lv: 2, kind: 'method',
    easy: '넣은 값이 배열이면 true, 아니면 false 를 돌려줘요. typeof 로는 배열을 가려낼 수 없어서 이것을 써요.',
    pro: "typeof [] 는 'object' 라서 객체와 구분이 안 돼요. Array.isArray 는 다른 창(iframe)에서 만든 배열도 배열로 알아봐요. instanceof Array 는 창마다 Array 가 따로 있어서 이때 false 가 나와요. 유사 배열 객체, NodeList, 문자열은 false 예요.",
    tips: ["typeof 로는 'object' 만 나와요. 배열인지는 꼭 Array.isArray 로 가려요.", '밖에서 받은 JSON 이 배열인지 먼저 확인하면 map 을 부를 때 생기는 오류를 막을 수 있어요.'],
    sig: 'Array.isArray(값)', params: [['값', '배열인지 알아볼 값']], ret: 'true 또는 false', mut: false,
    code: `const cities = ['서울', '부산'];
const trip = { city: '제주' };

console.log(typeof cities, typeof trip);
console.log(Array.isArray(cities));
console.log(Array.isArray(trip));
console.log(Array.isArray('서울'));
console.log(Array.isArray({ length: 2 }));

function count(list) {
  return Array.isArray(list) ? list.length : 0;
}
console.log(count(cities), count(null));`,
    see: ['typeof', 'op-instanceof', 'array-from', 'array-literal', 'types'],
    kw: '배열 확인 판별 타입 검사 배열인지 이즈어레이',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Array/isArray',
  },
  {
    id: 'array-entries', name: 'arr.entries()', ko: '자리와 값 짝 꺼내기', cat: 'array', lv: 2, kind: 'method', tok: ['entries'],
    easy: '배열의 [자리, 값] 짝을 하나씩 꺼내 주는 반복자를 돌려줘요. for...of 와 함께 쓰면 몇 번째인지와 값을 같이 받아요.',
    pro: 'entries() 는 [인덱스, 값] 짝을 차례로 내는 반복자(이터레이터)를 돌려줘요. keys() 는 인덱스만, values() 는 값만 내요. 반복자는 배열이 아니라서 바로 찍으면 내용이 보이지 않아요. 한 번 끝까지 돌면 다시 쓸 수 없어요. 배열로 보려면 [...arr.entries()] 처럼 펼쳐요. 빈 칸은 undefined 로 꺼내요.',
    tips: ['몇 번째인지 셀 때는 for (const [i, v] of arr.entries()) 꼴을 많이 써요.', '반복자는 한 번 쓰면 비어요. 다시 돌려면 entries() 를 새로 불러요.'],
    sig: 'arr.entries()', ret: '[인덱스, 값] 짝을 내는 반복자', mut: false,
    code: `const cities = ['서울', '부산', '제주'];

for (const [i, city] of cities.entries()) {
  console.log(i + 1 + '번째', city);
}

console.log([...cities.keys()]);
console.log([...cities.values()]);
console.log([...cities.entries()]);

const pairs = cities.entries();
console.log([...pairs].length);
console.log([...pairs].length);`,
    see: ['array-keys', 'for-of', 'iterator', 'object-entries', 'destructuring-array', 'array-for-each'],
    kw: '인덱스와 값 번호 붙이기 반복자 이터레이터 keys values 엔트리',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Array/entries',
  },
  {
    id: 'array-copy', name: '배열 복사', ko: '배열 사본 만들기', cat: 'array', lv: 2, kind: 'idea',
    easy: '배열을 다른 변수에 넣기만 하면 복사가 아니라 같은 배열을 함께 가리켜요. 따로 쓰려면 [...arr] 처럼 사본을 만들어요.',
    pro: '[...arr], arr.slice(), Array.from(arr) 는 모두 얕은 복사예요. 바깥 배열은 새로 생기지만, 안에 든 객체와 배열은 원본과 같은 것을 가리켜요. 안쪽까지 따로 떼어 내려면 structuredClone(arr) 로 깊은 복사를 해요. JSON.parse(JSON.stringify(arr)) 로도 복사돼요. 다만 undefined, 함수, Date 같은 값은 잃거나 바뀌어요.',
    tips: ['const b = a 는 복사가 아니에요. b 를 고치면 a 도 바뀌어요.', '객체가 든 배열을 [...arr] 로 복사한 뒤 안의 객체를 고치면 원본도 바뀌어요.', 'structuredClone 은 함수가 든 값을 복사하지 못하고 오류를 내요.'],
    code: `const cities = ['서울', '부산'];
const same = cities;
same.push('제주');
console.log(cities);

const copy = [...cities];
copy.push('강릉');
console.log(cities, copy);

const trips = [{ city: '제주', days: 2 }];
const shallow = [...trips];
const deep = structuredClone(trips);
shallow[0].days = 3;
console.log(trips[0].days, deep[0].days);`,
    see: ['op-spread', 'array-slice', 'array-from', 'structured-clone', 'object-reference', 'array-to-sorted'],
    kw: '사본 얕은 복사 깊은 복사 클론 clone copy 참조 shallow deep',
  },
] satisfies JsEntry[]

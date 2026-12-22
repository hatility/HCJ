// 모음 둘째 묶음: Map 과 Set 의 메서드 하나하나, 두 Set 을 견주는 메서드, 이터레이터 도우미
import type { JsEntry } from '../../types'

export default [
  {
    id: 'map-set', name: 'map.set() · map.get() · map.has() · map.delete()', ko: '키로 넣고 꺼내고 지우기', cat: 'coll', lv: 2, kind: 'method',
    easy: 'Map 에 값을 넣고, 꺼내고, 있는지 보고, 지우는 메서드 넷이에요. 교통에 얼마, 숙소에 얼마처럼 이름을 붙여 담아 두고 바로 찾을 때 써요.',
    pro: 'set() 은 새 키면 맨 뒤에 넣고, 있던 키면 값만 바꿔요. 그때 차례는 처음 넣은 자리 그대로예요. get() 은 없는 키에 undefined 를 줘요. 값이 정말 undefined 인 것과 가려내려면 has() 로 물어요. delete() 는 지웠으면 true, 없던 키면 false 를 줘요. for...of 로 도는 동안 아직 안 지나간 것을 지우면 건너뛰고, 새로 넣은 것은 이어서 나와요. clear() 는 한꺼번에 비워요.',
    tips: ['개수를 셀 때는 counts.set(city, (counts.get(city) ?? 0) + 1) 한 줄이면 돼요.', 'get() 으로 꺼낸 배열이나 객체는 복사본이 아니에요. 고치면 Map 안의 것도 바뀌니 다시 set() 하지 않아도 돼요.', '객체를 키로 넣으면 Map 이 그 객체를 붙들고 있어요. 다 쓴 것이 저절로 빠지게 하려면 WeakMap 을 써요.'],
    sig: 'map.set(key, value) · map.get(key) · map.has(key) · map.delete(key)', params: [['key', '찾을 이름. 어떤 값이든 돼요'], ['value', '그 키에 넣을 값']], ret: 'set 은 Map 자신, get 은 든 값, has 와 delete 는 true 나 false', mut: true,
    code: `const costs = new Map([['교통', 52000], ['숙소', 80000]]);

costs.set('식비', 30000);
console.log(costs.get('식비'), costs.get('선물'));
console.log(costs.has('숙소'), costs.has('선물'));

// 있던 키에 넣으면 값만 바뀌어서 자리는 그대로예요
costs.set('교통', 48000);
console.log(costs);

// 지운 뒤에 넣으면 새로 넣은 것이라 맨 뒤로 가요
console.log(costs.delete('교통'), costs.delete('선물'));
costs.set('교통', 48000);
console.log([...costs.keys()]);`,
    see: ['map', 'map-iterate', 'map-get-or-insert', 'map-vs-object', 'weak-map', 'set-add'],
    kw: '맵에 넣기 맵에서 꺼내기 키 있는지 확인 키 지우기 값 바꾸기 개수 세기 카운트 맵 추가 맵 삭제 clear 비우기',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Map/set',
  },
  {
    id: 'map-iterate', name: 'map.keys() · map.values() · map.entries()', ko: '키만, 값만, 짝으로 돌기', cat: 'coll', lv: 2, kind: 'method',
    easy: 'Map 에 든 것을 키만, 값만, 또는 [키, 값] 짝으로 차례차례 꺼내요. 도시 이름만 모으거나 기온만 견줄 때 써요.',
    pro: '셋 다 배열이 아니라 이터레이터를 돌려줘요. 넣은 차례대로 나오고, for...of 로 돌거나 [...map.keys()] 처럼 배열에 담아 써요. Map 을 바로 for...of 로 돌면 entries() 로 도는 것과 같아요. 만든 때의 모습을 베껴 두는 것이 아니라서, 도는 동안 Map 에 넣은 것도 나와요. forEach 도 있지만 콜백에 값이 먼저, 키가 나중에 와요.',
    tips: ['한 번 다 돈 이터레이터는 비어 있어요. 두 번 쓰려면 배열에 담아 두거나 keys() 를 다시 불러요.', '값으로 키를 찾는 메서드는 없어요. 자주 찾으면 키와 값을 뒤집은 Map 을 하나 더 만들어 둬요.', 'map.keys().length 는 undefined 예요. 개수는 map.size 로 봐요.'],
    sig: 'map.keys() · map.values() · map.entries()', ret: '키, 값, [키, 값] 짝을 하나씩 내주는 이터레이터', mut: false,
    code: `const temps = new Map([['서울', 18], ['제주', 23], ['강릉', 15]]);

console.log([...temps.keys()]);
console.log(Math.max(...temps.values()));

for (const [city, temp] of temps.entries()) {
  console.log(\`\${city} \${temp}도\`);
}

// Map 에는 sort 가 없어서, 배열로 꺼내 줄 세운 뒤 다시 담아요
const sorted = [...temps.entries()].sort((a, b) => b[1] - a[1]);
console.log(new Map(sorted));

const names = temps.keys();
console.log([...names].length, [...names].length);`,
    see: ['map', 'map-set', 'for-of', 'iterator', 'iterator-map', 'object-entries'],
    kw: '맵 돌기 맵 반복 맵 순회 키 목록 값 목록 키만 모으기 맵 정렬 맵을 배열로 forEach entries keys values',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Map/entries',
  },
  {
    id: 'set-add', name: 'set.add() · set.has() · set.delete()', ko: '넣고 확인하고 빼기', cat: 'coll', lv: 2, kind: 'method', tok: ['has'],
    easy: 'Set 에 값을 하나 넣고, 들어 있는지 보고, 빼는 메서드예요. 고른 것이나 벌써 본 것을 적어 둘 때 써요.',
    pro: 'add() 는 이미 있는 값이면 아무 일도 하지 않고, 늘 그 Set 을 돌려줘요. 그래서 새로 들어갔는지는 돌려받은 값으로 알 수 없어요. has() 는 들어 있으면 true 예요. delete() 는 있던 것을 지웠으면 true, 없었으면 false 예요. 하나를 빼도 나머지의 차례는 그대로이고, 뺐다가 다시 넣은 것은 맨 뒤로 가요. 몇 번째인지로 꺼내는 메서드는 없어서, 그럴 때는 배열로 바꿔요.',
    tips: ['누를 때마다 넣고 빼기를 바꾸려면 if (!set.delete(city)) set.add(city) 한 줄이면 돼요.', '객체는 넣을 때의 그 객체로만 찾고 지워요. set.delete({ city: \'제주\' }) 는 새 객체라서 늘 false 예요.', '여러 개를 한 번에 넣는 메서드는 없어요. 반복문으로 하나씩 넣거나 union() 으로 합쳐요.'],
    sig: 'set.add(value) · set.has(value) · set.delete(value)', params: [['value', '넣거나 찾거나 뺄 값']], ret: 'add 는 Set 자신, has 와 delete 는 true 나 false', mut: true,
    code: `const bag = new Set(['우산', '충전기']);

bag.add('지도');
bag.add('우산');
console.log(bag);
console.log(bag.has('지도'), bag.has('모자'));

// add 는 늘 Set 을 돌려줘서, 새로 들어갔는지는 size 로 봐요
const before = bag.size;
bag.add('지도');
console.log(bag.size > before);

console.log(bag.delete('충전기'), bag.delete('물병'));
bag.add('충전기');
console.log([...bag]);`,
    see: ['set', 'map-set', 'set-union', 'weak-set', 'array-includes', 'vs-array-set'],
    kw: '셋에 넣기 셋에서 빼기 들어 있는지 확인 추가 삭제 토글 고른 것 기억하기 이미 본 것 방문 기록 add has delete clear',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Set/add',
  },
  {
    id: 'set-union', name: 'a.union(b)', ko: '둘을 하나로 합치기', cat: 'coll', lv: 2, kind: 'method', since: 2024,
    easy: '두 Set 에 든 것을 모두 모아 새 Set 을 만들어요. 겹치는 것은 한 번만 들어가서, 여럿이 고른 것을 합칠 때 좋아요.',
    pro: 'a 에 든 것이 먼저, 그 뒤에 b 에만 있는 것이 차례대로 들어가요. a 와 b 는 바뀌지 않아요. b 는 꼭 Set 이 아니어도 size 와 has(), keys() 가 있으면 돼서, Map 을 주면 그 키를 모아요. 배열에는 이 셋이 다 있지 않아 TypeError 가 나요. 크롬 122, 사파리 17, 파이어폭스 127 부터 돼요.',
    tips: ['옛 브라우저까지 되게 하려면 new Set([...a, ...b]) 로 적어요. 차례까지 똑같아요.', '세 개가 넘으면 sets.reduce((sum, next) => sum.union(next)) 로 이어 합쳐요.', '내용이 같은 객체 둘은 다른 것으로 봐서 둘 다 들어가요. 객체를 합칠 때는 번호나 이름을 모아요.'],
    sig: 'a.union(b)', params: [['b', '합칠 Set']], ret: '둘의 값이 다 든 새 Set', mut: false,
    code: `const bag = new Set(['우산', '충전기']);

console.log(bag.union(new Set(['충전기', '모자'])));
console.log(bag);

// 셋이 고른 도시를 겹치지 않게 모아요
const picks = [['서울', '부산'], ['부산', '전주'], ['강릉']];
const cities = picks
  .map((list) => new Set(list))
  .reduce((sum, next) => sum.union(next));
console.log([...cities].join(', '));`,
    see: ['set-operations', 'set-intersection', 'set-add', 'set', 'op-spread', 'array-concat'],
    kw: '합집합 합치기 셋 합치기 집합 더하기 중복 없이 합치기 모두 모으기 union 배열 합치고 중복 제거',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Set/union',
  },
  {
    id: 'set-intersection', name: 'a.intersection(b)', ko: '둘에 다 있는 것', cat: 'coll', lv: 2, kind: 'method', since: 2024,
    easy: '두 Set 에 함께 들어 있는 것만 골라 새 Set 을 만들어요. 둘 다 쉬는 날이나 둘 다 가 본 도시를 찾을 때 써요.',
    pro: '하나도 겹치지 않으면 빈 Set 이에요. 둘 가운데 작은 쪽을 돌면서 다른 쪽에 있는지 물어봐요. 그래서 결과의 차례도 작은 쪽의 차례이고, 크기가 같으면 a 의 차례예요. 값이 아무리 많아도 작은 쪽만큼만 돌아요. 원래 두 Set 은 그대로예요. 크롬 122, 사파리 17, 파이어폭스 127 부터 돼요.',
    tips: ['날짜처럼 차례가 중요하면 [...a.intersection(b)].sort((x, y) => x - y) 로 줄 세워요.', '겹치는 것이 있는지만 알고 싶으면 !a.isDisjointFrom(b) 가 알맞아요. 새 Set 을 만들지 않아요.', '배열 둘이라면 const setB = new Set(listB) 를 만들고 listA.filter((x) => setB.has(x)) 로 걸러도 돼요.'],
    sig: 'a.intersection(b)', params: [['b', '견줄 Set']], ret: '둘에 다 있는 값만 든 새 Set', mut: false,
    code: `// 봄이 쉬는 날짜예요
const spring = new Set([3, 4, 5, 11]);

console.log(spring.intersection(new Set([4, 5, 6])));
console.log(spring.intersection(new Set([20, 21])).size);

// 작은 쪽의 차례를 따라서 11 이 먼저 나와요
const both = spring.intersection(new Set([11, 4]));
console.log([...both]);
console.log([...both].sort((a, b) => a - b));`,
    see: ['set-operations', 'set-union', 'set-difference', 'set-is-subset-of', 'set', 'array-filter'],
    kw: '교집합 겹치는 것 공통 둘 다 있는 것 같은 값 찾기 함께 있는 것 intersection 배열 비교 공통 원소',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Set/intersection',
  },
  {
    id: 'set-difference', name: 'a.difference(b)', ko: 'b 에 있는 것 빼기', cat: 'coll', lv: 2, kind: 'method', since: 2024,
    easy: 'a 에 든 것 가운데 b 에 없는 것만 남겨 새 Set 을 만들어요. 챙길 것에서 벌써 챙긴 것을 빼 보면 남은 것이 나와요.',
    pro: '차례는 a 의 차례 그대로예요. 빼기와 같아서 앞뒤를 바꾸면 결과가 달라져요. b 에만 있는 것은 결과에 나오지 않아요. a 는 줄어들지 않고 그대로 있으니, 정말로 지우려면 a.delete() 를 쓰거나 결과를 다시 담아요. 크롬 122, 사파리 17, 파이어폭스 127 부터 돼요.',
    tips: ['자료가 바뀐 것을 볼 때는 now.difference(before) 가 새로 생긴 것, before.difference(now) 가 없어진 것이에요.', '다 챙겼는지 보려면 need.difference(packed).size === 0 을 봐요. need.isSubsetOf(packed) 와 같은 뜻이에요.', '하나만 뺄 때는 새 Set 을 만들 것 없이 a.delete(value) 가 간단해요.'],
    sig: 'a.difference(b)', params: [['b', '뺄 것이 든 Set']], ret: 'a 에만 있는 값이 든 새 Set', mut: false,
    code: `const need = new Set(['우산', '충전기', '물병']);

console.log(need.difference(new Set(['충전기'])));

// 어느 쪽에서 빼는지에 따라 답이 달라요
const packed = new Set(['충전기', '지도']);
console.log(need.difference(packed));
console.log(packed.difference(need));

packed.add('우산').add('물병');
const left = need.difference(packed);
console.log(left.size === 0 ? '다 챙겼어요' : \`\${left.size}개 남았어요\`);`,
    see: ['set-operations', 'set-symmetric-difference', 'set-is-subset-of', 'set-add', 'array-filter', 'set'],
    kw: '차집합 빼기 없는 것만 남은 것 제외하기 새로 생긴 것 없어진 것 배열에서 다른 배열 빼기 difference',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Set/difference',
  },
  {
    id: 'set-symmetric-difference', name: 'a.symmetricDifference(b)', ko: '한쪽에만 있는 것', cat: 'coll', lv: 3, kind: 'method', since: 2024,
    easy: '두 Set 가운데 한쪽에만 들어 있는 것을 모아 새 Set 을 만들어요. 어제와 오늘을 견줘서 바뀐 것만 볼 때 써요.',
    pro: '둘에 다 있는 것은 빠지고, a 에만 있던 것이 먼저, b 에만 있던 것이 뒤에 들어가요. 어느 쪽에서 온 것인지는 결과에 남지 않아요. 앞뒤를 바꿔도 든 것은 같고 차례만 달라져요. 합집합에서 교집합을 뺀 것과 같아요. 크롬 122, 사파리 17, 파이어폭스 127 부터 돼요.',
    tips: ['늘어난 것과 줄어든 것을 따로 알아야 하면 difference() 를 앞뒤로 두 번 불러요.', '바뀐 것이 있는지만 볼 때는 결과의 size 가 0 인지 봐요. 0 이면 둘에 든 것이 똑같아요.', '셋을 이어 부르면 한 곳에만 있는 것이 아니라 홀수 번 나온 것이 남아요.'],
    sig: 'a.symmetricDifference(b)', params: [['b', '견줄 Set']], ret: '한쪽에만 있는 값이 든 새 Set', mut: false,
    code: `// 어제 비가 온 도시예요
const yesterday = new Set(['서울', '부산']);

console.log(yesterday.symmetricDifference(new Set(['부산', '제주'])));

const today = new Set(['부산', '제주']);
for (const city of yesterday.symmetricDifference(today)) {
  console.log(city, today.has(city) ? '비가 오기 시작했어요' : '비가 그쳤어요');
}

// 든 것이 같으면 차례가 달라도 남는 것이 없어요
const again = new Set(['제주', '부산']);
console.log(today.symmetricDifference(again).size);`,
    see: ['set-operations', 'set-difference', 'set-intersection', 'set-is-subset-of', 'set', 'map-set'],
    kw: '대칭차집합 대칭 차집합 바뀐 것 달라진 것 한쪽에만 있는 것 두 목록 비교 변경 확인 xor symmetric difference',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Set/symmetricDifference',
  },
  {
    id: 'set-is-subset-of', name: 'a.isSubsetOf(b) · a.isSupersetOf(b) · a.isDisjointFrom(b)', ko: '품고 있는지 보기', cat: 'coll', lv: 3, kind: 'method', since: 2024,
    easy: '한 Set 이 다른 Set 안에 다 들어 있는지, 겹치는 것이 하나도 없는지 true 나 false 로 알려 줘요. 챙길 것을 다 챙겼는지 한 줄로 확인해요.',
    pro: 'a.isSubsetOf(b) 는 a 에 든 것이 모두 b 에 있으면, a.isSupersetOf(b) 는 거꾸로 b 에 든 것이 모두 a 에 있으면 true 예요. a.isDisjointFrom(b) 는 겹치는 것이 하나도 없을 때 true 예요. 같은 것이 든 Set 끼리는 서로를 품은 것으로 보고, 빈 Set 은 어디에나 들어 있는 것으로 봐요. 답이 정해지면 나머지는 보지 않고 멈춰요. 크롬 122, 사파리 17, 파이어폭스 127 부터 돼요.',
    tips: ['든 것이 똑같은지는 a.size === b.size && a.isSubsetOf(b) 로 봐요. === 로는 같은 객체인지만 봐요.', '고른 것이 없으면 isSubsetOf() 가 늘 true 예요. 하나도 안 고른 것을 막으려면 size 도 함께 봐요.', '권한을 볼 때 좋아요. need.isSubsetOf(have) 가 true 면 필요한 권한을 모두 가진 거예요.'],
    sig: 'a.isSubsetOf(b) · a.isSupersetOf(b) · a.isDisjointFrom(b)', params: [['b', '견줄 Set']], ret: 'true 나 false', mut: false,
    code: `const bag = new Set(['우산', '충전기', '지도']);

console.log(new Set(['우산']).isSubsetOf(bag));
console.log(bag.isSupersetOf(new Set(['지도', '모자'])));
console.log(bag.isDisjointFrom(new Set(['모자', '물병'])));

const need = new Set(['지도', '우산', '충전기']);
const same = need.size === bag.size && need.isSubsetOf(bag);
console.log(need === bag, same);

// 빈 Set 에는 모자란 것이 없어서 true 예요
console.log(new Set().isSubsetOf(bag));`,
    see: ['set-operations', 'set-difference', 'set-intersection', 'set', 'array-every', 'array-includes'],
    kw: '부분집합 상위집합 서로소 다 들어 있는지 포함하는지 모두 있는지 겹치는 것 없는지 권한 확인 두 셋 같은지 비교 subset superset',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Set/isSubsetOf',
  },
  {
    id: 'iterator-from', name: 'Iterator.from()', ko: '무엇이든 이터레이터로', cat: 'coll', lv: 3, kind: 'method', since: 2025,
    easy: '차례로 꺼낼 수 있는 것을 받아 map, filter, take 를 쓸 수 있는 이터레이터로 바꿔 줘요. 남이 만든 것이 next() 만 가지고 있을 때 써요.',
    pro: '받은 것에 Symbol.iterator 가 있으면 그것을 불러 이터레이터를 얻고, 없으면 next() 가 있는 객체로 보고 감싸요. 이미 Iterator.prototype 을 물려받은 것은 감싸지 않고 그대로 돌려줘요. 문자열은 글자를 하나씩 내줘요. 숫자나 null 처럼 돌 수 없는 것을 주면 TypeError 가 나요. 크롬 122, 파이어폭스 131, 사파리 18.4 부터 돼요.',
    tips: ['배열이나 Map 이라면 arr.values(), map.keys() 로 충분해요. 이것은 무엇을 받을지 모르는 함수에서 써요.', '감싼 것과 원래 것은 같은 자리를 함께 써요. 한쪽에서 꺼내면 다른 쪽에서도 지나간 것이 돼요.', '비동기 이터레이터를 주면 오류 대신 undefined 만 끝없이 나와요. 그때는 for await...of 로 돌거나 Array.fromAsync() 로 모아요.'],
    sig: 'Iterator.from(value)', params: [['value', '배열, Map, 문자열처럼 돌 수 있는 것이나 next() 가 있는 객체']], ret: '도우미 메서드를 쓸 수 있는 이터레이터', mut: false,
    code: `console.log(Iterator.from('제주도').toArray());

// next() 만 있어서 for...of 로도 못 도는 객체예요
let day = 0;
const trip = {
  next() {
    day = day + 1;
    return { value: \`\${day}일째\`, done: day > 4 };
  },
};
const days = Iterator.from(trip);
console.log(days.drop(1).toArray());

// 무엇이 오든 앞의 둘만 보여 줘요
const preview = (list) => [...Iterator.from(list).take(2)].join(', ');
console.log(preview(['서울', '부산', '강릉']));
console.log(preview(new Set(['우산', '지도', '모자'])));`,
    see: ['iterator-helpers', 'iterator', 'symbol-iterator', 'iterator-take', 'array-from', 'generator-object'],
    kw: '이터레이터 만들기 이터레이터로 바꾸기 감싸기 next 객체 반복자 변환 Iterator.from 문자열 글자 하나씩',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Iterator/from',
  },
  {
    id: 'iterator-take', name: 'iter.take() · iter.drop()', ko: '앞의 몇 개만, 앞은 건너뛰고', cat: 'coll', lv: 3, kind: 'method', since: 2025,
    easy: 'take(3) 은 앞의 세 개만 꺼내고, drop(3) 은 앞의 세 개를 건너뛰고 나머지를 꺼내요. 긴 목록을 쪽으로 나누거나, 끝없는 값에서 몇 개만 볼 때 써요.',
    pro: '배열의 slice() 와 비슷하지만 새 배열을 만들지 않고 이터레이터를 돌려줘요. 그래서 끝이 없는 것에도 쓰고, 뒤의 값은 계산하지도 않아요. 든 것보다 큰 수를 주면 있는 만큼만 나와요. 소수는 버리고, 음수나 NaN 은 RangeError 가 나요. 제너레이터에 쓰면 take() 가 개수를 채운 뒤 그 제너레이터를 닫아요. 크롬 122, 파이어폭스 131, 사파리 18.4 부터 돼요.',
    tips: ['drop 을 먼저 적고 take 를 적어야 쪽 나누기가 돼요. take(2).drop(2) 는 둘을 꺼내 둘 다 버려서 비어요.', '세 개를 꺼낸 뒤 나머지를 이어 쓰려면 take() 말고 next() 를 세 번 불러요. 제너레이터가 닫히지 않아요.', '뒤에서 몇 개는 꺼낼 수 없어요. 끝을 알아야 하니 toArray().slice(-2) 처럼 배열로 바꿔요.'],
    sig: 'iter.take(count) · iter.drop(count)', params: [['count', '꺼내거나 건너뛸 개수. 0 이상이에요']], ret: '새 이터레이터', mut: false,
    code: `function* days() {
  let day = 1;
  while (true) {
    yield \`\${day}일째\`;
    day = day + 1;
  }
}
console.log([...days().take(3)]);
console.log([...days().drop(5).take(2)]);

// 두 개씩 나눈 목록의 둘째 쪽이에요
const cities = ['서울', '부산', '제주', '강릉', '전주'];
const page = 2;
console.log([...cities.values().drop((page - 1) * 2).take(2)]);

try {
  days().take(-1);
} catch (e) {
  console.log(e.name);
}`,
    see: ['iterator-helpers', 'iterator-map', 'iterator-to-array', 'array-slice', 'generator', 'iterator-from'],
    kw: '앞에서 몇 개 건너뛰기 일부만 꺼내기 페이지 나누기 쪽 나누기 끝없는 무한 반복 limit skip offset take drop',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Iterator/take',
  },
  {
    id: 'iterator-map', name: 'iter.map() · iter.filter() · iter.flatMap()', ko: '꺼낼 때 바꾸고 고르기', cat: 'coll', lv: 3, kind: 'method', since: 2025,
    easy: '배열이 아닌 것에도 map 과 filter 를 바로 써요. Map 에 든 값이나 제너레이터를 배열로 바꾸지 않고, 꺼내면서 바꾸거나 골라요.',
    pro: '셋 다 새 이터레이터를 돌려주고, 콜백은 값을 꺼낼 때에야 불려요. 하나를 꺼내 모든 단계를 지나게 한 뒤에 다음 것을 꺼내서, 배열처럼 단계마다 새 배열이 생기지 않아요. 콜백은 (값, 차례) 를 받아요. flatMap() 의 콜백은 배열처럼 돌 수 있는 것을 돌려줘야 하고, 그 안의 것을 이어서 내줘요. 크롬 122, 파이어폭스 131, 사파리 18.4 부터 돼요.',
    tips: ['만들기만 하고 꺼내지 않으면 콜백이 한 번도 안 불려요. 값마다 일을 시키려면 forEach() 를 써요.', 'flatMap() 의 콜백이 문자열이나 수를 돌려주면 TypeError 가 나요. 배열의 flatMap() 과 다르니 [값] 으로 감싸요.', '짧은 배열이라면 배열의 map() 이 읽기 쉬워요. 자료가 아주 많거나 앞의 몇 개만 쓸 때 이득이에요.'],
    sig: 'iter.map(fn) · iter.filter(fn) · iter.flatMap(fn)', params: [['fn(value, index)', '값마다 불릴 함수. map 은 바꾼 값, filter 는 남길지, flatMap 은 배열 같은 것을 돌려줘요']], ret: '새 이터레이터', mut: false,
    code: `const costs = new Map([['교통', 52000], ['숙소', 80000], ['식비', 30000]]);

console.log([...costs.values().filter((won) => won > 30000)]);
console.log([...costs.entries().map(([name, won]) => \`\${name} \${won}원\`)]);

const trip = new Map([['첫날', ['서울', '강릉']], ['둘째 날', ['부산']]]);
console.log([...trip.values().flatMap((cities) => cities)]);

// 꺼낼 때에야 불려서, 하나만 꺼내면 나머지는 보지도 않아요
const lazy = costs.keys().map((name) => {
  console.log('보는 중:', name);
  return \`\${name} 확인\`;
});
console.log(lazy.next().value);`,
    see: ['iterator-helpers', 'iterator-to-array', 'iterator-take', 'map-iterate', 'array-map', 'generator'],
    kw: '이터레이터 맵 이터레이터 필터 게으른 계산 지연 평가 lazy 맵 값 바꾸기 맵 걸러내기 제너레이터 map filter flatMap',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Iterator/map',
  },
  {
    id: 'iterator-to-array', name: 'iter.toArray() · iter.reduce()', ko: '끝까지 꺼내 모으기', cat: 'coll', lv: 3, kind: 'method', since: 2025,
    easy: '이터레이터의 값을 끝까지 꺼내서, toArray() 는 배열 하나로, reduce() 는 합계 같은 값 하나로 만들어요. 꺼내면서 바꾸던 일을 마무리할 때 맨 끝에 붙여요.',
    pro: 'toArray() 는 [...iter] 와 같고, 이어 적은 메서드의 맨 끝에 붙일 수 있어 읽기 쉬워요. reduce() 는 콜백에 (모은 값, 이번 값, 차례) 를 주고, 배열을 거치지 않아 값이 많아도 기억을 적게 써요. 처음 값을 안 주면 첫 값부터 시작하고, 그때 비어 있으면 TypeError 가 나요. some(), every(), find() 는 답이 나오면 바로 멈추지만, 이 둘은 늘 끝까지 가요. 크롬 122, 파이어폭스 131, 사파리 18.4 부터 돼요.',
    tips: ['끝이 없는 제너레이터에 부르면 페이지가 멈춰요. 앞에 take() 로 개수를 정해요.', '부르고 나면 이터레이터는 다 쓴 것이에요. 개수와 합계가 다 필요하면 toArray() 로 배열부터 만들어요.', '합계를 낼 때는 처음 값 0 을 꼭 적어요. 자료가 하나도 없는 날에도 오류 대신 0 이 나와요.'],
    sig: 'iter.toArray() · iter.reduce(fn, start)', params: [['fn(sum, value, index)', '값마다 불려서 모은 값을 돌려주는 함수'], ['start', '처음 값. 안 주면 첫 값부터 시작해요']], ret: 'toArray 는 배열, reduce 는 모은 값 하나', mut: true,
    code: `function* days() {
  yield '첫날';
  yield '둘째 날';
  yield '마지막 날';
}
console.log(days().toArray());

const costs = new Map([['교통', 52000], ['숙소', 80000], ['식비', 30000]]);
console.log(costs.values().reduce((sum, won) => sum + won, 0));

// 처음 값을 안 주면 첫 짝부터 견줘서 가장 비싼 것이 남아요
const priciest = costs.entries().reduce((a, b) => (a[1] > b[1] ? a : b));
console.log(priciest);

const names = costs.keys();
console.log(names.toArray().length, names.toArray().length);

try {
  new Map().values().reduce((sum, won) => sum + won);
} catch (e) {
  console.log(e.name);
}`,
    see: ['iterator-helpers', 'iterator-map', 'iterator-take', 'map-iterate', 'array-reduce', 'array-from'],
    kw: '이터레이터를 배열로 이터레이터 합계 맵 값 더하기 맵 합계 모으기 누적 toArray reduce 배열로 바꾸기',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Iterator/toArray',
  },
] satisfies JsEntry[]

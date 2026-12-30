// 만들기 · 짧은 코드: 복사해서 바로 쓰는 몇 줄짜리 함수들. 화면 없이 콘솔로 결과를 봐요
import type { JsEntry } from '../../types'

export default [
  {
    id: 'make-unique', name: '겹치는 것 빼기', ko: '한 번씩만 남기기', cat: 'snip', lv: 2, kind: 'make',
    easy: '배열에 여러 번 나오는 값을 하나씩만 남겨요. 겹치는 것을 받지 않는 Set 에 담았다가 다시 배열로 펼쳐요.',
    pro: 'Set 은 넣은 차례를 기억해서, 처음 나온 자리대로 남아요. 같은지는 === 처럼 보되 NaN 끼리는 같은 것으로 쳐요. 객체는 속이 같아도 서로 다른 것이라 이 방법으로 걸러지지 않아요. 그때는 id 같은 값을 열쇠로 Map 에 담아요. Map 은 같은 열쇠를 다시 넣으면 값만 바뀌어서 뒤의 것이 남아요.',
    tips: ['겹치는지만 알고 싶으면 new Set(list).size 와 list.length 를 견줘요.', '대문자와 소문자, 앞뒤 빈칸이 다르면 다른 값이에요. 먼저 trim() 과 toLowerCase() 로 다듬어요.'],
    code: `const visited = ['제주', '서울', '제주', '부산', '서울'];
console.log([...new Set(visited)]);

const trips = [
  { id: 1, city: '제주' },
  { id: 2, city: '부산' },
  { id: 1, city: '제주' },
];
const byId = new Map(trips.map((trip) => [trip.id, trip]));
console.log([...byId.values()]);`,
    see: ['set', 'map', 'op-spread', 'array-filter', 'vs-array-set', 'make-count-by'],
    kw: '중복 제거 중복제거 배열 유니크 uniq distinct 겹치는 값 없애기 하나만 남기기',
  },
  {
    id: 'make-count-by', name: '종류마다 세기', ko: '몇 번씩 나왔는지', cat: 'snip', lv: 2, kind: 'make',
    easy: '맑은 날이 며칠이고 비 온 날이 며칠인지처럼, 같은 것이 몇 번씩 나왔는지 세어 줘요. 0 에서 시작해 나올 때마다 하나씩 더해요.',
    pro: '센 수는 Map 에 담아요. Map 은 처음 나온 차례를 기억하고, 글자가 아닌 것도 열쇠로 써요. 보통 객체에 담으면 constructor 같은 낱말을 셀 때 물려받은 함수에 1 을 이어 붙여 이상한 값이 나와요. 객체가 든 목록은 무엇으로 셀지 알려 주는 함수를 둘째 값으로 넘겨요. Object.groupBy() 로 묶어 길이를 재도 되지만, 수만 필요하면 묶음을 만들지 않는 이쪽이 가벼워요.',
    tips: ['많이 나온 차례로 보려면 [...counts] 로 펼친 뒤, 짝의 둘째 값을 견줘 줄 세워요.', '한 번도 안 나온 것을 꺼내면 0 이 아니라 undefined 예요. 꺼낼 때 ?? 0 을 붙여요.', "글에서 낱말을 셀 때는 문장 부호를 먼저 떼요. 그대로 두면 '비' 와 '비,' 가 서로 다른 낱말이 돼요."],
    code: `function countBy(list = [], keyOf = (item) => item) {
  const counts = new Map();
  for (const item of list) {
    const key = keyOf(item);
    counts.set(key, (counts.get(key) ?? 0) + 1);
  }
  return counts;
}

const skies = ['맑음', '비', '맑음', '흐림', '맑음', '비'];
console.log(countBy(skies));

const trips = [
  { city: '제주', year: 2024 },
  { city: '부산', year: 2025 },
  { city: '제주', year: 2026 },
];
const visits = countBy(trips, (trip) => trip.city);
console.log(visits.get('제주'), visits.get('전주') ?? 0);

const memo = '바람 비 바람 눈 비 바람';
const words = [...countBy(memo.split(' '))];
console.log(words.toSorted((a, b) => b[1] - a[1]));`,
    see: ['map', 'make-group', 'array-reduce', 'op-nullish', 'string-split', 'make-unique'],
    kw: '개수 세기 갯수 빈도 카운트 countBy 낱말 세기 최빈값 집계',
  },
  {
    id: 'make-group', name: '묶음으로 나누기', ko: '지역마다 모아 셈하기', cat: 'snip', lv: 2, kind: 'make', since: 2024,
    easy: '흩어진 여행지를 지역마다 모아 줘요. 지역 이름 아래에 그곳의 것만 보이거나, 묶음마다 개수와 합계를 낼 때 써요.',
    pro: '묶는 일은 Object.groupBy() 가 해요. 묶음 이름을 돌려주는 함수만 넘기면 돼요. Object.entries() 로 펼치면 이름과 배열이 짝으로 나와서 묶음마다 개수와 합계를 낼 수 있어요. 데이터베이스의 GROUP BY 와 같은 일이에요. 묶음은 처음 나온 차례대로지만, 2025 처럼 숫자로 된 이름은 작은 수부터 맨 앞에 와요. 그 차례까지 지키려면 Map.groupBy() 를 써요. 예전에는 reduce() 로 빈 배열을 만들어 가며 담았어요.',
    tips: ['지역을 이름순으로 보이려면 Object.entries() 로 펼친 뒤 짝의 첫째 값을 견줘 줄 세워요.', "'제주' 와 '제주 ' 는 따로 묶여요. 묶기 전에 trim() 으로 앞뒤 빈칸을 떼요.", '하나도 없는 지역은 묶음이 생기지 않아요. 빈 지역도 보이려면 지역 목록을 따로 두고 그것을 돌아요.'],
    code: `const places = ['제주 성산', '부산 남포동', '제주 우도'];
const areaOf = (place) => place.split(' ')[0];
console.log(Object.groupBy(places, areaOf));

const trips = [
  { area: '제주', name: '성산', cost: 52000 },
  { area: '부산', name: '남포동', cost: 35000 },
  { area: '제주', name: '우도', cost: 18000 },
];
const byArea = Object.groupBy(trips, (trip) => trip.area);

for (const [area, list] of Object.entries(byArea)) {
  const names = list.map((trip) => trip.name).join(', ');
  const total = list.reduce((sum, trip) => sum + trip.cost, 0);
  console.log(\`\${area} \${list.length}곳 (\${names}) \${total}원\`);
}`,
    see: ['object-group-by', 'map-group-by', 'object-entries', 'make-count-by', 'make-partition', 'property-order'],
    kw: '그룹 그룹핑 지역별 날짜별 묶기 groupBy 소계 부분합 분류',
  },
  {
    id: 'make-chunk', name: '몇 개씩 자르기', ko: '세 개씩 한 줄', cat: 'snip', lv: 2, kind: 'make',
    easy: '긴 목록을 정한 개수만큼 잘라 작은 배열 여러 개로 만들어요. 사진을 한 줄에 세 장씩 놓거나, 달력을 일주일씩 끊을 때 써요.',
    pro: 'slice(i, i + size) 는 끝을 넘어가도 있는 데까지만 잘라요. 그래서 마지막 줄은 모자란 채로 남고, 원본은 그대로예요. 이터레이터에 같은 일을 하는 chunks() 가 생기고 있어요. 파이어폭스 154 와 사파리 27.3(2026년 12월)부터 되고, 크롬에는 아직 없어요. 화면에서 줄을 맞추기만 할 거라면 자르지 말고 CSS grid 에 맡겨요. 화면 너비에 따라 한 줄의 개수를 바꾸기도 쉬워요.',
    tips: ['size 가 0 이면 i 가 늘지 않아 반복이 끝나지 않아요. 그래서 1 이상의 정수가 아니면 먼저 멈춰요.', '서버가 한 번에 백 개까지만 받을 때도 이렇게 나눠서 차례로 보내요.', '문자열을 그대로 넘기면 이모지가 반으로 쪼개질 수 있어요. [...text] 로 펼쳐서 넘겨요.'],
    code: `function chunk(list = [], size = 1) {
  if (!Number.isInteger(size) || size < 1) {
    throw new RangeError('size 는 1 이상의 정수예요.');
  }
  const rows = [];
  for (let i = 0; i < list.length; i += size) {
    rows.push(list.slice(i, i + size));
  }
  return rows;
}

const cities = ['서울', '부산', '제주', '강릉'];
console.log(chunk(cities, 3));
console.log(chunk([], 3));

const days = Array.from({ length: 17 }, (_, i) => i + 1);
for (const week of chunk(days, 7)) {
  console.log(week.join(' '));
}`,
    see: ['array-slice', 'for', 'make-paginate', 'make-range', 'css:grid-template-columns', 'iterator-take', 'iterator-chunks'],
    kw: '배열 나누기 쪼개기 청크 chunk n개씩 분할',
  },
  {
    id: 'make-shuffle', name: '섞기', ko: '고르게 뒤섞은 사본', cat: 'snip', lv: 2, kind: 'make',
    easy: '배열의 차례를 뒤죽박죽 섞어요. 맨 뒤에서부터 한 칸씩, 자기까지 넣어 앞쪽의 아무 칸과 자리를 바꿔요. 그러면 모든 차례가 똑같은 확률로 나와요.',
    pro: '피셔 예이츠라는 방법이에요. i 번 칸을 0번부터 i 번까지 가운데 한 칸과 바꿔요. 제자리에 남는 일도 있어야 고르게 섞여서 i 가 아니라 i + 1 을 곱해요. sort(() => Math.random() - 0.5) 는 고르지 않아요. 같은 둘을 견줘도 그때그때 답이 달라 줄 세우는 규칙이 깨지고, 값마다 더 자주 가는 자리가 생겨요. 얼마나 치우치는지는 브라우저마다 달라요. 예시의 마지막 두 줄에서 견줘 봐요.',
    tips: ['카드 뒤집기처럼 섞은 차례를 계속 써야 하면 한 번만 섞어 변수에 담아요. 그릴 때마다 섞으면 자리가 자꾸 바뀌어요.', '원본이 섞여도 되면 사본을 만드는 첫 줄을 빼고 list 를 바로 섞어요.', '추첨처럼 공정해야 하는 일에는 Math.random() 대신 crypto.getRandomValues() 를 써요.'],
    code: `function shuffle(list = []) {
  const mixed = [...list];
  for (let i = mixed.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [mixed[i], mixed[j]] = [mixed[j], mixed[i]];
  }
  return mixed;
}

const cities = ['서울', '부산', '제주', '강릉'];
console.log(shuffle(cities));

// 9000번 섞어서, 맨 앞의 서울이 어느 자리로 갔는지 %로 세요
function rates(mix) {
  const hits = [0, 0, 0];
  for (let i = 0; i < 9000; i++) {
    hits[mix(['서울', '부산', '제주']).indexOf('서울')] += 1;
  }
  return hits.map((n) => Math.round(n / 90));
}
const bySort = (list) => list.toSorted(() => Math.random() - 0.5);
console.log('피셔 예이츠:', rates(shuffle));
console.log('sort 로 섞기:', rates(bySort));`,
    see: ['math-random', 'destructuring-array', 'array-sort', 'make-random-pick', 'get-random-values', 'make-memory-cards', 'make-ladder'],
    kw: '셔플 shuffle 배열 섞기 랜덤 정렬 카드 섞기 피셔예이츠 Fisher-Yates',
  },
  {
    id: 'make-random-pick', name: '하나 뽑기', ko: '오늘 갈 곳 고르기', cat: 'snip', lv: 2, kind: 'make',
    easy: '여러 개 가운데 하나를 무작위로 골라요. 오늘 갈 곳이나 오늘의 한마디처럼, 고르기 어려운 것을 대신 뽑아 줘요.',
    pro: 'Math.random() 은 0 이상 1 미만이에요. 배열의 길이를 곱해 내리면 있는 자리 번호만 나와요. 빈 배열이면 undefined 예요. 여러 개를 겹치지 않게 뽑을 때는 뽑은 것을 splice() 로 빼내면서 뽑아요. pickOne() 을 여러 번 부르면 같은 것이 또 나올 수 있어요. 거의 다 뽑을 거라면 통째로 섞은 뒤 앞에서부터 잘라 쓰는 쪽이 간단해요.',
    tips: ['방금 나온 것이 또 나오면 고장 난 것처럼 보여요. filter() 로 그것만 빼고 뽑아요.', '하루 동안 같은 것을 보여 주려면 날짜로 골라요. 날마다 1 씩 느는 번호를 길이로 나눈 나머지가 자리 번호예요.'],
    code: `function pickOne(list = []) {
  return list[Math.floor(Math.random() * list.length)];
}

function pickSome(list = [], count = 1) {
  const rest = [...list];
  const picked = [];
  while (picked.length < count && rest.length > 0) {
    const at = Math.floor(Math.random() * rest.length);
    picked.push(...rest.splice(at, 1));
  }
  return picked;
}

const places = ['바다', '숲길', '시장', '박물관'];
console.log(pickOne(places));
console.log(pickSome(places, 2));

const yesterday = '바다';
console.log(pickOne(places.filter((place) => place !== yesterday)));
console.log(pickOne([]));`,
    see: ['math-random', 'array-index', 'array-splice', 'make-shuffle', 'make-random-int', 'make-roulette'],
    kw: '랜덤 뽑기 무작위 선택 추첨 제비뽑기 random pick 아무거나 오늘의 추천',
  },
  {
    id: 'make-sum', name: '더하기와 평균', ko: '여행 경비 합계', cat: 'snip', lv: 2, kind: 'make',
    easy: '숫자 배열을 모두 더하고, 개수로 나눠 평균을 내요. 여행 경비를 합치거나 일주일 기온의 평균을 볼 때 써요.',
    pro: 'reduce() 에 초깃값 0 을 주면 빈 배열도 0 이 나와요. 빈 배열의 평균은 0 을 0 으로 나눈 NaN 이에요. 그래서 값이 없다는 뜻으로 null 을 돌려줘요. 0 을 돌려주면 평균이 정말 0 인 것처럼 보여요. 소수를 많이 더하면 아주 작은 오차가 쌓여요. 그럴 때 쓰는 Math.sumPrecise() 는 2026년 봄부터 세 브라우저가 모두 지원해요. 튀는 값 하나에 평균이 크게 흔들리면 가운데 값(중앙값)이 더 알맞아요.',
    tips: ["입력 칸에서 온 값은 글자라서 더하지 않고 이어 붙어요. '05200018000' 처럼 나오면 Number() 를 빠뜨린 거예요.", 'undefined 가 하나라도 섞이면 합이 NaN 이에요. n ?? 0 으로 채우거나 먼저 걸러요.'],
    code: `function sum(list = []) {
  return list.reduce((total, n) => total + n, 0);
}

function average(list = []) {
  return list.length ? sum(list) / list.length : null;
}

const costs = [52000, 18000, 35000];
console.log(sum(costs));
console.log(average(costs), average([]));
console.log('넷이 나누면:', sum(costs) / 4);

const trips = [
  { city: '제주', cost: 240000 },
  { city: '부산', cost: 95000 },
];
console.log(sum(trips.map((trip) => trip.cost)));`,
    see: ['array-reduce', 'math-sum-precise', 'number-convert', 'floating-point', 'array-map', 'make-percent'],
    kw: '평균 합계 총합 평균구하기 sum average 모두 더하기 NaN 나와요 정산 n분의 1',
  },
  {
    id: 'make-partition', name: '둘로 가르기', ko: '챙긴 것과 남은 것', cat: 'snip', lv: 2, kind: 'make',
    easy: '조건에 맞는 것과 안 맞는 것을 한 번에 두 배열로 나눠요. 챙긴 짐과 아직 안 챙긴 짐처럼, 양쪽을 모두 써야 할 때 편해요.',
    pro: 'filter() 를 두 번 부르면 같은 조건을 두 번 적게 돼요. 나중에 한쪽만 고치면 어느 쪽에도 없는 것이 생겨요. 이 함수는 한 번만 훑고, 모든 값을 둘 가운데 한쪽에 꼭 담아요. 차례는 원래 배열 그대로예요. Object.groupBy() 로도 되지만 묶음 이름이 true 와 false 가 되고, 한쪽이 비면 그 배열이 아예 없어요. 여기서는 비어도 빈 배열이 와요.',
    tips: ['맞는 것이 앞, 안 맞는 것이 뒤예요. 받을 때 packed, left 처럼 뜻이 보이는 이름을 붙여요.', '셋 이상으로 나눌 때는 둘로 가르기를 되풀이하지 말고 Object.groupBy() 로 묶어요.'],
    code: `function partition(list = [], test = Boolean) {
  const yes = [];
  const no = [];
  for (const item of list) {
    if (test(item)) yes.push(item);
    else no.push(item);
  }
  return [yes, no];
}

const temps = [18, -3, 21, 5, -1];
console.log(partition(temps, (t) => t > 0));

const items = [
  { name: '우산', packed: true },
  { name: '충전기', packed: false },
  { name: '지도', packed: true },
];
const [packed, left] = partition(items, (item) => item.packed);
console.log('챙겼어요:', packed.map((item) => item.name));
console.log('남았어요:', left.map((item) => item.name));`,
    see: ['array-filter', 'object-group-by', 'destructuring-array', 'make-group', 'op-ternary'],
    kw: '두 개로 나누기 partition 조건으로 나누기 참 거짓 분리 완료 미완료',
  },
  {
    id: 'make-sort-by', name: '이름순 · 값순 줄 세우기', ko: '무엇으로 줄 세울지', cat: 'snip', lv: 2, kind: 'make', since: 2023,
    easy: '객체가 든 배열을 이름순이나 값순으로 줄 세워요. 무엇으로 줄 세울지 알려 주는 함수만 넘기면 돼요.',
    pro: "toSorted() 는 원본을 두고 새 배열을 줘요. 숫자는 빼서 견주고, 글자는 Intl.Collator 로 견줘요. localeCompare() 와 같은 규칙인데, 하나 만들어 두고 쓰니 목록이 길 때 더 빨라요. numeric: true 를 주면 '코스 10' 이 '코스 9' 뒤로 가요. 한국어 차례는 숫자, 한글, 영어 순이에요. 견주는 함수 없이 toSorted() 만 부르면 글자 번호로 견줘요. 그러면 영어가 한글보다 앞에 오고, 10 이 9 보다 앞에 와요.",
    tips: ['빈 값이 섞이면 줄이 엉켜요. trip.cost ?? Infinity 처럼 없는 것이 갈 자리를 정해 줘요.', '큰 것부터 놓으려면 x 와 y 를 바꿔요. toReversed() 로 뒤집으면 값이 같은 것끼리의 차례도 뒤집혀요.', "날짜는 '2026-12-24' 꼴의 글자면 그대로 견줘도 돼요. Date 객체는 요일 이름순이 돼 버리니 getTime() 으로 바꿔서 돌려줘요."],
    code: `const korean = new Intl.Collator('ko', { numeric: true });

function sortBy(list = [], valueOf = (item) => item) {
  return list.toSorted((a, b) => {
    const x = valueOf(a);
    const y = valueOf(b);
    return typeof x === 'number' ? x - y : korean.compare(x, y);
  });
}

const cities = ['제주', '서울', '강릉', '부산'];
console.log(sortBy(cities));

const trips = [
  { city: '강릉', cost: 240000 },
  { city: '제주', cost: 90000 },
  { city: '부산', cost: 130000 },
];
const cheap = sortBy(trips, (trip) => trip.cost);
console.log(cheap.map((trip) => trip.city));
console.log(sortBy(['코스 10', '코스 9', '코스 1']));`,
    see: ['array-to-sorted', 'intl-collator', 'string-locale-compare', 'make-sort-multiple', 'make-sort-table', 'vs-sort-to-sorted'],
    kw: '정렬 가나다순 낮은 가격순 sortBy 객체 배열 정렬 오름차순 내림차순 한글 정렬',
  },
  {
    id: 'make-sort-multiple', name: '여러 조건으로 줄 세우기', ko: '지역 먼저, 값 다음', cat: 'snip', lv: 2, kind: 'make', since: 2023,
    easy: '먼저 지역으로 줄 세우고, 지역이 같은 것끼리는 싼 것부터 놓아요. 앞의 조건이 같을 때만 다음 조건으로 넘어가요.',
    pro: '견주는 함수는 둘이 같으면 0 을 돌려줘요. 0 은 거짓으로 쳐서, || 로 이으면 같을 때만 다음 함수로 넘어가요. 조건을 늘리려면 견주는 함수를 뒤에 하나 더 넣어요. 줄 세우기는 값이 같은 것끼리의 차례를 지켜요(안정 정렬). 그래서 덜 중요한 조건부터 여러 번 줄 세워도 결과가 같지만, 한 번에 견주는 쪽이 읽기 쉬워요.',
    tips: ['|| 대신 ?? 로 이으면 안 돼요. 0 은 빈 값이 아니라서 첫 조건에서 멈춰요.', '큰 것부터 놓을 조건만 b.price - a.price 처럼 b 를 앞에 적어요.', '맑음, 흐림, 비처럼 가나다순이 아닌 차례는 배열에 적어 두고, indexOf() 로 얻은 번호를 견줘요.'],
    code: `function sortByAll(list = [], ...compares) {
  return list.toSorted((a, b) =>
    compares.reduce((order, compare) => order || compare(a, b), 0)
  );
}

const byArea = (a, b) => a.area.localeCompare(b.area, 'ko');
const byPrice = (a, b) => a.price - b.price;

const rooms = [
  { area: '제주', price: 90000 },
  { area: '부산', price: 95000 },
  { area: '강릉', price: 70000 },
  { area: '제주', price: 60000 },
  { area: '부산', price: 80000 },
  { area: '강릉', price: 45000 },
];
const show = (room) => \`\${room.area} \${room.price}\`;
console.log(sortByAll(rooms, byArea, byPrice).map(show));

// 둘뿐이면 || 로 바로 이어요. b 와 a 를 바꾸면 비싼 것부터예요
const sorted = rooms.toSorted((a, b) => byArea(a, b) || byPrice(b, a));
for (const room of sorted) {
  console.log(show(room));
}`,
    see: ['array-to-sorted', 'op-logical', 'make-sort-by', 'string-locale-compare', 'op-rest', 'vs-nullish-or'],
    kw: '다중 정렬 정렬 조건 여러 개 2차 정렬 동점 처리 같은 값이면',
  },
  {
    id: 'make-range', name: '숫자 줄 만들기', ko: '시작부터 끝까지', cat: 'snip', lv: 2, kind: 'make',
    easy: '시작과 끝을 주면 그 사이의 숫자를 차례로 담은 배열을 만들어요. 달력의 날짜나 쪽 번호처럼 이어지는 숫자가 있어야 할 때 써요.',
    pro: 'JS 에는 파이썬의 range() 같은 함수가 없어서, 길이를 셈한 뒤 Array.from() 으로 채워요. 파이썬과 달리 끝 숫자도 들어가게 1 을 더했어요. 셋째 값은 몇씩 건너뛸지이고, 음수면 거꾸로 내려가요. 앞의 값에 step 을 거듭 더하지 않고 start + i * step 으로 구해서, 소수로 건너뛰어도 오차가 쌓이지 않아요. 끝이 시작보다 작은데 step 이 양수면 빈 배열이 나와요.',
    tips: ['0.1 씩 세면 끝이 빠질 때가 있어요. range(0, 0.3, 0.1) 은 0.2 에서 끝나요. 정수로 만든 뒤 10 으로 나눠요.', '한 번 훑기만 할 거라면 배열을 만들지 말고 for 문을 써요.', '0 부터 세는 자리 번호만 필요하면 [...Array(5).keys()] 로도 돼요.'],
    code: `function range(start, end, step = 1) {
  const length = Math.floor((end - start) / step) + 1;
  return Array.from({ length }, (_, i) => start + i * step);
}

console.log(range(24, 28));
console.log(range(0, 100, 25));
console.log(range(3, 1, -1), range(3, 1));

const days = range(1, 4).map((n) => \`\${n}일차\`);
console.log(days);`,
    see: ['array-from', 'for', 'array-keys', 'make-chunk', 'floating-point', 'generator'],
    kw: 'range 범위 1부터 10까지 연속된 숫자 배열 숫자 채우기 파이썬 레인지',
  },
  {
    id: 'make-remove-item', name: '배열에서 하나 빼기', ko: '원본은 두고 빼기', cat: 'snip', lv: 2, kind: 'make',
    easy: '목록에서 고른 것을 빼요. 뺄 것이 아닌 것만 골라 새 배열을 만드는 셈이라, 원래 배열은 그대로 남아요.',
    pro: 'filter() 는 같은 값을 모두 빼요. 겹친 것 가운데 하나만 빼려면 indexOf() 로 자리를 찾아 toSpliced() 로 그 칸만 빼요. toSpliced() 는 2023년부터 쓸 수 있고, splice() 와 달리 원본을 두고 새 배열을 줘요. 객체가 든 목록은 id 로 견줘요. 내용이 같아도 따로 만든 객체는 다른 값이라 includes() 가 찾지 못해요.',
    tips: ['splice(list.indexOf(item), 1) 은 없는 값이면 맨 끝의 것을 지워요. 못 찾으면 -1 이고, -1 은 맨 뒤를 가리켜요.', 'delete list[1] 은 빼는 것이 아니라 빈 칸을 남겨요. 길이도 그대로예요.', '뺄 것이 많으면 Set 에 담고 !gone.has(item) 으로 걸러요. 하나하나 includes() 로 찾는 것보다 빨라요.'],
    code: `function without(list = [], ...items) {
  return list.filter((one) => !items.includes(one));
}

const bag = ['우산', '지도', '모자', '지도'];
console.log(without(bag, '지도'));
console.log(without(bag, '지도', '모자'), bag.length);

// 겹친 것 가운데 앞의 하나만 빼요
const at = bag.indexOf('지도');
console.log(at < 0 ? bag : bag.toSpliced(at, 1));

const trips = [
  { id: 1, city: '제주' },
  { id: 2, city: '부산' },
];
console.log(trips.filter((trip) => trip.id !== 2));`,
    see: ['array-filter', 'array-to-spliced', 'array-splice', 'array-index-of', 'idea-immutability', 'make-undo'],
    kw: '배열 삭제 제거 특정 값 빼기 remove 원소 삭제 하나만 지우기 splice -1',
  },
  {
    id: 'make-key-by', name: '이름표로 바로 찾는 표', ko: '번호로 바로 꺼내기', cat: 'snip', lv: 2, kind: 'make',
    easy: '목록을 한 번 훑어, 번호를 넣으면 바로 그 객체가 나오는 표를 만들어요. 찾을 때마다 목록을 처음부터 뒤지지 않아도 돼요.',
    pro: "표는 Map 으로 만들어요. find() 는 맞는 것이 나올 때까지 차례로 봐서, 목록이 길고 여러 번 찾을수록 느려요. 천 개씩 든 두 목록을 이을 때 find() 는 많으면 백만 번을 견주고, 표를 만들면 이천 번쯤이면 돼요. 같은 번호가 또 나오면 뒤의 것만 남아요. 모두 남기려면 Map.groupBy() 를 써요. Map 은 열쇠의 종류까지 봐서 숫자 7 과 글자 '7' 은 다른 열쇠예요.",
    tips: ['주소나 data-* 속성에서 온 번호는 글자예요. Number(id) 로 맞춘 뒤 찾아요.', '없는 번호를 찾으면 undefined 예요. ?. 와 ?? 로 없을 때 보일 말을 정해 둬요.', '목록에 넣거나 빼도 표는 저절로 바뀌지 않아요. 같이 고치거나 다시 만들어요.'],
    code: `function keyBy(list = [], key = 'id') {
  return new Map(list.map((item) => [item[key], item]));
}

const cities = [
  { id: 7, name: '제주' },
  { id: 9, name: '부산' },
];
const byId = keyBy(cities);
console.log(byId.get(9));
console.log(byId);

const bookings = [
  { cityId: 9, nights: 2 },
  { cityId: 7, nights: 1 },
  { cityId: 3, nights: 1 },
];
for (const { cityId, nights } of bookings) {
  console.log(byId.get(cityId)?.name ?? '모르는 곳', \`\${nights}박\`);
}`,
    see: ['map', 'array-find', 'make-group', 'idea-lookup-table', 'idea-big-o', 'op-optional-chaining'],
    kw: 'keyBy 인덱스 id로 찾기 조인 두 배열 합치기 find 느려요 사전 매핑',
  },
  {
    id: 'make-paginate', name: '쪽 나누기', ko: '몇 쪽인지 셈하기', cat: 'snip', lv: 2, kind: 'make',
    easy: '긴 목록을 한 쪽에 몇 개씩 나누고, 몇 쪽까지 있는지와 지금 쪽에 보일 것을 골라 줘요. 게시판이나 검색 결과에 써요.',
    pro: '전체 쪽 수는 개수를 쪽 크기로 나눠 올려요. 일곱 개를 세 개씩이면 2.33 이라 3쪽이에요. 시작 자리는 앞에 지나간 쪽에 든 개수예요. 그래서 쪽 번호에서 1 을 빼고 크기를 곱해요. 주소에서 온 쪽 번호는 글자이거나 엉뚱한 값일 수 있어요. 그래서 정수로 바꾸고, 1 과 마지막 쪽 사이로 맞춰요. 목록이 비어도 0쪽이 아니라 1쪽으로 쳐요.',
    tips: ['서버에서 한 쪽씩 받을 때는 전체 개수도 같이 받아요. 개수를 모르면 몇 쪽까지인지 셈할 수 없어요.', '마지막 쪽에 하나 남은 것을 지우면 빈 쪽이 보이기 쉬워요. 지운 뒤 다시 셈하면 바로 앞의 쪽으로 돌아와요.', "지금 쪽은 주소에 '?page=2' 처럼 남겨요. 새로 고치거나 링크를 보내도 같은 쪽이 열려요."],
    code: `function paginate(list = [], page = 1, size = 10) {
  const pages = Math.max(1, Math.ceil(list.length / size));
  const now = Math.min(Math.max(Math.trunc(page) || 1, 1), pages);
  const start = (now - 1) * size;
  return { now, pages, items: list.slice(start, start + size) };
}

const photos = [1, 2, 3, 4, 5, 6, 7];
console.log(paginate(photos, 2, 3));
console.log(paginate(photos, 99, 3));
console.log(paginate(photos, '둘', 3).now, paginate([]));`,
    see: ['array-slice', 'math-ceil', 'make-clamp', 'url-search-params', 'html:make-pagination', 'make-load-more', 'make-table-pages'],
    kw: '페이지네이션 페이징 pagination 게시판 페이지 번호 몇 페이지 나눠 보기',
  },
  {
    id: 'make-shorten', name: '긴 글 줄이기', ko: '이모지도 안 깨지게', cat: 'snip', lv: 2, kind: 'make', since: 2024,
    easy: '긴 글을 정한 글자 수까지만 남기고 끝에 … 를 붙여요. 알림이나 목록처럼 자리가 좁은 곳에 넣을 글을 만들 때 써요.',
    pro: 'slice() 로 자르면 이모지 한가운데가 끊겨 깨진 글자가 나올 수 있어요. 이모지 하나가 문자열의 칸을 둘 이상 차지해서예요. [...text] 로 펼쳐도 여러 개를 이어 만든 가족 이모지나 국기는 나뉘어요. Intl.Segmenter 는 눈에 보이는 글자대로 나눠 줘요. 끝의 … 도 한 글자로 쳐서 max 글자를 넘지 않아요. 짧은 글은 그대로 돌려줘요.',
    tips: ['화면에서만 줄일 거라면 CSS 의 text-overflow 나 line-clamp 가 나아요. 글이 잘리지 않고 다 남아 있어요.', '점을 세 번 찍지 말고 … 한 글자를 써요. 자리를 덜 차지하고 글자 수도 하나예요.', '줄인 글 옆에는 전체를 볼 수 있는 링크나 단추를 둬요.'],
    code: `const letters = new Intl.Segmenter('ko');

function shorten(text = '', max = 20) {
  const list = Array.from(letters.segment(text), (part) => part.segment);
  if (list.length <= max) return text;
  return \`\${list.slice(0, max - 1).join('').trimEnd()}…\`;
}

const memo = '제주 여행 첫째 날은 비가 와요.';
console.log(shorten(memo, 8));
console.log(shorten('제주', 8));

const family = '우리 가족 👨‍👩‍👧 여행';
console.log('slice():', family.slice(0, 7));
console.log('shorten():', shorten(family, 8));`,
    see: ['intl-segmenter', 'string-slice', 'string-iterate', 'css:text-overflow', 'css:line-clamp', 'make-char-counter'],
    kw: '말줄임 말줄임표 글자 수 제한 자르기 ellipsis 이모지 깨짐 미리보기 글',
  },
  {
    id: 'make-mask', name: '개인정보 가리기', ko: '가운데에 별표', cat: 'snip', lv: 2, kind: 'make',
    easy: '전화번호와 이름의 가운데를 별표로 가려요. 주문 확인이나 당첨자 발표처럼, 본인만 알아보면 되는 곳에 써요.',
    pro: '전화번호는 끝 네 자리를 남기고, 그 앞의 숫자를 네 개까지 가려요. 정규식의 (?=…) 는 뒤에 무엇이 오는지 보기만 해요. 그래서 숫자를 하나씩 별표로 바꿀 수 있고, 줄표나 빈칸이 있어도 없어도 돼요. 이름은 첫 글자와 끝 글자만 남기고, 두 글자면 뒤를 가려요. 별표로 바꾼 글은 되돌릴 수 없으니 원래 값은 따로 둬요.',
    tips: ['브라우저에서 가리면 개발자 도구에 원래 값이 다 보여요. 서버에서 가린 뒤 보내야 해요.', '이름과 전화번호 끝자리를 함께 보이면 누구인지 알아볼 수 있어요. 꼭 있어야 하는 것만 보여 줘요.'],
    code: `function maskPhone(phone = '') {
  return phone.replace(/\\d(?=\\d{0,3}\\D*\\d{4}\\D*$)/g, '*');
}

function maskName(name = '') {
  const letters = [...name];
  const last = Math.max(letters.length - 1, 2);
  const hide = (letter, i) => (i > 0 && i < last ? '*' : letter);
  return letters.map(hide).join('');
}

console.log(maskPhone('010-1234-5678'));
console.log(maskPhone('02-123-4567'), maskPhone('01012345678'));
console.log(maskName('가람'), maskName('문여름'), maskName('남궁하늘'));`,
    see: ['regex-lookaround', 'string-replace', 'make-phone-format', 'string-iterate', 'idea-devtools', 'find-id-number'],
    kw: '마스킹 masking 별표 처리 전화번호 가리기 이름 가운데 개인정보',
  },
  {
    id: 'make-won', name: '돈 단위 붙이기', ko: '1만 2천 원으로 읽기', cat: 'snip', lv: 2, kind: 'make',
    easy: "숫자를 '12,000원' 이나 '1만 2천 원' 처럼 돈으로 읽기 좋게 바꿔요. 쉼표는 세 자리마다, 만과 억은 네 자리마다 끊어요.",
    pro: "쉼표는 toLocaleString('ko-KR') 이 넣어 줘요. 만, 억, 조는 10000 으로 나눈 나머지를 뒤에서부터 하나씩 떼어 붙이고, 비어 있는 자리는 건너뛰어요. Intl 의 notation: 'compact' 는 12345 를 '1.2만' 으로 줄여요. 정확한 금액을 적는 곳에는 맞지 않아요. 맞춤법에서 원은 앞말과 띄어쓰되, 숫자 바로 뒤에는 붙여 써도 돼요. 그래서 '2천 원' 과 '5,500원' 이 돼요.",
    tips: ['셈은 숫자로 끝까지 하고, 화면에 보일 때만 바꿔요. 쉼표가 든 글자는 Number() 로 바꾸면 NaN 이에요.', "돈을 내는 화면에는 '12,000원' 처럼 끝자리까지 적어요. '1만 2천 원' 은 대강 훑어보는 곳에 어울려요.", "좁은 표에서는 단위를 줄마다 적지 말고 제목에 한 번만 적어요. '단위: 만 원' 처럼요."],
    code: `const comma = (n) => n.toLocaleString('ko-KR');
const won = (amount = 0) => \`\${comma(amount)}원\`;

function readWon(amount = 0) {
  const parts = [];
  let rest = Math.round(Math.abs(amount));
  if (!Number.isFinite(rest)) return '';
  for (const unit of ['', '만', '억', '조']) {
    const n = rest % 10000;
    const text = n % 1000 ? comma(n) : \`\${n / 1000}천\`;
    if (n) parts.unshift(text + unit);
    rest = Math.floor(rest / 10000);
  }
  const read = \`\${amount < 0 ? '-' : ''}\${parts.join(' ') || '0'}\`;
  return /\\d$/.test(read) ? \`\${read}원\` : \`\${read} 원\`;
}

console.log(readWon(12000));
console.log(won(12000));
for (const amount of [35500, 1250000000, -3000, 0]) {
  console.log(won(amount), readWon(amount));
}`,
    see: ['to-locale-string', 'intl-number-format', 'op-arithmetic', 'make-percent', 'make-converter'],
    kw: '원화 금액 표시 천 단위 콤마 만 단위 억 단위 가격 표시 한글로 읽기',
  },
  {
    id: 'make-template', name: '빈칸 채우는 글 틀', ko: '{{이름}} 바꾸기', cat: 'snip', lv: 2, kind: 'make',
    easy: "'{{이름}} 님, 안녕하세요' 같은 틀을 하나 두고, 빈칸만 사람마다 바꿔 채워요. 안내 문자나 초대장처럼 같은 글을 여러 번 쓸 때 편해요.",
    pro: 'replace() 에 함수를 넘기면 찾은 빈칸마다 한 번씩 불려요. 함수는 찾은 글자 전체와 괄호로 묶은 이름을 차례로 받아요. 자료에 없는 이름이면 빈칸을 그대로 남겨서, 빠뜨린 것이 눈에 보여요. Object.hasOwn() 으로 봐서 toString 처럼 물려받은 이름으로는 채워지지 않아요. 코드 안에서 바로 쓸 글이면 템플릿 리터럴이 더 간단해요.',
    tips: ['결과를 innerHTML 에 넣을 거라면 값마다 태그를 글자로 바꿔요. textContent 에 넣으면 그럴 일이 없어요.', '이름에 따라 조사가 어색해질 수 있어요. 조사까지 틀에 적지 말고, 받침을 보고 고른 말을 채워요.', '번역할 글에도 좋아요. 말의 차례가 다른 언어에서도 빈칸의 자리만 옮기면 돼요.'],
    code: `function fill(text = '', data = {}) {
  return text.replace(/\\{\\{\\s*(.+?)\\s*\\}\\}/g, (blank, name) =>
    Object.hasOwn(data, name) ? data[name] : blank
  );
}

const letter = '{{이름}} 님, 내일은 {{날씨}}';
const today = { 이름: '가람', 날씨: '맑음' };
console.log(fill(letter, today));
console.log(fill(letter, { 이름: '나래' }));`,
    see: ['regex-replace-fn', 'template-literal', 'object-has-own', 'make-escape-html', 'make-josa', 'regex-groups'],
    kw: '템플릿 치환 변수 바꾸기 메일 문자 틀 머스태시 mustache 중괄호 두 개',
  },
  {
    id: 'make-escape-html', name: '태그를 글자로 바꾸기', ko: '< 와 > 를 안전하게', cat: 'snip', lv: 2, kind: 'make',
    easy: '사용자가 적은 글에 든 < 와 > 를 &lt; 와 &gt; 로 바꿔요. 그러면 태그로 읽히지 않고, 적은 그대로 글자로 보여요.',
    pro: '&, <, > 와 따옴표 두 가지를 바꿔요. 따옴표까지 바꿔야 title="…" 같은 속성에 넣어도 속성이 중간에 끊기지 않아요. 한 번만 훑으며 바꿔서, 먼저 바꾼 &lt; 의 & 가 또 바뀌는 일도 없어요. 요소의 글과 따옴표로 감싼 속성 값까지는 안전해요. href 의 \'javascript:\' 주소나 onclick, style, script 안에 넣는 값은 막아 주지 못해요.',
    tips: ['화면에 글을 넣을 때는 textContent 가 먼저예요. HTML 을 문자열로 만들어야 할 때만 이 함수를 써요.', '저장할 때 말고 HTML 에 넣기 바로 앞에서 바꿔요. 미리 바꿔 두면 앱이나 메일에 &lt; 가 그대로 보여요.', '굵은 글씨나 링크는 살려야 한다면 이 함수로는 안 돼요. 허락한 태그만 남기는 새니타이저를 써요.'],
    code: `const CODES = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};

function escapeHtml(text) {
  return String(text ?? '').replace(/[&<>"']/g, (letter) => CODES[letter]);
}

const memo = '<b>비</b>';
console.log(escapeHtml(memo));

// 따옴표를 그대로 두면 onclick 이라는 속성이 끼어들어요
const name = '바다" onclick="alert(1)';
console.log(\`<button title="\${name}">보기</button>\`);
console.log(\`<button title="\${escapeHtml(name)}">보기</button>\`);
console.log([escapeHtml('비 & 바람'), escapeHtml(18), escapeHtml(null)]);`,
    see: ['text-content', 'inner-html', 'idea-xss', 'html:char-lt-gt', 'html:char-amp', 'sanitizer'],
    kw: '이스케이프 escape XSS 방지 꺾쇠 특수문자 치환 태그 안 먹게 보안',
  },
  {
    id: 'make-random-id', name: '겹치지 않는 이름', ko: '새 이름표 만들기', cat: 'snip', lv: 2, kind: 'make',
    easy: '목록에 새로 넣은 것마다 서로 다른 이름표를 붙여요. 한 화면에서만 쓰면 1 씩 세는 번호로, 저장하거나 남과 나누면 긴 무작위 이름으로 만들어요.',
    pro: 'crypto.randomUUID() 는 36자이고, 겹칠 걱정은 없다고 봐도 돼요. https 나 localhost 에서만 쓸 수 있어요. 짧은 이름은 글자 32개에서 하나씩 뽑아요. 바이트는 0 부터 255 까지라 32 로 나눈 나머지가 고르게 나와요. 여덟 글자면 1조 가지가 넘지만, 백만 개를 만들면 어딘가 겹칠 확률이 셋에 하나쯤이에요. 저장할 때 이미 있는 이름인지 꼭 봐요.',
    tips: ['Math.random().toString(36) 은 길이가 들쭉날쭉하고, 다음에 나올 값을 짐작할 수 있어요. 이름표로는 쓰지 않아요.', '배열의 자리 번호를 이름표로 쓰지 않아요. 앞의 것을 하나 지우면 번호가 모두 밀려요.', "요소의 id 로 쓸 때는 'trip-1' 처럼 글자로 시작해요. 숫자로 시작하면 #1 로 고를 수 없어요."],
    code: `let count = 0;

function nextId(name = 'id') {
  count += 1;
  return \`\${name}-\${count}\`;
}

// 1, 0 과 헷갈리는 i, l, o 그리고 u 를 뺀 글자 32개예요
const LETTERS = '0123456789abcdefghjkmnpqrstvwxyz';

function shortId(length = 8) {
  const bytes = crypto.getRandomValues(new Uint8Array(length));
  return Array.from(bytes, (byte) => LETTERS[byte % 32]).join('');
}

console.log([nextId('trip'), nextId('trip')]);
console.log(shortId(), shortId());
console.log(crypto.randomUUID?.() ?? shortId(26));`,
    see: ['crypto-random-uuid', 'get-random-values', 'closure', 'math-random', 'html:attr-id'],
    kw: '고유 아이디 유니크 id 생성 uuid nanoid 랜덤 문자열 짧은 주소 키 만들기',
  },
  {
    id: 'make-camel-kebab', name: '이름 모양 바꾸기', ko: '낙타 꼴과 꼬치 꼴', cat: 'snip', lv: 2, kind: 'make',
    easy: 'JS 의 fontSize 를 CSS 의 font-size 로, 거꾸로도 바꿔요. 낙타 등처럼 대문자가 솟은 꼴이 camelCase, 줄표로 꿴 꼴이 kebab-case 예요.',
    pro: '먼저 이름을 낱말로 쪼개고, 원하는 꼴로 다시 이어요. 그래서 TripPlan, trip_plan, trip plan 이 모두 같은 결과가 돼요. XMLFile 처럼 대문자가 이어지면 XML 과 File 로 나눠요. 영어와 숫자만 낱말로 쳐서, 한글이나 기호는 사라져요. data-trip-id 속성은 브라우저가 dataset.tripId 로 알아서 바꿔 주니 이 함수가 없어도 돼요.',
    tips: ['--main-color 같은 사용자 속성에는 쓰지 않아요. 앞의 줄표 둘이 사라져요.', '서버가 trip_id 로 보내는 자료는 받는 곳 한 군데에서 바꿔요. 쓰는 곳마다 바꾸면 빠뜨리기 쉬워요.', 'el.style.setProperty() 는 font-size 같은 CSS 이름을 그대로 받아요. 꾸밈을 바꿀 때는 이 함수 없이 돼요.'],
    code: `function words(name = '') {
  return name.match(/[A-Z]?[a-z0-9]+|[A-Z0-9]+(?![a-z])/g) ?? [];
}

function toKebab(name) {
  return words(name).join('-').toLowerCase();
}

function toCamel(name) {
  return toKebab(name).replace(/-(.)/g, (_, letter) => letter.toUpperCase());
}

console.log(toKebab('fontSize'));
console.log(toCamel('background-color'));
console.log(toKebab('TripPlan'), toCamel('trip_plan'), toKebab('XMLFile'));

const data = { trip_id: 7, start_date: '2026-12-24' };
const pairs = Object.entries(data).map(([key, value]) => [toCamel(key), value]);
console.log(Object.fromEntries(pairs));`,
    see: ['regex-replace-fn', 'string-to-upper-case', 'naming', 'dataset', 'style', 'string-match'],
    kw: '카멜케이스 케밥케이스 스네이크 camelCase kebab-case snake_case 변환 표기법',
  },
  {
    id: 'make-josa', name: '을 · 를 골라 붙이기', ko: '받침 보고 조사 고르기', cat: 'snip', lv: 2, kind: 'make',
    easy: "낱말 끝에 받침이 있는지 셈해서 '제주를', '부산을' 처럼 맞는 조사를 붙여요. 이름이나 도시를 넣어 문장을 만들 때 '을(를)' 이라고 적지 않아도 돼요.",
    pro: "한글 글자의 번호는 '가' 부터 '힣' 까지 빈틈없이 이어져요. 받침은 없는 것까지 28가지라, '가' 에서 떨어진 거리를 28 로 나눈 나머지가 받침의 번호예요. 0 이면 받침이 없어요. '으로' 와 '로' 만 규칙이 달라서 ㄹ 받침 뒤에는 '로' 가 와요. '서울으로' 가 아니라 '서울로' 예요. '이에요/예요', '이랑/랑', '아/야' 도 같은 함수로 붙여요.",
    tips: ["받침이 있을 때 쓰는 말을 앞에 적어요. '와/과' 가 아니라 '과/와' 예요.", "숫자와 영어는 읽는 소리를 따라가서 '3을', '2를' 이에요. 이 함수는 소리를 모르니 '을(를)' 처럼 둘 다 적어요.", '맥에서 온 파일 이름은 자음과 모음이 나뉘어 있기도 해요. normalize() 로 합친 뒤 넣어요.'],
    code: `function josa(word = '', pair = '을/를') {
  const [closed, open] = pair.split('/');
  const code = word.charCodeAt(word.length - 1) - 0xac00;
  // 한글이 아니면 소리를 알 수 없어 둘 다 적어요
  if (!(code >= 0 && code < 11172)) return \`\${word}\${closed}(\${open})\`;
  const last = code % 28;
  // 받침이 ㄹ(8번)이면 '으로' 가 아니라 '로' 예요
  const isRo = last === 8 && open.startsWith('로');
  return word + (last === 0 || isRo ? open : closed);
}

const cities = ['제주', '서울', '부산'];
console.log(cities.map((c) => josa(c)));
console.log(cities.map((c) => josa(c, '으로/로')));

console.log(josa('봄', '이/가'), josa('나래', '과/와'));
console.log(josa('비', '이에요/예요'), josa('Jeju', '을/를'));`,
    see: ['string-code-point', 'make-choseong', 'make-template', 'string-normalize', 'op-arithmetic'],
    kw: '조사 처리 은는이가 을를 받침 확인 종성 으로 로 한글 조사 자동',
  },
  {
    id: 'make-choseong', name: '초성 뽑기', ko: 'ㅈㅈㄷ 로 제주도 찾기', cat: 'snip', lv: 3, kind: 'make',
    easy: "'제주도' 에서 첫소리만 뽑아 'ㅈㅈㄷ' 을 만들어요. 초성만 적어도 찾아 주는 검색이나, 주소록 옆의 ㄱ, ㄴ, ㄷ 차례를 만들 때 써요.",
    pro: "한글 11172자는 첫소리 19가지, 가운뎃소리 21가지, 끝소리 28가지(없는 것까지)를 차례대로 엮은 것이에요. 첫소리 하나에 21 × 28, 곧 588자가 딸려 있어요. 그래서 '가' 에서 떨어진 거리를 588 로 나눈 몫이 첫소리의 번호예요. 한글이 아닌 글자는 그대로 남겨요. 목록이 길면 초성을 미리 뽑아 둬요. 그러면 글자를 칠 때마다 다시 셈하지 않아도 돼요.",
    tips: ["찾는 말이 자음뿐일 때만 초성끼리 견줘요. '제주' 로 찾을 때는 원래 이름에서 찾아요.", '쌍자음은 따로예요. 까치의 초성은 ㄲ 이라서 ㄱ 으로 찾으면 안 나와요.', "자판으로 친 ㄱ 과 normalize('NFD') 로 나눈 첫소리 ㄱ 은 번호가 다른 글자예요. 그래서 표를 따로 둬요."],
    code: `const FIRST = [...'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ'];

function choseong(text = '') {
  return text.replace(/[가-힣]/g, (letter) => {
    const far = letter.charCodeAt(0) - 0xac00;
    return FIRST[Math.floor(far / 588)];
  });
}

console.log(choseong('제주도 여행'));

const cities = ['제주도', '전주', '강릉', '진주', '경주'];
const find = (word) => cities.filter((c) => choseong(c).includes(word));
console.log(find('ㅈㅈ'), find('ㄱ'));
console.log(Object.groupBy(cities, (city) => choseong(city)[0]));`,
    see: ['make-live-search', 'make-josa', 'string-code-point', 'string-normalize', 'object-group-by'],
    kw: '초성 검색 자음 검색 첫소리 초성 추출 한글 분리 ㄱㄴㄷ 색인',
  },
  {
    id: 'make-phone-format', name: '전화번호에 줄표 넣기', ko: '지역 번호까지 맞게', cat: 'snip', lv: 2, kind: 'make',
    easy: "숫자만 적은 전화번호를 '010-1234-5678' 처럼 끊어 줘요. 서울(02)과 다른 지역, 휴대폰, 1588 같은 대표 번호까지 알아서 나눠요.",
    pro: "먼저 나라 번호 +82 를 0 으로 바꾸고, 숫자가 아닌 것을 모두 지워요. 1 로 시작하는 여덟 자리는 '1588-1234' 꼴로 나눠요. 나머지는 지역 번호, 가운데 서너 자리, 끝 네 자리예요. 정규식에서 02 는 세 자리 번호보다 앞에 적어야 해요. 뒤에 두면 서울 번호가 '021-234-5678' 이 돼요. 맞는 꼴이 없으면 숫자만 돌려줘요.",
    tips: ['전화번호는 글자로 담아요. 숫자로 바꾸면 맨 앞의 0 이 사라져요.', '적는 도중에 줄표를 넣으면 커서가 끝으로 튀어요. 칸을 떠날 때 오는 change 이벤트에서 바꿔요.', '저장은 숫자만 하고, 보여 줄 때만 줄표를 넣어요. 그래야 같은 번호인지 견주기 쉬워요.'],
    code: `function formatPhone(value = '') {
  const digits = value.replace(/^\\D*\\+82\\D*0?/, '0').replace(/\\D/g, '');
  return digits
    .replace(/^(1\\d{3})(\\d{4})$/, '$1-$2')
    .replace(/^(02|050\\d|0\\d\\d)(\\d{3,4})(\\d{4})$/, '$1-$2-$3');
}

console.log(formatPhone('01012345678'));
console.log(formatPhone('021234567'), formatPhone('0212345678'));
console.log(formatPhone('0641234567'), formatPhone('15881234'));
console.log(formatPhone('+82 10-1234-5678'), formatPhone('131'));`,
    see: ['string-replace', 'regex-groups', 'html:input-tel', 'html:auto-tel', 'make-mask', 'regex-classes'],
    kw: '전화번호 하이픈 자동 하이픈 휴대폰 번호 포맷 지역번호 국번 정규식',
  },
  {
    id: 'make-highlight-word', name: '찾은 낱말 칠하기', ko: 'mark 로 감싸기', cat: 'snip', lv: 2, kind: 'make', since: 2025,
    easy: '찾는 낱말이 글에 나올 때마다 노랗게 칠해요. 글을 그 낱말에서 끊은 뒤, 낱말만 mark 태그로 감싸 다시 이어요.',
    pro: 'split() 에 괄호로 묶은 정규식을 주면 끊은 낱말도 배열에 들어와요. 그래서 자리 번호가 홀수인 칸이 찾은 낱말이에요. 대문자와 소문자를 가리지 않고 찾아도, 원래 적힌 글자가 그대로 남아요. 찾는 말에 든 . 이나 ( 는 정규식의 기호로 읽히니 RegExp.escape() 로 풀어 줘요. innerHTML 로 끼워 넣지 않아서, <b> 를 적어도 태그가 아니라 글자로 찾아요.',
    tips: ['글은 그대로 두고 색만 입히려면 CSS.highlights 를 써요. 태그가 끼어들지 않아 긴 글에서도 가벼워요.', '낭독기는 mark 를 따로 알려 주지 않을 때가 많아요. 몇 곳에서 찾았는지 글로도 적어요.', '빈 낱말로 끊으면 글자마다 나뉘어요. 칸이 비었으면 찾지 말고 원래 글을 보여 줘요.'],
    html: `<div class="memo">
  <label for="word">찾을 낱말</label>
  <input type="search" id="word" value="비" autocomplete="off">
  <p id="text">내일은 비가 와요. 우산보다 비옷이 편해요. 비는 밤에 그쳐요.</p>
  <p id="count" role="status"></p>
</div>`,
    css: `.memo {
  display: grid;
  gap: 8px;
  width: 290px;
}
.memo label { font-weight: 700; }
.memo input {
  padding: 10px 14px;
  border: 1px solid #8a90a0;
  border-radius: 10px;
  font: inherit;
  appearance: none;
}
.memo p { margin: 0; }
#text { line-height: 1.7; }
#count { color: #555b66; }
.memo mark {
  padding: 2px;
  border-radius: 4px;
  background: #ffd65a;
  color: #16205e;
}`,
    code: `const input = document.querySelector('#word');
const text = document.querySelector('#text');
const count = document.querySelector('#count');
const original = text.textContent;

function highlight(source, word) {
  if (!word) return [source];
  const found = new RegExp(\`(\${RegExp.escape(word)})\`, 'gi');
  return source.split(found).map((part, i) => {
    if (i % 2 === 0) return part;
    const mark = document.createElement('mark');
    mark.textContent = part;
    return mark;
  });
}

function render() {
  const word = input.value.trim();
  text.replaceChildren(...highlight(original, word));
  const hits = text.querySelectorAll('mark').length;
  count.textContent = word ? \`\${hits}곳에서 찾았어요.\` : '';
}

input.addEventListener('input', render);
render();`,
    see: ['html:mark', 'regex-escape', 'string-split', 'highlight-api', 'make-live-search', 'html:input-search'],
    kw: '하이라이트 검색어 강조 형광펜 mark 찾은 글자 표시 highlight 노란색',
  },
  {
    id: 'make-clamp', name: '범위 안에 두기', ko: '0 에서 100 사이로', cat: 'snip', lv: 2, kind: 'make',
    easy: '너무 작으면 가장 작은 값으로, 너무 크면 가장 큰 값으로 맞춰요. 소리 크기나 밝기처럼 정해진 범위를 벗어나면 안 되는 값에 써요.',
    pro: 'Math.max() 로 아래를 막고 Math.min() 으로 위를 막아요. CSS 의 clamp() 는 최솟값, 값, 최댓값 차례라서 넣는 차례가 달라요. 끝에서 멈추지 않고 처음으로 돌아가야 하면 나머지(%)를 써요. JS 에서는 -1 % 5 가 4 가 아니라 -1 이에요. 그래서 길이를 한 번 더한 뒤 다시 나머지를 구해요.',
    tips: ['NaN 은 막지 못하고 그대로 나와요. 글자로 된 값은 Number() 로 바꾸고 NaN 인지 먼저 봐요.', 'list.map(clamp) 처럼 함수만 넘기면 자리 번호가 min 으로 들어가요. list.map((n) => clamp(n)) 으로 적어요.', 'audio.volume 은 0 과 1 사이를 벗어난 값을 넣으면 오류가 나요. 맞춘 뒤에 넣어요.'],
    code: `function clamp(n, min = 0, max = 100) {
  return Math.min(Math.max(n, min), max);
}

const volumes = [130, 45, -20];
console.log(volumes.map((n) => clamp(n)));
console.log(clamp(1.4, 0, 1), clamp(-3, -10, 10));

// 끝을 넘으면 처음으로 돌아가요. 사진 다섯 장을 넘길 때 써요
function wrap(n, length) {
  return ((n % length) + length) % length;
}
console.log(wrap(5, 5), wrap(-1, 5), -1 % 5);`,
    see: ['math-min', 'math-max', 'css:fn-clamp', 'html:input-range', 'make-carousel', 'op-arithmetic'],
    kw: 'clamp 클램프 최소 최대 제한 넘지 않게 범위 제한 가두기',
  },
  {
    id: 'make-random-int', name: '사이의 무작위 수', ko: '양 끝도 나오게', cat: 'snip', lv: 2, kind: 'make',
    easy: '1 부터 6 까지처럼 두 수 사이의 정수 하나를 무작위로 골라요. 양 끝의 1 과 6 도 똑같은 확률로 나와요.',
    pro: '나올 수 있는 수의 개수를 Math.random() 에 곱해 내리면 0 부터 고르게 나와요. 거기에 가장 작은 수를 더해요. Math.round() 로 반올림하면 양 끝은 반 칸씩만 차지해서 절반만 나와요. 예시의 마지막 두 줄에서 견줘 봐요. 넣는 값이 소수면 그 안쪽의 정수로 맞춰요. 소수를 뽑을 때는 Math.random() 에 max - min 을 곱하고 min 을 더해요.',
    tips: ['+ 1 을 빼먹으면 max 가 절대 안 나와요. 6 이 없는 주사위가 되는 셈이에요.', '음수도 돼요. randomInt(-3, 5) 는 아홉 가지 가운데 하나예요.'],
    code: `function randomInt(min, max) {
  const low = Math.ceil(min);
  const high = Math.floor(max);
  return low + Math.floor(Math.random() * (high - low + 1));
}

console.log(randomInt(1, 6));
console.log(randomInt(-3, 5));

// 0 부터 3 까지를 8000번 뽑아 몇 번씩 나왔는지 세요
function tally(draw) {
  const hits = [0, 0, 0, 0];
  for (let i = 0; i < 8000; i++) {
    hits[draw()] += 1;
  }
  return hits;
}
console.log('내림:', tally(() => randomInt(0, 3)));
console.log('반올림:', tally(() => Math.round(Math.random() * 3)));`,
    see: ['math-random', 'math-floor', 'make-random-pick', 'make-dice', 'get-random-values', 'make-number-guess'],
    kw: '랜덤 정수 난수 범위 주사위 1부터 6 randomInt 양 끝 포함',
  },
  {
    id: 'make-percent', name: '몇 퍼센트인지', ko: '소수 한 자리까지', cat: 'snip', lv: 2, kind: 'make',
    easy: "전체에서 얼마만큼인지 '66.7%' 처럼 보여 줘요. 준비물을 얼마나 챙겼는지, 경비 가운데 밥값이 얼마나 되는지 볼 때 써요.",
    pro: "style: 'percent' 는 100 을 곱하고 % 까지 붙여 줘요. 그래서 넣는 값은 66.7 이 아니라 0.667 이에요. maximumFractionDigits 는 가장 긴 자리만 정해서, 딱 떨어지면 '50%' 로 나와요. 늘어난 만큼은 앞의 값으로 나눠요. signDisplay: 'exceptZero' 를 주면 늘었을 때 + 가 붙어요. 30% 가 40% 가 되면 10%포인트 늘었다고 해요. 33.3% 늘었다는 말과는 달라요.",
    tips: ["전체가 0 이면 'NaN%' 가 보여요. 나누기 전에 먼저 걸러요.", '앞의 값이 0 이나 음수면 몇 퍼센트 늘었는지 말할 수 없어요. 그때는 늘어난 수를 그대로 보여 줘요.', '반올림한 값을 모두 더하면 100% 가 안 될 때가 있어요. 셋이 똑같이 나누면 33.3% 씩이라 99.9% 예요.'],
    code: `function percent(part, whole, digits = 1) {
  const rate = whole ? part / whole : 0;
  return rate.toLocaleString('ko-KR', {
    style: 'percent',
    maximumFractionDigits: digits,
  });
}

console.log(percent(2, 3));
console.log(percent(1, 2), percent(2, 3, 0), percent(0, 0));

// 앞보다 얼마나 늘거나 줄었는지
function change(before, now) {
  if (!(before > 0)) return '-';
  const rate = (now - before) / before;
  return rate.toLocaleString('ko-KR', {
    style: 'percent',
    maximumFractionDigits: 1,
    signDisplay: 'exceptZero',
  });
}

console.log(change(100000, 120000), change(120000, 105000), change(0, 500));`,
    see: ['intl-number-format', 'to-locale-string', 'make-sum', 'html:progress', 'math-round', 'css:unit-percent'],
    kw: '퍼센트 백분율 비율 증감률 할인율 몇 프로 달성률',
  },
  {
    id: 'make-file-size', name: '파일 크기 읽기 좋게', ko: 'KB · MB 붙이기', cat: 'snip', lv: 2, kind: 'make',
    easy: "2400000 같은 바이트 수를 '2.4MB' 로 바꿔요. 파일을 고르거나 올릴 때 얼마나 큰지 바로 알아볼 수 있어요.",
    pro: 'file.size 와 blob.size 는 바이트 수예요. 1000 으로 나눌 수 있는 동안 나누고, 나눌 때마다 단위를 하나씩 올려요. 999.95 부터는 한 자리로 반올림하면 1000 이라서 미리 넘겨요. 안 그러면 1MB 가 1000KB 로 나와요. 맥은 1000 씩, 윈도우는 1024 씩 나눠서 같은 파일도 크기가 조금 다르게 보여요. 1024 로 나눈 단위의 정확한 이름은 KiB, MiB 예요. toFixed(1) 로 한 자리까지 적고, Number() 로 감싸 2.0 의 .0 을 떼요.',
    tips: ['올릴 수 있는 크기인지는 바꾼 글자가 아니라 file.size 로 봐요.', '인터넷 속도의 Mbps 는 메가비트예요. 8 로 나눠야 메가바이트가 돼요.', '한글 한 글자는 UTF-8 에서 3바이트예요. 글자 수와 파일 크기는 달라요.'],
    code: `function fileSize(bytes = 0) {
  const units = ['B', 'KB', 'MB', 'GB', 'TB'];
  let size = bytes;
  let at = 0;
  // 999.95 부터는 반올림하면 1000 이라서 다음 단위로 넘겨요
  while (size >= 999.95 && at < units.length - 1) {
    size /= 1000;
    at += 1;
  }
  return \`\${Number(size.toFixed(1))}\${units[at]}\`;
}

console.log(fileSize(2400000));
console.log(fileSize(0), fileSize(512), fileSize(48500), fileSize(1200000000));

const memo = new Blob(['제주 여행']);
console.log(memo.size, fileSize(memo.size));`,
    see: ['blob-file', 'html:input-file', 'make-image-preview', 'to-fixed', 'while', 'text-encoder'],
    kw: '용량 표시 바이트 변환 KB MB GB bytes 파일 용량 업로드 크기',
  },
  {
    id: 'make-dday', name: '며칠 남았는지', ko: 'D-7 과 D-DAY', cat: 'snip', lv: 2, kind: 'make',
    easy: "여행까지 며칠 남았는지 'D-7' 로 보여 줘요. 그날은 'D-DAY', 지난 뒤에는 'D+4' 가 돼요.",
    pro: "'2026-12-31' 처럼 날짜만 적은 글자는 어느 나라에서나 UTC 0시로 읽혀요. 오늘도 해, 달, 날만 꺼내 Date.UTC() 로 같은 0시에 맞춰요. 그러면 시각과 서머타임이 끼어들지 않아서, 나눈 값이 늘 정수예요. new Date() 를 그대로 빼면 지금 시각이 섞여 6.6일 같은 값이 나와요. 날짜 칸의 값도 같은 꼴이라 input.value 를 그대로 넣으면 돼요.",
    tips: ['오늘을 toISOString() 으로 꺼내면 안 돼요. UTC 날짜라서, 한국에서는 아침 9시 전까지 어제로 나와요.', '만난 날을 1일로 세는 기념일은 1 을 더해요. 만난 지 100일은 99일 뒤예요.', '켜 둔 채 자정을 넘길 수 있는 화면이면 날이 바뀔 때 다시 셈해요.'],
    code: `const DAY = 24 * 60 * 60 * 1000;

function dday(target, today = new Date()) {
  const [y, m, d] = [today.getFullYear(), today.getMonth(), today.getDate()];
  const days = (Date.parse(target) - Date.UTC(y, m, d)) / DAY;
  if (Number.isNaN(days)) return '';
  if (days === 0) return 'D-DAY';
  return days > 0 ? \`D-\${days}\` : \`D+\${-days}\`;
}

const today = new Date(2026, 11, 24, 8, 30);
console.log(dday('2026-12-31', today));
console.log(dday('2026-12-24', today), dday('2026-12-20', today));

// 시각이 섞이면 정수가 아니고, UTC 로 꺼내면 날짜가 밀려요
console.log((new Date(2026, 11, 31) - today) / DAY);
console.log(today.toISOString().slice(0, 10));`,
    see: ['date-diff', 'date-parse', 'date-utc', 'html:input-date', 'make-countdown', 'date-timezone'],
    kw: '디데이 D-day 남은 날짜 기념일 100일 하루 차이 날짜 하루 밀림',
  },
  {
    id: 'make-age', name: '나이 셈하기', ko: '생일이 지났는지 보기', cat: 'snip', lv: 2, kind: 'make',
    easy: '태어난 날과 오늘로 만 나이를 구해요. 올해에서 태어난 해를 빼고, 올해 생일이 아직 안 지났으면 한 살을 더 빼요.',
    pro: '달에 100 을 곱하고 날을 더하면 12월 24일이 1224 가 돼요. 수 하나만 견줘서 생일이 지났는지 알 수 있어요. 태어난 날은 글자를 나눠 써서 시간대 때문에 하루 밀리지 않아요. 한국은 2023년 6월 28일부터, 따로 정한 것이 없으면 법과 공문서의 나이를 만 나이로 봐요. 2월 29일에 태어난 사람은 이 셈에서 평년의 3월 1일에 한 살이 늘어요.',
    tips: ['지난 날수를 365.25 로 나누면 생일날에 한 살 모자랄 때가 있어요. 달과 날을 견줘야 맞아요.', '나이 제한처럼 중요한 확인은 서버에서 해요. 사용자의 시계는 바꿀 수 있어요.', '태어난 해만 보는 연 나이를 쓰는 곳도 있어요. 어느 나이를 묻는지 먼저 확인해요.'],
    code: `function ageOn(birth, today = new Date()) {
  if (!birth) return null;
  const [year, month, day] = birth.split('-').map(Number);
  const age = today.getFullYear() - year;
  // 12월 24일을 1224 같은 수 하나로 만들어 견줘요
  const now = (today.getMonth() + 1) * 100 + today.getDate();
  return now < month * 100 + day ? age - 1 : age;
}

const today = new Date(2026, 11, 24);
console.log(ageOn('2010-12-25', today));
console.log(ageOn('2010-12-24', today));

const friends = [
  { name: '나래', birth: '2009-03-02' },
  { name: '하늘', birth: '2012-02-29' },
  { name: '봄', birth: '' },
];
for (const { name, birth } of friends) {
  console.log(name, ageOn(birth, today) ?? '생일을 몰라요');
}`,
    see: ['date-get', 'make-dday', 'string-split', 'op-ternary', 'html:auto-bday', 'temporal-until'],
    kw: '만 나이 나이 계산 생년월일 몇 살 생일 지났는지 age 연 나이 윤년생',
  },
  {
    id: 'make-time-ago', name: '몇 분 전', ko: '지난 시간을 말로', cat: 'snip', lv: 2, kind: 'make', since: 2020,
    easy: "글을 올린 시각을 '5분 전', '2시간 전', '3일 전' 처럼 보여 줘요. 맞는 단위 가운데 가장 큰 것 하나만 골라 짧게 말해요.",
    pro: "두 시각의 차이를 초로 바꾼 뒤 해, 달, 날, 시간, 분 차례로 그 단위를 채우는지 봐요. 말은 Intl.RelativeTimeFormat 이 만들어요. 'ko' 를 'en' 으로 바꾸면 영어로, 앞으로 올 시각이면 '2일 후' 로 나와요. numeric: 'auto' 를 주면 '1일 전' 대신 '어제' 라고 하는데, 여기서는 쓰지 않았어요. 지난 시간으로 세기 때문에, 그저께 밤에 쓴 글도 어제가 될 수 있어서예요.",
    tips: ["화면을 켜 둔 동안에도 시간은 흘러요. 1분마다 다시 그려야 '방금 전' 에 멈추지 않아요.", '정확한 시각은 time 태그의 datetime 속성에 함께 남겨요.', '한 달은 30일, 한 해는 365일로 어림해요. 오래된 글은 날짜를 그대로 보여 주는 쪽이 나아요.'],
    code: `const rtf = new Intl.RelativeTimeFormat('ko');
const DAY = 24 * 60 * 60;
const STEPS = [
  ['year', 365 * DAY],
  ['month', 30 * DAY],
  ['day', DAY],
  ['hour', 60 * 60],
  ['minute', 60],
];

function timeAgo(date, now = new Date()) {
  const seconds = (date - now) / 1000;
  if (Number.isNaN(seconds)) return '';
  for (const [unit, size] of STEPS) {
    const count = Math.trunc(seconds / size);
    if (count) return rtf.format(count, unit);
  }
  return '방금 전';
}

const now = new Date(2026, 11, 24, 10, 0);
const posted = new Date(2026, 11, 24, 9, 55);
console.log(timeAgo(posted, now));
console.log(timeAgo(new Date(2026, 11, 24, 7, 10), now));
console.log(timeAgo(new Date(2026, 11, 21), now));
console.log(timeAgo(new Date(2026, 11, 26, 12), now));
console.log(timeAgo(now, now));`,
    see: ['intl-relative-time-format', 'html:time', 'date-diff', 'set-interval', 'make-date-format', 'event-visibility'],
    kw: '방금 전 몇 시간 전 상대 시간 timeago 댓글 시간 며칠 전 올린 시간',
  },
  {
    id: 'make-date-format', name: '날짜 모양 바꾸기', ko: '점과 요일로 적기', cat: 'snip', lv: 2, kind: 'make',
    easy: "날짜를 '2026.08.03 (월)' 처럼 정해 둔 모양으로 적어요. YYYY, MM, DD 로 모양을 적어 두면, 그 자리에 진짜 값을 채워요.",
    pro: "padStart(2, '0') 으로 두 자리를 맞춰야 글자로 줄 세워도 날짜 차례와 같아요. getMonth() 는 0 부터 세니 1 을 더하고, getDay() 의 0 은 일요일이에요. toLocaleDateString('ko-KR') 은 '2026. 8. 3.' 꼴로 나와요. 그 나라에서 익숙한 꼴이면 되는 곳은 Intl 에 맡기고, 모양이 정해진 곳에만 이 함수를 써요.",
    tips: ["'MM' 은 달이고 'mm' 은 분이에요. 대문자와 소문자를 바꿔 적으면 달 자리에 분이 나와요.", "getHours() 는 보는 사람의 시간대를 따라요. 한국 시각으로 고정하려면 Intl 에 timeZone: 'Asia/Seoul' 을 줘요.", "new Date('2026-08-03') 은 UTC 0시로 읽혀요. 미국에서 열면 8월 2일로 나와요."],
    code: `const WEEK = ['일', '월', '화', '수', '목', '금', '토'];
const two = (n) => String(n).padStart(2, '0');

function formatDate(date, shape = 'YYYY.MM.DD (W)') {
  if (!(date instanceof Date) || isNaN(date)) return '';
  const parts = {
    YYYY: date.getFullYear(),
    MM: two(date.getMonth() + 1),
    DD: two(date.getDate()),
    HH: two(date.getHours()),
    mm: two(date.getMinutes()),
    W: WEEK[date.getDay()],
  };
  return shape.replace(/YYYY|MM|DD|HH|mm|W/g, (name) => parts[name]);
}

const trip = new Date(2026, 7, 3, 9, 5);
console.log(formatDate(trip));
console.log(formatDate(trip, 'MM월 DD일 HH:mm 출발'));
console.log(formatDate(trip, 'YYYY-MM-DD'), trip.toLocaleDateString('ko-KR'));`,
    see: ['date-get', 'date-to-locale', 'intl-date-time-format', 'string-pad-start', 'regex-replace-fn', 'date-day-of-week'],
    kw: '날짜 포맷 format YYYY-MM-DD 요일 넣기 날짜 형식 dayjs moment 점 찍기',
  },
  {
    id: 'make-days-in-month', name: '그 달의 날 수', ko: '윤년까지 맞게', cat: 'snip', lv: 2, kind: 'make',
    easy: '그 달이 며칠까지 있는지 구해요. 다음 달의 0일을 물으면 이 달의 마지막 날이 나와서, 윤년의 2월 29일까지 저절로 맞아요.',
    pro: 'new Date(2026, 2, 0) 의 2 는 0 부터 세서 3월이에요. 3월 0일은 3월 1일의 하루 앞, 곧 2월의 마지막 날이에요. 그래서 사람이 세는 달 번호를 그대로 넣으면 맞아요. 윤년은 4 로 나누어지는 해예요. 그 가운데 100 으로 나누어지면 빼고, 400 으로 나누어지면 다시 넣어요. 2000년은 윤년이고 2100년은 아니에요. 이 규칙은 Date 가 다 알고 있어요.',
    tips: ['해는 네 자리로 넣어요. 0 부터 99 까지는 1900년대로 읽어요.', '1월 31일에서 달만 2월로 바꾸면 3월로 넘어가요. 이 함수로 끝 날을 구해 넘지 않게 맞춰요.', '달력을 그릴 때는 new Date(year, month - 1, 1).getDay() 만큼 앞 칸을 비워요.'],
    code: `function daysIn(year, month) {
  return new Date(year, month, 0).getDate();
}

const years = [2026, 2028, 2100];
console.log(years.map((y) => daysIn(y, 2)));

const months = Array.from({ length: 12 }, (_, i) => daysIn(2026, i + 1));
console.log(months.join(' '));

const isLeap = (year) => daysIn(year, 2) === 29;
console.log(isLeap(2000), isLeap(2026));`,
    see: ['date-new', 'date-set', 'make-calendar', 'date-add', 'temporal-plain-year-month', 'make-range'],
    kw: '말일 마지막 날 윤년 계산 한 달 며칠 2월 29일 daysInMonth',
  },
  {
    id: 'make-duration', name: '초를 분과 초로', ko: '3:07 로 적기', cat: 'snip', lv: 2, kind: 'make',
    easy: "187초를 '3:07' 로 바꿔요. 노래 길이나 남은 시간을 시계처럼 보여 줄 때 써요. 한 시간이 넘으면 '1:02:05' 가 돼요.",
    pro: "60 으로 나눈 몫이 분이고 나머지가 초예요. 초는 늘 두 자리로 맞추고, 맨 앞 단위는 맞추지 않아요. audio 와 video 의 duration 은 소수라서 먼저 내려요. 파일 정보를 읽기 전에는 NaN 이고, 끝이 없는 방송은 Infinity 예요. 그대로 셈하면 NaN:NaN 이 보여요. '3분 7초' 처럼 말로 적을 때는 나눈 값을 Intl.DurationFormat 에 넘겨요. 이것만 2025년부터 쓸 수 있고, 모두 0 이면 빈 글이 나와요.",
    tips: ['거꾸로 세는 남은 시간은 Math.ceil() 로 올려요. 내리면 0:00 인데도 1초 가까이 남아 있어요.', '1초마다 하나씩 빼며 세면 탭을 가렸을 때 늦어져요. 끝나는 시각에서 지금을 빼요.'],
    code: `function toParts(total) {
  const all = Math.max(0, Math.floor(total));
  return {
    hours: Math.floor(all / 3600),
    minutes: Math.floor(all / 60) % 60,
    seconds: all % 60,
  };
}

function clock(total) {
  if (!Number.isFinite(total)) return '--:--';
  const { hours, minutes, seconds } = toParts(total);
  const two = (n) => String(n).padStart(2, '0');
  if (hours) return \`\${hours}:\${two(minutes)}:\${two(seconds)}\`;
  return \`\${minutes}:\${two(seconds)}\`;
}

console.log(clock(187));
console.log(clock(5.8), clock(3725), clock(NaN));

const words = new Intl.DurationFormat('ko');
console.log(words.format(toParts(187)));`,
    see: ['intl-duration-format', 'string-pad-start', 'math-floor', 'media-element', 'make-stopwatch', 'make-countdown'],
    kw: '초 변환 분초 재생 시간 영상 길이 mm:ss 타이머 표시 시분초',
  },
  {
    id: 'make-pick', name: '필요한 것만 꺼내기', ko: '고른 칸만 담은 사본', cat: 'snip', lv: 2, kind: 'make',
    easy: '객체에서 고른 이름의 값만 담은 새 객체를 만들어요. 거꾸로 몇 개만 빼고 나머지를 담을 수도 있어요.',
    pro: 'pick() 은 고른 이름 가운데 객체가 정말 가진 것만 담고, 없는 이름은 건너뛰어요. omit() 은 이름과 값의 짝으로 풀어 걸러 낸 뒤 다시 객체로 묶어요. 뺄 이름이 정해져 있으면 const { memo, ...rest } = trip 한 줄이 더 짧아요. 둘 다 한 겹만 베낀 사본이에요. 안에 든 배열과 객체는 원본과 같은 것이라, 고치면 원본도 바뀌어요.',
    tips: ['밖으로 보낼 자료는 빼기보다 고르기가 안전해요. 나중에 비밀 칸이 늘어도 고른 것만 나가요.', "JSON 으로 보낼 거라면 JSON.stringify(trip, ['city', 'days']) 로도 고른 이름만 담겨요. 다만 안에 든 객체에서도 그 이름만 남아요."],
    code: `function pick(obj = {}, names = []) {
  const found = names.filter((name) => Object.hasOwn(obj, name));
  return Object.fromEntries(found.map((name) => [name, obj[name]]));
}

function omit(obj = {}, names = []) {
  const rest = Object.entries(obj).filter(([name]) => !names.includes(name));
  return Object.fromEntries(rest);
}

const trip = { city: '제주', days: 3, memo: '비밀 선물' };
console.log(pick(trip, ['city', 'days']));
console.log(pick(trip, ['city', 'price']));
console.log(omit(trip, ['city']));

const { memo, ...rest } = trip;
console.log(rest);`,
    see: ['destructuring-object', 'op-rest', 'object-from-entries', 'object-has-own', 'json-stringify'],
    kw: 'pick omit 일부만 속성 골라내기 속성 빼기 제외하기 필드 선택 lodash',
  },
  {
    id: 'make-deep-equal', name: '속까지 같은지', ko: '객체 견주기', cat: 'snip', lv: 3, kind: 'make',
    easy: '두 객체나 배열이 속에 든 값까지 모두 같은지 봐요. === 는 같은 객체인지만 봐서, 내용이 똑같아도 따로 만든 것이면 다르다고 해요.',
    pro: '바로 같으면 참이에요. 둘 다 객체면 칸의 수와 이름을 견주고, 칸마다 자기 자신을 다시 불러 안쪽까지 들어가요. Object.is() 로 견줘서 NaN 끼리는 같고 0 과 -0 은 달라요. JSON 자료에 맞춰 보통 객체와 배열, 날짜만 속을 봐요. Map, Set 이나 클래스로 만든 객체는 같은 것이 아니면 다르다고 해요. 자기 자신을 품은 객체 둘을 견주면 끝없이 들어가다 오류가 나요.',
    tips: ['JSON.stringify() 로 바꿔 견주면 칸의 차례만 달라도 다르다고 해요. 값이 undefined 인 칸은 아예 사라져요.', '바뀌었는지만 알면 되는 곳은 고칠 때마다 새 객체를 만들고 === 로 견줘요. 훨씬 빨라요.', '시험 코드에서는 assert.deepStrictEqual() 이나 toEqual() 이 이 일을 해 줘요.'],
    code: `function isSame(a, b) {
  if (Object.is(a, b)) return true;
  if (typeof a !== 'object' || typeof b !== 'object' || !a || !b) return false;
  const kind = Object.getPrototypeOf(a);
  if (kind !== Object.getPrototypeOf(b)) return false;
  if (a instanceof Date) return a.getTime() === b.getTime();
  // 보통 객체와 배열이 아니면 속을 볼 줄 몰라요
  if (kind && kind !== Object.prototype && !Array.isArray(a)) return false;
  const names = Object.keys(a);
  if (names.length !== Object.keys(b).length) return false;
  return names.every(
    (name) => Object.hasOwn(b, name) && isSame(a[name], b[name])
  );
}

const a = { city: '제주', tags: ['비', '바람'] };
const b = { tags: ['비', '바람'], city: '제주' };
console.log([a === b, isSame(a, b)]);
console.log(isSame(a, { ...b, tags: ['비'] }), isSame([1, 2], [2, 1]));
console.log(isSame(new Date(2026, 11, 24), new Date(2026, 11, 24)));`,
    see: ['object-reference', 'object-is', 'recursion', 'structured-clone', 'json-stringify', 'vs-shallow-deep'],
    kw: '깊은 비교 deep equal 객체 비교 배열 비교 같은지 확인 === false 나와요 isEqual',
  },
] satisfies JsEntry[]

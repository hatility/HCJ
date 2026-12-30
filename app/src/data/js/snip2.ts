// 만들기 · 짧은 코드 2: 배열 · 객체 · 글자를 다루는 함수들. 복사해서 바로 써요. 화면 없이 콘솔로 결과를 봐요
import type { JsEntry } from '../../types'

export default [
  {
    id: 'make-count-words', name: '낱말 수 세기', ko: '빈칸이 겹쳐도 맞게', cat: 'snip', lv: 2, kind: 'make',
    easy: '글에 낱말이 몇 개인지 세요. 빈칸이 아닌 글자가 이어진 덩어리를 찾아 세서, 빈칸을 두 번 치거나 줄을 바꿔도 맞게 나와요.',
    pro: "\\S+ 는 빈칸이 아닌 글자가 이어진 덩어리예요. match() 는 하나도 못 찾으면 빈 배열이 아니라 null 을 줘서 ?. 과 ?? 0 으로 받아요. split(' ') 으로 나누면 빈 글도 1 이 되고, 빈칸이 하나 더 있을 때마다 수가 하나씩 늘어요. 홀로 선 줄표까지 빼고 세려면 Intl.Segmenter 를 써요. 'word' 로 나눈 조각 가운데 isWordLike 인 것만 세면 돼요. 2024년부터 쓸 수 있고, 띄어쓰지 않는 일본어와 중국어도 낱말로 나눠 줘요.",
    tips: ["'첫째 날' 처럼 띄어쓴 말은 둘로 세요. 사전에 실린 낱말의 수가 아니라 띄어쓴 덩어리의 수예요.", '글자 수로 길이를 재는 곳도 많아요. 빈칸을 넣고 세는지 빼고 세는지 먼저 확인해요.'],
    code: `function countWords(text = '') {
  return text.match(/\\S+/g)?.length ?? 0;
}

const memo = '내일은 비가 와요.';
console.log(countWords(memo));

const messy = ' 내일은  비가\\n와요. ';
console.log(countWords(messy), messy.split(' ').length);
console.log(countWords(''), ''.split(' ').length);

// 홀로 선 줄표와 문장 부호는 빼고 세요
const segmenter = new Intl.Segmenter('ko', { granularity: 'word' });
const parts = [...segmenter.segment('비 - 바람, 그리고 눈!')];
const words = parts.filter((part) => part.isWordLike);
console.log(words.map((part) => part.segment));`,
    see: ['string-match', 'regex-space', 'intl-segmenter', 'string-split', 'make-char-counter', 'make-count-char'],
    kw: '단어 수 세기 단어 개수 어절 수 글자 수 세기 word count 띄어쓰기 개수 원고 길이 빈칸 여러 개',
  },
  {
    id: 'make-count-char', name: '글자가 몇 번 나오는지', ko: '글자마다, 낱말마다', cat: 'snip', lv: 2, kind: 'make',
    easy: "글에 같은 글자가 몇 번씩 나오는지 세요. '비' 처럼 글자나 낱말 하나를 정해서, 그것만 몇 번 나오는지 셀 수도 있어요.",
    pro: "문자열을 for...of 로 돌면 글자를 하나씩 꺼내 줘서 이모지도 반으로 쪼개지지 않아요. 센 수는 처음 나온 차례대로 Map 에 담겨요. 낱말 하나만 셀 때는 그 낱말이 나올 때마다 글을 끊어요. 두 번 나오면 세 조각이 되니, 조각 수에서 1 을 빼면 돼요. 겹쳐 나온 것은 한 번으로 쳐서 '하하하' 에 든 '하하' 는 1 이에요. 찾는 말이 빈 글이면 글자마다 끊겨 엉뚱한 수가 나와서 먼저 걸러요.",
    tips: ["'A' 와 'a' 는 다른 글자예요. 같이 세려면 toLowerCase() 로 맞춘 글을 넘겨요.", "match(new RegExp(part, 'g')) 로 세면 . 이나 ? 를 정규식의 기호로 읽어요. split() 은 적은 그대로 찾아요.", '가족 이모지처럼 여럿을 이어 만든 것은 조각조각 세어져요. 눈에 보이는 대로 세려면 Intl.Segmenter 로 나눠요.'],
    code: `function countLetters(text = '') {
  const counts = new Map();
  for (const letter of text.replace(/\\s/g, '')) {
    counts.set(letter, (counts.get(letter) ?? 0) + 1);
  }
  return counts;
}

function countOf(text = '', part = '') {
  return part ? text.split(part).length - 1 : 0;
}

const place = '제주도 제주시';
console.log(countLetters(place));

const memo = '비가 오고 또 비가 와요. 비옷을 챙겨요.';
console.log(countOf(memo, '비'), countOf(memo, '비가'), countOf(memo, '눈'));

const ranked = [...countLetters(memo)].sort((a, b) => b[1] - a[1]);
console.log('가장 많은 글자:', ranked[0]);`,
    see: ['make-count-by', 'string-iterate', 'string-split', 'map', 'make-anagram', 'make-run-length'],
    kw: '문자 개수 세기 특정 문자 개수 글자 빈도 문자열에서 몇 번 나오는지 알파벳 개수 등장 횟수 count occurrences',
  },
  {
    id: 'make-group-run', name: '이어진 것끼리 묶기', ko: '끊긴 곳에서 나누기', cat: 'snip', lv: 2, kind: 'make', since: 2022,
    easy: '1, 2, 3, 7, 8 을 [1, 2, 3] 과 [7, 8] 로 나눠요. 이어지는 동안은 같은 묶음에 넣고, 끊기면 새 묶음을 시작해요. 쉬는 날을 1~3일로 줄여 적을 때 써요.',
    pro: '마지막 묶음의 끝 값과 지금 값을 견줘서, 이어지면 거기에 넣고 아니면 새 묶음을 만들어요. 무엇을 이어진 것으로 볼지는 둘째 값으로 바꿔요. 두 시각의 차이가 30분 안인지 물으면 한자리에서 찍은 사진끼리 묶여요. Object.groupBy() 는 떨어져 있어도 이름이 같으면 한데 모아요. 여기서는 맑다가 비가 오고 다시 맑으면, 맑음이 두 묶음으로 남아요. 달력에 긴 막대를 그리거나 며칠째 이어졌는지 셀 때 이 차이가 중요해요.',
    tips: ['작은 것부터 줄 세운 뒤에 넣어요. 3, 1, 2 처럼 섞여 있으면 이어진 날도 끊겨 나와요.', '같은 수가 두 번 있어도 거기서 끊겨요. [...new Set(days)] 로 겹친 것을 먼저 빼요.', '31일 다음은 1일이라 달이 바뀌면 끊겨요. Date.parse(date) / 86400000 으로 바꾼 날 번호를 넣으면 이어져요.'],
    code: `function groupRuns(list = [], joins = (a, b) => b - a === 1) {
  const runs = [];
  for (const item of list) {
    const run = runs.at(-1);
    if (run && joins(run.at(-1), item)) run.push(item);
    else runs.push([item]);
  }
  return runs;
}

const days = [1, 2, 3, 7, 8, 12];
console.log(groupRuns(days));

const spans = groupRuns(days).map((run) =>
  run.length > 1 ? \`\${run[0]}~\${run.at(-1)}일\` : \`\${run[0]}일\`
);
console.log(spans.join(', '));

// 이어지는 규칙을 바꾸면 같은 날씨끼리도 묶여요
const skies = ['맑음', '맑음', '비', '비', '맑음'];
const weather = groupRuns(skies, (a, b) => a === b);
console.log(weather.map((run) => \`\${run[0]} \${run.length}일\`));`,
    see: ['make-group', 'array-at', 'make-run-length', 'make-chunk', 'callback', 'object-group-by'],
    kw: '연속된 숫자 묶기 연속 구간 연속된 날짜 이어진 날 범위로 줄이기 1-3 연속 출석 끊기는 곳 chunkBy',
  },
  {
    id: 'make-deep-merge', name: '안쪽까지 합치기', ko: '기본값에 내 설정 덮기', cat: 'snip', lv: 3, kind: 'make',
    easy: '기본 설정 위에 사용자가 바꾼 설정을 덮어요. 안에 든 객체도 통째로 갈아 끼우지 않고, 바꾼 칸만 덮어서 나머지 기본값이 남아요.',
    pro: '{ ...base, ...mine } 은 한 겹만 합쳐요. alarm 에서 시각 하나만 바꿔도 기본 alarm 이 통째로 사라져요. 이 함수는 양쪽이 모두 보통 객체인 칸에서만 자기 자신을 다시 불러 안으로 들어가요. 배열, 날짜, null 은 뒤의 것으로 바꿔요. 배열을 이어 붙이는 도구도 있지만, 설정에서는 바꾸는 쪽이 덜 놀라워요. 기본값에 있는 칸만 다시 써서, 받은 자료에 __proto__ 라는 이름이 숨어 있어도 물려받는 객체가 바뀌지 않아요. 두 원본은 그대로예요.',
    tips: ['값이 undefined 인 칸도 기본값을 덮어요. 고르지 않은 칸은 아예 넣지 않아요.', '기본값에 없던 안쪽 객체는 내 것을 그대로 담아요. 합친 뒤에 그 안을 고치면 원래 설정도 바뀌어요.', '한 겹짜리 설정이면 이 함수 없이 { ...base, ...mine } 으로 충분해요.'],
    code: `const isPlain = (x) => x?.constructor === Object;

function deepMerge(base = {}, extra = {}) {
  const merged = { ...base, ...extra };
  for (const key of Object.keys(base)) {
    if (isPlain(base[key]) && isPlain(merged[key])) {
      merged[key] = deepMerge(base[key], merged[key]);
    }
  }
  return merged;
}

const base = { city: '서울', alarm: { on: true, hour: 8 } };
const mine = { alarm: { hour: 7 } };
console.log(deepMerge(base, mine));

// 펼치기만 하면 alarm 이 통째로 바뀌어 on 이 사라져요
const spread = { ...base, ...mine };
console.log('펼치기만:', spread);

const off = deepMerge(base, { alarm: null, tags: ['비'] });
console.log(off);
console.log('원본:', base);`,
    see: ['op-spread', 'object-assign', 'recursion', 'vs-shallow-deep', 'why-spread-order', 'structured-clone', 'make-diff-object'],
    kw: '깊은 병합 deep merge 객체 합치기 기본 설정 덮어쓰기 중첩 객체 합치기 옵션 기본값 lodash merge 안쪽이 사라져요',
  },
  {
    id: 'make-average', name: '빈 칸 빼고 평균', ko: '별점 평균까지', cat: 'snip', lv: 2, kind: 'make',
    easy: '기온을 못 잰 날처럼 비어 있는 값은 빼고 평균을 내요. 5점이 몇 명, 4점이 몇 명인지로 모인 별점의 평균도 구해요.',
    pro: '더한 값을 나눌 때 분모도 남은 것의 개수여야 해요. null 은 더하면 0 이 되는데 개수에는 들어가서, 그대로 두면 평균이 0 쪽으로 끌려가요. undefined 는 하나만 섞여도 NaN 이 돼요. 그래서 Number.isFinite() 로 진짜 숫자만 남겨요. 별점은 점수에 사람 수를 곱해 더하고, 사람 수의 합으로 나눠요. 이런 평균을 가중 평균이라고 해요. 남은 것이 하나도 없으면 0 이 아니라 null 을 돌려줘요. 0점과 아직 아무도 안 매긴 것은 다르니까요.',
    tips: ['묶음마다 낸 평균을 다시 평균 내면 틀려요. 두 명의 5점과 백 명의 3점을 반반으로 치게 돼요.', "글자로 된 '18' 도 빠져요. 입력 칸에서 온 값은 빈 글부터 빼고 Number() 로 바꿔 넣어요."],
    code: `function average(list = []) {
  const numbers = list.filter(Number.isFinite);
  if (numbers.length === 0) return null;
  return numbers.reduce((sum, n) => sum + n, 0) / numbers.length;
}

const temps = [18, null, 21, undefined, 15];
console.log(average(temps));
console.log(average([0, 0]), average([]));

// [점수, 사람 수] 로 모인 것은 사람 수만큼 무겁게 쳐요
function weightedAverage(pairs = []) {
  let sum = 0;
  let count = 0;
  for (const [value, weight] of pairs) {
    sum += value * weight;
    count += weight;
  }
  return count ? sum / count : null;
}

const stars = [[5, 12], [4, 3], [1, 1]];
const score = weightedAverage(stars);
console.log(\`\${score.toFixed(1)}점 (16명)\`);`,
    see: ['make-sum', 'make-median', 'number-is-finite', 'array-filter', 'array-reduce', 'make-star-rating'],
    kw: '평균 구하기 null 제외 평균 가중 평균 별점 평균 평점 계산 average mean 평균이 이상해요 빈 값 제외',
  },
  {
    id: 'make-median', name: '가운데 값', ko: '튀는 값에 안 흔들리게', cat: 'snip', lv: 2, kind: 'make', since: 2023,
    easy: '값을 작은 것부터 줄 세웠을 때 한가운데에 오는 값이에요. 아주 비싼 방이 하나 섞여도 거의 그대로라, 보통 얼마쯤인지 볼 때 평균보다 알맞아요.',
    pro: '중앙값이라고도 해요. 개수가 홀수면 한가운데 하나, 짝수면 가운데 둘의 평균이에요. toSorted() 에는 빼는 함수를 꼭 넣어요. 안 넣으면 글자로 바꿔 견줘서 100 이 9 보다 앞에 와요. 예시의 평균은 22만 1000원인데, 다섯 곳 가운데 네 곳은 6만 원을 안 넘어요. 89만 원짜리 하나가 끌어올린 거예요. 중앙값은 값의 크기가 아니라 차례만 보기 때문에, 그 방이 열 배로 비싸져도 5만 8000원 그대로예요.',
    tips: ['NaN 이 섞이면 줄이 엉켜 엉뚱한 값이 나와요. null 은 0 으로 쳐요. filter(Number.isFinite) 로 먼저 걸러요.', '평균과 중앙값이 많이 다르면 튀는 값이 있다는 뜻이에요. 둘을 나란히 보여 주면 속사정이 보여요.', '짝수 개면 목록에 없는 값이 나올 수 있어요. 진짜로 있는 값이어야 하면 sorted[half] 를 그대로 써요.'],
    code: `function median(list = []) {
  if (list.length === 0) return null;
  const sorted = list.toSorted((a, b) => a - b);
  const half = Math.floor(sorted.length / 2);
  if (sorted.length % 2 === 1) return sorted[half];
  return (sorted[half - 1] + sorted[half]) / 2;
}

const prices = [52000, 45000, 890000, 60000, 58000];
console.log(median(prices));

const total = prices.reduce((sum, price) => sum + price, 0);
console.log('평균은', total / prices.length);

console.log(median([4, 1, 3, 2]), median([-3]), median([]));`,
    see: ['make-average', 'array-to-sorted', 'why-sort-number', 'op-remainder', 'make-most-common', 'make-sum'],
    kw: '중앙값 중위값 중간값 median 가운데 숫자 평균 말고 튀는 값 이상치 평균이 너무 높아요',
  },
  {
    id: 'make-most-common', name: '가장 많이 나온 값', ko: '표가 같으면 모두', cat: 'snip', lv: 2, kind: 'make',
    easy: '목록에서 가장 여러 번 나온 것을 찾아요. 어디로 갈지 투표하거나 가장 자주 간 도시를 볼 때 써요. 표가 같으면 모두 나와요.',
    pro: '통계에서는 최빈값이라고 해요. 종류마다 센 수를 Map 에 담고, 가장 큰 수와 같은 것만 골라요. 공동 1등이 있을 수 있으니 결과는 늘 배열이에요. 하나만 돌려주면 표가 같은데도 먼저 나온 쪽이 이긴 것처럼 보여요. 빈 목록이면 빈 배열이 나와요. 줄 세울 필요 없이 두 번 훑기만 해서 목록이 길어도 빨라요. 숫자가 아니어도 되는 것이 평균이나 중앙값과 다른 점이에요.',
    tips: ['모두 한 번씩만 나왔으면 전부가 1등이라 목록이 통째로 나와요. 그때는 아직 정해지지 않았다고 알려 줘요.', '객체는 속이 같아도 따로 세어져요. map() 으로 이름이나 번호만 뽑아서 넣어요.'],
    code: `function mostCommon(list = []) {
  const counts = new Map();
  for (const item of list) {
    counts.set(item, (counts.get(item) ?? 0) + 1);
  }
  const most = Math.max(...counts.values());
  return [...counts.keys()].filter((item) => counts.get(item) === most);
}

const votes = ['바다', '산', '시장', '바다', '산'];
console.log(mostCommon(votes));

const winners = mostCommon([...votes, '산']);
console.log(winners.length > 1 ? '다시 투표해요' : \`\${winners[0]}으로 가요\`);

const trips = [{ city: '제주' }, { city: '부산' }, { city: '제주' }];
console.log(mostCommon(trips.map((trip) => trip.city)), mostCommon([]));`,
    see: ['make-count-by', 'map', 'math-max', 'make-poll', 'make-median', 'make-ranking'],
    kw: '최빈값 mode 가장 많은 값 투표 결과 1등 찾기 다수결 제일 자주 나오는 동점 처리',
  },
  {
    id: 'make-min-max', name: '가장 작은 · 큰 항목', ko: '가장 추운 도시 찾기', cat: 'snip', lv: 2, kind: 'make',
    easy: '값이 가장 작거나 큰 것을 항목째로 찾아요. 가장 낮은 기온만이 아니라, 그 기온이 어느 도시의 것인지까지 알 수 있어요.',
    pro: 'Math.min() 은 숫자만 돌려줘서 누구의 값인지는 사라져요. 여기서는 reduce() 로 둘씩 견주며 이긴 항목을 들고 가요. 처음 값으로 list[0] 을 주면 빈 목록에서 오류 대신 undefined 가 나와요. 값이 같으면 앞에 있는 것이 남아요. 크고 작음만 물으니 숫자 말고도 돼요. 2026-12-24 꼴의 날짜 글자를 넣으면 가장 이른 날과 늦은 날이 나와요. 줄 세워 첫 칸을 꺼내도 답은 같지만, 하나만 필요하면 한 번 훑는 쪽이 가벼워요.',
    tips: ['값이 undefined 인 항목이 맨 앞에 있으면 그대로 뽑혀요. 무엇과 견줘도 거짓이라서예요. 먼저 걸러요.', '공동 1등까지 보려면 찾은 값과 같은 것을 filter() 로 모두 골라요.', '한 가지 값만 필요하면 Math.min(...cities.map((city) => city.temp)) 로 충분해요.'],
    code: `function minBy(list = [], valueOf = (item) => item) {
  return list.reduce(
    (best, item) => (valueOf(item) < valueOf(best) ? item : best),
    list[0]
  );
}

function maxBy(list = [], valueOf = (item) => item) {
  return list.reduce(
    (best, item) => (valueOf(item) > valueOf(best) ? item : best),
    list[0]
  );
}

const cities = [
  { name: '서울', temp: 2 },
  { name: '제주', temp: 9 },
  { name: '강릉', temp: -4 },
];
console.log(minBy(cities, (city) => city.temp));
console.log(maxBy(cities, (city) => city.temp).name);

console.log(minBy(['2027-01-02', '2026-12-24']), minBy([]));`,
    see: ['array-reduce', 'math-min', 'math-max', 'why-math-max-array', 'make-sort-by', 'make-ranking'],
    kw: '최솟값 객체 최댓값 객체 배열에서 가장 큰 값 minBy maxBy 제일 싼 것 가장 비싼 가장 가까운 날짜',
  },
  {
    id: 'make-ranking', name: '순위 매기기', ko: '같은 점수는 같은 순위', cat: 'snip', lv: 2, kind: 'make', since: 2023,
    easy: '점수마다 몇 등인지 매겨요. 점수가 같으면 순위도 같고, 공동 2등이 둘이면 그다음은 4등이에요.',
    pro: '점수를 큰 것부터 줄 세운 뒤, 그 점수가 처음 나오는 자리 번호에 1 을 더해요. 같은 점수는 처음 나오는 자리도 같아서 순위가 같아져요. 돌려준 배열은 원래 차례 그대로라 ranks[i] 로 짝지으면 돼요. 줄 세운 뒤 자리 번호를 바로 순위로 쓰면, 점수가 같은 사람끼리 등수가 갈려요. 몇천 명이 넘으면 indexOf() 가 매번 앞에서부터 찾느라 느려져요. 그때는 점수마다 순위를 Map 에 적어 두고 꺼내요.',
    tips: ['공동 2등 다음을 3등으로 하려면 sorted 대신 [...new Set(sorted)] 에서 자리를 찾아요.', '달리기 기록처럼 작은 쪽이 1등이면 b - a 를 a - b 로 바꿔요.', '점수가 NaN 이면 줄에서 못 찾아 0등이 나와요. 아직 점수가 없는 사람은 먼저 빼요.'],
    code: `function ranking(list = [], scoreOf = (item) => item) {
  const scores = list.map((item) => scoreOf(item));
  const sorted = scores.toSorted((a, b) => b - a);
  return scores.map((score) => sorted.indexOf(score) + 1);
}

const scores = [80, 95, 80, 70];
console.log(ranking(scores));

const walkers = [
  { name: '봄', steps: 8200 },
  { name: '여름', steps: 12400 },
  { name: '가람', steps: 8200 },
];
const ranks = ranking(walkers, (walker) => walker.steps);
for (const [i, { name, steps }] of walkers.entries()) {
  console.log(\`\${ranks[i]}등 \${name} \${steps}걸음\`);
}`,
    see: ['array-to-sorted', 'array-index-of', 'make-sort-by', 'make-most-common', 'make-min-max', 'intl-plural-rules'],
    kw: '등수 매기기 석차 랭킹 rank 공동 순위 동점자 처리 리더보드 점수판 몇 등',
  },
  {
    id: 'make-running-total', name: '쌓여 가는 합', ko: '그날까지 쓴 돈', cat: 'snip', lv: 2, kind: 'make',
    easy: '앞에서부터 더해 가며 그때그때의 합을 모두 남겨요. 며칠째까지 얼마를 썼는지, 언제 예산을 넘었는지 볼 수 있어요.',
    pro: 'map() 은 앞에서부터 차례로 불러요. 바깥에 둔 total 에 더해 가며 그때의 값을 담으면 누적 합이 돼요. 결과의 길이가 넣은 배열과 같아서 자리 번호로 며칠째인지 바로 알 수 있고, 마지막 칸이 전체 합이에요. reduce() 는 마지막 합 하나만 남겨요. 그래프의 선이나 통장의 잔액처럼 가는 길이 필요할 때 이 꼴을 써요. 아무 구간의 합이나 자주 물을 거면, 맨 앞에 0 을 하나 더 둔 ‘미리 더해 두기’가 편해요.',
    tips: ["글자로 된 값이 섞이면 '030000' 처럼 이어 붙어요. Number() 로 바꿔서 넣어요.", '소수를 계속 더하면 작은 오차가 쌓여요. 돈은 가장 작은 단위의 정수로 더하고, 보여 줄 때만 나눠요.', '지금까지의 최고 기온도 같은 꼴이에요. 더하는 대신 Math.max(top, n) 을 담아요.'],
    code: `function runningTotal(list = []) {
  let total = 0;
  return list.map((n) => {
    total += n;
    return total;
  });
}

const spent = [30000, 52000, 18000];
console.log(runningTotal(spent));

const budget = 90000;
const totals = runningTotal(spent);
for (const [i, total] of totals.entries()) {
  console.log(\`\${i + 1}일차까지 \${total}원, 남은 돈 \${budget - total}원\`);
}

const over = totals.findIndex((total) => total > budget);
console.log(over < 0 ? '예산 안이에요' : \`\${over + 1}일차에 넘었어요\`);`,
    see: ['array-map', 'array-reduce', 'make-prefix-sum', 'make-sum', 'make-budget', 'closure'],
    kw: '누적 합 누계 cumulative sum 잔액 계산 남은 돈 예산 초과 지금까지 합계 running total',
  },
  {
    id: 'make-zip', name: '두 배열 짝짓기', ko: '도시와 기온을 나란히', cat: 'snip', lv: 2, kind: 'make',
    easy: '두 배열에서 같은 자리에 있는 것끼리 묶어요. 따로 받은 도시 이름과 기온을 나란히 보여 주거나, 객체 하나로 합칠 때 써요.',
    pro: '짧은 쪽의 길이에 맞추고, 짝이 없는 것은 버려요. cities.map((city, i) => [city, temps[i]]) 로도 되지만 temps 가 짧으면 undefined 가 섞여 나와요. 짝의 앞이 이름이고 뒤가 값이면 Object.fromEntries() 로 바로 객체가 돼요. 2026년 12월부터는 세 브라우저 모두 Iterator.zip([cities, temps]) 을 지원해요. 셋 이상을 엮거나 긴 쪽에 맞추려면 그쪽이 편하고, 예전 브라우저에서도 돌아야 하면 이 함수를 써요.',
    tips: ['길이가 달라도 조용히 잘려요. 꼭 같아야 하는 자료면 먼저 두 길이를 견줘서 알려 줘요.', '나눠 담은 배열은 한쪽만 줄 세우면 짝이 어긋나요. 먼저 짝지은 다음에 줄 세워요.'],
    code: `function zip(a = [], b = []) {
  const length = Math.min(a.length, b.length);
  return Array.from({ length }, (_, i) => [a[i], b[i]]);
}

const cities = ['서울', '부산', '제주'];
const temps = [2, 7, 9];
console.log(zip(cities, temps));

for (const [city, temp] of zip(cities, temps)) {
  console.log(\`\${city} \${temp}도\`);
}

const byCity = Object.fromEntries(zip(cities, temps));
console.log(byCity);
console.log(zip(cities, [2]), zip([], temps));`,
    see: ['iterator-zip', 'array-from', 'object-from-entries', 'destructuring-array', 'array-entries', 'make-transpose'],
    kw: 'zip 배열 두 개 합치기 나란히 묶기 키 배열 값 배열 객체로 만들기 파이썬 zip 짝 맞추기 같은 인덱스끼리',
  },
  {
    id: 'make-intersection', name: '두 목록에 다 있는 것', ko: '객체는 번호로 견주기', cat: 'snip', lv: 2, kind: 'make',
    easy: '두 목록에 모두 든 것만 골라요. 친구와 내가 둘 다 고른 여행지나, 둘 다 쉬는 날을 찾을 때 써요.',
    pro: '글자나 숫자만 들었으면 new Set(a).intersection(new Set(b)) 로도 돼요. 2024년에 나온 메서드예요. 다만 결과의 차례가 작은 쪽을 따라가고, 객체는 내용이 같아도 다른 것으로 쳐요. 이 함수는 늘 앞 목록의 차례를 지키고, 셋째 값으로 무엇을 견줄지 정해요. 뒤 목록을 Set 에 담아 두니 찾을 때마다 처음부터 훑지 않아요. filter() 안에서 includes() 를 부르면, 천 개씩 든 두 목록에서 많으면 백만 번을 견줘요.',
    tips: ["하나도 안 나오면 값의 종류를 봐요. 주소에서 온 '5' 와 자료의 5 는 서로 다른 값이에요.", '앞 목록에 같은 것이 둘이면 결과에도 둘 나와요.', '겹치는지 아닌지만 알고 싶으면 filter() 를 some() 으로 바꿔요. 하나만 찾아도 바로 멈춰요.'],
    code: `function inBoth(a = [], b = [], keyOf = (item) => item) {
  const keys = new Set(b.map((item) => keyOf(item)));
  return a.filter((item) => keys.has(keyOf(item)));
}

const mine = ['제주', '강릉', '부산'];
const yours = ['부산', '전주', '제주'];
console.log(inBoth(mine, yours));

// 객체는 번호로 견줘요. 나오는 것은 앞 목록의 객체예요
const liked = [
  { id: 3, name: '성산' },
  { id: 5, name: '우도' },
];
const open = [{ id: 5 }, { id: 8 }];
console.log(inBoth(liked, open, (place) => place.id));

// 셋 이상이면 둘씩 이어서 견줘요
const lists = [mine, yours, ['제주', '서울']];
const everyone = lists.reduce((a, b) => inBoth(a, b));
console.log(everyone, inBoth(mine, []));`,
    see: ['set-intersection', 'array-filter', 'set', 'make-difference', 'make-find-duplicates', 'vs-array-set'],
    kw: '교집합 공통 요소 배열 비교 둘 다 있는 값 겹치는 날짜 함께 고른 것 intersectionBy 두 배열 같은 값 찾기',
  },
  {
    id: 'make-difference', name: '늘어난 것과 빠진 것', ko: '예전 목록과 견주기', cat: 'snip', lv: 2, kind: 'make',
    easy: '예전 목록과 지금 목록을 견줘서 새로 생긴 것과 없어진 것을 나눠 줘요. 짐 목록을 고친 뒤 무엇이 바뀌었는지 알려 줄 때 써요.',
    pro: '앞이 예전 것, 뒤가 지금 것이에요. 양쪽을 Set 에 담아 두고 저쪽에 없는 것만 골라요. 글자나 숫자만 들었으면 2024년부터 쓸 수 있는 new Set(after).difference(new Set(before)) 로 한쪽씩 구해도 돼요. symmetricDifference() 는 둘을 한데 섞어 줘서, 늘어난 것인지 빠진 것인지는 알 수 없어요. 서버의 목록을 맞출 때도 이 꼴이 좋아요. 모두 지우고 다시 넣는 대신, added 만 더하고 removed 만 지우면 돼요.',
    tips: ['번호로 견주면 속만 바뀐 것은 나오지 않아요. 고친 칸까지 보려면 번호가 같은 것끼리 달라진 칸을 찾아요.', '자리만 바뀐 것도 나오지 않아요. 차례까지 저장하는 목록이면 배열째로 견줘요.', '둘 다 비었으면 늘거나 빠진 것은 없다는 뜻이에요. 속과 차례까지 그대로일 때만 저장 요청을 건너뛰어요.'],
    code: `function listChanges(before = [], after = [], keyOf = (item) => item) {
  const old = new Set(before.map((item) => keyOf(item)));
  const now = new Set(after.map((item) => keyOf(item)));
  return {
    added: after.filter((item) => !old.has(keyOf(item))),
    removed: before.filter((item) => !now.has(keyOf(item))),
  };
}

const before = ['우산', '지도', '모자'];
const after = ['우산', '충전기', '지도'];
console.log(listChanges(before, after));

const { added, removed } = listChanges(before, after);
console.log(\`더 넣은 것: \${added.join(', ') || '없음'}\`);
console.log(\`뺀 것: \${removed.join(', ') || '없음'}\`);

const trips = [{ id: 1, city: '제주' }, { id: 2, city: '부산' }];
const edited = [{ id: 2, city: '부산' }, { id: 3, city: '전주' }];
console.log(listChanges(trips, edited, (trip) => trip.id));
console.log(listChanges([], []));`,
    see: ['set-difference', 'set-symmetric-difference', 'make-intersection', 'make-diff-object', 'make-array-equal', 'array-filter'],
    kw: '차집합 두 배열 비교 추가된 것 삭제된 것 바뀐 목록 diff 새로 생긴 항목 없어진 항목 한쪽에만 있는 값',
  },
  {
    id: 'make-find-duplicates', name: '겹친 것 찾기', ko: '두 번 이상 나온 값', cat: 'snip', lv: 2, kind: 'make',
    easy: '목록에서 두 번 이상 나온 것만 찾아요. 같은 좌석을 두 사람이 골랐는지, 같은 이름을 두 번 적었는지 살필 때 써요.',
    pro: '지금까지 본 것을 seen 에 적어 두고, 또 나오면 again 에 담아요. 둘 다 Set 이라 세 번 나온 것도 결과에는 한 번만 있어요. list.filter((x, i) => list.indexOf(x) !== i) 는 짧지만 값마다 앞에서부터 다시 찾아서 긴 목록에서 느려요. 세 번 나온 것은 결과에 두 번 나오기도 해요. 누가 겹쳤는지까지 알려 주려면 Map.groupBy() 로 묶어서 둘 이상 든 묶음만 봐요. 이것은 2024년부터 쓸 수 있어요.',
    tips: ['겹친 것이 있는지만 알면 되면 new Set(list).size < list.length 한 줄로 충분해요.', "'A1' 과 'a1' 은 다른 값이에요. 사람이 적은 것은 trim() 과 toUpperCase() 로 다듬어 견줘요.", '안 적은 칸이 둘이면 빈 글도 겹친 것으로 나와요. 먼저 빼고 넣어요.'],
    code: `function repeated(list = [], keyOf = (item) => item) {
  const seen = new Set();
  const again = new Set();
  for (const item of list) {
    const key = keyOf(item);
    if (seen.has(key)) again.add(key);
    seen.add(key);
  }
  return [...again];
}

const seats = ['A1', 'B2', 'A1', 'C3', 'B2', 'A1'];
console.log(repeated(seats));
console.log(repeated(['A1', 'B2']), repeated([]));

const bookings = [
  { name: '봄', seat: 'A1' },
  { name: '여름', seat: 'B2' },
  { name: '가람', seat: 'A1' },
];
console.log(repeated(bookings, (booking) => booking.seat));

// 누가 겹쳤는지 보려면 자리마다 묶어요
const bySeat = Map.groupBy(bookings, (booking) => booking.seat);
for (const [seat, people] of bySeat) {
  if (people.length > 1) {
    console.log(seat, people.map((person) => person.name));
  }
}`,
    see: ['make-unique', 'make-count-by', 'map-group-by', 'set-add', 'array-index-of', 'make-seat-picker'],
    kw: '중복 찾기 중복된 값 찾기 중복 확인 중복 검사 같은 값이 두 개 배열 중복 여부 duplicate 이미 고른 좌석',
  },
  {
    id: 'make-move-item', name: '자리 옮기기', ko: '하나 빼서 끼워 넣기', cat: 'snip', lv: 2, kind: 'make', since: 2023,
    easy: '목록에서 하나를 빼서 다른 자리에 끼워 넣어요. 사이에 있던 것은 한 칸씩 밀려요. 여행 일정의 차례를 위아래로 바꿀 때 써요.',
    pro: '먼저 빼고, 남은 목록의 to 자리에 끼워요. to 는 옮긴 뒤에 놓일 번호라서 뒤로 보낼 때도 1 을 더하거나 뺄 것이 없어요. 번호를 0 과 끝 사이로 맞추는 줄은 빼먹기 쉬워요. 맨 위의 것을 한 칸 더 올리면 to 가 -1 이 되는데, toSpliced() 는 음수를 뒤에서부터 세서 맨 끝의 바로 앞에 끼워요. 옮길 것이 없는 번호를 넣으면 차례가 그대로인 사본이 나와요. 원본을 바로 바꿔도 되면 list.splice(to, 0, ...list.splice(from, 1)) 한 줄이에요.',
    tips: ['끌어서 옮기는 목록에는 위로, 아래로 단추도 같이 둬요. 끌기 어려운 사람도 차례를 바꿀 수 있어요.', '둘의 자리만 바꾸고 나머지는 그대로 두려면 옮기기가 아니라 맞바꾸기예요.'],
    code: `function moveItem(list = [], from = 0, to = 0) {
  if (!(from in list)) return [...list];
  const at = Math.min(Math.max(to, 0), list.length - 1);
  return list.toSpliced(from, 1).toSpliced(at, 0, list[from]);
}

const plan = ['공항', '숙소', '시장', '바다'];
console.log(moveItem(plan, 3, 1));

const up = (list, i) => moveItem(list, i, i - 1);
const down = (list, i) => moveItem(list, i, i + 1);
console.log(down(plan, 0));
console.log(up(plan, 0));

// 번호를 맞추지 않으면 맨 위에서 올린 것이 엉뚱한 데로 가요
console.log(plan.toSpliced(0, 1).toSpliced(-1, 0, plan[0]));
console.log(moveItem(plan, 9, 0).length, moveItem([], 0, 1));`,
    see: ['array-to-spliced', 'array-splice', 'make-drag-sort', 'make-swap', 'make-clamp', 'idea-immutability'],
    kw: '배열 순서 바꾸기 차례 바꾸기 위로 아래로 이동 드래그 정렬 reorder arrayMove 끼워 넣기 인덱스 이동',
  },
  {
    id: 'make-swap', name: '둘을 맞바꾸기', ko: '두 자리만 바꾼 사본', cat: 'snip', lv: 2, kind: 'make', since: 2023,
    easy: '목록에서 고른 두 자리의 것을 서로 바꿔요. 나머지는 제자리에 있어요. 두 사람의 좌석을 바꾸거나, 변수 둘의 값을 바꿀 때 써요.',
    pro: 'with() 는 한 칸만 바꾼 사본을 줘요. 두 번 이으면 두 칸이 바뀌고 원본은 그대로예요. 값을 at() 으로 꺼내니, -1 을 넣으면 맨 뒤와 바꿔요. 없는 자리를 넣으면 RangeError 가 나서, 빈 값이 조용히 끼어들지 않아요. 원본을 바로 바꿀 때는 [list[0], list[2]] = [list[2], list[0]] 으로 적어요. 오른쪽의 값을 먼저 다 읽은 뒤에 왼쪽에 넣어서, 하나를 잠깐 맡아 둘 변수가 없어도 돼요.',
    tips: ['대괄호로 시작하는 줄의 앞줄은 꼭 세미콜론으로 끝내요. 없으면 두 줄이 이어져 엉뚱한 뜻이 돼요.', '부를 때마다 목록을 두 번 베껴요. 섞기처럼 수없이 바꾸는 일은 사본 하나를 만들어 그 안에서 해요.'],
    code: `function swap(list = [], i = 0, j = 0) {
  return list.with(i, list.at(j)).with(j, list.at(i));
}

const seats = ['봄', '여름', '가람', '나래'];
console.log(swap(seats, 0, 2));
console.log(swap(seats, 0, -1));
console.log('원본:', seats);

// 변수 둘은 대괄호로 한 번에 바꿔요
let from = '서울';
let to = '제주';
[from, to] = [to, from];
console.log(\`\${from}에서 \${to}로\`);

try {
  swap(seats, 0, 9);
} catch (error) {
  console.log('없는 자리:', error.name);
}`,
    see: ['array-with', 'destructuring-array', 'array-at', 'make-move-item', 'semicolon', 'make-shuffle'],
    kw: '스왑 swap 두 값 바꾸기 변수 교환 자리 바꾸기 배열 원소 교환 임시 변수 없이 서로 바꾸기',
  },
  {
    id: 'make-update-item', name: '하나만 고친 새 배열', ko: '번호로 찾아 고치기', cat: 'snip', lv: 2, kind: 'make',
    easy: '목록에서 번호가 맞는 하나만 고치고, 나머지는 그대로 담은 새 배열을 만들어요. 챙긴 짐에 표시하거나 수량을 바꿀 때 써요.',
    pro: '번호가 같은 것만 새 객체로 바꾸고, 나머지는 원래 객체를 그대로 담아요. 그래서 next[0] === bag[0] 은 참이에요. 화면을 그리는 도구 가운데는 === 로 견줘서 바뀐 줄만 다시 그리는 것이 많아요. item.done = true 로 바로 고치면 배열도 객체도 예전 것 그대로라, 바뀐 줄을 못 알아봐요. 자리 번호를 이미 알면 bag.with(1, { ...bag[1], done: true }) 로도 돼요. 없는 번호를 넣으면 달라진 것이 없는 사본이 나와요.',
    tips: ["고쳤는데 그대로면 번호부터 봐요. data-id 에서 온 '2' 는 글자라서 2 와 같지 않아요.", '안쪽 객체는 한 겹 더 펼쳐서 넘겨요. { hotel: { ...trip.hotel, nights: 2 } } 처럼요.', '하나 늘리는 것처럼 예전 값이 있어야 하면, find() 로 찾아 셈한 값을 넘겨요.'],
    code: `function updateItem(list = [], id, changes = {}) {
  return list.map((item) =>
    item.id === id ? { ...item, ...changes } : item
  );
}

const bag = [
  { id: 1, name: '우산' },
  { id: 2, name: '지도' },
];
console.log(updateItem(bag, 2, { name: '모자' }));

// 없던 칸을 더할 수도 있어요. 원본은 그대로예요
const next = updateItem(bag, 2, { done: true });
console.log(next[1], bag[1]);
console.log('우산은 같은 객체:', next[0] === bag[0]);

// 없는 번호면 아무것도 안 바뀌어요
console.log(updateItem(bag, 7, { done: true }));
console.log(updateItem([], 1, { done: true }));`,
    see: ['array-map', 'op-spread', 'array-with', 'idea-immutability', 'make-remove-item', 'make-toggle-item', 'object-reference'],
    kw: '배열 객체 수정 하나만 바꾸기 특정 항목 업데이트 불변 업데이트 상태 배열 수정 update 원본 유지 체크 표시',
  },
  {
    id: 'make-toggle-item', name: '있으면 빼고 없으면 넣기', ko: '눌러서 고르고 풀기', cat: 'snip', lv: 2, kind: 'make',
    easy: '목록에 있으면 빼고, 없으면 넣어요. 날씨 단추를 눌러 골랐다가 다시 눌러 풀거나, 마음에 든 곳을 담았다 뺄 때 써요.',
    pro: 'Set 의 delete() 는 정말로 지웠으면 true, 없어서 못 지웠으면 false 를 돌려줘요. 그래서 있는지 먼저 물을 것 없이, 못 지웠을 때만 add() 로 넣어요. 새로 넣은 것은 맨 뒤로 가요. 늘 같은 차례로 보이려면, 전체 목록을 filter() 로 걸러서 고른 것만 그려요. 화면에서는 단추에 aria-pressed 를 붙여야 낭독기도 눌린 것을 알려 줘요. 여럿을 고르는 칸이면 체크 상자가 더 알맞아요.',
    tips: ['객체를 넣으면 매번 새것으로 쳐서 빠지지 않고 쌓여요. 번호만 담아요.', '처음부터 Set 으로 들고 있으면 배열과 오갈 일이 없어요. 저장할 때만 [...picked] 로 펼쳐요.'],
    code: `function toggle(list = [], item) {
  const next = new Set(list);
  if (!next.delete(item)) next.add(item);
  return [...next];
}

const picked = ['맑음', '흐림'];
console.log(toggle(picked, '비'));
console.log(toggle(picked, '맑음'));

// 단추를 네 번 눌렀을 때
let liked = [];
for (const id of [7, 3, 7, 5]) {
  liked = toggle(liked, id);
  console.log(\`\${id}번을 눌러요:\`, liked);
}`,
    see: ['set-add', 'set', 'make-filter', 'make-like', 'html:aria-pressed', 'html:input-checkbox', 'make-update-item'],
    kw: '토글 toggle 배열 추가 삭제 선택 해제 즐겨찾기 찜하기 필터 고르기 다시 누르면 취소 껐다 켜기',
  },
  {
    id: 'make-rotate', name: '한 칸씩 돌리기', ko: '월요일부터 시작하기', cat: 'snip', lv: 2, kind: 'make',
    easy: '앞에서 몇 개를 떼어 뒤에 붙여요. 일요일부터 적은 요일을 월요일부터로 바꾸거나, 당번을 한 사람씩 돌릴 때 써요.',
    pro: '길이로 나눈 나머지만큼만 옮겨서 몇 바퀴를 돌려도 맞아요. 음수를 넣으면 거꾸로 돌아요. slice() 가 음수를 뒤에서부터 세어 주기 때문이에요. 빈 배열이면 나머지가 NaN 인데, slice() 는 이것을 0 으로 봐서 오류 없이 빈 배열이 나와요. 이번 차례인 하나만 알면 될 때는 돌릴 것 없이 names.at(week % names.length) 로 꺼내요. 목록을 새로 만들지 않아서, 끝없이 넘기는 사진에도 알맞아요.',
    tips: ['list.push(list.shift()) 로도 한 칸 돌지만 원본이 바뀌어요.', '요일을 월요일부터 놓았으면 getDay() 의 번호와 한 칸 어긋나요. (date.getDay() + 6) % 7 로 자리를 찾아요.'],
    code: `function rotate(list = [], steps = 1) {
  const at = steps % list.length;
  return [...list.slice(at), ...list.slice(0, at)];
}

const days = ['일', '월', '화', '수', '목', '금', '토'];
console.log(rotate(days));
console.log(rotate(days, -1).join(' '));
console.log(rotate(days, 15).join(' '), rotate([]));

// 설거지 당번: 주마다 한 사람씩 앞으로 와요
const names = ['봄', '여름', '가람'];
for (const week of [0, 1, 2, 3]) {
  console.log(\`\${week + 1}주: \${rotate(names, week).join(', ')}\`);
}`,
    see: ['array-slice', 'op-remainder', 'make-week-start', 'make-carousel', 'date-day-of-week', 'make-clamp'],
    kw: '배열 회전 rotate 배열 밀기 요일 순서 바꾸기 월요일 시작 당번 정하기 돌아가며 순환 앞으로 당기기',
  },
  {
    id: 'make-array-equal', name: '두 배열이 같은지', ko: '칸마다 견주기', cat: 'snip', lv: 2, kind: 'make', since: 2023,
    easy: '두 배열에 같은 값이 같은 차례로 들었는지 봐요. 차례는 따지지 않고 든 것만 같은지도 따로 볼 수 있어요. 퀴즈의 답이나 고른 목록을 견줄 때 써요.',
    pro: '길이부터 견줘요. every() 로 앞 배열만 돌면 [1, 2] 와 [1, 2, 3] 도 같다고 나와요. 칸끼리는 === 로 견주니 글자와 숫자가 든 목록에 맞아요. 차례를 따지지 않을 때는 둘을 같은 규칙으로 줄 세운 뒤 견줘요. 둘을 Set 으로 바꿔 견주는 방법은 겹친 것이 있는 목록에 쓰지 않아요. [1, 1, 2] 와 [1, 2, 2] 가 같아져 버려요. 칸마다 객체나 배열이 들었으면 속까지 견주는 함수가 있어야 해요.',
    tips: ['JSON.stringify() 로 바꿔 견주면 틀릴 때가 있어요. NaN 과 undefined 가 모두 null 로 적혀서 다른 배열도 같다고 해요.', 'NaN 이 들었으면 똑같은 배열도 거짓이에요. === 대신 Object.is() 로 견주면 참이 돼요.'],
    code: `function isSameList(a = [], b = []) {
  return a.length === b.length && a.every((item, i) => item === b[i]);
}

// 차례는 달라도 든 것이 같은지
function hasSameItems(a = [], b = []) {
  return isSameList(a.toSorted(), b.toSorted());
}

console.log(isSameList([3, 5], [3, 5]));
console.log([3, 5] === [3, 5]);

const answer = ['서울', '제주'];
const picked = ['제주', '서울'];
console.log(isSameList(answer, picked), hasSameItems(answer, picked));
console.log(hasSameItems([1, 1, 2], [1, 2, 2]), isSameList([], []));`,
    see: ['make-deep-equal', 'why-object-compare', 'array-every', 'array-to-sorted', 'object-reference', 'op-strict-equal'],
    kw: '배열 비교 배열 같은지 확인 배열 === false 나와요 순서 상관없이 비교 정답 확인 isEqual 똑같은 배열',
  },
  {
    id: 'make-table-fill', name: '가로세로 칸 만들기', ko: '좌석표와 바둑판', cat: 'snip', lv: 2, kind: 'make',
    easy: '줄 수와 칸 수를 주면 배열 안에 배열이 든 표를 만들어요. 좌석표나 바둑판처럼 가로세로로 놓인 것을 담을 때 써요.',
    pro: '바깥 Array.from() 이 줄을, 안쪽이 칸을 만들어요. 칸마다 cellAt() 을 부르며 줄과 칸의 번호를 넘겨줘서, 자리에 맞는 값을 넣을 수 있어요. 꺼낼 때는 줄이 먼저예요. board[1][2] 는 둘째 줄의 셋째 칸이고, 화면의 자리로 치면 board[y][x] 예요. new Array(3).fill([]) 로 만들면 세 줄이 배열 하나를 나눠 써서, 한 칸만 고쳐도 모든 줄이 바뀌어요. 여기서는 줄마다 새로 만들어서 그럴 일이 없어요.',
    tips: ['옆 칸을 살필 때는 board[y - 1]?.[x] 로 적어요. 없는 줄에서 칸을 꺼내면 오류가 나요.', '사본은 board.map((row) => [...row]) 로 만들어요. [...board] 는 줄마다의 배열을 원본과 같이 써요.'],
    code: `function makeGrid(rows, cols, cellAt = () => 0) {
  return Array.from({ length: rows }, (_, row) =>
    Array.from({ length: cols }, (_, col) => cellAt(row, col))
  );
}

const seatName = (row, col) => \`\${'ABC'[row]}\${col + 1}\`;
console.log(makeGrid(2, 3, seatName));
console.log(makeGrid(2, 2), makeGrid(0, 3));

// 한 칸을 고쳐도 다른 줄은 그대로예요
const board = makeGrid(3, 3, () => '□');
board[1][1] = '■';
for (const row of board) {
  console.log(row.join(' '));
}`,
    see: ['array-from', 'why-fill-shared', 'make-transpose', 'make-seat-picker', 'make-omok', 'array-fill'],
    kw: '2차원 배열 만들기 이차원 배열 초기화 격자 바둑판 grid matrix 행과 열 좌석 배치 표 만들기',
  },
  {
    id: 'make-transpose', name: '줄과 칸 바꾸기', ko: '가로줄을 세로줄로', cat: 'snip', lv: 2, kind: 'make',
    easy: '표의 가로줄을 세로줄로 바꿔요. 도시마다 적어 둔 기온을 날마다 적은 표로 바꿔서, 그날 가장 추웠던 기온을 구할 때 써요.',
    pro: '첫 줄이 새 표의 첫 칸들이 돼요. 첫 줄 셋째 칸에 있던 값은 셋째 줄 첫 칸으로 가고, 두 번 바꾸면 원래대로 돌아와요. 줄마다 길이가 다르면 가장 긴 줄에 맞추고, 모자란 자리는 undefined 로 남겨요. 바꾼 뒤에는 세로로 놓였던 값이 배열 하나에 모여서 Math.min(...temps) 처럼 바로 셈해요. 표를 옆으로 돌리는 것과는 달라요. 시계 방향으로 돌리려면, 바꾼 뒤에 줄마다 뒤집어요.',
    tips: ['한 줄뿐인 표도 [[2, 7, 9]] 처럼 두 겹으로 넣어요. [2, 7, 9] 를 넣으면 빈 배열이 나와요.', '첫 칸에 도시 이름이 들었으면 이름도 같이 돌아가요. 셈하기 전에 slice(1) 로 떼어 내요.'],
    code: `function transpose(table = []) {
  const width = Math.max(0, ...table.map((row) => row.length));
  return Array.from({ length: width }, (_, i) => table.map((row) => row[i]));
}

// 한 줄이 한 도시예요: 월, 화, 수의 기온
const byCity = [
  [2, -3, 4],
  [9, 7, 8],
];
console.log(transpose(byCity));

const days = ['월', '화', '수'];
for (const [i, temps] of transpose(byCity).entries()) {
  console.log(\`\${days[i]}요일은 \${Math.min(...temps)}도부터\`);
}
console.log(transpose([[1, 2], [3]]), transpose([]));`,
    see: ['array-from', 'array-map', 'make-table-fill', 'make-rotate-grid', 'make-zip', 'make-csv'],
    kw: '행 열 바꾸기 전치 행렬 transpose 표 뒤집기 가로 세로 바꾸기 세로줄 합계 구하기 2차원 배열 열 꺼내기',
  },
  {
    id: 'make-all-pairs', name: '나올 수 있는 모든 짝', ko: '하나씩 골라 모두 엮기', cat: 'snip', lv: 2, kind: 'make',
    easy: '여러 목록에서 하나씩 골라, 나올 수 있는 조합을 모두 만들어요. 도시마다 1박과 2박의 값을 견주거나, 옷의 크기와 색을 모두 늘어놓을 때 써요.',
    pro: '빈 줄 하나에서 시작해서, 목록을 만날 때마다 지금까지의 줄에 하나씩 붙여 늘려요. 수학에서는 곱집합이라고 해요. 이름처럼 개수가 곱으로 늘어서, 열 개짜리 목록이 넷이면 만 줄이에요. 하나라도 빈 목록이면 결과도 비어요. 한 목록 안에서 둘씩 묶을 때는 자기보다 뒤에 있는 것과만 짝지어요. 그래야 봄과 여름, 여름과 봄이 따로 나오지 않아요. 모두가 한 번씩 만나는 대진표를 이렇게 만들어요.',
    tips: ['안 되는 조합은 만든 뒤에 filter() 로 걸러요. 다 찬 방을 뺄 때 이렇게 해요.', '몇 가지인지만 알면 되면 목록의 길이를 모두 곱해요. 만들어서 셀 필요가 없어요.', '이름표가 붙은 결과가 편하면 map(([city, stay]) => ({ city, stay })) 를 이어 붙여요.'],
    code: `function allPairs(...lists) {
  return lists.reduce(
    (rows, list) => rows.flatMap((row) => list.map((item) => [...row, item])),
    [[]]
  );
}

const cities = ['제주', '부산'];
const stays = ['1박', '2박'];
console.log(allPairs(cities, stays));

const withRide = allPairs(cities, stays, ['기차', '버스', '배']);
console.log(withRide.length, withRide[0]);
console.log(allPairs(cities, []));

// 한 목록 안에서 둘씩: 모두가 한 번씩 만나요
const names = ['봄', '여름', '가람'];
const matches = names.flatMap((a, i) => names.slice(i + 1).map((b) => [a, b]));
console.log(matches);`,
    see: ['array-flat-map', 'array-reduce', 'make-permutation', 'make-subsets', 'op-rest', 'op-spread'],
    kw: '곱집합 cartesian product 모든 조합 경우의 수 옵션 조합 색상 사이즈 대진표 리그전 둘씩 짝짓기',
  },
  {
    id: 'make-weighted-pick', name: '확률대로 뽑기', ko: '무거울수록 자주 나오게', cat: 'snip', lv: 2, kind: 'make',
    easy: '자주 나올 것과 드물게 나올 것을 정해 두고 하나를 뽑아요. 맑음 6, 흐림 3, 비 1 로 적으면 열 번에 여섯 번꼴로 맑음이 나와요.',
    pro: '무게의 합보다 작은 수를 하나 고르고, 앞에서부터 무게를 더해 가요. 더한 값이 고른 수를 처음 넘는 곳이 뽑힌 것이에요. 맑음이 0 부터 6 까지, 흐림이 6 부터 9 까지를 차지하는 셈이라 무게만큼 자주 걸려요. 합은 100 이 아니어도 되고 무게가 소수여도 돼요. 0 인 것은 한 번도 안 나와요. 모두 0 이거나 비어 있으면 undefined 가 나와요. 앞에 무엇이 나왔든 다음 확률은 그대로라서, 같은 것이 연달아 나와도 고장이 아니에요.',
    tips: ['1% 는 백 번에 꼭 한 번이라는 뜻이 아니에요. 백 번을 뽑아도 셋에 한 명쯤은 한 번도 못 봐요.', '상품이 걸린 뽑기는 서버에서 해요. 브라우저에서 도는 코드는 보는 사람이 고칠 수 있어요.'],
    code: `function weightedPick(weights = {}) {
  const entries = Object.entries(weights);
  const total = entries.reduce((sum, [, weight]) => sum + weight, 0);
  const point = Math.random() * total;
  let end = 0;
  for (const [name, weight] of entries) {
    end += weight;
    if (point < end) return name;
  }
}

const chances = { 맑음: 6, 흐림: 3, 비: 1 };
console.log(weightedPick(chances));

// 만 번 뽑아서 정말 6 대 3 대 1 인지 세어 봐요
const hits = { 맑음: 0, 흐림: 0, 비: 0 };
for (let i = 0; i < 10000; i++) {
  hits[weightedPick(chances)] += 1;
}
console.log(hits);
console.log(weightedPick({ 눈: 0 }), weightedPick({}));`,
    see: ['math-random', 'make-random-pick', 'make-draw-lots', 'make-roulette', 'object-entries', 'make-random-int'],
    kw: '가중치 랜덤 확률 뽑기 가챠 가중 추첨 weighted random 당첨 확률 퍼센트 확률 드물게 나오게',
  },
  {
    id: 'make-draw-lots', name: '제비뽑기', ko: '뽑은 것은 빼고 뽑기', cat: 'snip', lv: 2, kind: 'make',
    easy: '한 번 뽑은 제비는 통에서 빠져서 다시 안 나와요. 맡을 일을 정하거나 자리를 뽑을 때처럼, 사람이 차례로 하나씩 뽑는 일에 써요.',
    pro: '남은 제비를 left 에 담아 두고, 뽑을 때마다 splice() 로 꺼내 없애요. left 는 돌려받은 함수만 볼 수 있어요. 이런 함수를 클로저라고 해요. 그래서 밖에서 남은 것을 들여다보거나 바꿀 수 없고, 통을 여러 개 만들어도 서로 섞이지 않아요. 다 뽑으면 undefined 가 나와요. 한꺼번에 나눠 줄 거면 통째로 섞어 앞에서부터 주는 것과 같아요. 사람마다 누르는 때가 다르면 이 꼴이 편해요.',
    tips: ['제비가 사람보다 적으면 뒤에 뽑는 사람은 undefined 를 받아요. 모자란 만큼 꽝을 넣어 둬요.', '비었을 때 처음 목록으로 다시 채우면, 모두 한 번씩 나온 뒤에야 같은 것이 또 나와요. 노래 섞어 듣기에 좋아요.', '화면을 새로 고치면 통이 처음으로 돌아가요. 이어서 뽑아야 하면 남은 제비를 저장해 둬요.'],
    code: `function makeLots(list = []) {
  const left = [...list];
  return () => {
    const at = Math.floor(Math.random() * left.length);
    return left.splice(at, 1)[0];
  };
}

const names = ['봄', '여름', '가람'];
const draw = makeLots(['운전', '요리', '사진']);
console.log(names.map((name) => [name, draw()]));
console.log(draw());

// 통마다 따로예요. 네 번 뽑으면 넷이 한 번씩 나와요
const seat = makeLots(['A1', 'A2', 'B1', 'B2']);
const seats = Array.from({ length: 4 }, () => seat());
console.log(seats);`,
    see: ['closure', 'array-splice', 'make-random-pick', 'make-shuffle', 'make-weighted-pick', 'make-ladder'],
    kw: '제비뽑기 추첨 중복 없이 뽑기 안 겹치게 랜덤 역할 정하기 자리 뽑기 비복원 추출 한 번씩만',
  },
  {
    id: 'make-omit', name: '빈 칸 빼고 담기', ko: '조건에 맞는 칸 빼기', cat: 'snip', lv: 2, kind: 'make',
    easy: '객체에서 안 적은 칸처럼 조건에 맞는 것을 빼고, 나머지만 담은 새 객체를 만들어요. 적은 것만 서버에 보내거나 주소에 붙일 때 써요.',
    pro: '짝으로 풀어 거른 뒤 다시 객체로 묶어요. 0 과 false 는 사람이 고른 값이라 남겨요. 흔히 적는 filter(([, value]) => value) 는 이 둘까지 빼 버려요. JSON.stringify() 는 undefined 인 칸은 알아서 빼지만, null 과 빈 글은 그대로 보내요. 뺄 이름을 이미 알면 const { memo, ...rest } = form 이 더 짧아요. delete 로 지우면 원본이 바뀌니, 화면이 같이 쓰는 객체에는 쓰지 않아요.',
    tips: ['고치는 화면에서는 조심해요. 적혀 있던 글을 지운 것도 빈 값이라, 빼고 보내면 서버에는 옛 글이 남아요.', '바깥 한 겹만 봐요. 안에 든 객체의 빈 칸은 그대로 남아요.', '빈칸만 친 글은 비지 않은 것으로 나와요. trim() 으로 다듬은 뒤에 걸러요.'],
    code: `const isBlank = (value) =>
  value === undefined || value === null || value === '';

function omitBy(obj = {}, drops = isBlank) {
  const kept = Object.entries(obj).filter(
    ([name, value]) => !drops(value, name)
  );
  return Object.fromEntries(kept);
}

const form = { city: '제주', days: 0, memo: '', hotel: null };
console.log(omitBy(form));

const query = new URLSearchParams(omitBy(form));
console.log(\`?\${query}\`);

// 이름을 보고 뺄 수도 있어요. 밑줄로 시작하는 칸은 화면에서만 써요
const trip = { city: '부산', _open: true, _step: 2 };
console.log(omitBy(trip, (value, name) => name.startsWith('_')));
console.log(omitBy({}), omitBy({ memo: '' }));`,
    see: ['make-pick', 'object-entries', 'object-from-entries', 'json-stringify', 'op-delete', 'url-search-params', 'make-is-empty'],
    kw: 'omit 속성 제거 빈 값 제거 null 제거 undefined 제거 빈 문자열 제거 특정 키 빼기 객체 필터',
  },
  {
    id: 'make-map-values', name: '값마다 바꾼 객체', ko: '이름은 그대로 두기', cat: 'snip', lv: 2, kind: 'make',
    easy: '객체의 이름은 그대로 두고 값만 하나씩 바꿔 새 객체를 만들어요. 도시마다 적은 기온에 모두 도를 붙이거나, 묶음마다 개수를 셀 때 써요.',
    pro: '객체에는 map() 이 없어요. 그래서 짝으로 풀어 값만 바꾼 뒤 다시 묶어요. 바꾸는 함수에 이름도 둘째로 넘겨서, 이름에 따라 다르게 바꿀 수 있어요. 2024년부터 쓸 수 있는 Object.groupBy() 와 잘 맞아요. 묶은 결과는 이름마다 배열이 든 객체라, 배열을 개수나 합계로 바꾸면 바로 표가 돼요. 이름까지 바꾸려면 짝의 앞 칸도 바꿔서 돌려주게 고쳐요.',
    tips: ['바꾸는 함수에서 return 을 빠뜨리면 이름만 남고 값이 모두 undefined 가 돼요.', 'Map 에는 이 함수를 못 써요. new Map([...map].map(([k, v]) => [k, v * 2])) 꼴로 적어요.'],
    code: `function mapValues(obj = {}, change = (value) => value) {
  return Object.fromEntries(
    Object.entries(obj).map(([name, value]) => [name, change(value, name)])
  );
}

const temps = { 서울: -3, 부산: 5, 제주: 9 };
const addUnit = (temp) => \`\${temp}도\`;
console.log(mapValues(temps, addUnit));

const trips = [
  { city: '제주', cost: 240000 },
  { city: '부산', cost: 95000 },
  { city: '제주', cost: 180000 },
];
const byCity = Object.groupBy(trips, (trip) => trip.city);
console.log(mapValues(byCity, (list) => list.length));

const sumCost = (list) => list.reduce((sum, trip) => sum + trip.cost, 0);
console.log(mapValues(byCity, sumCost));
console.log(mapValues({}, sumCost));`,
    see: ['object-entries', 'object-from-entries', 'array-map', 'object-group-by', 'make-group', 'make-invert'],
    kw: '객체 map 객체 값 변환 mapValues 객체 순회하며 바꾸기 그룹별 합계 묶음마다 개수 값만 바꾸기',
  },
  {
    id: 'make-invert', name: '이름과 값 뒤집기', ko: '값으로 이름 찾기', cat: 'snip', lv: 2, kind: 'make',
    easy: "객체의 이름과 값을 서로 바꿔요. '맑음' 으로 sunny 를 찾던 표를 뒤집으면 sunny 로 '맑음' 을 찾을 수 있어요. 코드와 우리말을 오갈 때 써요.",
    pro: "객체는 이름으로 값을 찾기는 쉽지만, 값으로 이름을 찾으려면 처음부터 훑어야 해요. 거꾸로도 자주 찾으면 뒤집은 표를 하나 만들어 둬요. 이름 자리로 간 값은 글자로 바뀌어요. 숫자 1 은 '1' 이 되고, 객체는 모두 '[object Object]' 가 돼요. 값을 그대로 열쇠로 쓰려면 Map 에 담아요. 같은 값이 여럿이면 뒤의 이름만 남아요. 모두 남기려면 2024년부터 쓸 수 있는 Object.groupBy() 로 묶어요.",
    tips: ['뒤집기 전에 값이 서로 다른지 봐요. 같은 값이 있으면 오류 없이 하나가 사라져요.', "names['constructor'] 처럼 물려받은 이름은 표에 없는데도 값이 나와요. 사람이 적은 말로 찾을 때는 Object.hasOwn() 으로 먼저 물어요."],
    code: `function invert(obj = {}) {
  return Object.fromEntries(
    Object.entries(obj).map(([name, value]) => [value, name])
  );
}

const codes = { 맑음: 'sunny', 흐림: 'cloudy', 비: 'rain' };
console.log(invert(codes));

const names = invert(codes);
console.log(names.rain, names.snow ?? '모르는 날씨');

// 같은 값이 여럿이면 뒤의 것만 남아요. 묶으면 모두 남아요
const today = { 서울: '비', 부산: '맑음', 제주: '비' };
console.log(invert(today));
console.log(Object.groupBy(Object.keys(today), (city) => today[city]));`,
    see: ['object-from-entries', 'object-entries', 'idea-lookup-table', 'map', 'object-group-by', 'make-map-values', 'object-has-own'],
    kw: '키 값 바꾸기 객체 뒤집기 invert 역매핑 값으로 키 찾기 반대로 찾기 코드표 key value 교환',
  },
  {
    id: 'make-get-path', name: "'trip.hotel.name' 으로 꺼내기", ko: '점 따라 안쪽 값 찾기', cat: 'snip', lv: 2, kind: 'make',
    easy: '점으로 이은 글을 따라 들어가 안쪽 값을 꺼내요. 없는 칸을 만나도 오류가 나지 않고 대신할 값을 줘요. 표의 칸마다 꺼낼 곳을 글자로 적어 둘 때 써요.',
    pro: '점에서 끊은 이름을 하나씩 따라 들어가요. 중간에 null 이나 undefined 를 만나면 ?. 가 오류 대신 undefined 를 줘요. 배열의 칸도 번호로 따라가요. 길을 코드에 바로 적을 수 있으면 saved.trip?.hotel?.name 이 나아요. 편집기가 오타를 잡아 주고, 이름을 바꿀 때도 같이 바뀌어요. 그래서 번역 글이나 표의 설정처럼 길이 글자로 적혀 있을 때만 써요. 마지막이 ?? 라서 찾은 값이 null 이어도 대신할 값이 나와요.',
    tips: ["'days[1]' 꼴은 못 읽어요. path.replace(/\\[(\\d+)\\]/g, '.$1') 로 점 꼴로 바꿔서 넘겨요.", '이름에 점이 든 칸은 찾지 못해요. 그런 자료면 길을 글자 대신 배열로 받아요.', 'constructor 처럼 물려받은 이름도 따라가요. 사용자가 적은 글을 넘길 때는 Object.hasOwn() 으로 하나씩 물으며 들어가요.'],
    code: `function getPath(obj, path = '', fallback) {
  const value = path.split('.').reduce((at, name) => at?.[name], obj);
  return value ?? fallback;
}

const saved = {
  trip: { hotel: { name: '바다' } },
  days: ['공항', '시장'],
};
console.log(getPath(saved, 'trip.hotel.name'));
console.log(getPath(saved, 'trip.bus.name', '아직 없어요'));
console.log(getPath(saved, 'days.1'), getPath(null, 'days.1'));

// 표의 칸마다 어디서 꺼낼지 글자로 적어 둬요
const columns = { 숙소: 'trip.hotel.name', '둘째 날': 'days.1' };
for (const [title, path] of Object.entries(columns)) {
  console.log(title, getPath(saved, path));
}`,
    see: ['op-optional-chaining', 'op-nullish', 'string-split', 'array-reduce', 'property-access', 'make-flatten-object', 'idea-null-safety'],
    kw: '중첩 객체 접근 깊은 값 꺼내기 문자열로 속성 접근 lodash get 경로 path undefined 오류 안 나게 안쪽 값',
  },
  {
    id: 'make-is-empty', name: '비었는지 알기', ko: '빈 글, 빈 배열, 빈 객체', cat: 'snip', lv: 2, kind: 'make',
    easy: '글, 배열, 객체가 비었는지 한 가지 방법으로 물어요. 결과가 없을 때 안내를 보여 주거나 안 적은 칸을 찾을 때 써요. 0 은 비지 않은 것으로 봐요.',
    pro: '!value 로는 알 수 없어요. 빈 배열과 빈 객체는 참으로 치고, 적어 둔 0 은 거짓으로 치기 때문이에요. 그래서 종류마다 다르게 물어요. 글은 빈칸을 떼고, 배열은 length, Map 과 Set 은 size, 객체는 칸의 수를 봐요. 보통 객체인지는 toString() 이 주는 이름표로 알아내요. Object.groupBy() 가 주는 객체에는 constructor 가 없어서, 그것으로 물으면 놓쳐요. 날짜나 파일처럼 모르는 종류는 비지 않은 것으로 쳐요.',
    tips: ['안 적은 숫자 칸은 Number() 로 바꾸기 전에 물어요. 빈 글을 바꾸면 0 이 돼서, 진짜로 적은 0 과 구별할 수 없어요.', "안쪽까지는 안 봐요. { city: '' } 는 칸이 하나 있으니 비지 않았다고 해요.", '배열인 줄 아는 곳에서는 list.length === 0 이 더 분명해요. 무엇이 올지 모르는 곳에만 써요.'],
    code: `function isEmpty(value) {
  if (value === null || value === undefined) return true;
  if (typeof value === 'string') return value.trim() === '';
  if (Array.isArray(value)) return value.length === 0;
  if (value instanceof Map || value instanceof Set) return value.size === 0;
  const tag = Object.prototype.toString.call(value);
  return tag === '[object Object]' && Object.keys(value).length === 0;
}

const values = ['', [], {}, 0];
console.log(values.map((v) => isEmpty(v)));

const more = [null, '  ', new Set(), '비', false, new Date()];
console.log(more.map((v) => isEmpty(v)));

const found = [];
console.log(isEmpty(found) ? '찾은 곳이 없어요' : found.length);`,
    see: ['truthy-falsy', 'why-empty-array-true', 'array-length', 'object-keys', 'why-number-empty', 'make-omit'],
    kw: '빈 객체 확인 빈 배열 확인 빈 값 체크 isEmpty 비어 있는지 객체가 비었는지 null undefined 빈 문자열',
  },
  {
    id: 'make-flatten-object', name: '한 겹으로 펴기', ko: '점으로 이은 이름표', cat: 'snip', lv: 2, kind: 'make',
    easy: "겹겹이 든 객체를 한 겹으로 펴요. hotel 안의 room, 그 안의 floor 는 'hotel.room.floor' 라는 칸 하나가 돼요. 표로 만들거나 두 설정을 견줄 때 써요.",
    pro: '값이 보통 객체면 지금까지의 이름 뒤에 점을 붙여 자기 자신을 다시 부르고, 아니면 그대로 담아요. 얼마나 깊은지 몰라도 끝까지 들어가요. 배열은 값 하나로 쳐서 펴지 않아요. 번호까지 이름에 넣고 싶으면 배열도 들어가게 isPlain() 을 넓혀요. 번역 글을 담은 파일이나 표의 제목 줄이 흔히 이런 꼴이에요. 이렇게 지은 이름으로 원래 객체의 값을 찾을 때는, 점을 따라 들어가는 함수를 써요.',
    tips: ['빈 객체는 담을 칸이 없어서 사라져요. 있었다는 것이 중요하면 먼저 확인해요.', "이름에 벌써 점이 들어 있으면 다른 칸과 겹칠 수 있어요. 그런 자료면 '/' 처럼 이름에 안 쓰는 글자로 이어요.", '자기 자신을 품은 객체를 넣으면 끝없이 들어가다 오류가 나요.'],
    code: `const isPlain = (x) => x?.constructor === Object;

function flatten(obj = {}, path = '') {
  const parts = Object.entries(obj).map(([name, value]) => {
    const full = path ? \`\${path}.\${name}\` : name;
    return isPlain(value) ? flatten(value, full) : { [full]: value };
  });
  return Object.assign({}, ...parts);
}

const trip = { city: '제주', hotel: { room: { floor: 7 } } };
console.log(flatten(trip));

// 펴 놓으면 안쪽까지 한 번에 견줄 수 있어요
const before = flatten({ alarm: { rain: true, hour: 8 }, city: '서울' });
const after = flatten({ alarm: { rain: true, hour: 7 }, city: '서울' });
const changed = Object.keys(after).filter((key) => before[key] !== after[key]);
console.log(changed);
console.log(flatten({ memo: {}, tags: ['비'] }), flatten({}));`,
    see: ['recursion', 'object-entries', 'object-assign', 'make-get-path', 'make-diff-object', 'array-flat'],
    kw: '객체 평탄화 flatten 중첩 객체 펴기 점 표기 dot notation 깊은 객체 한 줄로 번역 파일 키 json 펼치기',
  },
  {
    id: 'make-diff-object', name: '달라진 칸 찾기', ko: '고친 것만 모으기', cat: 'snip', lv: 2, kind: 'make',
    easy: '고치기 전과 뒤의 객체를 견줘서 달라진 칸만 [앞, 뒤] 로 모아요. 저장 단추를 켤지 정하거나, 바뀐 것만 서버에 보낼 때 써요.',
    pro: '두 객체를 펼쳐 겹쳐서 이름을 빠짐없이 모은 뒤, 값이 다른 칸만 담아요. 한쪽에만 있는 칸도 나오고, 없던 쪽은 undefined 예요. 빈 객체가 나오면 바뀐 것이 없다는 뜻이에요. Object.is() 로 견줘서 NaN 이 들어 있어도 달라졌다고 하지 않아요. 바깥 한 겹만 봐요. 안에 든 배열이나 객체는 속이 같아도 새로 만든 것이면 달라졌다고 나와요. 안쪽 객체까지 보려면 한 겹으로 편 것을 넣어요.',
    tips: ["입력 칸에서 온 값은 글자라서 3 과 '3' 이 달라졌다고 나와요. 종류를 맞춘 뒤 견줘요.", '지운 칸은 뒤가 undefined 예요. JSON 에서는 그 칸이 빠지거나 null 이 되니, 지웠다는 표시를 따로 정해요.'],
    code: `function diff(before = {}, after = {}) {
  const changed = {};
  for (const name of Object.keys({ ...before, ...after })) {
    if (!Object.is(before[name], after[name])) {
      changed[name] = [before[name], after[name]];
    }
  }
  return changed;
}

const saved = { city: '제주', days: 3, memo: '' };
const form = { city: '제주', days: 4, memo: '우산' };
console.log(diff(saved, form));

// 서버에는 바뀐 칸의 새 값만 보내요
const names = Object.keys(diff(saved, form));
const body = names.map((name) => [name, form[name]]);
console.log(JSON.stringify(Object.fromEntries(body)));

const same = Object.keys(diff(saved, { ...saved })).length === 0;
console.log(same ? '저장할 것이 없어요' : '저장해요');
console.log(diff({ memo: '우산' }, { temp: NaN }), diff({}, {}));`,
    see: ['object-is', 'object-keys', 'op-spread', 'make-deep-equal', 'make-difference', 'make-flatten-object', 'make-autosave'],
    kw: '객체 비교 바뀐 값 찾기 변경된 필드 수정된 것만 전송 diff PATCH 저장 버튼 활성화 변경 감지',
  },
  {
    id: 'make-capitalize', name: '첫 글자만 크게', ko: '영어 이름과 제목', cat: 'snip', lv: 2, kind: 'make',
    easy: '영어의 첫 글자를 대문자로 바꿔요. 낱말마다 첫 글자를 크게 해서 제목처럼 만들 수도 있어요. 한글은 그대로예요.',
    pro: "첫 글자만 떼어 toUpperCase() 로 바꾸고 나머지를 이어 붙여요. charAt(0) 은 빈 글에서도 빈 글을 줘요. text[0] 으로 꺼내면 undefined 라서 오류가 나요. 낱말마다 바꿀 때 \\b 로 찾으면 따옴표 뒤의 s 까지 커져요. 그 자리도 낱말의 시작으로 보기 때문이에요. 그래서 맨 앞이거나 빈칸 바로 뒤인 글자만 골라요. 나머지 글자는 건드리지 않아서 TV 는 TV 로 남아요.",
    tips: ['화면에서만 낱말마다 크게 보이면 되면 CSS 의 text-transform: capitalize 로 충분해요. 원래 글은 그대로 남아요.', '모두 대문자로 온 글은 toLowerCase() 로 낮춘 뒤에 넣어요.', '영어 제목에서는 of 나 the 를 작게 쓰기도 해요. 이 함수는 그런 규칙까지는 몰라요.'],
    code: `function capitalize(text = '') {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function titleCase(text = '') {
  return text.replace(/(^|\\s)\\S/g, (start) => start.toUpperCase());
}

console.log(capitalize('jeju island'));
console.log(titleCase("jeju's old town"));
console.log(capitalize('SEOUL'.toLowerCase()), capitalize('TV'));
console.log([capitalize(''), capitalize('제주')]);

// \\b 로 찾으면 따옴표 뒤의 s 까지 커져요
console.log("jeju's".replace(/\\b[a-z]/g, (letter) => letter.toUpperCase()));`,
    see: ['string-to-upper-case', 'string-char-at', 'css:text-transform', 'regex-word-boundary', 'regex-replace-fn', 'make-camel-kebab'],
    kw: '첫 글자 대문자 앞글자 대문자 capitalize title case 영어 제목 단어마다 대문자 맨 앞만 크게',
  },
  {
    id: 'make-palindrome', name: '거꾸로 읽어도 같은지', ko: '기러기와 토마토', cat: 'snip', lv: 2, kind: 'make', since: 2022,
    easy: '앞에서 읽으나 뒤에서 읽으나 같은 말인지 봐요. 빈칸과 문장 부호는 빼고 견줘서 문장도 알아봐요. 이런 말을 회문이라고 해요.',
    pro: "글자와 숫자만 남기고 소문자로 맞춘 뒤, 앞에서 i 번째와 뒤에서 i 번째를 견줘요. 하나라도 다르면 every() 가 거기서 멈춰요. clean 을 뒤집어 통째로 견줘도 답은 같아요. split('') 대신 [...clean] 으로 나누면, 드문 한자처럼 두 칸을 차지하는 글자가 반으로 쪼개지지 않아요. \\p{L} 은 어느 나라 글자든 찾고, \\p{N} 은 숫자를 찾아요. 이 표기는 정규식 끝에 u 나 v 를 붙여야 알아들어요.",
    tips: ['빈 글과 한 글자짜리도 참이에요. 놀이에 쓸 거면 두 글자 이상인지 먼저 봐요.', '맥에서 온 파일 이름처럼 자음과 모음이 나뉜 한글은 틀리게 나와요. normalize() 로 합친 뒤에 넣어요.'],
    code: `function isPalindrome(text = '') {
  const clean = text.toLowerCase().replace(/[^\\p{L}\\p{N}]/gu, '');
  const letters = [...clean];
  return letters.every((letter, i) => letter === letters.at(-1 - i));
}

const words = ['기러기', '제주도', '토마토'];
console.log(words.map((word) => isPalindrome(word)));

console.log(isPalindrome('다시 합창합시다!'));
console.log(isPalindrome('Never odd or even'), isPalindrome(''));
console.log(isPalindrome('2030-03-02'), isPalindrome('2030-03-03'));

const split = '기러기'.normalize('NFD');
console.log(isPalindrome(split), isPalindrome(split.normalize()));`,
    see: ['string-iterate', 'array-at', 'array-every', 'string-normalize', 'array-reverse', 'regex-unicode', 'make-two-pointers'],
    kw: '회문 팰린드롬 palindrome 거꾸로 해도 같은 문자열 뒤집기 코딩 테스트 앞뒤가 똑같은 말',
  },
  {
    id: 'make-strip-html', name: '태그 떼고 글만', ko: 'HTML 에서 글자만 꺼내기', cat: 'snip', lv: 2, kind: 'make', html: '', tok: ['stripHtml'],
    easy: 'HTML 에서 태그를 모두 떼고 읽을 글만 남겨요. 꾸밈이 든 글을 목록에 한 줄로 미리 보여 주거나, 글자 수를 셀 때 써요.',
    pro: '브라우저에게 HTML 로 읽게 한 뒤 글자만 꺼내요. 정규식으로 태그처럼 생긴 곳을 지우면 속성에 든 > 에서 잘못 끊기고, &amp; 같은 글자 표시도 그대로 남아요. DOMParser 로 읽은 문서는 화면과 떨어져 있어서 script 가 돌지 않고 그림도 받지 않아요. 빈 div 의 innerHTML 에 넣어 꺼내는 방법은 화면에 붙이지 않아도 img 의 onerror 가 돌아서 위험해요. 줄이 바뀌던 곳에는 빈칸을 넣어 앞뒤 낱말이 붙지 않게 했어요.',
    tips: ['꺼낸 글을 다시 innerHTML 에 넣지 않아요. 글자로 적혀 있던 <img> 가 그때 진짜 태그가 돼요. textContent 로 넣어요.', 'Node 에는 DOMParser 가 없어요. 서버에서는 HTML 을 읽는 라이브러리를 써요.', '화면에 있는 요소라면 innerText 를 읽어요. 숨긴 글은 빼고, 보이는 대로 줄을 바꿔 줘요.'],
    code: `const LINES = 'p, div, li, br, td, th, h1, h2, h3, h4, h5, h6';

function stripHtml(html = '') {
  const doc = new DOMParser().parseFromString(html, 'text/html');
  doc.querySelectorAll('script, style').forEach((el) => el.remove());
  // 앞뒤 낱말이 붙지 않게 줄이 바뀌던 곳에 빈칸을 넣어요
  doc.querySelectorAll(LINES).forEach((el) => el.after(' '));
  return doc.body.textContent.replace(/\\s+/g, ' ').trim();
}

const memo = '<p>내일은 <b>비</b></p><p>우산 &amp; 장화</p>';
console.log(stripHtml(memo));

// 정규식으로 지우면 속성에 든 > 에서 끊기고 &amp; 가 남아요
const photo = '<img alt="10도 > 5도">맑음 &amp; 바람';
console.log(photo.replace(/<[^>]*>/g, ''));
console.log(stripHtml(photo));
console.log([stripHtml(''), stripHtml('그냥 글')]);`,
    see: ['dom-parser', 'text-content', 'inner-html', 'idea-xss', 'make-escape-html', 'find-tag', 'make-shorten'],
    kw: 'HTML 태그 제거 태그 없애기 텍스트만 추출 strip tags 정규식 태그 삭제 본문 미리보기 innerText 태그제거 html태그제거',
  },
  {
    id: 'make-slug', name: '주소에 쓸 이름 만들기', ko: '제목을 줄표로 잇기', cat: 'snip', lv: 2, kind: 'make',
    easy: "글의 제목을 '제주-여행-첫째-날' 처럼 주소에 넣기 좋은 이름으로 바꿔요. 빈칸과 기호는 줄표 하나로 바꾸고, 앞뒤에 남은 줄표는 떼요.",
    pro: '글자와 숫자가 아닌 것이 이어진 곳을 줄표 하나로 바꿔요. é 처럼 위에 기호가 붙은 글자는 NFD 로 나눠 기호만 지우면 e 가 남아요. 이때 한글도 자음과 모음으로 나뉘어서 NFC 로 다시 합쳐요. 한글 주소도 잘 열려요. 다만 주소창에서 복사하면 %EC%A0%9C 처럼 길어지니, 짧게 나눌 주소면 영어 이름을 따로 지어요. 같은 제목이 또 나오면 뒤에 2, 3 을 붙여 겹치지 않게 해요.',
    tips: ['제목을 고쳐도 주소는 그대로 둬요. 주소가 바뀌면 남이 걸어 둔 링크가 끊겨요.', '기호뿐인 제목은 빈 글이 돼요. 그때 대신 쓸 이름을 정해 둬요.', "'12-제주-여행' 처럼 번호를 앞에 넣으면 뒤의 이름이 바뀌어도 번호로 찾을 수 있어요."],
    code: `function slugify(text = '') {
  return text
    .normalize('NFD')
    .replace(/[\\u0300-\\u036f]/g, '')
    .normalize('NFC')
    .toLowerCase()
    .replace(/[^\\p{L}\\p{N}]+/gu, '-')
    .replace(/^-|-$/g, '');
}

console.log(slugify('제주 여행, 첫째 날!'));
console.log(slugify('Café & Bar 2026'), [slugify('!!!')]);

const used = new Set();
function uniqueSlug(title) {
  const base = slugify(title) || '이름-없음';
  let slug = base;
  for (let n = 2; used.has(slug); n++) slug = \`\${base}-\${n}\`;
  used.add(slug);
  return slug;
}

const titles = ['제주 여행', '제주 여행!', '?'];
console.log(titles.map((title) => uniqueSlug(title)));
console.log(encodeURIComponent('제주'));`,
    see: ['string-normalize', 'string-replace', 'regex-unicode', 'encode-uri-component', 'make-random-id', 'make-camel-kebab'],
    kw: '슬러그 slug 주소 이름 URL 만들기 제목을 주소로 퍼머링크 permalink 한글 주소 띄어쓰기 하이픈',
  },
  {
    id: 'make-truncate-middle', name: '가운데를 줄이기', ko: '파일 이름의 끝까지 보이게', cat: 'snip', lv: 2, kind: 'make',
    easy: '긴 파일 이름의 가운데를 … 로 줄여서 앞과 끝을 모두 보여 줘요. 끝을 자르면 사라지는 번호와 .jpg 같은 꼬리가 그대로 보여요.',
    pro: '… 한 글자를 뺀 나머지를 앞과 뒤로 나눠 가져요. 홀수면 앞이 한 글자 더 길어요. 뒤쪽을 slice(-tail) 로 뜨면 tail 이 0 일 때 글 전체가 나와요. -0 은 0 이라서 처음부터 끝까지라는 뜻이 되거든요. 그래서 시작할 자리를 길이에서 빼서 구해요. 맥에서 온 파일 이름은 자음과 모음이 나뉘어 있기도 해요. normalize() 로 합치지 않으면 글자 한가운데가 끊겨요. CSS 의 text-overflow 에는 가운데를 줄이는 값이 없어요.',
    tips: ['줄이고 나면 서로 다른 파일이 똑같아 보일 수 있어요. 전체 이름을 볼 수 있는 곳을 하나 둬요.', '낭독기는 줄인 글을 그대로 읽어요. 링크나 단추에 쓸 때는 aria-label 에 전체 이름을 적어요.'],
    code: `function shortenMiddle(text = '', max = 20) {
  const letters = [...text.normalize()];
  if (letters.length <= max) return text;
  const tail = Math.floor((max - 1) / 2);
  const head = max - 1 - tail;
  const start = letters.slice(0, head).join('');
  const end = letters.slice(letters.length - tail).join('');
  return \`\${start}…\${end}\`;
}

const file = '제주여행_마지막날_바다사진_최종.jpg';
console.log(shortenMiddle(file, 16));
console.log(shortenMiddle('바다.jpg', 16), shortenMiddle('가나다라', 2));

// 맥의 파일 이름처럼 자모가 나뉜 글도 글자대로 줄여요
const mac = '제주여행사진'.normalize('NFD');
console.log(mac.length, shortenMiddle(mac, 5));`,
    see: ['make-shorten', 'string-normalize', 'string-slice', 'css:text-overflow', 'make-file-size', 'intl-segmenter'],
    kw: '가운데 말줄임 중간 생략 파일명 줄이기 확장자 보이게 truncate middle ellipsis 긴 이름 앞뒤만 보이게',
  },
] satisfies JsEntry[]

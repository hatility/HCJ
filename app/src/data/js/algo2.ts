// 만들기 · 셈하는 법 둘째 묶음: 줄 세우기 · 수 · 글 · 표 · 이어진 것 · 놀이의 수. algo.ts 처럼 걸음마다 콘솔에 찍어요
import type { JsEntry } from '../../types'

export default [
  {
    id: 'idea-divide-conquer', name: '분할 정복', ko: '나누어 풀기', cat: 'algo', lv: 3, kind: 'idea',
    easy: '큰 문제를 같은 꼴의 작은 문제로 나누고, 작은 답을 모아 큰 답을 만들어요. 더 나눌 것이 없으면 답이 바로 나와요. 줄 세우기나 찾기가 이렇게 빨라져요.',
    pro: '나누기, 작은 것 풀기, 합치기의 세 걸음이에요. 반씩 나누면 백만 개도 스무 번 만에 하나가 남아요. 층마다 합치는 데 n 걸음이 들면 모두 O(n log n) 이에요. 모두와 모두를 견주는 O(n²) 은 1024개에 백만 걸음이 넘지만, 나누어 풀면 만 걸음쯤이에요. 다만 예시의 가장 따뜻한 날처럼 한 번 훑으면 끝나는 일은 나눠도 견주는 횟수가 같아요. 차례를 보여 주려고 쉬운 일을 골랐어요. 작은 문제끼리 겹치면 같은 것을 거듭 풀게 돼요. 그때는 푼 답을 적어 두는 동적 계획법이 맞아요.',
    tips: ['고르게 나눠야 빨라요. 하나와 나머지 전부로 나누면 층이 n 개나 되어서 O(n²) 으로 돌아가요.', 'slice() 로 나누면 그때마다 새 배열이 생겨요. 아주 큰 배열이면 시작과 끝 번호만 넘겨요.', '나눈 일은 서로 기다리지 않아요. 무거운 셈이면 Worker 여럿에게 한 덩이씩 맡길 수 있어요.'],
    code: `// 반씩 나눠 저마다 가장 따뜻한 날을 찾고, 둘을 견줘 올라와요
function warmest(temps, depth = 0) {
  if (temps.length < 2) return temps[0];
  const pad = '  '.repeat(depth);
  console.log(\`\${pad}나누기: \${temps.join(' ')}\`);
  const middle = Math.floor(temps.length / 2);
  const left = warmest(temps.slice(0, middle), depth + 1);
  const right = warmest(temps.slice(middle), depth + 1);
  const best = Math.max(left, right);
  console.log(\`\${pad}합치기: \${left}, \${right} 가운데 \${best}\`);
  return best;
}

console.log(warmest([12, 18, 9, 21]));

// 줄 세우기처럼 합칠 때마다 n 걸음이 드는 일의 걸음 수
const allPairs = (n) => n * n;
const halving = (n) => (n < 2 ? 0 : 2 * halving(n / 2) + n);
const sizes = [8, 64, 1024];
console.log('모두 견주기:', sizes.map(allPairs));
console.log('나누어 풀기:', sizes.map(halving));`,
    see: ['make-merge-sort', 'make-binary-search', 'make-fast-power', 'recursion', 'idea-dynamic-programming', 'idea-big-o'],
    kw: '분할 정복 분할정복 divide and conquer 반으로 나누기 재귀 알고리즘 설계 토너먼트 병합 문제 쪼개기',
  },
  {
    id: 'idea-dynamic-programming', name: '동적 계획법', ko: '한 번 푼 것 적어 두기', cat: 'algo', lv: 3, kind: 'idea',
    easy: '작은 문제의 답을 표에 적어 두고, 큰 문제는 적힌 답을 읽어서 풀어요. 같은 셈을 두 번 하지 않아서, 한참 걸릴 일이 금방 끝나요. 이름은 어렵지만 표 채우기예요.',
    pro: '큰 답이 작은 답으로 만들어지고, 같은 작은 답이 여러 번 필요할 때 써요. 예시에서 한 칸에 오는 길은 위 칸과 왼쪽 칸의 길을 더한 수예요. 적어 두지 않으면 열 줄 열 칸에도 9만 번 넘게 부르지만, 적어 두면 칸 수만큼인 백 번이면 돼요. 스무 줄 스무 칸이면 700억 번과 400번으로 벌어져요. 작은 쪽부터 표를 채워도 되고, 재귀로 풀면서 푼 답을 적어 둬도(메모이제이션) 돼요. 걸리는 시간은 칸의 수에 한 칸을 채우는 일을 곱한 만큼이에요. 표가 너무 커질 만큼 칸이 많으면 쓰지 못해요.',
    tips: ['한 칸이 무엇을 뜻하는지 말로 먼저 적어요. 여기까지 오는 길의 수처럼 뜻이 서면 채우는 식은 금방 나와요.', '맨 처음 칸을 채우지 않으면 뒤가 모두 틀려요. 예시의 맨 윗줄과 맨 왼쪽은 곧장 오는 길 하나뿐이라 1 이에요.', '바로 윗줄만 읽는 표라면 한 줄만 들고 덮어써도 돼요. 칸이 몇백만 개면 메모리가 크게 줄어요.'],
    code: `// 오른쪽과 아래로만 갈 때 칸마다 오는 길이 몇 가지인지 적어요
function countRoutes(rows, cols) {
  const table = [];
  for (let y = 0; y < rows; y++) {
    const row = [];
    for (let x = 0; x < cols; x++) {
      const edge = y === 0 || x === 0;
      row.push(edge ? 1 : table[y - 1][x] + row[x - 1]);
    }
    table.push(row);
    console.log(row.join(' '));
  }
  return table;
}
console.log(countRoutes(3, 4));

// 적어 두지 않으면 같은 칸을 자꾸 다시 셈해요
let calls = 0;
function slowRoutes(y, x) {
  calls += 1;
  if (y === 0 || x === 0) return 1;
  return slowRoutes(y - 1, x) + slowRoutes(y, x - 1);
}
console.log('열 줄 열 칸:', slowRoutes(9, 9), \`\${calls}번 부름\`);`,
    see: ['make-fibonacci', 'make-knapsack', 'make-lcs', 'make-coin-change', 'memoize', 'idea-divide-conquer'],
    kw: '동적 계획법 다이나믹 프로그래밍 dynamic programming DP 점화식 메모이제이션 표 채우기 경로의 수 격자 길 찾기',
  },
  {
    id: 'idea-greedy', name: '탐욕법', ko: '그때그때 가장 좋은 것', cat: 'algo', lv: 3, kind: 'idea',
    easy: '앞일을 내다보지 않고 지금 가장 좋아 보이는 것을 골라 가요. 빠르고 쉽지만 늘 맞지는 않아요. 무엇을 가장 좋다고 볼지에 따라 답이 달라져요.',
    pro: '하루에 구경을 가장 많이 하려면 일찍 끝나는 것부터 골라요. 일찍 끝날수록 뒤에 시간이 많이 남아서, 이 규칙은 언제나 가장 많이 골라요. 일찍 시작하는 것부터 보면 예시처럼 긴 섬 구경에 묶여 두 곳밖에 못 가요. 줄 세우기가 O(n log n), 고르기가 O(n) 이라 십만 곳도 금방이에요. 규칙이 맞는지는 짐작으로 알기 어려워요. 작은 자료로 모든 묶음을 다 해 본 답과 견줘 보고, 하나라도 어긋나면 동적 계획법으로 바꿔요. 다익스트라와 최소 신장 트리도 맞는 규칙을 찾은 탐욕법이에요. 욕심쟁이라고도 불러요.',
    tips: ['가장 짧은 것부터 골라도 틀릴 때가 있어요. 11시부터 13시까지 하는 구경이 12시에 이어지는 앞뒤 둘을 함께 막아요.', '한 번 고른 것은 되돌리지 않아요. 고른 것을 물려야 답이 나오는 문제라면 백트래킹을 써요.', '끝나는 때와 시작하는 때가 같으면 이어 갈 수 있다고 봐요. 옮겨 가는 시간이 들면 free 에 그만큼 더해요.'],
    code: `// 앞에서부터 보며, 앞의 구경과 안 겹치면 바로 골라요
function plan(tours) {
  const picked = [];
  let free = 0;
  for (const [name, from, to] of tours) {
    const fits = from >= free;
    console.log(\`\${name} \${from}~\${to}시\`, fits ? '고름' : '겹침');
    if (!fits) continue;
    picked.push(name);
    free = to;
  }
  return picked;
}

const tours = [
  ['해변', 13, 15],
  ['섬', 9, 14],
  ['시장', 10, 11],
  ['박물관', 14, 17],
  ['등대', 11, 13],
];
const byEnd = tours.toSorted((a, b) => a[2] - b[2]);
console.log('일찍 끝나는 것부터:', plan(byEnd));

const byStart = tours.toSorted((a, b) => a[1] - b[1]);
console.log('일찍 시작하는 것부터:', plan(byStart));`,
    see: ['make-coin-change', 'make-spanning-tree', 'make-dijkstra', 'make-knapsack', 'idea-dynamic-programming', 'array-to-sorted', 'make-roman-number'],
    kw: '그리디 알고리즘 greedy 욕심쟁이 탐욕 알고리즘 회의실 배정 activity selection 일정 고르기 최적해 반례',
  },
  {
    id: 'idea-backtracking', name: '백트래킹', ko: '가 보고 아니면 돌아오기', cat: 'algo', lv: 3, kind: 'idea',
    easy: '하나씩 골라 가다가 안 되겠으면, 마지막에 고른 것을 빼고 다음 것을 넣어 봐요. 미로에서 막힌 길을 만나면 갈림길로 되돌아오는 것과 같아요.',
    pro: '고르기, 들어가기, 되돌리기가 한 벌이에요. 예시에서는 push(), 자기 부르기, pop() 이 그 셋이에요. 다 만들어 보는 것과 다른 점은 안 될 갈래를 일찍 접는 거예요. 남은 돈보다 비싼 입장권은 넣어 보지도 않아요. 스무 장이면 묶음이 백만 가지가 넘지만, 예산이 두세 장 값이면 천 번쯤 넣어 보고 끝나요. 그래도 가장 나쁠 때는 하나가 늘 때마다 두 배씩 걸려요. 스도쿠나 자리 배치처럼 규칙이 까다로워서 일찍 접히는 문제에 맞아요. 몇 가지인지만 세는 문제라면 동적 계획법이 대개 더 빨라요.',
    tips: ['넣는 줄과 빼는 줄은 짝이에요. pop() 을 빠뜨리면 예시의 답에 9000 과 2000 이 남아 예산을 훌쩍 넘어요.', '답을 담을 때는 [...picked] 로 떠서 담아요. 그대로 담으면 되돌릴 때 담아 둔 답까지 비워져요.', '비싼 것부터 넣으면 답에 더 빨리 닿아요. 답이 없는 예산이면 어떤 차례로 넣어도 똑같이 다 뒤져요.'],
    code: `// 예산을 꼭 맞게 쓰는 입장권 묶음을 찾아요
function spend(prices, budget, from = 0, picked = []) {
  if (budget === 0) return [...picked];
  const pad = '  '.repeat(picked.length);
  for (let i = from; i < prices.length; i++) {
    const left = budget - prices[i];
    if (left < 0) continue;
    picked.push(prices[i]);
    console.log(\`\${pad}\${prices[i]} 넣기, 남은 돈 \${left}\`);
    const found = spend(prices, left, i + 1, picked);
    if (found) return found;
    picked.pop();
    console.log(\`\${pad}\${prices[i]} 빼고 돌아가기\`);
  }
  return null;
}

console.log(spend([9000, 7000, 6000, 5000, 2000], 13000));`,
    see: ['make-n-queens', 'make-sudoku', 'make-subsets', 'make-permutation', 'make-dfs', 'recursion'],
    kw: '백트래킹 backtracking 되돌아가기 완전 탐색 가지치기 재귀 조합 합 찾기 미로 찾기 예산 맞추기 부분집합 합',
  },
  {
    id: 'make-selection-sort', name: '골라 놓는 정렬', ko: '선택 정렬', cat: 'algo', lv: 3, kind: 'make',
    easy: '남은 것 가운데 가장 작은 것을 골라 앞에서부터 차례로 놓아요. 한 바퀴에 자리를 한 번만 바꿔서, 견주는 것보다 옮기는 것이 더 힘든 일에 어울려요.',
    pro: '견주는 횟수는 늘 n(n - 1) ÷ 2 번이에요. 5개면 10번, 10개면 45번이라 자료가 두 배가 되면 네 배쯤 걸려요(O(n²)). 이미 줄 서 있어도 똑같이 다 견줘요. 그때 한 바퀴로 끝나는 거품 정렬이나 끼워 넣기 정렬보다 느려요. 대신 자리 바꾸기는 많아야 n - 1 번이에요. 멀리 떨어진 둘을 맞바꾸다 보면 같은 값끼리의 차례가 뒤집힐 수 있어요(불안정 정렬). 원리를 배울 때 쓰고, 실무에서는 sort() 를 불러요.',
    tips: ['가장 작은 값이 아니라 그 자리 번호를 기억해요. 값만 알면 어디와 맞바꿔야 할지 몰라요.', '가장 가벼운 셋만 필요하면 세 바퀴만 돌고 멈춰요. 앞의 세 자리는 이미 끝났어요.', '천 개까지는 눈 깜짝할 사이지만 십만 개면 몇 초나 멈춰 있어요. sort() 는 그때도 금방 끝나요.'],
    code: `function selectionSort(list) {
  const sorted = [...list];
  for (let i = 0; i < sorted.length - 1; i++) {
    let min = i;
    for (let j = i + 1; j < sorted.length; j++) {
      if (sorted[j] < sorted[min]) min = j;
    }
    [sorted[i], sorted[min]] = [sorted[min], sorted[i]];

    // [ ] 안은 자리가 정해진 것이에요
    const done = sorted.slice(0, i + 1).join(' ');
    console.log(\`[\${done}]\`, sorted.slice(i + 1).join(' '));
  }
  return sorted;
}

// 짐 무게(kg)
const bags = [23, 15, 4, 19, 8];
console.log(selectionSort(bags));`,
    see: ['make-bubble-sort', 'make-insertion-sort', 'make-heap', 'array-sort', 'destructuring-array', 'idea-big-o', 'make-counting-sort'],
    kw: '선택정렬 셀렉션 소트 selection sort 가장 작은 값 고르기 정렬 알고리즘 구현 불안정 정렬 비교 횟수',
  },
  {
    id: 'make-counting-sort', name: '세어서 정렬', ko: '계수 정렬', cat: 'algo', lv: 3, kind: 'make',
    easy: '값끼리 견주지 않고, 값마다 몇 번 나왔는지 세어 둔 뒤 작은 값부터 그 수만큼 꺼내요. 기온이나 별점처럼 나올 수 있는 값이 몇 가지 안 될 때 아주 빨라요.',
    pro: '자료가 n 개, 가장 작은 값부터 가장 큰 값까지의 폭이 k 면 O(n + k) 예요. 폭이 그대로면 자료가 두 배일 때 두 배만 걸려요. 견주어 줄 세우는 방법은 아무리 잘 짜도 보통 n log n 의 벽에 걸리는데, 이 방법은 견주지 않아서 그 벽이 없어요. 대신 폭만큼 칸이 필요해요. 1 과 1억이 함께 있으면 칸도 1억 개라 쓰지 않아요. 세어 둔 수만큼 값을 새로 적는 것이라 이름표가 붙은 객체에는 안 맞아요. 그때는 수 대신 배열을 칸마다 두고 담아요.',
    tips: ['가장 작은 값을 0번 칸으로 삼아요. 그래야 영하의 기온처럼 음수가 섞여도 돼요.', '소수는 맞는 칸이 없어서 조용히 사라지거나 오류가 나요. 18.5도가 섞였으면 모두 10 을 곱해 세고, 꺼낼 때 나눠요.', 'Math.min(...list) 는 자료가 수만 개를 넘으면 오류가 날 수 있어요. 큰 자료에 쓰는 방법이라 reduce() 로 구해요.'],
    code: `function countingSort(list) {
  if (list.length === 0) return [];
  const min = list.reduce((a, b) => Math.min(a, b));
  const max = list.reduce((a, b) => Math.max(a, b));
  const counts = new Array(max - min + 1).fill(0);
  for (const n of list) counts[n - min] += 1;
  console.log(\`\${min}도부터 센 수:\`, counts);

  const sorted = [];
  for (const [i, count] of counts.entries()) {
    for (let c = 0; c < count; c++) sorted.push(min + i);
    console.log(\`\${min + i}도 \${count}번:\`, sorted.join(' '));
  }
  return sorted;
}

const temps = [2, -1, 3, 2, 0, -1, 2];
console.log(countingSort(temps));`,
    see: ['make-selection-sort', 'make-merge-sort', 'make-count-by', 'array-sort', 'array-fill', 'idea-big-o'],
    kw: '계수정렬 카운팅 소트 counting sort 버킷 정렬 개수 세기 점수 정렬 별점 선형 시간 빠른 정렬 알고리즘',
  },
  {
    id: 'make-two-pointers', name: '양쪽에서 좁혀 오기', ko: '투 포인터', cat: 'algo', lv: 3, kind: 'make',
    easy: '작은 것부터 줄 세운 배열의 양 끝을 하나씩 짚어요. 둘의 합이 모자라면 왼쪽을, 넘치면 오른쪽을 한 칸 안으로 옮겨요. 남은 돈에 딱 맞는 두 가지를 고를 때 써요.',
    pro: '한 걸음에 한 칸씩 좁혀져서 많아야 n - 1 번이면 끝나요(O(n)). 둘씩 다 더해 보면 O(n²) 이라, 천 개일 때 50만 번쯤과 천 번의 차이예요. 합이 모자랄 때 왼쪽 값을 버려도 되는 까닭은, 남은 것 가운데 가장 큰 값과 더해도 모자랐기 때문이에요. 그래서 줄 서 있지 않으면 틀려요. 줄을 세울 수 없으면 지나온 값을 Set 에 적어 두고, 모자란 만큼의 값이 있었는지 물어요. 줄 선 배열 둘을 하나로 합칠 때도 이렇게 두 곳을 짚어요.',
    tips: ['left < right 에 = 을 붙이면 한 칸을 두 번 써요. 8000원짜리 하나로 16000원을 만들었다고 해요.', '예산 안에서 가장 비싼 짝을 찾을 때는 바로 멈추지 말고, 합이 예산 안일 때마다 가장 큰 것을 적어 둬요.', '맞는 짝을 모두 찾으려면 찾을 때마다 양쪽을 함께 옮겨요. 같은 값이 이어지면 건너뛰어야 같은 짝이 또 안 나와요.'],
    code: `function findPair(prices, budget) {
  let left = 0;
  let right = prices.length - 1;
  while (left < right) {
    const sum = prices[left] + prices[right];
    console.log(\`\${prices[left]} + \${prices[right]} = \${sum}\`);
    if (sum === budget) return [prices[left], prices[right]];
    if (sum < budget) left += 1;
    else right -= 1;
  }
  return null;
}

// 입장권 값. 작은 것부터 줄 서 있어야 해요
const prices = [3000, 5000, 8000, 12000, 15000, 20000];
console.log(findPair(prices, 20000));
console.log(findPair(prices, 16000));`,
    see: ['make-sliding-window', 'make-binary-search', 'make-merge-sort', 'set', 'while', 'idea-big-o'],
    kw: '투포인터 two pointers 두 수의 합 two sum 합이 되는 두 수 찾기 짝 찾기 정렬된 배열 예산 맞추기 양끝',
  },
  {
    id: 'make-kadane', name: '가장 큰 구간의 합', ko: '카데인 알고리즘', cat: 'algo', lv: 3, kind: 'make',
    easy: '오르내린 수가 이어질 때 어디부터 어디까지 더해야 가장 큰지 찾아요. 앞에서 이어 온 합이 0 이하로 떨어지면 버리고, 다음 수부터 새로 시작해요.',
    pro: '어느 날에서 끝나는 가장 큰 합은 둘 가운데 하나예요. 앞날의 합에 오늘을 잇거나, 오늘부터 새로 시작해요. 앞의 합이 0 이하면 이어 봐야 득이 없어요. 한 번만 훑어서 O(n) 이에요. 시작과 끝을 모두 바꿔 가며 견주면 O(n²) 이라, 한 해치만 넣어도 6만 번이 넘을 일을 365번으로 끝내요. 날마다 오르내린 기온을 넣으면 가장 많이 오른 때가, 값이 바뀐 폭을 넣으면 언제 사서 언제 팔면 가장 남는지가 나와요. 모두 음수면 가장 덜 내린 하루가 답이에요.',
    tips: ['처음 답을 0 으로 두면, 모두 음수일 때 있지도 않은 0 이 나와요. 첫 값부터 답으로 삼아요.', '며칠짜리 구간인지 정해져 있으면 창 밀기가 더 간단해요. 이 방법은 길이를 모를 때 써요.', '곱이 가장 큰 구간은 이대로 안 돼요. 음수끼리 곱하면 커지니, 가장 작은 곱도 함께 들고 가요.'],
    code: `function bestRun(list) {
  let best = { sum: -Infinity, from: 0, to: -1 };
  let sum = 0;
  let from = 0;
  for (const [i, n] of list.entries()) {
    if (sum <= 0) {
      sum = 0;
      from = i;
    }
    sum += n;
    if (sum > best.sum) best = { sum, from, to: i };
    console.log(\`\${i}번 \${n}: 이은 합 \${sum}, 가장 큰 합 \${best.sum}\`);
  }
  return list.slice(best.from, best.to + 1);
}

// 어제보다 몇 도 올랐는지. 음수는 내린 날이에요
const changes = [2, -5, 4, -1, 3, -6, 1];
console.log(bestRun(changes));
console.log('모두 내렸으면:', bestRun([-4, -1, -3]));`,
    see: ['make-sliding-window', 'make-prefix-sum', 'idea-dynamic-programming', 'array-entries', 'math-max', 'idea-big-o'],
    kw: '카데인 kadane 최대 부분합 연속 합 최대 구간 합 maximum subarray 가장 많이 오른 구간 언제 사고팔기',
  },
  {
    id: 'make-factorial', name: '팩토리얼', ko: '1 부터 n 까지 곱하기', cat: 'algo', lv: 2, kind: 'make', since: 2020,
    easy: '1 부터 그 수까지 모두 곱한 값이에요. 느낌표를 붙여 5! 처럼 적어요. 서로 다른 다섯을 한 줄로 세우는 방법이 몇 가지인지가 바로 이 수예요.',
    pro: '곱하기를 n 번쯤 하니 O(n) 이지만 값은 훨씬 가파르게 커져요. 10! 이 벌써 362만 8800이에요. 19! 부터는 안전한 정수를 넘고, 23! 부터는 끝자리가 정말로 틀려요. 171! 은 숫자로 담지 못해 Infinity 예요. BigInt 로 곱하면 자릿수가 얼마든 정확한 대신, 수가 길어질수록 곱하기 하나가 느려져요. 열 곳을 도는 차례를 다 견주려면 362만 번을 봐야 한다는 뜻이라, 다 해 보는 방법이 왜 금세 막히는지도 이 수로 알 수 있어요.',
    tips: ['0! 은 1 이에요. 아무도 없는 줄을 세우는 방법도 한 가지로 쳐요.', '조합의 수를 구하려고 팩토리얼 셋을 나누면 중간 값이 너무 커져요. 곱하고 나누기를 번갈아 하거나 파스칼 삼각형을 써요.', 'n * factorial(n - 1) 처럼 재귀로도 써요. 만 번쯤 깊어지면 콜 스택이 넘쳐서, 큰 수는 반복문이 안전해요.'],
    code: `function factorial(n) {
  if (!Number.isInteger(n) || n < 0) return NaN;
  let result = 1;
  for (let i = 2; i <= n; i++) {
    console.log(\`\${i}! = \${i} × \${result} = \${i * result}\`);
    result *= i;
  }
  return result;
}

// 큰 수는 BigInt 로 곱해야 끝자리까지 맞아요
function bigFactorial(n) {
  let result = 1n;
  for (let i = 2n; i <= n; i++) result *= i;
  return result;
}

console.log(factorial(5));
console.log('0! 은', factorial(0));

console.log('25! 은', bigFactorial(25));
console.log('숫자에 담으면', Number(bigFactorial(25)));`,
    see: ['make-permutation', 'make-pascal', 'recursion', 'bigint', 'number-max-safe', 'infinity'],
    kw: '팩토리얼 factorial 계승 n! 느낌표 수학 1부터 곱하기 경우의 수 줄 세우는 방법 재귀 연습 큰 수 곱셈',
  },
  {
    id: 'make-fast-power', name: '빠른 거듭제곱', ko: '지수를 반씩 줄이기', cat: 'algo', lv: 3, kind: 'make', since: 2020,
    easy: '3 의 13제곱을 하나하나 열두 번 곱하는 대신, 제곱하고 또 제곱해서 네 바퀴 만에 구해요. 지수를 반씩 줄여 가서 지수가 아주 커도 금방 끝나요.',
    pro: '13 이 8 + 4 + 1 인 것처럼 지수를 이진수로 쪼개서, 켜진 자리의 값만 답에 곱해요. 지수가 두 배가 되어도 한 바퀴만 더 돌아서 O(log n) 이고, 백만제곱도 스무 바퀴예요. 그냥 셈할 때는 ** 를 써요. 이 방법이 꼭 필요한 곳은 암호예요. 아주 큰 지수로 거듭제곱한 뒤 나머지를 구하는데, 다 곱하고 나서 나누면 수가 너무 길어요. 7 의 백만제곱만 해도 84만 자리가 넘어요. 곱할 때마다 나머지만 남기면 답은 같고 늘 짧은 수로 셈해요.',
    tips: ['지수에 0.5 를 넣으면 오류도 없이 1 이 나와요. 정수일 때만 쓰고, 제곱근은 Math.sqrt() 로 구해요.', '나머지를 남기며 곱할 때는 BigInt 를 써요. 숫자로 하면 곱한 값이 안전한 정수를 넘는 순간 나머지가 틀려요.', 'BigInt 는 나누면 소수점 아래를 버려요. 그래서 powerMod() 는 Math.floor() 없이 2n 으로 나눠요.'],
    code: `function power(base, exp) {
  if (exp < 0) return 1 / power(base, -exp);
  let result = 1;
  let square = base;
  for (let left = exp; left > 0; left = Math.floor(left / 2)) {
    if (left % 2 === 1) result *= square;
    console.log(\`남은 지수 \${left}, 제곱 \${square}, 답 \${result}\`);
    square *= square;
  }
  return result;
}

console.log(power(3, 13));

// 암호에서는 곱할 때마다 mod 로 나눈 나머지만 남겨요
function powerMod(base, exp, mod) {
  let result = 1n % mod;
  let square = base % mod;
  for (let left = exp; left > 0n; left /= 2n) {
    if (left % 2n === 1n) result = (result * square) % mod;
    square = (square * square) % mod;
  }
  return result;
}

console.log('7의 백만제곱 ÷ 13 의 나머지:', powerMod(7n, 1000000n, 13n));`,
    see: ['op-power', 'math-pow', 'make-binary-number', 'bigint', 'op-remainder', 'idea-divide-conquer'],
    kw: '거듭제곱 빨리 구하기 제곱 지수 분할 정복 거듭제곱 modpow 모듈러 거듭제곱 나머지 암호 exponentiation squaring',
  },
  {
    id: 'make-lcm', name: '최소공배수', ko: '다시 겹치는 때 찾기', cat: 'algo', lv: 2, kind: 'make',
    easy: '여러 수의 배수 가운데 처음으로 겹치는 수예요. 12분, 18분, 30분마다 떠나는 버스가 언제 다시 함께 떠나는지처럼, 되풀이되는 일이 겹치는 때를 찾아요.',
    pro: '두 수를 곱하고 최대공약수로 나눈 값이에요. 둘이 함께 가진 약수가 두 번 곱해지니 한 번을 떼는 거예요. 셋 이상은 앞의 답과 다음 수로 이어 가요. 배수를 하나씩 늘리며 겹치는 때를 찾아도 되지만, 함께 가진 약수가 없으면 작은 수만큼 되풀이해야 해요. 최대공약수로 구하면 수가 두 배로 커져도 한두 걸음만 더 들어요(O(log n)). 곱하기 전에 먼저 나눠야 중간 값이 덜 커져요. 0 의 배수는 0 뿐이라, 0 이 섞이면 0 으로 정해요.',
    tips: ['분수를 더할 때 맞추는 분모도 이 수예요. 1/4 과 1/6 은 12 로 맞춰요.', '빈 배열에 reduce(lcm) 을 부르면 오류가 나요. 비어 있을 수 있으면 reduce(lcm, 1) 로 첫 값을 줘요.', '답은 생각보다 빨리 커져요. 1 부터 20 까지의 최소공배수가 2억이 넘고, 41 까지면 안전한 정수도 넘어요.'],
    code: `function gcd(a, b) {
  return b ? gcd(b, a % b) : Math.abs(a);
}

function lcm(a, b) {
  if (!a || !b) return 0;
  const shared = gcd(a, b);
  const answer = Math.abs((a / shared) * b);
  console.log(\`\${a} × \${b} ÷ \${shared} = \${answer}\`);
  return answer;
}

// 10시에 함께 떠난 버스 셋이 몇 분마다 떠나는지예요
const minutes = [12, 18, 30];
console.log(minutes.reduce(lcm));

// 30분씩 늘려 보며 찾아도 같은 답이 나와요
let time = 30;
while (time % 12 || time % 18) time += 30;
console.log(\`\${time}분 뒤인 \${10 + time / 60}시에 다시 함께 떠나요\`);`,
    see: ['make-gcd', 'make-prime', 'array-reduce', 'op-remainder', 'number-max-safe', 'math-abs'],
    kw: '최소 공배수 lcm 공배수 구하기 배수 겹치는 날 동시에 만나는 시간 분모 맞추기 통분 여러 수의 최소공배수',
  },
  {
    id: 'make-pascal', name: '파스칼 삼각형', ko: '위의 두 수 더하기', cat: 'algo', lv: 2, kind: 'make',
    easy: '맨 위의 1 에서 시작해서, 바로 위의 두 수를 더해 아랫줄을 만들어요. 여기 적힌 수는 여럿 가운데 몇 개를 고르는 방법이 몇 가지인지를 알려 줘요.',
    pro: '줄과 칸을 0 부터 세면, 5번 줄의 2번 칸은 다섯에서 둘을 고르는 방법의 수예요. 새 하나가 늘면 그것을 빼고 고르거나 넣고 고르거나 둘 중 하나라서, 위의 두 수를 더하면 돼요. 줄은 바로 앞줄만 있으면 만들어요. n번 줄까지 다 채우면 O(n²) 이라 줄이 두 배면 네 배쯤 걸려요. 팩토리얼을 나누는 식보다 중간 값이 작아서, 답이 안전한 정수 안이면 늘 맞아요. 한 줄을 모두 더하면 2ⁿ 이에요. 하나하나 고르거나 말거나 한 묶음의 수와 같아요.',
    tips: ['맨 왼쪽 칸의 왼쪽 위는 없는 자리예요. undefined 를 더하면 NaN 이 되니 ?? 0 으로 채워요.', '홀수만 칠해 보면 삼각형 안에 작은 삼각형이 되풀이되는 그림이 나와요.', '고르는 수 하나만 알면 될 때는 표 대신 곱하고 나누기를 번갈아 해요. 다섯에서 둘은 5 ÷ 1 × 4 ÷ 2 예요.'],
    code: `function nextRow(row) {
  return [...row, 0].map((n, i) => (row[i - 1] ?? 0) + n);
}

function pascal(rows) {
  const triangle = [];
  let row = [1];
  for (let i = 0; i < rows; i++) {
    triangle.push(row);
    console.log(' '.repeat(rows - i - 1) + row.join(' '));
    row = nextRow(row);
  }
  return triangle;
}

console.log(pascal(5));

// n 개에서 k 개를 고르는 방법의 수
function choose(n, k) {
  let row = [1];
  for (let i = 0; i < n; i++) row = nextRow(row);
  return row[k] ?? 0;
}

console.log('다섯 곳에서 두 곳 고르기:', choose(5, 2));
console.log('마흔다섯에서 여섯 고르기:', choose(45, 6));`,
    see: ['make-permutation', 'make-subsets', 'make-factorial', 'idea-dynamic-programming', 'string-repeat', 'op-nullish'],
    kw: '파스칼의 삼각형 pascal triangle 이항 계수 조합의 수 nCr 구하기 별 찍기 삼각형 출력 로또 확률',
  },
  {
    id: 'make-roman-number', name: '로마 숫자', ko: '큰 수부터 빼며 적기', cat: 'algo', lv: 2, kind: 'make',
    easy: '큰 기호부터 뺄 수 있을 때까지 빼면서 적어요. 4 와 9 처럼 앞에서 빼는 꼴(IV, IX)도 기호 하나로 쳐서 표에 넣어 두면 쉬워요.',
    pro: '표의 열세 줄을 큰 것부터 한 번씩만 봐요. 그때그때 가장 큰 것을 집어도 늘 맞는 표라서 욕심쟁이 방법이 통해요. 한 기호는 많아야 세 번 이어지니, 수가 커져도 적는 글자는 열다섯을 넘지 않아요. 거꾸로 읽을 때는 뒤에 더 큰 기호가 오면 빼고, 아니면 더해요. 보통 쓰는 기호로는 1 부터 3999 까지만 적을 수 있어요. 0 을 적는 기호가 없고, 4000 부터는 글자 위에 줄을 긋는 것 같은 다른 약속이 있어야 해요.',
    tips: ['목록의 번호를 로마 숫자로 매기는 일은 CSS 의 list-style-type: upper-roman 이 해 줘요. 직접 바꾸지 않아도 돼요.', "한 글자로 된 로마 숫자(Ⅳ)도 있어요. normalize('NFKC') 를 부르면 I 와 V 두 글자로 풀려요.", '시계판에는 4 를 IV 대신 IIII 로 적은 것이 많아요. fromRoman() 은 그것도 4 로 읽어요.'],
    code: `const MARKS = {
  M: 1000, CM: 900, D: 500, CD: 400,
  C: 100, XC: 90, L: 50, XL: 40,
  X: 10, IX: 9, V: 5, IV: 4, I: 1,
};

function toRoman(n) {
  if (!Number.isInteger(n) || n < 1 || n > 3999) return null;
  let left = n;
  let text = '';
  for (const [mark, value] of Object.entries(MARKS)) {
    while (left >= value) {
      left -= value;
      text += mark;
      console.log(\`\${value} 빼기: \${text}, 남은 수 \${left}\`);
    }
  }
  return text;
}

function fromRoman(text) {
  const values = [...text].map((mark) => MARKS[mark]);
  return values.reduce(
    (sum, n, i) => (n < values[i + 1] ? sum - n : sum + n),
    0
  );
}

console.log(toRoman(49));
console.log(toRoman(2026));
console.log(['XLIX', 'MMXXVI'].map(fromRoman));`,
    see: ['idea-greedy', 'make-coin-change', 'make-binary-number', 'object-entries', 'string-normalize', 'css:list-style-type'],
    kw: '로마숫자 변환 roman numeral 로마 숫자 읽는 법 아라비아 숫자 바꾸기 IV IX XL 시계 숫자 만들기',
  },
  {
    id: 'make-collatz', name: '우박수', ko: '콜라츠 추측', cat: 'algo', lv: 2, kind: 'make', since: 2022,
    easy: '짝수면 반으로 나누고 홀수면 세 배 하고 1 을 더해요. 우박처럼 오르내리다가, 지금까지 해 본 수는 모두 1 로 떨어졌어요. 언제 끝날지 모르는 되풀이를 익히기 좋아요.',
    pro: '어떤 수에서 시작해도 1 이 되는지는 아직 아무도 증명하지 못했어요. 2 의 71제곱보다 작은 수는 컴퓨터로 모두 해 봤고, 어긋난 수가 없었어요. 걸음 수는 들쑥날쑥해요. 26 은 10걸음인데 27 은 111걸음이고, 9232 까지 치솟았다가 내려와요. 그래서 수가 커진다고 얼마나 더 걸릴지 말할 수 없어요. 미리 셀 수 없으니 for 로 횟수를 정하지 않고, while 로 1 이 될 때까지 돌려요.',
    tips: ['0 을 넣으면 0 만 되풀이해서 끝나지 않아요. 음수도 1 에 닿지 못하니 먼저 걸러요.', '여러 수의 걸음 수를 한꺼번에 구할 때는 지나온 수의 답을 Map 에 적어 둬요. 길이 금세 겹쳐서 훨씬 빨라요.', '끝날지 확신이 없는 반복문에는 걸음 수의 한도를 둬요. 한도에 닿으면 멈추고 알려야 화면이 굳지 않아요.'],
    code: `function hailstone(n) {
  if (!Number.isInteger(n) || n < 1) return [];
  const path = [n];
  while (path.at(-1) !== 1) {
    const now = path.at(-1);
    path.push(now % 2 === 0 ? now / 2 : now * 3 + 1);
  }
  return path;
}

// 우박이 떠 있는 높이만큼 칸을 그려요
for (const n of hailstone(3)) {
  console.log(String(n).padStart(2), '■'.repeat(n));
}
console.log(hailstone(3));

for (const start of [26, 27]) {
  const path = hailstone(start);
  const top = Math.max(...path);
  console.log(\`\${start}: \${path.length - 1}걸음, 가장 높이 \${top}\`);
}`,
    see: ['while', 'op-remainder', 'array-at', 'string-repeat', 'memoize', 'vs-for-while'],
    kw: '콜라츠 collatz 우박수열 3n+1 문제 수학 난제 짝수면 반 홀수면 세 배 while 반복문 연습 hailstone',
  },
  {
    id: 'make-anagram', name: '글자를 섞은 말', ko: '애너그램', cat: 'algo', lv: 2, kind: 'make',
    easy: '글자는 같고 차례만 다른 낱말끼리 모아요. 여행과 행여처럼요. 낱말마다 글자를 줄 세워 이름표를 만들면, 섞인 말끼리는 이름표가 똑같아요.',
    pro: '낱말을 둘씩 견주면 낱말이 두 배일 때 네 배가 걸려요. 이름표를 Map 의 키로 쓰면 낱말마다 한 번씩만 보면 돼서 두 배만 걸려요. 글자가 m 개인 낱말 n 개면 O(n × m log m) 이에요. 줄 세우는 대신 글자마다 몇 번 나왔는지 세어 견줘도 돼요. 낱말이 아니라 긴 글 둘을 견줄 때는 그쪽이 더 빨라요. 이름표에는 글자 수까지 그대로 들어 있어서, 있는 글자의 종류만 같은 말과는 섞이지 않아요.',
    tips: ['여러 낱말로 된 글은 띄어쓰기부터 지우고 견줘요. 안 그러면 빈칸도 글자로 쳐요.', '둘만 견줄 때는 길이부터 봐요. 길이가 다르면 줄 세울 것도 없이 아니에요.', "파일 이름에서 온 한글은 자모가 풀려 있을 수 있어요. normalize('NFC') 로 모은 뒤에 견줘요."],
    code: `const keyOf = (word) => [...word.toLowerCase()].sort().join('');

function groupAnagrams(words) {
  const groups = new Map();
  for (const word of words) {
    const key = keyOf(word);
    console.log(\`\${word}의 이름표는 \${key}\`);
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(word);
  }
  return [...groups.values()];
}

const words = ['여행', '박수', '기차', '행여', '수박', '차기'];
console.log(groupAnagrams(words));

console.log(keyOf('Listen'), keyOf('Silent'));
console.log('같은 글자인가요?', keyOf('Listen') === keyOf('Silent'));`,
    see: ['make-group', 'make-count-char', 'make-palindrome', 'string-iterate', 'map', 'string-normalize'],
    kw: '아나그램 anagram 철자 바꾸기 단어 섞기 같은 글자 다른 순서 글자 재배열 말장난 단어 묶기 문제',
  },
  {
    id: 'make-run-length', name: '되풀이 줄여 적기', ko: '런 렝스 부호화', cat: 'algo', lv: 2, kind: 'make', since: 2022,
    easy: '같은 글자가 이어지면 몇 번인지와 글자 하나로 줄여 적어요. 맑맑맑비비는 3맑2비가 돼요. 같은 색이 길게 이어지는 그림이나 기록을 작게 담을 때 써요.',
    pro: '앞에서부터 한 번 훑으면 끝나요(O(n)). 풀면 글자 하나 잃지 않고 처음 그대로 돌아오는 무손실 압축이에요. 이어지는 것이 없으면 오히려 길어져요. 가나다는 1가1나1다가 되어 두 배예요. 그래서 줄어들지 재어 보고 써요. 팩스는 한 줄에 흰 점과 검은 점이 몇 개씩 이어지는지를 이렇게 보내고, JPEG 그림도 이어진 0 을 줄일 때 이 생각을 써요. 보통 글을 작게 만들 때는 직접 짜지 말고 CompressionStream 을 써요.',
    tips: ['숫자가 든 글은 이 꼴로 못 담아요. 3122 가 3 번과 2 번인지 312 번인지 알 수 없어요. 횟수와 글자를 짝지은 배열로 둬요.', '한 번뿐인 글자는 1 을 빼고 적으면 덜 길어져요. 풀 때 숫자가 없으면 1 로 봐요.', '사진처럼 이웃한 점의 색이 조금씩 다르면 거의 안 줄어요. 로고나 글씨 그림에 어울려요.'],
    code: `function encode(text) {
  const runs = [];
  const write = () => runs.map((run) => run.count + run.ch).join('');
  for (const ch of text) {
    const last = runs.at(-1);
    if (last?.ch === ch) last.count += 1;
    else runs.push({ ch, count: 1 });
    console.log(\`\${ch} 읽고 나면 \${write()}\`);
  }
  return write();
}

const decode = (code) =>
  code.replace(/(\\d+)(\\D)/gu, (_, count, ch) => ch.repeat(count));

// 하루에 한 글자씩 적은 날씨예요
const skies = '맑맑맑비비흐흐흐';
console.log(encode(skies));
console.log(decode('3맑2비3흐'));
console.log('처음과 같나요?', decode('3맑2비3흐') === skies);`,
    see: ['make-group-run', 'make-count-char', 'compression-stream', 'regex-replace-fn', 'string-repeat', 'array-at'],
    kw: '런렝스 run length encoding RLE 문자열 압축 연속된 글자 세기 반복 문자 줄이기 aaabb a3b2 압축 풀기',
  },
  {
    id: 'make-edit-distance', name: '낱말 사이의 거리', ko: '편집 거리', cat: 'algo', lv: 3, kind: 'make', since: 2023,
    easy: '한 낱말을 몇 번 고쳐야 다른 낱말이 되는지 세요. 넣기, 빼기, 바꾸기를 한 번씩으로 쳐요. 잘못 친 말에 혹시 이것이냐고 물을 때, 가장 가까운 말을 이렇게 골라요.',
    pro: '앞부분끼리의 답을 표에 적어 가며 늘려요. 글자가 같으면 왼쪽 위 칸을 그대로 옮기고, 다르면 왼쪽, 위, 왼쪽 위 가운데 가장 작은 값에 1 을 더해요. 맨 오른쪽 아래가 답이에요. 두 낱말의 글자 수를 곱한 만큼 칸을 채워서 O(n × m) 이라, 둘 다 두 배로 길어지면 네 배 걸려요. 낱말끼리는 금방이지만 긴 글끼리 견주기에는 무거워요. 답만 필요하면 바로 윗줄 하나만 들고 있어도 돼요. 만든 사람의 이름을 따서 레벤슈타인 거리라고도 해요.',
    tips: ['짧은 말일수록 한 글자 차이가 커요. 글자 수의 3분의 1 까지만 비슷하다고 보는 식으로 한도를 둬요.', '자리가 뒤바뀐 실수(서울을 울서로)는 두 번 고친 것으로 쳐요. 한 번으로 치려면 규칙을 하나 더 넣어요.', "한글은 normalize('NFD') 로 자모까지 풀어 견주면 더 촘촘해요. 강릉과 강능은 여섯 조각 가운데 하나만 달라요."],
    code: `// 앞부분끼리 몇 번 고쳐야 하는지 적어 가는 표
function editTable(from, to) {
  const table = [[0, ...Array.from(to, (_, i) => i + 1)]];
  for (const ch of from) {
    const above = table.at(-1);
    const row = [above[0] + 1];
    for (const [i, other] of [...to].entries()) {
      const change = above[i] + (ch === other ? 0 : 1);
      row.push(Math.min(change, above[i + 1] + 1, row[i] + 1));
    }
    table.push(row);
  }
  return table;
}

const distance = (from, to) => editTable(from, to).at(-1).at(-1);

console.log(distance('jeonju', 'jeju'));

console.log('   ', [...'jeju'].join(' '));
for (const [i, row] of editTable('jeonju', 'jeju').entries()) {
  console.log(' jeonju'[i], row.join(' '));
}

// 잘못 친 이름과 가장 가까운 도시를 골라요
const typed = '강능';
const cities = ['서울', '부산', '제주', '강릉', '전주'];
const near = cities.toSorted(
  (a, b) => distance(typed, a) - distance(typed, b)
);
console.log(\`\${typed}? 혹시 \${near[0]}인가요?\`);`,
    see: ['make-lcs', 'idea-dynamic-programming', 'make-autocomplete', 'string-normalize', 'math-min', 'array-to-sorted'],
    kw: '레벤슈타인 거리 levenshtein edit distance 오타 교정 비슷한 단어 찾기 문자열 유사도 맞춤법 추천 검색어',
  },
  {
    id: 'make-lcs', name: '가장 긴 공통 부분', ko: '최장 공통 부분 수열', cat: 'algo', lv: 3, kind: 'make',
    easy: '두 목록에 같은 차례로 들어 있는 것을 가장 길게 뽑아요. 사이에 다른 것이 끼어도 돼요. 뽑고 남은 것이 빠진 것과 더해진 것이라, 고친 글의 달라진 줄을 보여 줄 때 써요.',
    pro: '표의 한 칸은 두 목록의 뒷부분끼리 몇 개나 맞출 수 있는지예요. 첫 것이 같으면 맞추고 둘 다 한 칸 넘어가요. 다르면 한쪽을 버린 두 답 가운데 긴 쪽을 따라요. 뒤에서부터 채워 두면 앞에서부터 읽으며 차례대로 뽑을 수 있어요. 목록 길이를 곱한 만큼 칸을 채워 O(n × m) 이라, 둘 다 두 배면 네 배 걸려요. 버전 관리 도구가 바뀐 줄을 보여 주는 것도 같은 문제예요. 거기서는 바뀐 곳이 적을 때 훨씬 빠른 마이어스 방법을 써요.',
    tips: ['앞과 뒤에서 똑같은 줄을 먼저 떼어 내고 가운데만 견줘요. 대개 몇 줄만 남아서 확 빨라져요.', '객체는 속이 같아도 === 로 견주면 달라요. id 만 뽑은 목록이나 JSON 글로 바꿔서 넣어요.', '답이 여럿일 수 있어요. 가나와 나가는 가도 나도 길이가 1 이라, 견주는 차례에 따라 하나가 나와요.'],
    code: `// size[i][j] 는 a 의 i번부터와 b 의 j번부터가 몇 개나 맞는지예요
function matchTable(a, b) {
  const size = Array.from({ length: a.length + 1 }, () =>
    new Array(b.length + 1).fill(0)
  );
  for (let i = a.length - 1; i >= 0; i--) {
    for (let j = b.length - 1; j >= 0; j--) {
      size[i][j] = a[i] === b[j]
        ? size[i + 1][j + 1] + 1
        : Math.max(size[i + 1][j], size[i][j + 1]);
    }
  }
  return size;
}

function common(a, b) {
  const size = matchTable(a, b);
  const same = [];
  let i = 0;
  let j = 0;
  while (i < a.length || j < b.length) {
    if (i < a.length && j < b.length && a[i] === b[j]) {
      console.log(\`  \${a[i]}\`);
      same.push(a[i]);
      i += 1;
      j += 1;
    } else if (j === b.length || size[i + 1]?.[j] >= size[i][j + 1]) {
      console.log(\`- \${a[i]}\`);
      i += 1;
    } else {
      console.log(\`+ \${b[j]}\`);
      j += 1;
    }
  }
  return same;
}

const before = ['서울', '강릉', '부산', '제주'];
const after = ['서울', '전주', '부산', '여수', '제주'];
console.log(common(before, after));`,
    see: ['make-edit-distance', 'make-difference', 'idea-dynamic-programming', 'make-two-pointers', 'make-table-fill', 'math-max'],
    kw: 'LCS longest common subsequence 최장공통부분수열 diff 만들기 바뀐 줄 찾기 두 글 비교 차이 버전 비교',
  },
  {
    id: 'make-knapsack', name: '가방 채우기', ko: '배낭 문제', cat: 'algo', lv: 3, kind: 'make',
    easy: '담을 수 있는 무게가 정해진 가방에, 값어치의 합이 가장 크도록 짐을 골라 넣어요. 값진 것부터 집으면 틀릴 때가 있어서, 작은 가방의 답부터 적어 가요.',
    pro: '새 짐이 오면 안 넣은 답과, 그 무게만큼 비운 가방의 답에 새 짐을 더한 것을 견줘 큰 쪽을 남겨요. 짐이 n 개, 가방이 W kg 이면 채울 칸이 O(n × W) 개예요. 짐이 두 배여도, 가방이 두 배로 커져도 칸은 두 배예요. 예시는 무엇을 담았는지 보여 주려고 이름까지 적어서 조금 더 걸려요. 짐마다 넣거나 말거나를 다 해 보면 2ⁿ 이라, 서른 개에 벌써 10억 번이 넘어요. 다만 W 가 몇억이면 칸도 몇억 개라 이 방법도 못 써요. 예시에서 가장 값진 천막부터 집으면 9 에 그치지만, 침낭과 물통을 함께 담으면 11 이에요.',
    tips: ['안쪽 반복문은 무거운 쪽부터 거꾸로 돌아요. 가벼운 쪽부터 돌면 방금 넣은 짐을 또 넣어서, 4kg 가방에 물통이 둘 담겨요.', '0.5kg 처럼 소수가 섞이면 맞는 칸이 없어 오류가 나요. 모두 g 으로 바꾸거나 500g 을 한 칸으로 쳐요.', '쌀이나 물처럼 나눠 담을 수 있으면 1kg 에 가장 값진 것부터 채워도 늘 맞아요.'],
    code: `function pack(items, limit) {
  // best[w] 는 w kg 까지 담을 때 가장 좋은 답이에요
  const best = Array.from({ length: limit + 1 }, () => ({
    worth: 0,
    names: [],
  }));
  for (const [name, kg, worth] of items) {
    for (let w = limit; w >= kg; w--) {
      const rest = best[w - kg];
      if (rest.worth + worth <= best[w].worth) continue;
      best[w] = {
        worth: rest.worth + worth,
        names: [...rest.names, name],
      };
    }
    const row = best.map((answer) => answer.worth);
    console.log(\`\${name}까지 보면:\`, row.join(' '));
  }
  return best[limit];
}

// 이름, 무게(kg), 값어치
const items = [
  ['천막', 4, 9],
  ['침낭', 3, 6],
  ['물통', 2, 5],
];
console.log(pack(items, 5));`,
    see: ['make-coin-change', 'make-subsets', 'idea-dynamic-programming', 'idea-greedy', 'array-from', 'continue'],
    kw: '냅색 배낭문제 knapsack 0/1 다이나믹 프로그래밍 DP 무게 제한 가치 최대 짐 고르기 예산 안에서 최고 조합',
  },
  {
    id: 'make-subsets', name: '나올 수 있는 모든 묶음', ko: '부분집합', cat: 'algo', lv: 3, kind: 'make',
    easy: '준비물 셋으로 만들 수 있는 묶음을 하나도 빠짐없이 늘어놓아요. 아무것도 안 고른 것부터 모두 고른 것까지요. 하나가 늘 때마다 묶음의 수는 두 배가 돼요.',
    pro: '새것이 오면 지금까지의 묶음은 그대로 두고, 그 하나하나에 새것을 넣은 묶음을 더해요. 그래서 n 개면 2ⁿ 묶음이에요. 열 개면 1024, 스무 개면 백만, 서른 개면 10억이 넘어요. 스무 개 안쪽일 때만 쓰고, 그보다 많으면 가방 채우기처럼 작은 답을 적어 가거나 안 될 묶음을 일찍 접는 방법으로 바꿔요. 0 부터 2ⁿ - 1 까지를 이진수로 적고, 1 인 자리의 것만 골라도 같은 묶음이 나와요.',
    tips: ['둘만 고른 묶음처럼 개수가 정해져 있으면 조합을 써요. 다 만든 뒤 거르는 것보다 훨씬 적게 만들어요.', '맨 앞에는 늘 빈 묶음이 있어요. 아무것도 안 고르는 것이 말이 안 되는 일이면 slice(1) 로 떼요.', '같은 값이 둘 들었으면 똑같은 묶음이 여러 번 나와요. 겹친 값을 먼저 묶어 세고 몇 개를 넣을지로 바꿔요.'],
    code: `function subsets(list) {
  let all = [[]];
  for (const item of list) {
    const added = all.map((group) => [...group, item]);
    console.log(\`\${item}: \${all.length} + \${added.length}묶음\`);
    all = [...all, ...added];
  }
  return all;
}

console.log(subsets(['우산', '지도', '모자']));

// 값을 더해 꼭 20000원이 되는 묶음만 골라요
const prices = [3000, 5000, 8000, 12000];
const total = (group) => group.reduce((sum, price) => sum + price, 0);
const exact = subsets(prices).filter((group) => total(group) === 20000);
console.log(exact);`,
    see: ['make-permutation', 'make-all-pairs', 'make-knapsack', 'idea-backtracking', 'make-binary-number', 'set-is-subset-of'],
    kw: '부분집합 구하기 멱집합 power set subset 모든 조합 경우의 수 비트마스크 예산에 맞는 조합 완전 탐색',
  },
  {
    id: 'make-n-queens', name: '퀸 놓기', ko: 'N-퀸 문제', cat: 'algo', lv: 3, kind: 'make', tok: ['queens'],
    easy: '체스의 퀸은 가로, 세로, 비스듬히 끝까지 가요. 서로 잡지 못하게 한 줄에 하나씩 놓는 문제예요. 놓을 칸이 없으면 윗줄로 돌아가 퀸을 옆으로 옮겨요.',
    pro: '가로줄마다 하나씩 놓으니 세로와 비스듬한 줄만 보면 돼요. 줄의 차이와 칸의 차이가 같으면 비스듬히 만나는 거예요. 여덟 줄짜리 판의 답은 92가지예요. 아무 칸에나 여덟을 놓아 보면 44억 가지가 넘지만, 막힐 때마다 되돌아오면 2056번만 놓아 보고 92가지를 다 찾아요. 그래도 줄이 늘수록 몇 배씩 불어나서, 스물두 줄이면 하나 찾는 데도 몇 초가 걸려요. 두 줄과 세 줄짜리 판에는 답이 없어서 null 이 나와요.',
    tips: ['판 전체를 들고 다니지 않고 줄마다 퀸이 선 칸 번호만 적어요. 그러면 비스듬한 줄도 빼기 한 번으로 알아요.', '예시는 [...placed, col] 로 새 배열을 넘겨서 되돌릴 것이 없어요. push() 로 넣었다면 돌아올 때 꼭 pop() 해요.', '답을 모두 찾으려면 return board 에서 멈추지 말고, 배열에 담아 둔 뒤 다음 칸으로 이어 가요.'],
    code: `// 퀸이 col 칸에 선 줄을 그려요
const draw = (size, col) =>
  Array.from({ length: size }, (_, i) => (i === col ? 'Q' : '.')).join('   ');

function queens(size, placed = []) {
  const row = placed.length;
  if (row === size) return placed.map((col) => draw(size, col));
  for (let col = 0; col < size; col++) {
    const safe = placed.every(
      (c, r) => c !== col && Math.abs(c - col) !== row - r
    );
    if (!safe) continue;
    console.log(\`\${row}번 줄  \${draw(size, col)}\`);
    const board = queens(size, [...placed, col]);
    if (board) return board;
  }
  console.log(\`\${row}번 줄  놓을 칸이 없어 위로\`);
  return null;
}

const board = queens(4);
console.log(board.join('\\n'));`,
    see: ['idea-backtracking', 'make-sudoku', 'recursion', 'make-permutation', 'array-every', 'math-abs'],
    kw: 'N-Queens 엔퀸 여덟 퀸 문제 체스 퀸 배치 백트래킹 backtracking 재귀 되돌아가기 대각선 검사',
  },
  {
    id: 'make-sudoku', name: '스도쿠 풀기', ko: '넣어 보고 되돌리기', cat: 'algo', lv: 3, kind: 'make', mut: true,
    easy: '빈칸에 들어갈 수 있는 숫자를 하나 넣고 다음 빈칸으로 가요. 넣을 숫자가 없는 칸을 만나면 앞에서 잘못 넣은 거예요. 되돌아가 지우고 다음 숫자를 넣어 봐요.',
    pro: '규칙에 맞는 숫자만 넣고, 막히면 거기서 바로 접어요. 가장 나쁠 때는 빈칸이 하나 늘 때마다 몇 배씩 불어나지만, 아홉 칸짜리 보통 문제는 눈 깜짝할 사이에 풀려요. 예시는 네 칸짜리인데, 상자의 크기를 칸 수의 제곱근으로 셈해서 아홉 줄을 넣어도 그대로 풀려요. 숫자가 가장 적게 남은 빈칸부터 채우면 헛걸음이 크게 줄어요. 원본 판을 바로 채우니 처음 문제를 남기려면 structuredClone() 으로 떠 둬요. 답이 여럿인 문제면 먼저 찾은 하나만 나와요.',
    tips: ['되돌아갈 때 칸을 0 으로 지우는 줄을 빠뜨리지 않아요. 이 예시는 운 좋게 풀리지만 아홉 칸짜리는 못 푼다고 나와요.', '아홉 칸짜리를 풀 때는 console.log 를 지워요. 쉬운 문제도 몇백 줄, 어려우면 몇만 줄이 찍혀요.', '처음 적힌 숫자끼리 어긋나지 않는지 먼저 봐요. 어긋난 문제는 끝까지 다 뒤진 뒤에야 못 푼다고 나오거나, 틀린 판을 풀렸다고 해요.'],
    code: `function canPut(board, row, col, n) {
  const size = board.length;
  const box = Math.sqrt(size);
  const top = row - (row % box);
  const left = col - (col % box);
  for (let i = 0; i < size; i++) {
    if (board[row][i] === n || board[i][col] === n) return false;
    if (board[top + Math.floor(i / box)][left + (i % box)] === n) return false;
  }
  return true;
}

function solve(board) {
  const row = board.findIndex((line) => line.includes(0));
  if (row === -1) return true;
  const col = board[row].indexOf(0);
  for (let n = 1; n <= board.length; n++) {
    if (!canPut(board, row, col, n)) continue;
    board[row][col] = n;
    console.log(\`\${row}번 줄 \${col}번 칸에 \${n}\`);
    if (solve(board)) return true;
  }
  board[row][col] = 0;
  console.log(\`\${row}번 줄 \${col}번 칸은 막혀서 돌아가기\`);
  return false;
}

// 0 은 빈칸. 가로, 세로, 네 칸짜리 상자에 1 부터 4 까지 한 번씩
const board = [
  [1, 0, 0, 2],
  [3, 0, 0, 0],
  [0, 1, 0, 0],
  [2, 0, 0, 4],
];
console.log('풀렸나요?', solve(board));
for (const line of board) console.log(line.join(' '));`,
    see: ['idea-backtracking', 'make-n-queens', 'recursion', 'array-find-index', 'op-remainder', 'structured-clone'],
    kw: '스도쿠 풀이 프로그램 sudoku solver 백트래킹 빈칸 채우기 퍼즐 풀기 재귀 숫자 퍼즐 자동으로 풀기',
  },
  {
    id: 'make-graph', name: '길 지도 만들기', ko: '그래프', cat: 'algo', lv: 2, kind: 'make',
    easy: '도시를 점으로, 길을 선으로 보고 도시마다 이웃이 누구인지 적어 둬요. 길 찾기, 친구 사이, 먼저 할 일처럼 서로 이어진 것을 다룰 때 가장 먼저 만드는 자료예요.',
    pro: '점과 선으로 적은 이런 자료를 그래프라고 해요. 도시가 V 곳, 길이 E 개면 담는 데 O(V + E) 이고 이웃은 바로 꺼내요. 도시마다 모든 도시와의 칸을 두는 표(인접 행렬)는 두 곳이 이어졌는지 한 번에 알지만, 도시가 두 배면 칸은 네 배예요. 지도나 친구 사이는 이어진 것이 드물어서 이웃 목록이 알맞아요. 이어졌는지를 자주 물으면 배열 대신 Set 에 담아요. 길마다 걸리는 시간이 있으면 이웃과 시간을 짝지은 Map 을 둬요.',
    tips: ['이웃이 하나도 없는 도시는 길 목록에 안 나와서 지도에서도 빠져요. 도시 목록을 따로 받아 빈 배열부터 넣어 둬요.', '한쪽으로만 가는 길이면 link(b, a) 를 빼요. 팔로우나 먼저 할 일이 그런 길이에요.', '객체에 담으면 1, 2 같은 숫자 이름이 글자로 바뀌고 앞으로 당겨져요. Map 은 넣은 그대로 지켜요.'],
    code: `// 길 목록을 '도시마다 이웃이 누구인지' 적은 지도로 바꿔요
function buildGraph(roads) {
  const graph = new Map();
  const link = (from, to) => {
    if (!graph.has(from)) graph.set(from, []);
    graph.get(from).push(to);
    return \`\${from}(\${graph.get(from).join(' ')})\`;
  };
  for (const [a, b] of roads) console.log(link(a, b), link(b, a));
  return graph;
}

const graph = buildGraph([
  ['서울', '강릉'],
  ['서울', '전주'],
  ['강릉', '부산'],
  ['전주', '부산'],
  ['부산', '제주'],
]);
console.log(graph);
console.log(graph.get('부산'));

const isLinked = (a, b) => graph.get(a)?.includes(b) ?? false;
console.log('서울에서 부산 바로 가기:', isLinked('서울', '부산'));

// 이웃이 가장 많은 도시
const [hub] = [...graph].reduce((a, b) =>
  b[1].length > a[1].length ? b : a
);
console.log('길이 가장 많은 곳:', hub);`,
    see: ['make-bfs', 'make-dfs', 'make-dijkstra', 'make-topological-sort', 'map', 'vs-array-set'],
    kw: '그래프 자료구조 graph 인접 리스트 adjacency list 인접 행렬 노드 간선 정점 네트워크 친구 관계 지하철 노선도',
  },
  {
    id: 'make-topological-sort', name: '먼저 할 일부터', ko: '위상 정렬', cat: 'algo', lv: 3, kind: 'make',
    easy: '먼저 끝나야 하는 일이 정해져 있을 때, 그 차례를 어기지 않게 모든 일을 한 줄로 세워요. 표를 사야 숙소를 잡고, 숙소를 잡아야 짐을 싸는 것처럼요.',
    pro: '기다릴 일이 없는 것부터 해요. 하나를 끝낼 때마다 그것을 기다리던 일의 남은 수를 줄이고, 0 이 되면 줄 뒤에 세워요. 일이 V 개, 먼저 할 일로 적은 짝이 E 개면 O(V + E) 라서 둘 다 두 배면 두 배 걸려요. 서로를 기다리는 일은 아무리 해도 0 이 되지 않아요. 끝낸 일이 모자라면 그런 고리가 있는 것이라 null 을 돌려줘요. 맞는 차례는 여럿일 수 있어요. 패키지를 설치하는 차례나 표 계산에서 칸을 다시 셈하는 차례도 이렇게 정해요.',
    tips: ['먼저 할 일로만 적고 따로 안 적은 일이 있으면 그것이 끝날 때가 없어 null 이 나와요. 기다릴 것이 없어도 빈 배열로 적어요.', '한꺼번에 할 수 있는 일끼리 묶으려면 지금 0 인 것을 모두 꺼내 한 묶음으로 하고, 새로 0 이 된 것을 다음 묶음으로 해요.', 'null 이 나오면 남은 수가 0 이 아닌 일을 보여 줘요. 서로 기다리는 고리가 그 안에 있어요.'],
    code: `function inOrder(needs) {
  const left = new Map();
  const unlocks = new Map();
  for (const [job, before] of Object.entries(needs)) {
    left.set(job, before.length);
    for (const first of before) {
      if (!unlocks.has(first)) unlocks.set(first, []);
      unlocks.get(first).push(job);
    }
  }

  const order = [...left.keys()].filter((job) => left.get(job) === 0);
  for (const job of order) {
    console.log(\`\${job} 끝\`);
    for (const next of unlocks.get(job) ?? []) {
      left.set(next, left.get(next) - 1);
      console.log(\`  \${next}: 기다리는 일 \${left.get(next)}개\`);
      if (left.get(next) === 0) order.push(next);
    }
  }
  return order.length === left.size ? order : null;
}

// 할 일마다 먼저 끝나야 하는 일을 적어요
const needs = {
  출발: ['짐 싸기'],
  '짐 싸기': ['숙소 잡기', '날씨 보기'],
  '숙소 잡기': ['표 사기'],
  '날씨 보기': [],
  '표 사기': [],
};
console.log(inOrder(needs));
console.log('서로 기다리면:', inOrder({ 표: ['숙소'], 숙소: ['표'] }));`,
    see: ['make-graph', 'make-dfs', 'make-queue', 'object-entries', 'op-optional-chaining', 'for-of'],
    kw: 'topological sort 위상정렬 선후 관계 작업 순서 정하기 의존성 순서 선수 과목 순환 참조 찾기 스케줄',
  },
  {
    id: 'make-union-find', name: '한패인지 알기', ko: '유니온 파인드', cat: 'algo', lv: 3, kind: 'make', since: 2024,
    easy: '둘이 같은 무리인지 바로 알아내고, 무리끼리 합쳐요. 무리마다 대표를 하나 두고 대표가 같으면 한패예요. 길로 이어진 도시나 친구의 친구를 묶을 때 써요.',
    pro: '저마다 자기 위를 가리키고, 끝까지 따라 올라가면 대표가 나와요. 빠르게 하는 요령은 둘이에요. 작은 무리를 큰 무리 밑에 붙이고, 한 번 올라간 길은 대표에게 곧장 이어 둬요. 둘을 함께 쓰면 자료가 아무리 많아도 한 번 묻는 데 거의 O(1) 이에요. 둘 다 안 하면 한 줄로 길게 이어져 O(n) 까지 느려질 수 있어요. 길이 하나씩 놓일 때마다 이어졌는지 물어야 하면, 깊게 찾기를 매번 다시 하는 것보다 훨씬 빨라요. 합치기만 되고 도로 떼어 놓기는 못 해요.',
    tips: ['union() 이 false 를 주면 벌써 이어진 둘을 또 이은 거예요. 돌고 도는 길이 생겼는지 이것으로 알아요.', 'parent 에 적힌 값끼리 바로 견주지 않아요. 바로 위가 달라도 대표는 같을 수 있으니 늘 find() 로 물어요.', '무리의 수만 필요하면 처음 도시의 수에서 union() 이 true 를 준 횟수를 빼요.'],
    code: `class UnionFind {
  parent = new Map();
  size = new Map();

  // 무리의 대표를 찾고, 다음에는 바로 가게 대표에게 곧장 이어요
  find(x) {
    const up = this.parent.get(x) ?? x;
    if (up === x) return x;
    const top = this.find(up);
    this.parent.set(x, top);
    return top;
  }

  union(a, b) {
    let big = this.find(a);
    let small = this.find(b);
    if (big === small) return false;
    const sizeOf = (x) => this.size.get(x) ?? 1;
    if (sizeOf(big) < sizeOf(small)) [big, small] = [small, big];
    this.size.set(big, sizeOf(big) + sizeOf(small));
    this.parent.set(small, big);
    return true;
  }
}

function groupsOf(roads) {
  const all = new UnionFind();
  for (const [a, b] of roads) {
    const word = all.union(a, b) ? '합치기' : '벌써 한패';
    console.log(\`\${a} \${b}: \${word}, 대표는 \${all.find(a)}\`);
  }
  const cities = new Set(roads.flat());
  return [...Map.groupBy(cities, (city) => all.find(city)).values()];
}

const roads = [
  ['서울', '강릉'],
  ['제주', '우도'],
  ['강릉', '부산'],
  ['부산', '서울'],
];
console.log(groupsOf(roads));`,
    see: ['make-spanning-tree', 'make-graph', 'make-dfs', 'map-group-by', 'class-fields', 'recursion'],
    kw: '유니온파인드 union find 서로소 집합 disjoint set DSU 연결 요소 그룹 묶기 같은 팀 확인 친구 네트워크 사이클',
  },
  {
    id: 'make-spanning-tree', name: '가장 싸게 모두 잇기', ko: '최소 신장 트리', cat: 'algo', lv: 3, kind: 'make', since: 2023,
    easy: '모든 도시가 이어지게 하되 길을 놓는 값의 합이 가장 적게 골라요. 싼 길부터 보며 놓고, 벌써 이어진 두 곳을 또 잇는 길만 건너뛰어요.',
    pro: '그때그때 가장 싼 것을 집는데도 늘 맞아요. 아직 떨어진 두 무리를 잇는 길 가운데 가장 싼 것은 골라도 손해가 없기 때문이에요. 싼 길부터 보는 이 방법이 크루스칼 알고리즘이에요. 길 E 개를 줄 세우는 데 가장 오래 걸려서 O(E log E) 이고, 길이 두 배면 두 배보다 조금 더 걸려요. 도시가 V 곳이면 고르는 길은 늘 V - 1 개예요. 한 도시에서 시작해 가장 싼 길로 넓혀 가는 프림 알고리즘도 있어요. 전선이나 수도관처럼 적은 값으로 모두 이어야 할 때 써요.',
    tips: ['고른 길이 도시 수보다 하나 적지 않으면 어딘가 떨어진 곳이 있어요. 길 목록에 빠진 것이 없는지 봐요.', '모두 잇는 값이 가장 싼 것이지, 두 도시 사이가 가장 가까운 것은 아니에요. 그것은 다익스트라로 찾아요.', '도시가 수만 곳이면 top() 이 길게 거슬러 올라가 느려져요. 한패인지 알기의 find() 로 바꿔요.'],
    code: `function cheapestLinks(roads) {
  const up = new Map();
  const top = (city) => (up.has(city) ? top(up.get(city)) : city);
  const used = [];
  let total = 0;
  for (const [a, b, cost] of roads.toSorted((x, y) => x[2] - y[2])) {
    const from = top(a);
    const to = top(b);
    if (from === to) {
      console.log(\`\${a} \${b} \${cost}: 벌써 이어져서 건너뛰기\`);
      continue;
    }
    up.set(from, to);
    used.push([a, b, cost]);
    total += cost;
    console.log(\`\${a} \${b} \${cost}: 놓기, 모두 \${total}\`);
  }
  return used;
}

// 두 도시와, 그 사이에 길을 놓는 값
const roads = [
  ['서울', '강릉', 4],
  ['서울', '전주', 6],
  ['서울', '부산', 5],
  ['강릉', '부산', 7],
  ['전주', '부산', 3],
  ['부산', '제주', 9],
];
console.log(cheapestLinks(roads));`,
    see: ['make-union-find', 'idea-greedy', 'make-dijkstra', 'make-graph', 'array-to-sorted', 'op-ternary'],
    kw: '최소신장트리 MST minimum spanning tree 크루스칼 kruskal 프림 prim 최소 비용 연결 도로 건설 전선 연결 네트워크',
  },
  {
    id: 'make-a-star', name: '목적지 쪽으로 찾기', ko: 'A* 알고리즘', cat: 'algo', lv: 3, kind: 'make', tok: ['aStar'],
    easy: '지금까지 온 걸음에 목적지까지 남은 어림을 더해서, 합이 가장 작은 칸부터 가 봐요. 엉뚱한 쪽을 덜 뒤져서 게임과 지도에서 길을 찾을 때 많이 써요.',
    pro: 'S 에서 G 까지 벽(#)을 피해 가요. o 는 고른 길, + 는 들여다보기만 한 칸이에요. 어림은 가로와 세로로 남은 칸 수예요. 벽이 없다고 친 수라 진짜보다 클 수 없고, 그래서 처음 닿은 길이 가장 짧아요. 어림을 0 으로 두면 다익스트라처럼 사방으로 퍼져요. 예시에서는 18칸이면 될 것을 40칸이나 봐요. 벽이 목적지를 거의 둘러막아 멀리 돌아가야 하면 둘의 차이가 많이 줄어요. 칸이 많으면 매번 줄 세우지 말고 우선순위 큐에서 꺼내요.',
    tips: ['어림이 진짜보다 커지면 보는 칸은 줄지만 가장 짧은 길을 놓칠 수 있어요. pull 을 1 보다 크게 하면 그렇게 돼요.', '비스듬히도 한 걸음에 가면 어림이 달라져요. 가로와 세로 차이 가운데 큰 쪽이 남은 걸음이에요.', '점수가 같으면 더 많이 걸어온 칸부터 봐요. 넓게 트인 곳에서 들여다보는 칸이 확 줄어요.'],
    code: `const map = [
  '. . . . # . . . . .',
  '. S . . # . . # . .',
  '. . . . # . . # . .',
  '. . . . . . . # . .',
  '. . # # # # . # G .',
  '. . . . . . . . . .',
];

// pull 이 0 이면 목적지가 어느 쪽인지 모르고 찾아요
function aStar(map, pull = 1) {
  const grid = map.map((line) => line.split(' '));
  const placeOf = (mark) => {
    const y = grid.findIndex((line) => line.includes(mark));
    return { x: grid[y].indexOf(mark), y };
  };
  const start = placeOf('S');
  const goal = placeOf('G');
  const waiting = [{ ...start, steps: 0, score: 0 }];
  const best = new Map([[\`\${start.x},\${start.y}\`, 0]]);
  let looked = 0;
  while (waiting.length > 0) {
    waiting.sort((a, b) => a.score - b.score || b.steps - a.steps);
    const now = waiting.shift();
    looked += 1;
    if (now.x === goal.x && now.y === goal.y) {
      console.log(\`본 칸 \${looked}개, 걸음 \${now.steps}번\`);
      for (let at = now.before; at?.before; at = at.before) {
        grid[at.y][at.x] = 'o';
      }
      return grid.map((line) => line.join(' '));
    }
    if (grid[now.y][now.x] === '.') grid[now.y][now.x] = '+';
    for (const [dx, dy] of [[1, 0], [0, 1], [-1, 0], [0, -1]]) {
      const x = now.x + dx;
      const y = now.y + dy;
      if ((grid[y]?.[x] ?? '#') === '#') continue;
      const steps = now.steps + 1;
      if (steps >= (best.get(\`\${x},\${y}\`) ?? Infinity)) continue;
      best.set(\`\${x},\${y}\`, steps);
      const guess = Math.abs(goal.x - x) + Math.abs(goal.y - y);
      waiting.push({ x, y, steps, score: steps + guess * pull, before: now });
    }
  }
  return null;
}

const route = aStar(map);
console.log(route.join('\\n'));
console.log(aStar(map, 0).join('\\n'));`,
    see: ['make-dijkstra', 'make-bfs', 'make-heap', 'make-maze', 'make-graph', 'math-abs'],
    kw: '에이스타 a star A* 최단 경로 게임 길 찾기 pathfinding 휴리스틱 맨해튼 거리 장애물 피하기 몬스터 이동',
  },
  {
    id: 'make-trie', name: '낱말 나무', ko: '트라이', cat: 'algo', lv: 3, kind: 'make',
    easy: '낱말을 한 글자씩 가지로 이어 붙인 나무예요. 앞 글자가 같은 낱말은 같은 가지를 함께 써요. 앞부분만 치면 그 아래 달린 낱말을 모아 바로 보여 줄 수 있어요.',
    pro: '그 자리를 찾는 데는 친 글자 수만큼만 걸어요. 낱말이 천 개든 백만 개든 똑같고, 그 뒤로는 나온 낱말의 수만큼 모으는 시간이 들어요. 배열에서 startsWith() 로 거르면 낱말이 두 배일 때 두 배가 걸려요. 대신 글자마다 Map 을 하나씩 만들어 메모리를 많이 써요. 몇천 개까지는 배열을 거르는 쪽이 간단하고 충분히 빨라요. 낱말이 끝나는 곳에는 표시를 남겨요. 안 그러면 서울만 넣었는데 서도 낱말로 나와요.',
    tips: ['한 글자만 치면 딸린 낱말이 너무 많아요. 열 개쯤 모으면 멈추게 해요.', '끝 표시는 글자와 겹칠 일이 없는 Symbol 로 해요. 별표 같은 글자로 하면 그 글자가 든 낱말과 섞여요.', '가나다차례로 보여 주려면 낱말을 줄 세운 뒤에 심어요. Map 이 넣은 차례를 기억해서 그대로 나와요.'],
    code: `const END = Symbol('낱말 끝');

function plant(words) {
  const root = new Map();
  for (const word of words) {
    let at = root;
    for (const ch of word) {
      if (!at.has(ch)) at.set(ch, new Map());
      at = at.get(ch);
    }
    at.set(END, word);
  }
  return root;
}

// head 까지 내려간 뒤, 그 아래에 달린 낱말을 모두 모아요
function suggest(tree, head) {
  let at = tree;
  for (const ch of head) at = at?.get(ch);
  const found = [];
  const collect = (node) => {
    for (const [ch, next] of node) {
      if (ch === END) found.push(next);
      else collect(next);
    }
  };
  if (at) collect(at);
  return found;
}

function draw(node, depth = 0) {
  for (const [ch, next] of node) {
    if (ch === END) continue;
    const word = next.has(END) ? \` (\${next.get(END)})\` : '';
    console.log('  '.repeat(depth) + ch + word);
    draw(next, depth + 1);
  }
}

const cities = ['서울', '강릉', '서산', '강원도', '서귀포', '부산'];
console.log(suggest(plant(cities), '서'));

const tree = plant(cities);
draw(tree);
console.log(suggest(tree, '강원'), suggest(tree, '제'));`,
    see: ['make-autocomplete', 'make-live-search', 'make-binary-tree', 'string-starts-with', 'map', 'symbol'],
    kw: '트라이 trie prefix tree 접두사 나무 자동 완성 원리 검색어 추천 앞글자 검색 사전 자료구조 단어 찾기',
  },
  {
    id: 'make-hash-table', name: '해시 표', ko: '이름으로 칸 찾기', cat: 'algo', lv: 3, kind: 'make', since: 2022,
    easy: '이름을 섞어 숫자로 바꾸고, 그 번호의 칸에 값을 넣어요. 찾을 때도 같은 셈을 해서 곧장 그 칸으로 가요. 그래서 십만 개가 들어 있어도 하나를 거의 바로 찾아요.',
    pro: '이름을 번호로 섞는 셈을 해시 함수라고 해요. 다른 이름이 같은 칸에 떨어지는 충돌은 막을 수 없어서, 한 칸에 여럿을 담고 그 안에서만 훑어요. 칸보다 많이 담기면 칸을 두 배쯤 늘려 모두 다시 나눠 담아요. 덕분에 넣기와 찾기가 보통 O(1) 이에요. 예시의 표는 십만 개를 담아도 하나를 찾을 때 평균 세 번 안쪽으로 견줘요. 이름이 모두 한 칸에 몰리면 처음부터 훑는 것과 같은 O(n) 이에요. 일할 때는 직접 만들지 않고 Map 을 써요. 브라우저들도 Map 을 해시 표로 만들어요.',
    tips: ['31 을 곱해 가며 더하는 까닭은 글자의 차례예요. 번호를 그냥 더하면 부산과 산부가 늘 같은 칸에 가요.', '이 표에는 글자로 된 이름만 넣어요. 숫자는 for...of 로 돌 수 없어 오류가 나니 String() 으로 바꿔 넣어요.', 'Map 은 넣은 차례대로 나오지만 이 표는 칸 번호 차례로 나와요. 차례가 중요하면 Map 을 그대로 써요.'],
    code: `class HashTable {
  slots = [[], [], []];
  size = 0;

  // 글자 번호를 섞고 칸 수로 나눈 나머지가 칸 번호예요
  where(key) {
    let at = 0;
    for (const ch of key) {
      at = (at * 31 + ch.codePointAt(0)) % this.slots.length;
    }
    return at;
  }

  get(key) {
    const slot = this.slots[this.where(key)];
    return slot.find(([name]) => name === key)?.[1];
  }

  set(key, value) {
    const at = this.where(key);
    const slot = this.slots[at];
    const pair = slot.find(([name]) => name === key);
    if (pair) {
      pair[1] = value;
      return;
    }
    slot.push([key, value]);
    this.size += 1;
    console.log(\`\${key}: \${at}번 칸의 \${slot.length}번째\`);
    if (this.size > this.slots.length) this.grow();
  }

  // 칸 수가 바뀌면 나머지도 바뀌어서 모두 다시 나눠 담아요
  grow() {
    const pairs = this.slots.flat();
    const length = this.slots.length * 2 + 1;
    this.slots = Array.from({ length }, () => []);
    for (const pair of pairs) this.slots[this.where(pair[0])].push(pair);
    console.log(\`칸을 \${length}개로 늘리기\`);
  }
}

const temps = new HashTable();
temps.set('서울', 18);
temps.set('부산', 21);
temps.set('전주', 19);
temps.set('여수', 20);
console.log(temps.slots);
console.log(temps.get('여수'));`,
    see: ['map', 'map-vs-object', 'string-code-point', 'op-remainder', 'make-lru-cache', 'idea-big-o'],
    kw: '해시 테이블 hash table 해시맵 해시 함수 해시 충돌 체이닝 버킷 자료구조 딕셔너리 키로 찾기',
  },
  {
    id: 'make-deque', name: '덱', ko: '양쪽으로 드나드는 줄', cat: 'algo', lv: 3, kind: 'make', since: 2021,
    easy: '앞으로도 뒤로도 넣고 뺄 수 있는 줄이에요. 되돌리기 기록처럼 새것은 뒤에 쌓고 뒤에서 꺼내다가, 너무 길어지면 오래된 것을 앞에서 버리는 일에 맞아요.',
    pro: '배열도 push(), pop(), unshift(), shift() 로 양쪽을 다 다뤄요. 만 개 안쪽이면 배열로 충분해요. 다만 앞에서 넣고 빼는 둘은 남은 것을 모두 한 칸씩 옮기는 O(n) 이라, unshift() 로 십만 개를 넣으면 눈에 띄게 멈춰요. 예시는 번호만 바꾸고 아무것도 옮기지 않아서 넣기와 빼기 네 가지가 모두 보통 O(1) 이에요. 한쪽으로 넣고 반대쪽으로 빼면 큐, 같은 쪽으로 빼면 스택이에요. 움직이는 창 안의 가장 큰 값을 O(n) 에 찾는 문제에도 덱을 써요. 지금보다 작은 값은 뒤에서 빼고, 창을 벗어난 값은 앞에서 빼요.',
    tips: ['빈 줄에서 꺼내면 undefined 가 나와요. undefined 도 값으로 넣는다면 꺼내기 전에 size 를 봐요.', '꺼낸 것은 delete() 로 꼭 지워요. 번호만 옮기면 이미 나간 것이 메모리에 계속 남아요.', '# 이 붙은 이름은 밖에서 못 만져요. 번호가 하나만 어긋나도 줄이 엉키는 이런 자료에 잘 맞아요.'],
    code: `// 뒤로 들어오면 번호가 커지고, 앞으로 들어오면 0 보다 작아져요
class Deque {
  #items = new Map();
  #first = 0;
  #next = 0;

  get size() {
    return this.#items.size;
  }

  pushBack(item) {
    this.#items.set(this.#next++, item);
  }

  pushFront(item) {
    this.#items.set(--this.#first, item);
  }

  popBack() {
    return this.size > 0 ? this.#take(--this.#next) : undefined;
  }

  popFront() {
    return this.size > 0 ? this.#take(this.#first++) : undefined;
  }

  #take(number) {
    const item = this.#items.get(number);
    this.#items.delete(number);
    return item;
  }

  toArray() {
    return [...this.#items].sort(([a], [b]) => a - b).map(([, item]) => item);
  }
}

const line = new Deque();
for (const name of ['봄', '여름']) line.pushBack(name);
line.pushFront('가람');
console.log(line.toArray());

// 되돌리기 기록: 뒤에 쌓고, 세 개가 넘으면 앞에서 버려요
const undo = new Deque();
for (const step of ['지도 열기', '크게 보기', '표시 달기', '길 긋기']) {
  undo.pushBack(step);
  if (undo.size > 3) console.log('버리기:', undo.popFront());
}
console.log('되돌리기:', undo.popBack(), undo.toArray());`,
    see: ['make-queue', 'make-stack', 'make-undo', 'make-sliding-window', 'array-unshift', 'private-fields'],
    kw: '덱 deque 데크 양방향 큐 double ended queue 자료구조 앞에서 빼기 unshift 느림 슬라이딩 윈도우 최댓값',
  },
  {
    id: 'make-ring-buffer', name: '돌아가며 쓰는 칸', ko: '링 버퍼', cat: 'algo', lv: 2, kind: 'make',
    easy: '칸을 정해진 수만큼만 두고, 끝까지 차면 첫 칸부터 다시 덮어써요. 오래된 기록은 저절로 사라져서, 가장 최근 것 몇 개만 남길 때 써요.',
    pro: '몇 번째로 적는지를 칸 수로 나눈 나머지가 적을 칸이에요. 나머지는 끝까지 가면 0 으로 돌아와서 칸을 빙 둘러 쓰게 돼요. 아무것도 옮기지 않으니 적기는 늘 O(1) 이고, 며칠을 돌아도 메모리가 늘지 않아요. 소리나 센서 값처럼 끝없이 들어오는 것을 받거나 최근 기록 백 줄만 남길 때 맞아요. 하나도 잃으면 안 되는 자료에는 쓰지 않아요. 몇십 개뿐이면 배열에 push() 하고 넘칠 때 shift() 해도 차이가 없어요. 원형 버퍼나 원형 큐라고도 해요.',
    tips: ['칸을 그대로 읽으면 차례가 섞여 있어요. 예시도 칸에는 19, 16, 18, 21 로 들었지만 오래된 것부터는 18 이 먼저예요.', '평균은 다시 다 더하지 않아도 돼요. 덮어쓸 칸의 옛 값을 합에서 빼고 새 값을 더해요.', '크기가 0 이면 나머지가 NaN 이라 아무것도 안 남아요. 1 보다 작은 크기가 오면 만들 때 오류를 던지게 해 둬요.'],
    code: `class RingBuffer {
  constructor(size) {
    this.slots = new Array(size).fill(null);
    this.count = 0;
  }

  // 끝까지 가면 나머지가 0 이 되어 첫 칸으로 돌아와요
  push(value) {
    this.slots[this.count % this.slots.length] = value;
    this.count += 1;
  }

  // 다음에 덮어쓸 칸이 가장 오래된 것이에요
  toArray() {
    const { slots, count } = this;
    if (count < slots.length) return slots.slice(0, count);
    const oldest = count % slots.length;
    return [...slots.slice(oldest), ...slots.slice(0, oldest)];
  }
}

// 한 시간마다 재는 기온에서 마지막 네 번만 남겨요
const recent = new RingBuffer(4);
for (const temp of [12, 15, 18, 21, 19, 16]) {
  recent.push(temp);
  console.log(\`\${temp}도 적기:\`, [...recent.slots]);
}
console.log(recent.toArray());`,
    see: ['op-remainder', 'make-deque', 'make-queue', 'make-sliding-window', 'array-fill', 'typed-array'],
    kw: '링 버퍼 ring buffer 원형 큐 circular queue 환형 버퍼 최근 기록 N개만 로그 덮어쓰기 고정 크기 배열',
  },
  {
    id: 'make-rotate-grid', name: '바둑판 돌리기', ko: '오른쪽으로 90도', cat: 'algo', lv: 2, kind: 'make', since: 2022,
    easy: '줄과 칸으로 된 판을 오른쪽이나 왼쪽으로 90도 돌려요. 맨 왼쪽 세로줄을 아래에서 위로 읽으면 새 맨 윗줄이 돼요. 블록 놀이의 조각을 돌릴 때 써요.',
    pro: '두 줄 세 칸짜리 판을 돌리면 세 줄 두 칸이 돼요. 줄과 칸의 수가 바뀌니 원본은 두고 새 판을 만들어요. 칸마다 한 번씩 옮겨서 O(줄 × 칸) 이고, 가로세로가 두 배면 네 배 걸려요. 반 바퀴는 줄의 차례를 뒤집고 줄마다 또 뒤집으면 한 번에 돼요. 네 번 돌리면 처음과 같아요. 줄과 칸을 맞바꾼 뒤 줄마다 뒤집어도 오른쪽으로 돌린 것과 같아요. 보이는 것만 돌리면 되는 그림은 CSS 의 rotate 로 충분해요. 어느 칸이 찼는지 알아야 하는 놀이나 자리표에서 이 셈이 필요해요.',
    tips: ['돌린 조각이 벽이나 다른 블록과 겹칠 수 있어요. 돌린 판을 먼저 만들어 확인하고, 겹치면 원래 판을 그대로 써요.', '줄마다 칸 수가 다르면 첫 줄에 맞춰지고 모자란 자리는 undefined 가 돼요. 빈칸을 먼저 채워요.', '왼쪽으로 돌리기는 오른쪽으로 세 번 돌리기와 같아요. 함수를 하나만 두고 세 번 불러도 돼요.'],
    code: `// 세로줄을 아래에서 위로 읽으면 새 가로줄이 돼요
const turnRight = (grid) =>
  (grid[0] ?? []).map((_, x) => grid.map((row) => row[x]).reverse());

// 왼쪽은 맨 오른쪽 세로줄부터, 위에서 아래로 읽어요
const turnLeft = (grid) =>
  (grid[0] ?? []).map((_, x) => grid.map((row) => row.at(-1 - x)));

const grid = [
  [1, 2, 3],
  [4, 5, 6],
];
console.log(turnRight(grid));
console.log(turnLeft(grid));

// 블록 놀이의 조각은 네 번 돌리면 제자리로 와요
let block = [
  ['■', '□', '□'],
  ['■', '■', '■'],
];
for (const angle of [90, 180, 270, 360]) {
  block = turnRight(block);
  console.log(\`\${angle}도\`);
  console.log(block.map((row) => row.join('')).join('\\n'));
}`,
    see: ['make-transpose', 'make-spiral', 'array-map', 'array-reverse', 'array-at', 'css:rotate'],
    kw: '2차원 배열 회전 90도 돌리기 행렬 회전 rotate matrix 시계 방향 반시계 블록 게임 조각 돌리기 배열 돌리기',
  },
  {
    id: 'make-spiral', name: '달팽이처럼 훑기', ko: '안으로 돌며 읽기', cat: 'algo', lv: 3, kind: 'make',
    easy: '바둑판을 바깥 테두리부터 안쪽으로 빙글빙글 돌며 읽어요. 오른쪽, 아래, 왼쪽, 위로 가고, 한 변을 읽을 때마다 읽을 판을 그만큼 좁혀요.',
    pro: '위, 아래, 왼쪽, 오른쪽의 경계를 들고 있다가 한 변을 다 읽으면 그 경계를 안으로 한 칸 당겨요. 경계가 서로 엇갈리면 다 읽은 거예요. 칸마다 딱 한 번 읽어서 O(줄 × 칸) 이고, 가로세로가 두 배면 네 배 걸려요. 반 바퀴를 돈 뒤에 한 번 더 확인해요. 한 줄만 남은 판에서 확인하지 않으면, 오른쪽으로 읽은 줄을 왼쪽으로 또 읽어요. 사진 타일을 테두리부터 하나씩 나타나게 하거나 달팽이 모양으로 번호를 매길 때 써요. 경계를 꼼꼼히 다루는 연습 문제로도 자주 나와요.',
    tips: ['한 줄짜리, 한 칸짜리, 빈 판을 꼭 넣어 봐요. 정사각형만 넣어 보면 두 번 읽는 실수가 안 보여요.', '값 대신 [줄, 칸] 을 담은 판을 넣으면 밟는 자리의 차례가 나와요. 그 차례대로 늦게 나타나게 하면 빙글빙글 채워져요.', '맨 윗줄을 떼고 나머지를 왼쪽으로 돌리기를 되풀이해도 돼요. 훨씬 짧지만 칸을 번번이 옮겨서 큰 판에서는 느려요.'],
    code: `function spiral(grid) {
  const order = [];
  const take = (way, cells) => {
    if (cells.length === 0) return;
    console.log(\`\${way}:\`, cells.join(' '));
    order.push(...cells);
  };
  let top = 0;
  let left = 0;
  let bottom = grid.length - 1;
  let right = (grid[0]?.length ?? 0) - 1;
  while (top <= bottom && left <= right) {
    take('오른쪽으로', grid[top].slice(left, right + 1));
    top += 1;
    take('아래로', grid.slice(top, bottom + 1).map((row) => row[right]));
    right -= 1;
    if (top > bottom || left > right) break;
    take('왼쪽으로', grid[bottom].slice(left, right + 1).reverse());
    bottom -= 1;
    const side = grid.slice(top, bottom + 1).map((row) => row[left]);
    take('위로', side.reverse());
    left += 1;
  }
  return order;
}

const grid = [
  [1, 2, 3, 4],
  [5, 6, 7, 8],
  [9, 10, 11, 12],
];
console.log(spiral(grid));`,
    see: ['make-rotate-grid', 'make-transpose', 'while', 'break', 'array-slice', 'css:animation-delay'],
    kw: '달팽이 배열 나선형 순회 spiral matrix 소용돌이 2차원 배열 테두리부터 읽기 시계 방향 순서 코딩 테스트',
  },
  {
    id: 'make-minimax', name: '지지 않는 수 두기', ko: '미니맥스', cat: 'algo', lv: 3, kind: 'make', since: 2023, tok: ['bestMoves'],
    easy: '컴퓨터가 빈칸마다 둬 본 셈 치고 끝까지 가 봐요. 내 차례에는 가장 좋은 끝을, 상대 차례에는 내게 가장 나쁜 끝을 골라요. 처음부터 이렇게 두면 세 칸 잇기에서는 지지 않아요.',
    pro: '판 하나의 점수를 그다음에 나올 판들의 점수로 정하는 재귀예요. 상대도 실수하지 않는다고 봐요. 세 칸 잇기는 빈 판에서 시작해도 judge() 를 55만 번쯤 부르면 끝나서 금방이에요. 서로 다른 판은 5478가지뿐이라 적어 두면 더 줄어요. 둘 곳이 b 군데면 한 수를 더 볼 때마다 b 배로 불어나요. 체스나 바둑은 끝까지 못 봐서, 몇 수 앞에서 멈추고 누가 유리한지 어림해요. 이미 찾은 것보다 나쁠 것이 뻔한 갈래를 접는 가지치기(알파베타)를 넣으면, 같은 답을 훨씬 적게 보고 찾아요.',
    tips: ['예시의 5번과 6번처럼 바로 이기는 수와 나중에 이기는 수를 똑같이 쳐요. 이긴 점수를 10 으로 하고 둔 수만큼 빼면 빨리 이겨요.', '좋은 칸이 여럿이면 그 가운데 아무거나 골라요. 늘 첫 칸에만 두면 판마다 똑같아서 심심해져요.', '사람이 이길 틈도 줘야 재미있어요. 다섯 번에 한 번쯤은 아무 칸에나 두게 해요.'],
    code: `const LINES = ['012', '345', '678', '036', '147', '258', '048', '246'];
const won = (board, who) =>
  LINES.some((line) => [...line].every((i) => board[i] === who));
const empty = (board) =>
  board.flatMap((mark, i) => (mark === '.' ? [i] : []));

// 끝까지 둬 봐요. 1 은 컴퓨터(X)가 이김, 0 은 비김, -1 은 짐이에요
function judge(board, turn) {
  if (won(board, 'X')) return 1;
  if (won(board, 'O')) return -1;
  const next = turn === 'X' ? 'O' : 'X';
  const scores = empty(board).map((i) => judge(board.with(i, turn), next));
  if (scores.length === 0) return 0;
  // 나는 가장 좋은 끝을, 상대는 내게 가장 나쁜 끝을 골라요
  return turn === 'X' ? Math.max(...scores) : Math.min(...scores);
}

function bestMoves(text) {
  const board = [...text];
  const ends = empty(board).map((i) => [i, judge(board.with(i, 'X'), 'O')]);
  for (const [i, score] of ends) {
    console.log(\`\${i}번 칸:\`, { 1: '이김', 0: '비김', '-1': '짐' }[score]);
  }
  const best = Math.max(...ends.map(([, score]) => score));
  return ends.filter(([, score]) => score === best).map(([i]) => i);
}

// 가운데는 내 것이지만, 상대가 마주 보는 두 구석을 차지했어요
const board = 'O...X...O';
console.log(board.match(/.../g).join('\\n'));
console.log(bestMoves(board));

// 바로 이기는 5번과 한 번 더 둬야 이기는 6번을 똑같이 쳐요
console.log(bestMoves('O..XX..OO'));`,
    see: ['make-tic-tac-toe', 'recursion', 'idea-backtracking', 'array-with', 'math-max', 'memoize'],
    kw: '미니맥스 minimax 알파베타 가지치기 alpha beta 틱택토 인공지능 AI 지지 않는 컴퓨터 상대 게임 트리 수읽기',
  },
  {
    id: 'make-monte-carlo', name: '점 던져 원주율 구하기', ko: '몬테카를로 방법', cat: 'algo', lv: 2, kind: 'make',
    easy: '네모 안에 점을 아무렇게나 던지고, 원 안에 든 것의 비율을 세면 원주율이 나와요. 식을 몰라도 많이 해 보고 세면 답에 가까워지는 방법이에요.',
    pro: '한 변이 1 인 네모에 든 4분의 1 원의 넓이는 원주율의 4분의 1 이에요. 그래서 원에 든 비율에 4 를 곱해요. 점이 백 개면 0.1쯤, 만 개면 0.01쯤, 백만 개면 0.001쯤 어긋나요. 한 자리를 더 맞히려면 백 배를 던져야 하고, 걸리는 시간도 백 배예요. 그래서 원주율처럼 좋은 식이 있는 셈에는 쓰지 않아요. 여러 우연이 얽혀 식을 세우기 어려울 때나, 세운 식이 맞는지 확인할 때 써요. 예시의 비 오는 날도 던져 본 답과 셈한 답이 거의 같아서 식을 믿을 수 있어요.',
    tips: ['돌릴 때마다 답이 조금씩 달라요. 시험 코드에서는 같은지 보지 말고, 차이가 정해 둔 만큼 안쪽인지 봐요.', 'Math.random() 에는 씨앗을 넣을 수 없어요. 똑같은 결과를 다시 보려면 씨앗을 받는 난수 함수를 따로 써요.', '억 번쯤 던지면 화면이 1초 넘게 멈춰요. 그렇게 많이 던질 때는 Worker 로 옮겨요.'],
    code: `// 한 변이 1 인 네모에 점을 던져, 4분의 1 원에 든 것을 세요
function estimatePi(points) {
  let inside = 0;
  for (let i = 0; i < points; i++) {
    const x = Math.random();
    const y = Math.random();
    if (x * x + y * y < 1) inside += 1;
  }
  return (inside / points) * 4;
}

console.log(estimatePi(10000));
for (const points of [100, 10000, 1000000]) {
  const off = Math.abs(estimatePi(points) - Math.PI);
  console.log(\`점 \${points}개: \${off.toFixed(4)} 어긋남\`);
}

// 비 올 확률이 30%인 날이 사흘이면, 하루라도 비를 맞을 확률은?
const getsWet = () => [1, 2, 3].some(() => Math.random() < 0.3);
let wet = 0;
for (let i = 0; i < 100000; i++) {
  if (getsWet()) wet += 1;
}
console.log(\`던져 본 답: \${(wet / 1000).toFixed(1)}%\`);
console.log(\`셈한 답: \${((1 - 0.7 ** 3) * 100).toFixed(1)}%\`);`,
    see: ['math-random', 'math-pi', 'to-fixed', 'array-some', 'make-shuffle', 'web-worker'],
    kw: '몬테카를로 시뮬레이션 monte carlo 원주율 파이 구하기 pi 확률 실험 무작위 난수로 넓이 구하기 어림',
  },
] satisfies JsEntry[]

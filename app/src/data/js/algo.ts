// 만들기 · 셈하는 법: 찾기 · 줄 세우기 · 길 찾기. 콘솔에 걸음마다 찍어서 어떻게 돌아가는지 보여 줘요
import type { JsEntry } from '../../types'

export default [
  {
    id: 'idea-big-o', name: '빅오', ko: '자료가 늘 때의 걸음 수', cat: 'algo', lv: 3, kind: 'idea',
    easy: '자료가 늘어날 때 할 일이 얼마나 늘어나는지를 적는 법이에요. 자료가 두 배일 때 일도 두 배면 O(n), 네 배면 O(n²) 이라고 적어요. 큰 자료에서도 버티는 방법을 고를 때 봐요.',
    pro: 'n 은 자료의 개수예요. 가장 빨리 느는 것만 남기고 곱한 수는 떼서, 3n² + 5n 도 O(n²) 이에요. 느리게 느는 것부터 O(1), O(log n), O(n), O(n log n), O(n²), O(2ⁿ) 을 자주 만나요. 같은 방법도 자료에 따라 걸음 수가 달라서 가장 나쁠 때와 보통 때를 나눠 적어요. 엄밀히는 이보다 빨리 늘지 않는다는 위쪽 한계예요. 걸린 시간이 아니라 느는 모양이라, 자료가 적을 때는 O(n²) 쪽이 더 빠르기도 해요.',
    tips: ['반복문 안에서 부르는 includes() 와 indexOf() 도 배열을 훑어요. 겉은 한 겹이어도 O(n²) 이에요. Set 의 has() 로 바꾸면 확 줄어요.', '자료가 수백 개면 대개 차이를 못 느껴요. 읽기 쉬운 쪽으로 쓰고, 느린 곳은 짐작하지 말고 console.time() 으로 재요.', 'log n 은 반으로 몇 번 나누면 1 이 되는지예요. 백만도 스무 번이면 돼요.'],
    code: `// 자료가 n 개일 때 몇 걸음이 드는지 세요
function pairs(n) {
  let steps = 0;
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) steps += 1;
  }
  return steps;
}

function scan(n) {
  let steps = 0;
  for (let i = 0; i < n; i++) steps += 1;
  return steps;
}

function halves(n) {
  let steps = 0;
  for (let left = n; left > 1; left /= 2) steps += 1;
  return steps;
}

const sizes = [10, 20, 40];
console.log('O(n²) 모든 짝:', sizes.map(pairs));
console.log('O(n) 한 번 훑기:', sizes.map(scan));
console.log('O(log n) 반씩:', sizes.map(halves));`,
    see: ['make-linear-search', 'make-binary-search', 'make-bubble-sort', 'make-merge-sort', 'console-time', 'vs-array-set'],
    kw: '시간 복잡도 빅오 표기법 big o notation 공간 복잡도 알고리즘 성능 속도 느려요 로그 엔',
  },
  {
    id: 'make-linear-search', name: '차례로 찾기', ko: '선형 탐색', cat: 'algo', lv: 2, kind: 'make',
    easy: '앞에서부터 하나씩 보다가 찾는 값이 나오면 멈춰요. 줄 세우지 않은 배열에서도 되고, 끝까지 봐도 없으면 -1 을 돌려줘요.',
    pro: '맨 앞에 있으면 한 번, 맨 끝이거나 없으면 n 번 견줘요. 보통 때는 절반쯤이고, 가장 나쁠 때와 보통 때 모두 O(n) 이에요. 실무에서는 이미 있는 메서드를 써요. 값은 indexOf() 로, 조건은 find() 로 찾아요. 둘 다 속에서 이 일을 해요. 같은 배열에서 여러 번 찾을 거면 한 번 Set 이나 Map 에 담아 두고 물어요. 이미 줄 서 있는 긴 배열이면 반씩 줄여 찾는 쪽이 빨라요.',
    tips: ['return -1 은 반복문이 다 끝난 뒤에 적어요. 안쪽 else 에 적으면 첫 칸만 보고 없다고 해요.', '객체는 속이 같아도 서로 다른 것이라 === 로 못 찾아요. list[i].id === id 처럼 속에 든 값을 견줘요.', '자주 찾는 것을 앞쪽에 두면 견주는 횟수가 줄어요. 방금 고른 도시를 맨 앞으로 옮겨 두는 식이에요.'],
    code: `function linearSearch(list, target) {
  for (let i = 0; i < list.length; i++) {
    console.log(\`\${i}번 칸은 \${list[i]}\`);
    if (list[i] === target) return i;
  }
  return -1;
}

const cities = ['서울', '부산', '제주', '강릉'];
console.log('자리:', linearSearch(cities, '제주'));
console.log('자리:', linearSearch(cities, '전주'));
console.log('자리:', linearSearch([], '제주'));`,
    see: ['make-binary-search', 'idea-big-o', 'array-index-of', 'array-find', 'set', 'for'],
    kw: '순차 탐색 선형 검색 리니어 서치 linear search 하나씩 찾기 배열에서 찾기 검색 구현',
  },
  {
    id: 'make-binary-search', name: '반씩 줄여 찾기', ko: '이진 탐색', cat: 'algo', lv: 3, kind: 'make',
    easy: '작은 것부터 줄 세운 배열에서 가운데를 보고, 찾는 값이 없는 쪽 절반을 버려요. 천 개라도 열 번이면 찾아요.',
    pro: '한 번 볼 때마다 남은 것이 절반이 되어서 걸음 수는 log₂n 쯤이에요. 왼쪽 끝이 오른쪽 끝을 넘어서면 없는 값이에요. 배열이 줄 세워져 있어야만 맞아요. 한 번만 찾을 거라면 줄 세우는 시간이 더 드니 indexOf() 로 차례로 찾는 편이 빨라요.',
    tips: ['가운데 자리는 소수가 나올 수 있어서 Math.floor() 로 내려요.', '다음 범위는 가운데를 빼고 잡아요. middle 을 그대로 두면 끝나지 않을 수 있어요.'],
    code: `function binarySearch(list, target) {
  let left = 0;
  let right = list.length - 1;
  while (left <= right) {
    const middle = Math.floor((left + right) / 2);
    console.log(\`\${left}~\${right}번에서 \${middle}번은 \${list[middle]}\`);
    if (list[middle] === target) return middle;
    if (list[middle] < target) left = middle + 1;
    else right = middle - 1;
  }
  return -1;
}

const temps = [-3, 2, 5, 9, 14, 18, 21, 25];
console.log('자리:', binarySearch(temps, 18));
console.log('자리:', binarySearch(temps, 10));`,
    see: ['make-linear-search', 'idea-big-o', 'array-index-of', 'while', 'math-floor', 'array-sort'],
    kw: '이분 탐색 바이너리 서치 binary search 알고리즘 빠른 검색 정렬된 배열 업다운',
  },
  {
    id: 'make-bubble-sort', name: '거품 정렬', ko: '큰 것을 뒤로 보내기', cat: 'algo', lv: 3, kind: 'make', mut: true,
    easy: '옆에 있는 둘을 견줘서 큰 것을 뒤로 보내요. 한 바퀴 돌면 가장 큰 값이 맨 뒤에 자리 잡고, 바꿀 것이 없으면 끝나요. 정렬의 원리를 배울 때 가장 먼저 만나요.',
    pro: '가장 나쁠 때와 보통 때 O(n²) 이에요. 바꾼 것이 없는 바퀴에서 멈추니, 이미 줄 서 있으면 한 바퀴만 돌아 O(n) 이에요. 맨 뒤에 자리 잡은 값은 다시 볼 것이 없어서 end 를 한 칸씩 줄여요. 배열 안에서 자리만 바꿔 메모리를 더 쓰지 않고, 같은 값끼리의 차례도 지켜요(안정 정렬). 느려서 배울 때만 쓰고, 실무에서는 sort() 를 불러요.',
    tips: ['견줄 때 >= 로 쓰면 같은 값끼리도 자리를 바꿔서 원래 차례가 흐트러져요.', '자리를 바꾸는 줄은 [ 로 시작해요. 바로 앞줄에 세미콜론이 없으면 두 줄이 한 줄로 읽혀서 엉뚱한 오류가 나요.', '배열을 그대로 찍으면 개발자 도구에서 나중에 펼칠 때 다 바뀐 모습이 보여요. 걸음마다 보려면 join() 으로 글을 만들어 찍어요.'],
    code: `// 한 바퀴: 옆과 견줘서 큰 것을 뒤로 보내요
function oneRound(list, end = list.length - 1) {
  let swapped = false;
  for (let i = 0; i < end; i++) {
    if (list[i] > list[i + 1]) {
      [list[i], list[i + 1]] = [list[i + 1], list[i]];
      swapped = true;
    }
  }
  console.log(list.join(' '));
  return swapped;
}

function bubbleSort(list) {
  let end = list.length - 1;
  while (oneRound(list, end)) end -= 1;
  return list;
}

const temps = [21, 5, 18, -3, 9];
console.log('바꿨나요:', oneRound(temps));
console.log(bubbleSort(temps));`,
    see: ['make-insertion-sort', 'make-merge-sort', 'array-sort', 'destructuring-array', 'idea-big-o', 'while'],
    kw: '버블 정렬 버블소트 bubble sort 정렬 알고리즘 두 값 바꾸기 스왑 swap 정렬 구현',
  },
  {
    id: 'make-insertion-sort', name: '끼워 넣기 정렬', ko: '삽입 정렬', cat: 'algo', lv: 3, kind: 'make',
    easy: '카드를 한 장씩 받아 손에 든 카드 사이의 제자리에 끼우듯이 줄 세워요. 거의 줄 서 있는 자료나, 줄 선 목록에 값 하나를 더할 때 빨라요.',
    pro: '손에 든 쪽은 늘 줄 서 있어요. 새 값은 맨 뒤부터 견주며 자기보다 큰 값을 지나 앞으로 가요. 가장 나쁠 때(거꾸로 서 있을 때)와 보통 때는 O(n²) 이에요. 이미 줄 서 있으면 한 장에 한 번만 견줘서 O(n) 이에요. 같은 값은 온 차례대로 서요. 짧은 배열에서는 복잡한 방법보다 빨라요. 그래서 크롬의 sort() 도 짧은 구간은 끼워 넣기로 줄 세운 뒤 합쳐요.',
    tips: ['줄 선 배열에 하나를 더할 때는 통째로 다시 줄 세우지 말고 insert() 만 불러요.', '앞이 아니라 뒤에서부터 견줘요. 그래야 이미 줄 선 자료를 빨리 지나가요.', '순위표처럼 조금씩 바뀌는 목록은 바뀐 것만 빼서 다시 끼우면 돼요.'],
    code: `// 줄 서 있는 hand 의 제자리에 card 를 끼워요
function insert(hand, card) {
  let at = hand.length;
  while (at > 0 && hand[at - 1] > card) at -= 1;
  hand.splice(at, 0, card);
  return hand;
}

function insertionSort(list) {
  const hand = [];
  for (const card of list) {
    insert(hand, card);
    console.log(\`\${card} 받음:\`, hand.join(' '));
  }
  return hand;
}

const hand = [5, 18, 21];
console.log(insert(hand, 9));

const temps = [21, 5, 18, -3];
console.log(insertionSort(temps));`,
    see: ['make-bubble-sort', 'make-merge-sort', 'make-binary-search', 'array-splice', 'array-sort', 'idea-big-o'],
    kw: '삽입정렬 인서션 소트 insertion sort 카드 정렬 정렬된 배열에 넣기 정렬 알고리즘 구현',
  },
  {
    id: 'make-merge-sort', name: '합쳐 가며 정렬', ko: '병합 정렬', cat: 'algo', lv: 3, kind: 'make',
    easy: '배열을 하나가 남을 때까지 반씩 나눈 뒤, 줄 선 둘을 앞에서부터 견주며 하나로 합쳐요. 어떤 자료가 와도 걸리는 시간이 고른 정렬이에요.',
    pro: '반으로 나누는 깊이가 log₂n 이고, 깊이마다 n 개를 한 번씩 합쳐요. 그래서 가장 나쁠 때와 보통 때 모두 O(n log n) 이에요. 대신 합친 것을 담을 자리가 O(n) 만큼 더 들어요. 같은 값이면 왼쪽 것을 먼저 꺼내서 원래 차례를 지켜요. 크롬의 sort() 도 이미 줄 선 구간을 찾아 합쳐 가는 방법(파워소트, 크롬 148 까지는 팀소트)이에요. 메모리에 다 못 올리는 큰 파일도 나눠서 줄 세운 뒤 합쳐요.',
    tips: ['멈추는 조건을 length === 1 로 적으면 빈 배열이 올 때 끝없이 나눠요. 2 보다 작은지 봐요.', '견줄 때 <= 에서 = 를 빼면 같은 값에서 오른쪽 것이 먼저 나와 차례가 바뀌어요.', '따로 줄 서 있는 목록 둘을 하나로 만들 때는 merge() 만 떼어 써도 돼요.'],
    code: `// 줄 서 있는 둘을 하나로 합쳐요
function merge(left, right) {
  const merged = [];
  let l = 0;
  let r = 0;
  while (l < left.length && r < right.length) {
    if (left[l] <= right[r]) merged.push(left[l++]);
    else merged.push(right[r++]);
  }
  return [...merged, ...left.slice(l), ...right.slice(r)];
}

function mergeSort(list) {
  if (list.length < 2) return [...list];
  const middle = Math.floor(list.length / 2);
  const left = mergeSort(list.slice(0, middle));
  const right = mergeSort(list.slice(middle));
  console.log(\`합치기: [\${left}] [\${right}]\`);
  return merge(left, right);
}

console.log(merge([5, 21], [-3, 18]));

const temps = [21, 5, 18, -3, 9];
console.log(mergeSort(temps));`,
    see: ['make-quick-sort', 'make-insertion-sort', 'recursion', 'array-sort', 'array-slice', 'idea-big-o'],
    kw: '병합정렬 머지 소트 merge sort 분할 정복 정렬된 배열 합치기 두 배열 합쳐 정렬 안정 정렬',
  },
  {
    id: 'make-quick-sort', name: '기준으로 가르는 정렬', ko: '퀵 정렬', cat: 'algo', lv: 3, kind: 'make',
    easy: '값 하나를 기준으로 골라서 작은 것은 왼쪽, 큰 것은 오른쪽으로 갈라요. 갈라진 양쪽을 같은 방법으로 또 가르면 전체가 줄을 서요.',
    pro: '보통 때는 O(n log n) 이에요. 기준이 늘 가장 작거나 큰 값이면 한쪽이 하나씩만 줄어서, 가장 나쁠 때 O(n²) 이에요. 맨 앞을 기준으로 고르면 이미 줄 선 배열에서 그렇게 돼요. 그래서 가운데나 무작위로 골라요. 예시는 읽기 쉽게 새 배열을 만들어요. 배열 안에서 자리만 바꾸는 꼴은 메모리를 덜 쓰지만, 같은 값의 차례를 지키지 않아요. 직접 만들기보다 이미 있는 sort() 를 써요.',
    tips: ['기준과 같은 값은 따로 모아요. 작은 쪽에 섞어 넣으면, 같은 값뿐인 배열이 줄지 않아 끝없이 갈라요.', 'NaN 이나 undefined 는 크기를 견줄 수 없어서 섞이면 빠져 버려요. 기준으로 뽑히면 다른 값까지 사라지니 먼저 걸러 내요.'],
    code: `// 가운데 값을 기준으로 작은 것, 같은 것, 큰 것을 갈라요
function splitByPivot(list) {
  const pivot = list[Math.floor(list.length / 2)];
  const small = list.filter((n) => n < pivot);
  const same = list.filter((n) => n === pivot);
  const big = list.filter((n) => n > pivot);
  return [small, same, big];
}

function quickSort(list) {
  if (list.length < 2) return [...list];
  const [small, same, big] = splitByPivot(list);
  console.log(\`기준 \${same[0]}, 왼쪽 [\${small}], 오른쪽 [\${big}]\`);
  return [...quickSort(small), ...same, ...quickSort(big)];
}

const temps = [21, 5, 9, 14, -3, 18];
console.log(splitByPivot(temps));
console.log(quickSort(temps));`,
    see: ['make-merge-sort', 'make-partition', 'array-filter', 'recursion', 'array-sort', 'idea-big-o'],
    kw: '퀵소트 quick sort 빠른 정렬 피벗 pivot 분할 정복 정렬 알고리즘 구현',
  },
  {
    id: 'make-stack', name: '스택', ko: '나중 것부터 꺼내기', cat: 'algo', lv: 2, kind: 'make',
    easy: '접시를 쌓듯 맨 위에 올리고, 꺼낼 때도 맨 위부터 꺼내요. 뒤로 가기나 되돌리기처럼 방금 한 일부터 거슬러 갈 때 써요.',
    pro: 'JS 에는 스택이 따로 없어요. 배열의 push() 와 pop() 이 그 일을 해요. 끝에서만 넣고 빼니 다른 칸이 움직이지 않아서 둘 다 보통 O(1) 이에요. 뒤로 가기와 앞으로 가기는 스택 두 개로 만들 수 있어요. 뒤로 가면 지금 페이지를 앞으로 가기 스택에 옮기고, 새 페이지를 열면 그 스택을 비워요. 함수를 부를 때 돌아올 자리를 쌓는 콜 스택도 같은 꼴이에요. 나중에 넣은 것이 먼저 나온다고 LIFO 라고도 해요.',
    tips: ['빈 스택에서 pop() 하면 오류 없이 undefined 가 나와요. 그래서 예시는 length 를 먼저 봐요.', 'unshift() 와 shift() 로도 되지만 남은 칸을 모두 밀고 당겨서 느려요. 배열의 끝을 맨 위로 삼아요.', '되돌리기 목록은 쓰는 동안 계속 쌓여요. 쉰 개쯤으로 정해 두고, 넘치면 맨 아래 것부터 버려요.'],
    code: `const pages = ['첫 화면', '제주', '숙소'];
console.log(pages.pop());

// 뒤로 가기와 앞으로 가기를 스택 두 개로 만들어요
const past = [];
const future = [];
let now = '첫 화면';

function visit(page) {
  past.push(now);
  now = page;
  future.length = 0;
}

function move(from, to) {
  if (from.length === 0) return;
  to.push(now);
  now = from.pop();
}

visit('제주');
visit('숙소');
console.log(past, now, future);

move(past, future);
console.log('뒤로:', past, now, future);

move(future, past);
console.log('앞으로:', past, now, future);`,
    see: ['make-queue', 'array-push', 'array-pop', 'make-undo', 'make-bracket-match', 'idea-call-stack', 'history'],
    kw: 'stack 자료구조 LIFO 후입선출 쌓기 뒤로가기 구현 되돌리기 undo 콜스택',
  },
  {
    id: 'make-queue', name: '큐', ko: '먼저 온 것부터 꺼내기', cat: 'algo', lv: 2, kind: 'make',
    easy: '탑승 줄처럼 뒤에 서고 앞에서부터 나가요. 알림 띄우기나 요청 보내기처럼, 먼저 온 것을 먼저 해야 하는 일에 써요.',
    pro: '보통은 배열의 push() 와 shift() 면 돼요. 다만 shift() 는 남은 칸을 모두 당겨서 O(n) 이에요. 크롬은 수만 개가 넘는 줄에서 되풀이하면 눈에 띄게 느려져요. 그때는 예시의 Queue 처럼 번호표를 써요. 뒤에 서면 다음 번호를 주고, 앞에서 나가면 부를 번호만 하나 올려요. 아무도 자리를 옮기지 않아서 넣기와 꺼내기가 모두 보통 O(1) 이에요. 먼저 넣은 것이 먼저 나온다고 FIFO 라고도 해요.',
    tips: ['만 개쯤까지는 shift() 로도 차이가 없어요. 느려진 것을 재어 본 뒤에 바꿔요.', '나가는 것보다 들어오는 것이 많으면 줄이 끝없이 길어져요. 길이를 정해 두고 넘치면 받지 않아요.', '요청을 하나씩 보내려면 await 로 앞의 것이 끝나기를 기다린 뒤 다음 것을 꺼내요.'],
    code: `const line = ['봄', '여름', '가람', '나래'];
console.log(line.shift());
console.log(line);

// 줄이 아주 길면: 당기지 않고 부를 번호만 올려요
class Queue {
  constructor() {
    this.waiting = new Map();
    this.first = 0;
    this.last = 0;
  }

  enqueue(name) {
    this.waiting.set(this.last, name);
    this.last += 1;
  }

  dequeue() {
    const name = this.waiting.get(this.first);
    if (this.waiting.delete(this.first)) this.first += 1;
    return name;
  }
}

const gate = new Queue();
gate.enqueue('봄');
gate.enqueue('여름');
console.log(gate.dequeue(), gate.waiting);
gate.enqueue('하늘');
console.log(gate.dequeue(), gate.waiting);`,
    see: ['make-stack', 'array-shift', 'array-push', 'make-heap', 'make-bfs', 'make-linked-list', 'concurrency-limit'],
    kw: 'queue 자료구조 FIFO 선입선출 줄 서기 대기열 순서대로 처리 shift 느림 덱 deque',
  },
  {
    id: 'make-linked-list', name: '연결 리스트', ko: '다음 칸을 가리키는 줄', cat: 'algo', lv: 3, kind: 'make',
    easy: '칸마다 값과 함께 다음 칸이 어디인지를 들고 있는 줄이에요. 가운데에 끼우거나 뺄 때 뒤의 것을 밀지 않고, 가리키는 곳만 바꾸면 돼요.',
    pro: '칸 하나를 노드라고 불러요. 맨 앞 노드만 알면 next 를 따라 끝까지 가요. 앞 노드를 알고 있으면 끼우기와 빼기가 O(1) 이에요. 대신 세 번째 칸을 바로 꺼낼 수 없고 앞에서부터 세어 가야 해서 O(n) 이에요. 배열은 그 반대예요. 실무의 목록은 거의 배열이면 돼요. 메모리에 붙어 있는 배열은 훑기가 빨라서, 끼우기가 잦아도 배열이 이길 때가 많아요. prev 까지 들면 양쪽으로 오가는 이중 연결 리스트예요.',
    tips: ['새 칸이 뒤를 먼저 가리키게 한 다음 앞 칸을 바꿔요. 거꾸로 하면 뒤쪽을 통째로 잃어버려요.', '마지막 칸이 앞의 칸을 가리키면 끝없이 돌아요. 목록을 잘못 이었을 때 화면이 멈추는 까닭이에요.', '맨 앞을 뺄 때만 처리가 달라져요. 맨 앞에 빈 칸 하나를 두면 이 예외가 사라져요.'],
    code: `const jeju = { city: '제주', next: null };
const busan = { city: '부산', next: jeju };
const seoul = { city: '서울', next: busan };

function citiesFrom(first) {
  const list = [];
  for (let at = first; at; at = at.next) list.push(at.city);
  return list;
}

function insertAfter(node, city) {
  node.next = { city, next: node.next };
}

function removeAfter(node) {
  if (node.next) node.next = node.next.next;
}

console.log(citiesFrom(seoul));

insertAfter(busan, '강릉');
console.log('부산 뒤에 끼우기:', citiesFrom(seoul));

removeAfter(seoul);
console.log('서울 뒤를 빼기:', citiesFrom(seoul));
console.log('빈 줄:', citiesFrom(null));`,
    see: ['make-queue', 'make-binary-tree', 'object-reference', 'array-splice', 'make-lru-cache', 'msg-json-circular'],
    kw: '링크드 리스트 linked list 노드 node 포인터 자료구조 단일 연결 이중 연결 next',
  },
  {
    id: 'make-binary-tree', name: '이진 탐색 나무', ko: '작으면 왼쪽, 크면 오른쪽', cat: 'algo', lv: 3, kind: 'make',
    easy: '칸마다 왼쪽에는 더 작은 값, 오른쪽에는 더 큰 값을 매달아요. 찾을 때 한 칸 내려갈 때마다 반대쪽을 통째로 건너뛰어서 빨라요.',
    pro: '양쪽이 고르면 넣기와 찾기가 O(log n) 이에요. 줄 선 차례로 넣으면 한쪽으로만 길어져서 가장 나쁠 때 O(n) 이에요. 그래서 실무에서는 넣을 때마다 균형을 잡는 나무를 써요. 데이터베이스의 색인에 쓰는 B 트리가 그래요. 왼쪽, 나, 오른쪽 차례로 돌면 작은 값부터 나와요. JS 에는 들어 있지 않아요. 값을 찾기만 하면 Map 이나 Set 이, 범위로 찾으면 줄 세운 배열이 간단해요.',
    tips: ['넣을 값이 이미 줄 서 있으면 섞거나 가운데 값부터 넣어요. 그래야 한쪽으로 길어지지 않아요.', '같은 값이 또 오면 어떻게 할지 먼저 정해요. 예시는 이미 있으면 넣지 않아요.', '지우기가 가장 까다로워요. 아래에 둘이 매달려 있으면 오른쪽에서 가장 작은 값을 그 자리로 올려요.'],
    code: `function add(node, value) {
  if (!node) return { value, left: null, right: null };
  if (value < node.value) node.left = add(node.left, value);
  if (value > node.value) node.right = add(node.right, value);
  return node;
}

// 값을 찾아 내려가는 길
function pathTo(node, value) {
  const path = [];
  while (node && node.value !== value) {
    const left = value < node.value;
    path.push(\`\${node.value} \${left ? '왼쪽' : '오른쪽'}\`);
    node = left ? node.left : node.right;
  }
  path.push(node ? '찾음' : '없음');
  return path;
}

// 왼쪽으로 눕힌 그림: 위가 큰 쪽, 아래가 작은 쪽
function draw(node, depth = 0) {
  if (!node) return;
  draw(node.right, depth + 1);
  console.log('    '.repeat(depth) + node.value);
  draw(node.left, depth + 1);
}

let tree = null;
for (const temp of [18, 5, 21, 9, -3]) tree = add(tree, temp);
console.log(pathTo(tree, 9));
console.log(pathTo(tree, 20));
draw(tree);`,
    see: ['make-binary-search', 'make-heap', 'make-dfs', 'recursion', 'make-linked-list', 'idea-big-o'],
    kw: '이진 탐색 트리 BST binary search tree 이진트리 자료구조 노드 중위 순회 색인 인덱스',
  },
  {
    id: 'make-heap', name: '우선순위 큐', ko: '급한 것부터 꺼내기', cat: 'algo', lv: 3, kind: 'make',
    easy: '온 차례가 아니라 급한 차례로 꺼내는 줄이에요. 넣을 때마다 통째로 다시 줄 세우지 않아도, 맨 앞에는 늘 가장 급한 것이 와요.',
    pro: '배열 하나를 나무로 봐요. i 번 칸 아래에는 2i + 1 번과 2i + 2 번이 매달려 있고, 위는 늘 아래보다 급하거나 같아요. 이것을 이진 힙이라고 해요. 넣을 때는 끝에서 위로, 꺼낼 때는 맨 위에서 아래로 자리를 바꿔요. 나무의 깊이만큼만 움직여서 둘 다 가장 나쁠 때 O(log n) 이에요. 넣기는 보통 한두 번만 바꾸면 끝나고, 맨 앞을 보기만 하면 O(1) 이에요. JS 에 따로 없어서 직접 만들어요. 몇백 개까지는 넣을 때마다 sort() 로 줄 세워도 충분해요.',
    tips: ['급한 정도가 같으면 온 차례가 지켜지지 않아요. 온 번호도 같이 담아 두고, 같을 때 번호를 견줘요.', '힙의 배열은 맨 앞만 가장 급하고 나머지는 줄 서 있지 않아요. 차례대로 보려면 하나씩 꺼내요.', '큰 것부터 꺼내려면 부등호를 뒤집거나, 넣을 때 - 를 붙여요.'],
    code: `class PriorityQueue {
  constructor() {
    this.items = [];
  }

  // 맨 끝에 넣고, 위의 것보다 급하면 올려요
  push(name, order) {
    const { items } = this;
    let i = items.push({ name, order }) - 1;
    while (i > 0) {
      const up = Math.floor((i - 1) / 2);
      if (items[up].order <= items[i].order) break;
      [items[up], items[i]] = [items[i], items[up]];
      i = up;
    }
  }

  // 맨 위를 꺼내고, 맨 끝의 것을 올려 제자리까지 내려요
  pop() {
    const { items } = this;
    if (items.length < 2) return items.pop()?.name;
    const top = items[0];
    items[0] = items.pop();
    let i = 0;
    while (true) {
      let least = i;
      for (const down of [2 * i + 1, 2 * i + 2]) {
        if (items[down]?.order < items[least].order) least = down;
      }
      if (least === i) return top.name;
      [items[least], items[i]] = [items[i], items[least]];
      i = least;
    }
  }
}

function urgentFirst(minutes) {
  const line = new PriorityQueue();
  for (const [name, left] of Object.entries(minutes)) {
    line.push(name, left);
    console.log(line.items.map((item) => item.order).join(' '));
  }
  return Object.keys(minutes).map(() => line.pop());
}

// 비행기가 뜨기까지 남은 시간(분)
const minutes = { 봄: 40, 여름: 10, 가람: 25, 나래: 5 };
console.log(urgentFirst(minutes));`,
    see: ['make-queue', 'make-dijkstra', 'make-binary-tree', 'array-sort', 'class', 'idea-big-o'],
    kw: '힙 heap 이진 힙 최소 힙 priority queue 자료구조 힙 정렬 급한 일 먼저 응급실',
  },
  {
    id: 'make-bfs', name: '넓게 찾기', ko: '너비 우선 탐색', cat: 'algo', lv: 3, kind: 'make',
    easy: '가까운 곳부터 한 겹씩 넓혀 가며 찾아요. 바로 가는 곳을 다 본 뒤에 한 번 갈아타는 곳을 봐서, 먼저 닿은 길이 가장 적게 갈아타는 길이에요.',
    pro: '볼 길을 큐에 넣고 먼저 넣은 것부터 봐요. 이미 넣은 곳은 Set 에 적어 두고 다시 넣지 않아요. 곳이 V 개, 길이 E 개면 O(V + E) 예요. 한 걸음마다 드는 품이 같을 때만 가장 짧은 길이 맞아요. 걸리는 시간이 저마다 다르면 다익스트라를 써요. 예시는 읽기 쉽게 지나온 길을 통째로 들고 다녀요. 곳이 많으면 어디서 왔는지만 적어 두고, 닿은 뒤에 거꾸로 되짚어요. 미로 찾기와 친구의 친구 찾기도 같은 꼴이에요.',
    tips: ['큐에 넣을 때 바로 본 곳으로 적어요. 꺼낼 때 적으면 같은 곳이 여러 번 들어가요.', 'for...of 는 도는 중에 뒤에 붙인 것도 이어서 돌아요. 그래서 shift() 없이도 큐가 돼요.', '오가는 길은 양쪽에 다 적어요. 서울에만 부산을 적으면 부산에서 서울로는 못 가요.'],
    code: `function findRoute(lines, from, to) {
  const seen = new Set([from]);
  const queue = [[from]];
  for (const route of queue) {
    console.log(route.join(' '));
    const city = route.at(-1);
    if (city === to) return route;
    for (const next of lines[city] ?? []) {
      if (seen.has(next)) continue;
      seen.add(next);
      queue.push([...route, next]);
    }
  }
  return null;
}

const lines = {
  서울: ['강릉', '전주', '부산'],
  강릉: ['서울', '부산'],
  전주: ['서울', '부산'],
  부산: ['서울', '강릉', '전주', '제주'],
  제주: ['부산', '우도'],
  우도: ['제주'],
};
console.log(findRoute(lines, '서울', '제주'));
console.log(findRoute(lines, '우도', '독도'));`,
    see: ['make-dfs', 'make-dijkstra', 'make-queue', 'set', 'for-of', 'idea-big-o'],
    kw: 'BFS breadth first search 그래프 탐색 최단 경로 환승 최소 미로 찾기 길 찾기 지하철',
  },
  {
    id: 'make-dfs', name: '깊게 찾기', ko: '깊이 우선 탐색', cat: 'algo', lv: 3, kind: 'make',
    easy: '한 길을 막힐 때까지 가 본 뒤, 되돌아와 다른 길로 가요. 갈 수 있는 곳을 빠짐없이 찾거나 폴더 속을 모두 훑을 때 써요.',
    pro: '갔던 곳을 적어 두며 이어진 곳으로 들어가요. 재귀로 쓰면 되돌아올 자리를 콜 스택이 대신 기억해 줘요. 곳이 V 개, 길이 E 개면 O(V + E) 예요. 갈 수 있는지, 이어진 무리가 몇 개인지, 돌고 도는 길이 있는지 알아볼 때 알맞아요. 먼저 찾은 길이 가장 짧다는 보장은 없어요. 그때는 넓게 찾기를 써요. 화면 요소나 답글처럼 아래로만 이어진 나무라면 갔던 곳을 적지 않아도 돼요.',
    tips: ['들어가자마자 갔던 곳으로 적어요. 다 돌고 나서 적으면 서로 이어진 두 곳을 끝없이 오가요.', '수만 칸이 한 줄로 이어지면 재귀가 깊어져 콜 스택이 넘쳐요. 볼 곳을 배열에 쌓고 pop() 으로 꺼내는 반복문으로 바꿔요.'],
    code: `function reach(roads, city, seen = new Set(), depth = 0) {
  if (seen.has(city)) return seen;
  seen.add(city);
  console.log('  '.repeat(depth) + city);
  for (const next of roads[city] ?? []) {
    reach(roads, next, seen, depth + 1);
  }
  return seen;
}

// 차로 이어진 길. 섬은 따로 떨어져 있어요
const roads = {
  서울: ['강릉', '전주'],
  강릉: ['서울', '부산'],
  부산: ['강릉', '대구'],
  대구: ['부산'],
  전주: ['서울', '목포'],
  목포: ['전주'],
  제주: ['서귀포'],
  서귀포: ['제주'],
};
console.log(reach(roads, '서울'));
console.log(reach(roads, '제주').has('서울'));`,
    see: ['make-bfs', 'recursion', 'make-stack', 'make-permutation', 'set', 'msg-call-stack'],
    kw: 'DFS depth first search 그래프 탐색 백트래킹 재귀 탐색 폴더 훑기 트리 순회 연결 요소',
  },
  {
    id: 'make-dijkstra', name: '가장 짧은 길', ko: '다익스트라 알고리즘', cat: 'algo', lv: 3, kind: 'make',
    easy: '길마다 걸리는 시간이 다를 때 가장 빨리 가는 길을 찾아요. 가장 빨리 닿는 곳부터 시간을 굳히고, 거기서 이어지는 길을 견줘요.',
    pro: '기다리는 곳 가운데 가장 빨리 닿는 곳은 더 줄어들 수 없어요. 다른 곳을 거치면 늦어지기만 하니까요. 그래서 그 시간을 굳히고 넘어가요. 시간이 음수인 길이 있으면 이 생각이 깨져서 벨만-포드를 써요. 예시처럼 모두 훑어 가장 빠른 곳을 고르면 곳이 V 개일 때 O(V²) 이에요. 우선순위 큐로 꺼내면 길이 E 개일 때 O((V + E) log V) 예요. 곳이 많고 길이 적은 지도에서는 이쪽이 훨씬 빨라요.',
    tips: ['바로 가는 길이 늘 빠른 것은 아니에요. 예시에서 부산은 360분으로 적혔다가 전주를 거치는 330분으로 고쳐져요.', '걸리는 시간이 모두 같으면 넓게 찾기로 충분해요. 줄 세울 것이 없어 더 빨라요.', '시간 자리에 요금이나 거리를 넣으면 가장 싼 길, 가장 가까운 길이 돼요.'],
    code: `function fastest(roads, from, to) {
  const best = new Map([[from, { time: 0 }]]);
  const waiting = new Set([from]);
  while (waiting.size > 0) {
    const city = [...waiting].reduce((a, b) =>
      best.get(b).time < best.get(a).time ? b : a
    );
    waiting.delete(city);
    const { time } = best.get(city);
    console.log(\`\${city} \${time}분으로 굳히기\`);
    if (city === to) break;
    for (const [next, minutes] of Object.entries(roads[city] ?? {})) {
      const total = time + minutes;
      if (total >= (best.get(next)?.time ?? Infinity)) continue;
      console.log(\`  \${next}까지 \${total}분\`);
      best.set(next, { time: total, before: city });
      waiting.add(next);
    }
  }
  if (!best.has(to)) return null;
  const route = [];
  for (let at = to; at; at = best.get(at).before) route.unshift(at);
  return { time: best.get(to).time, route };
}

const roads = {
  서울: { 강릉: 150, 전주: 170, 부산: 360 },
  강릉: { 서울: 150, 부산: 240 },
  전주: { 서울: 170, 부산: 160 },
  부산: { 서울: 360, 강릉: 240, 전주: 160 },
};
console.log(fastest(roads, '서울', '부산'));`,
    see: ['make-bfs', 'make-heap', 'map', 'infinity', 'object-entries', 'idea-big-o', 'make-a-star'],
    kw: '다익스트라 dijkstra 최단 경로 최단 거리 길 찾기 내비게이션 빠른 길 가중치 그래프 shortest path',
  },
  {
    id: 'make-fibonacci', name: '피보나치', ko: '적어 두고 다시 쓰기', cat: 'algo', lv: 3, kind: 'make',
    easy: '앞의 두 수를 더해 다음 수를 이어 가는 수의 줄이에요. 이미 셈한 값을 적어 두고 다시 쓰면, 같은 셈을 되풀이하지 않아 훨씬 빨라요.',
    pro: '뜻 그대로 재귀로만 쓰면 같은 값을 자꾸 다시 셈해요. n 이 하나 늘 때마다 일이 1.6배쯤으로 불어나서, 30번째 수를 구하려고 함수를 269만 번 불러요. 셈한 값을 적어 두면 수마다 한 번씩이라 O(n) 이에요. 작은 답을 적어 두고 큰 답을 만드는 이런 방법을 동적 계획법이라고 해요. 작은 수부터 반복문으로 올라가면 앞의 두 수만 기억해도 돼요. 79번째부터는 안전한 정수를 넘어서 BigInt 로 셈해요.',
    tips: ['몇만 번째처럼 큰 수를 바로 부르면 재귀가 깊어져 콜 스택이 넘쳐요. 작은 수부터 반복문으로 채워요.', '계단을 한 칸이나 두 칸씩 오르는 방법의 수도 같은 규칙이에요. 바로 앞의 답들로 다음 답이 나오는지 먼저 봐요.'],
    code: `let calls = 0;
function slowFib(n) {
  calls += 1;
  return n < 2 ? n : slowFib(n - 1) + slowFib(n - 2);
}

const memo = new Map();
function fib(n) {
  if (n < 2) return n;
  if (!memo.has(n)) memo.set(n, fib(n - 1) + fib(n - 2));
  return memo.get(n);
}

console.log([1, 2, 3, 4, 5, 6, 7, 8].map(fib));

console.log('재귀로만:', slowFib(20), \`(\${calls}번 부름)\`);
console.log('적어 두기:', fib(20), \`(\${memo.size}개만 적음)\`);`,
    see: ['memoize', 'recursion', 'make-coin-change', 'map', 'number-max-safe', 'bigint'],
    kw: '피보나치 수열 fibonacci 동적 계획법 DP 다이나믹 프로그래밍 메모이제이션 재귀 느림 계단 오르기',
  },
  {
    id: 'make-coin-change', name: '거스름돈', ko: '동전 가장 적게 쓰기', cat: 'algo', lv: 3, kind: 'make',
    easy: '정한 금액을 가장 적은 동전으로 만들어요. 큰 동전부터 집는 쉬운 방법은 틀릴 때가 있어서, 작은 금액부터 가장 좋은 답을 적어 가요.',
    pro: '그때그때 가장 좋아 보이는 것을 고르는 방법을 욕심쟁이(그리디)라고 해요. 500원, 100원, 50원, 10원처럼 큰 동전이 바로 아래 동전의 배수면 늘 맞아요. 동전이 1, 3, 4 면 6 을 4, 1, 1 로 만들어 틀려요. 금액마다 가장 좋은 답을 적어 가는 동적 계획법은 늘 맞아요. 동전 수만 적으면 금액 A, 동전 k 가지에 O(A × k) 예요. 예시는 쓴 동전을 보여 주려고 배열째 적어요. 만들 수 없는 금액이면 null 이에요.',
    tips: ['금액과 동전이 모두 10 의 배수면 10 으로 나눠서 셈해요. 적을 칸이 열에 하나로 줄어요.', '만드는 방법이 몇 가지인지 셀 때는 동전을 바깥 반복문에 둬요. 안에 두면 차례만 다른 것도 따로 세요.'],
    code: `// 큰 동전부터 집기: 빠르지만 틀릴 때가 있어요
function bigFirst(coins, amount) {
  const used = [];
  let left = amount;
  for (const coin of [...coins].sort((a, b) => b - a)) {
    while (left >= coin) {
      used.push(coin);
      left -= coin;
    }
  }
  return left === 0 ? used : null;
}

// 1 부터 금액마다 가장 적은 답을 적어 가요
function fewest(coins, amount) {
  const best = [[]];
  for (let sum = 1; sum <= amount; sum++) {
    for (const coin of coins) {
      const rest = best[sum - coin];
      if (!rest || best[sum]?.length <= rest.length + 1) continue;
      best[sum] = [...rest, coin];
    }
    console.log(\`\${sum}:\`, best[sum] ?? '못 만들어요');
  }
  return best[amount] ?? null;
}

console.log('적어 가기:', fewest([1, 3, 4], 6));
console.log('큰 것부터:', bigFirst([1, 3, 4], 6));`,
    see: ['make-fibonacci', 'make-permutation', 'for', 'op-optional-chaining', 'make-won', 'idea-big-o'],
    kw: '거스름돈 동전 교환 coin change 그리디 탐욕법 greedy 동적 계획법 DP 최소 개수 배낭',
  },
  {
    id: 'make-sliding-window', name: '창 밀기', ko: '이어진 사흘의 평균', cat: 'algo', lv: 3, kind: 'make',
    easy: '이어진 며칠을 창으로 보고 한 칸씩 밀면서 셈해요. 들어온 값을 더하고 나간 값을 빼면, 창마다 처음부터 다시 더하지 않아도 돼요.',
    pro: '창마다 다시 더하면 O(n × k) 예요. 들어온 값과 나간 값만 셈하면 창의 크기 k 가 얼마든 O(n) 이에요. 창의 크기가 정해지지 않은 문제에도 써요. 겹치는 글자가 없는 가장 긴 구간 찾기라면, 오른쪽 끝을 늘리다가 겹치면 왼쪽 끝을 당겨요. 두 끝이 저마다 앞으로만 가서 이때도 O(n) 이에요. 이동 평균선을 그리거나 최근 1분 동안의 요청 수를 셀 때도 이 방법을 써요.',
    tips: ['가장 따뜻한 사흘은 평균이 가장 큰 자리에서 시작해요. 평균을 means 에 담고 means.indexOf(Math.max(...means)) 로 찾아요.', '소수를 더하고 빼기를 오래 되풀이하면 오차가 쌓여요. 정수로 바꿔 셈하거나 가끔 처음부터 다시 더해요.', '창 안의 가장 큰 값은 빼기로 못 구해요. 나간 값이 가장 컸다면 남은 값을 다시 봐야 해요.'],
    code: `function averages(list, size) {
  const result = [];
  let sum = 0;
  for (let i = 0; i < list.length; i++) {
    sum += list[i];
    if (i >= size) sum -= list[i - size];
    if (i < size - 1) continue;
    const days = list.slice(i - size + 1, i + 1);
    console.log(\`\${days.join(' ')} 의 합은 \${sum}\`);
    result.push(sum / size);
  }
  return result;
}

const temps = [8, 13, 12, 17, 19, 24];
console.log(averages(temps, 3));
console.log('이틀치뿐이면:', averages([18, 21], 3));`,
    see: ['make-prefix-sum', 'make-sum', 'array-slice', 'floating-point', 'math-max', 'idea-big-o', 'make-kadane'],
    kw: '슬라이딩 윈도우 sliding window 이동 평균 투 포인터 two pointers 연속 구간 구간 합 최근 며칠',
  },
  {
    id: 'make-prefix-sum', name: '미리 더해 두기', ko: '구간 합 바로 구하기', cat: 'algo', lv: 3, kind: 'make',
    easy: '처음부터 그 자리까지 더한 값을 미리 적어 둬요. 그러면 어느 구간의 합이든 뺄셈 한 번으로 나와요. 며칠 동안 온 비처럼, 구간을 바꿔 가며 자주 물을 때 써요.',
    pro: 'sums[i] 는 앞에서 i 개를 더한 값이에요. 맨 앞에 0 을 두면 첫날부터 묻는 구간도 같은 식으로 풀려요. start 번부터 end 번 앞까지의 합은 sums[end] - sums[start] 예요. 만들 때 한 번 O(n), 물을 때마다 O(1) 이에요. 값 하나가 바뀌면 그 뒤의 합을 모두 고쳐야 해서, 자주 바뀌는 자료에는 펜윅 트리나 세그먼트 트리를 써요. 가로와 세로로 더해 두면 표에서 네모난 구간의 합도 바로 나와요.',
    tips: ['끝 번호는 slice() 처럼 넣지 않는 것으로 정해요. 1 을 더하고 빼다가 하루씩 어긋나는 실수가 줄어요.', '구간의 평균은 합을 end - start 로 나눠요. 둘이 같으면 0 으로 나누게 되니 먼저 걸러요.', '한 번만 물을 거면 slice() 로 잘라 더하는 쪽이 간단해요.'],
    code: `function prefixSum(list) {
  const sums = [0];
  for (const n of list) sums.push(sums.at(-1) + n);
  return sums;
}

// 첫날부터 날마다 온 비(mm)
const rain = [7, 3, 12, 5, 8];
console.log(prefixSum(rain));

const sums = prefixSum(rain);
const between = (start, end) => sums[end] - sums[start];
console.log('처음 사흘:', between(0, 3));
console.log('셋째 날과 넷째 날:', between(2, 4));
console.log('모두:', between(0, rain.length));`,
    see: ['make-sliding-window', 'make-sum', 'array-reduce', 'array-slice', 'array-at', 'idea-big-o'],
    kw: '누적 합 누적합 prefix sum 구간 합 부분합 범위 합 cumulative 합계 미리 계산',
  },
  {
    id: 'make-gcd', name: '최대공약수', ko: '나머지로 줄여 가기', cat: 'algo', lv: 2, kind: 'make',
    easy: '두 수를 모두 나누어떨어지게 하는 가장 큰 수를 찾아요. 큰 수를 나머지로 바꿔 가다가 나머지가 0 이 되면 끝이에요. 화면 비율을 16:9 로 줄일 때도 써요.',
    pro: '두 수의 최대공약수는 작은 수와 나머지의 최대공약수와 같아요. 이것을 되풀이하는 방법이 유클리드 호제법이에요. 걸음 수는 작은 수 자릿수의 다섯 배를 넘지 않아서(O(log n)) 큰 수도 금방 끝나요. 하나가 0 이면 다른 수가 답이에요. 최소공배수는 두 수를 곱해 최대공약수로 나눈 값이에요. 예시처럼 먼저 나누고 곱하면 수가 덜 커져요. 음수가 섞이면 나머지도 음수라서 끝에 Math.abs() 로 부호를 떼요.',
    tips: ['while (b !== 0) 으로 적으면 NaN 이 섞였을 때 끝나지 않아요. 예시처럼 while (b) 로 적으면 멈춰요.', '0.1 같은 소수는 나머지에 오차가 생겨서 엉뚱한 답이 나와요. 정수로 바꿔 셈해요.', '셋 이상은 둘씩 이어서 구해요. numbers.reduce((a, b) => gcd(a, b)) 한 줄이면 돼요.'],
    code: `function gcd(a, b) {
  while (b) {
    console.log(\`\${a} % \${b} = \${a % b}\`);
    [a, b] = [b, a % b];
  }
  return Math.abs(a);
}

const lcm = (a, b) => (a / gcd(a, b)) * b;

function ratio(width, height) {
  const unit = gcd(width, height);
  return \`\${width / unit}:\${height / unit}\`;
}

console.log(gcd(48, 18));
console.log('화면 비율:', ratio(1920, 1080));
console.log('4일, 6일마다 뜨는 배가 만나는 날:', lcm(4, 6));`,
    see: ['op-arithmetic', 'while', 'destructuring-array', 'make-prime', 'math-abs', 'css:aspect-ratio', 'make-lcm'],
    kw: '최대공약수 gcd 최소공배수 lcm 유클리드 호제법 약수 나머지 화면 비율 구하기 기약분수 약분',
  },
  {
    id: 'make-prime', name: '소수 찾기', ko: '에라토스테네스의 체', cat: 'algo', lv: 3, kind: 'make',
    easy: '1 과 자기 자신으로만 나누어지는 수를 소수라고 해요. 2 부터 차례로 그 배수를 지워 나가면, 끝까지 안 지워진 수가 모두 소수예요.',
    pro: 'n 까지의 소수를 한꺼번에 구할 때 써요. 걸음 수가 O(n log log n) 이라 거의 n 에 비례해요. 배수는 p × p 부터 지워요. 그보다 작은 배수는 더 작은 소수가 이미 지웠어요. 수 하나가 소수인지만 볼 때는 2 부터 제곱근까지 나눠 보면 돼요(O(√n)). 약수는 둘씩 짝이 있어서, 제곱근까지 없으면 그 위에도 없어요. 암호에 쓰는 수백 자리 소수는 확률로 검사하는 다른 방법으로 찾아요.',
    tips: ['1 은 소수가 아니에요. 2 는 짝수 가운데 하나뿐인 소수라서, 짝수를 모두 거르면 2 까지 빠져요.', '지울 때 p * 2 부터 시작해도 답은 같아요. 다만 이미 지운 것을 또 지우느라 더 걸려요.', '아주 큰 수까지 구할 때는 new Uint8Array(max + 1) 에 표시해요. 한 칸에 1바이트라 메모리를 훨씬 덜 써요.'],
    code: `function primes(max) {
  const crossed = [];
  const found = [];
  for (let p = 2; p <= max; p++) {
    if (crossed[p]) continue;
    found.push(p);
    const gone = [];
    for (let n = p * p; n <= max; n += p) {
      if (!crossed[n]) gone.push(n);
      crossed[n] = true;
    }
    if (gone.length) console.log(\`\${p}의 배수 지우기:\`, gone.join(' '));
  }
  return found;
}

// 수 하나만 볼 때: 제곱근까지 나눠 봐요
function isPrime(n) {
  if (!Number.isInteger(n) || n < 2) return false;
  for (let p = 2; p * p <= n; p++) {
    if (n % p === 0) return false;
  }
  return true;
}

console.log(primes(30));
console.log('91은 소수인가요?', isPrime(91));
console.log('97은 소수인가요?', isPrime(97));`,
    see: ['make-gcd', 'for', 'continue', 'math-sqrt', 'typed-array', 'idea-big-o'],
    kw: '소수 판별 prime number 에라토스테네스 체 소수 구하기 약수 나누어떨어지는 1부터 100까지 소수',
  },
  {
    id: 'make-permutation', name: '순열과 조합', ko: '여행 차례와 짝 고르기', cat: 'algo', lv: 3, kind: 'make',
    easy: '여러 곳을 도는 차례를 모두 늘어놓는 것이 순열, 차례와 상관없이 몇 곳을 고르는 것이 조합이에요. 모든 경우를 빠짐없이 견줄 때 써요.',
    pro: '맨 앞에 올 것을 하나 고르고, 나머지로 같은 일을 되풀이해요. 순열은 고른 것만 뺀 나머지를, 조합은 고른 것보다 뒤에 있는 것만 넘겨요. 그래서 조합에는 차례만 다른 짝이 안 나와요. n 개를 세우는 순열은 n! 가지예요. 5개면 120가지지만 10개면 362만 8800가지라 금세 감당하기 어려워요. k 개를 고르는 조합은 n! ÷ (k! × (n - k)!) 가지예요. 개수만 알면 될 때는 늘어놓지 말고 이 식으로 셈해요.',
    tips: ['같은 값이 섞여 있으면 똑같은 차례가 여러 번 나와요. join() 으로 글을 만들어 Set 에 담으면 하나로 줄어요.', '안 되는 앞부분이 나오면 거기서 멈추고 되돌아가요(백트래킹). 끝까지 다 만든 뒤 거르는 것보다 훨씬 빨라요.', '몇만 가지가 넘으면 배열에 다 담지 말고, 제너레이터로 하나씩 꺼내 봐요.'],
    code: `function permutations(list) {
  if (list.length === 0) return [[]];
  return list.flatMap((first, i) => {
    const rest = list.filter((_, at) => at !== i);
    return permutations(rest).map((tail) => [first, ...tail]);
  });
}

function combinations(list, size) {
  if (size === 0) return [[]];
  return list.flatMap((first, i) => {
    const rest = list.slice(i + 1);
    return combinations(rest, size - 1).map((tail) => [first, ...tail]);
  });
}

console.log('차례 모두:', permutations([1, 2, 3]));
console.log('둘씩 고르기:', combinations([1, 2, 3], 2));

const cities = ['서울', '부산', '제주'];
for (const trip of permutations(cities)) console.log(trip.join(' '));`,
    see: ['recursion', 'array-flat-map', 'make-dfs', 'make-shuffle', 'generator', 'array-slice'],
    kw: '순열 조합 경우의 수 permutation combination 모든 경우 백트래킹 팩토리얼 완전 탐색 브루트포스',
  },
  {
    id: 'make-hanoi', name: '하노이의 탑', ko: '작은 탑부터 옮기기', cat: 'algo', lv: 3, kind: 'make',
    easy: '크기가 다른 원반을 한 번에 하나씩 다른 기둥으로 옮기는 놀이예요. 큰 원반은 작은 원반 위에 못 놓아요. 위의 탑을 치우고, 맨 아래를 옮기고, 다시 얹어요.',
    pro: 'n 개짜리 탑은 먼저 위의 n - 1 개를 남는 기둥으로 치워요. 맨 아래 하나를 갈 기둥으로 옮기고, n - 1 개를 그 위에 얹어요. 같은 꼴의 작은 일 둘로 나뉘어서 함수가 자기를 두 번 불러요. 옮기는 횟수는 2ⁿ - 1 번이고 이보다 줄일 수 없어요. O(2ⁿ) 이라 원반이 하나 늘 때마다 두 배쯤이 돼요. 10개면 1023번, 20개면 백만 번이 넘어요. 그래도 부르는 깊이는 n 이라 콜 스택은 넘치지 않아요. 기둥은 맨 위에서만 넣고 빼는 스택이에요.',
    tips: ['부른 함수를 끝까지 따라 들어가면 길을 잃어요. 작은 탑은 이미 옮길 수 있다고 믿고, 맨 아래 하나만 생각해요.', '기둥 이름을 넘기는 차례가 헷갈리기 쉬워요. 출발, 도착, 남는 기둥 차례로 정해 두고 지켜요.'],
    code: `function hanoi(poles, n, from, to, spare) {
  if (n < 1) return poles;
  hanoi(poles, n - 1, from, spare, to);
  poles[to].push(poles[from].pop());
  console.log(\`A[\${poles.A}] B[\${poles.B}] C[\${poles.C}]\`);
  hanoi(poles, n - 1, spare, to, from);
  return poles;
}

// 숫자가 클수록 큰 원반이고, 오른쪽이 맨 위예요
const poles = { A: [3, 2, 1], B: [], C: [] };
console.log(hanoi(poles, 3, 'A', 'C', 'B'));`,
    see: ['recursion', 'make-stack', 'idea-call-stack', 'make-fibonacci', 'make-permutation', 'idea-big-o'],
    kw: '하노이 탑 tower of hanoi 재귀 함수 연습 원반 옮기기 분할 정복 기둥',
  },
  {
    id: 'make-fizzbuzz', name: '피즈버즈', ko: '3 과 5 의 배수 놀이', cat: 'algo', lv: 2, kind: 'make',
    easy: '1 부터 세면서 3 의 배수는 피즈, 5 의 배수는 버즈, 둘 다면 피즈버즈라고 말하는 놀이예요. 조건을 어떤 차례로 따져야 하는지 익히기 좋아요.',
    pro: '둘 다인 15 의 배수를 가장 먼저 봐야 해요. 3 을 먼저 보면 15 에서 피즈만 말하고 끝나요. 예시의 둘째 방법은 맞는 말을 모두 이어 붙여서 15 를 따로 적지 않아요. 빈 문자열은 거짓으로 쳐서, 붙은 말이 없으면 || 뒤의 숫자가 나와요. 규칙을 배열로 빼 두면 규칙이 늘어도 if 를 더 적지 않아요. 숫자를 한 번씩만 봐서 O(n) 이에요. 반복문, 나머지, 조건문을 한 번에 볼 수 있어 면접의 첫 문제로 자주 나와요.',
    tips: ['n % 3 은 나누어떨어질 때 0, 곧 거짓이에요. if (n % 3) 은 3 의 배수가 아닐 때 참이라 거꾸로 적기 쉬워요.', '말을 정하는 함수와 찍는 반복문을 나눠요. 그래야 say(15) 처럼 값 하나만 넣어 확인할 수 있어요.'],
    code: `function say(n) {
  if (n % 15 === 0) return '피즈버즈';
  if (n % 3 === 0) return '피즈';
  if (n % 5 === 0) return '버즈';
  return n;
}

const numbers = Array.from({ length: 15 }, (_, i) => i + 1);
console.log(numbers.map(say));

// 규칙이 늘어도 한 줄만 더하면 돼요
const rules = [
  [3, '피즈'],
  [5, '버즈'],
  [7, '붐'],
];
function sayAll(n) {
  let words = '';
  for (const [by, word] of rules) {
    if (n % by === 0) words += word;
  }
  return words || n;
}
console.log([7, 8, 15, 21].map(sayAll));`,
    see: ['if', 'op-arithmetic', 'op-logical', 'array-from', 'truthy-falsy', 'idea-lookup-table'],
    kw: 'fizzbuzz 피즈 버즈 3의 배수 5의 배수 코딩 면접 문제 나머지 연산 369 게임 조건문 연습',
  },
  {
    id: 'make-binary-number', name: '이진수', ko: '나누며 나머지 적기', cat: 'algo', lv: 2, kind: 'make',
    easy: '2 로 나눈 나머지를 거꾸로 이어 적으면 이진수가 돼요. 이진수는 0 과 1 만으로 수를 적는 법이고, 컴퓨터는 모든 수를 이렇게 담아요.',
    pro: '나머지는 맨 끝자리부터 나와서, 새 나머지를 앞에 붙여요. 걸음 수는 자릿수만큼이라 O(log n) 이에요. 백만도 스무 자리면 돼요. 거꾸로 읽을 때는 지금까지의 값에 2 를 곱하고 다음 자리를 더해요. 2 를 16 으로 바꾸고 10 부터 15 까지를 a 부터 f 로 적으면 16진수예요. 실무에서는 toString(2) 와 parseInt(글자, 2) 를 써요. 켜짐과 꺼짐 여럿을 수 하나에 담는 비트 연산을 읽을 때 이진수로 바꿔 보면 쉬워요.',
    tips: ['0 을 넣어도 빈 글자가 아니라 0 이 나오게, do...while 로 한 번은 꼭 돌아요.', '음수는 나머지도 음수라 틀린 글자가 나와요. 부호를 떼고 셈한 뒤 앞에 - 를 붙여요.', "이진수 글자는 크기대로 줄 서지 않아요. '101'(5)이 '11'(3)보다 앞에 와요. padStart() 로 자릿수를 맞추면 바로 서요."],
    code: `function toBinary(n) {
  let left = n;
  let bits = '';
  do {
    const half = Math.floor(left / 2);
    console.log(\`\${left} ÷ 2 = \${half}, 나머지 \${left % 2}\`);
    bits = \`\${left % 2}\${bits}\`;
    left = half;
  } while (left > 0);
  return bits;
}

function fromBinary(bits) {
  let n = 0;
  for (const bit of bits) n = n * 2 + Number(bit);
  return n;
}

console.log(toBinary(13));
console.log(fromBinary('1101'));

console.log((13).toString(2), parseInt('1101', 2));`,
    see: ['to-string-radix', 'parse-int', 'op-bitwise', 'do-while', 'math-floor', 'string-pad-start'],
    kw: '2진수 변환 10진수 이진법 진법 변환 십진수를 이진수로 binary bit 비트 16진수 만들기',
  },
  {
    id: 'make-bracket-match', name: '괄호 짝 맞추기', ko: '스택으로 짝 확인', cat: 'algo', lv: 3, kind: 'make',
    easy: '여는 괄호는 쌓아 두고, 닫는 괄호가 나오면 맨 위에 쌓인 것과 짝이 맞는지 봐요. 편집기가 빠진 괄호를 알려 주는 것도 같은 방법이에요.',
    pro: '가장 나중에 연 것이 가장 먼저 닫혀야 해서 스택이 딱 맞아요. 틀리는 경우는 셋이에요. 짝이 다르거나, 연 것이 없는데 닫거나, 다 읽었는데 쌓인 것이 남았을 때예요. 빈 스택에서 pop() 하면 undefined 라서, 연 것 없이 닫는 경우도 같은 줄에서 걸려요. 글자를 한 번씩만 봐서 O(n) 이에요. 여는 태그와 닫는 태그의 짝도 이렇게 맞춰요. 진짜 코드를 볼 때는 따옴표와 주석 안의 괄호를 건너뛰어야 해요.',
    tips: ['여는 수와 닫는 수만 세면 안 돼요. )( 와 ([)] 는 개수가 맞아도 틀린 글이에요.', '어디가 틀렸는지 알려 주려면 괄호와 함께 자리 번호를 쌓아요. 끝까지 남은 것의 번호가 안 닫힌 자리예요.'],
    code: `const PAIRS = { ')': '(', ']': '[', '}': '{' };

function isBalanced(text) {
  console.log(text);
  const open = [];
  for (const ch of text) {
    if ('([{'.includes(ch)) open.push(ch);
    else if (!PAIRS[ch]) continue;
    else if (open.pop() !== PAIRS[ch]) return false;
    console.log(\`  \${ch} 보고 나면: \${open.join(' ') || '비었어요'}\`);
  }
  return open.length === 0;
}

const memos = ['{ days: [1, 2] }', '제주 (3일]', '제주 ((3일)'];
console.log(memos.map(isBalanced));`,
    see: ['make-stack', 'for-of', 'object-literal', 'msg-missing-paren', 'msg-unexpected-end', 'html:idea-nesting'],
    kw: '괄호 검사 올바른 괄호 짝짓기 valid parentheses 스택 문제 닫는 괄호 빠짐 중괄호 대괄호 소괄호',
  },
  {
    id: 'make-caesar', name: '글자 밀기 암호', ko: '시저 암호', cat: 'algo', lv: 3, kind: 'make',
    easy: '알파벳을 정한 칸만큼 밀어서 다른 글자로 바꿔요. 세 칸 밀면 A 는 D 가 되고, 같은 칸만큼 거꾸로 밀면 원래 글로 돌아와요.',
    pro: '글자 번호에서 A 의 번호 65 를 빼면 0 부터 25 까지가 돼요. 밀고 나서 26 으로 나눈 나머지를 쓰면 Z 다음이 다시 A 예요. JS 의 % 는 음수를 나누면 음수가 나와서, 26 을 더해 한 번 더 나눠요. 글자마다 한 번씩 셈해서 O(n) 이에요. 미는 칸이 25가지뿐이라 다 해 보면 풀려요. 비밀을 지킬 때는 쓰지 말고 crypto.subtle 을 써요. 13칸 밀기(ROT13)는 두 번 하면 제자리라, 퀴즈의 답을 가려 둘 때 써요.',
    tips: ['대문자는 65 부터, 소문자는 97 부터예요. 하나로 셈하면 소문자가 엉뚱한 글자로 바뀌어요.', '같은 글자는 늘 같은 글자로 바뀌어요. 자주 나오는 글자를 세기만 해도 몇 칸 밀었는지 짐작돼요.', '한글도 가(44032)부터 11172자가 번호대로 이어져 있어요. [가-힣] 을 골라서 65 와 26 자리에 그 수를 넣으면 밀려요.'],
    code: `function caesar(text, by) {
  return text.replace(/[a-z]/gi, (ch) => {
    const first = ch < 'a' ? 65 : 97;
    const at = ch.charCodeAt(0) - first + by;
    return String.fromCharCode(first + (((at % 26) + 26) % 26));
  });
}

const abc = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
console.log(abc);
console.log(caesar(abc, 3));

const secret = caesar('Jeju at 10', 3);
console.log(secret);
console.log(caesar(secret, -3));

// 몇 칸 밀었는지 몰라도 하나씩 해 보면 풀려요
for (let by = 1; by <= 3; by++) console.log(by, caesar(secret, -by));`,
    see: ['string-from-char-code', 'string-code-point', 'regex-replace-fn', 'op-arithmetic', 'crypto-subtle', 'atob-btoa'],
    kw: '카이사르 암호 caesar cipher 시저암호 알파벳 밀기 ROT13 암호문 만들기 복호화 아스키',
  },
  {
    id: 'make-lru-cache', name: '최근 것만 기억하기', ko: 'LRU 캐시', cat: 'algo', lv: 3, kind: 'make',
    easy: '정한 개수만 담아 두고, 자리가 모자라면 가장 오래 안 쓴 것부터 버려요. 방금 본 도시의 날씨를 기억해 두었다가 다시 물으면 바로 보여 줄 때 써요.',
    pro: 'LRU 는 가장 오래 안 쓴 것(least recently used)을 뜻해요. Map 은 넣은 차례를 기억해서, 쓸 때마다 지웠다가 다시 넣으면 맨 뒤로 가요. 그러면 맨 앞이 늘 버릴 차례예요. 찾기와 넣기는 보통 O(1) 이에요. 버릴 때는 맨 앞의 지운 자리를 건너뛰느라 칸이 많을수록 느려지지만, 만 칸쯤까지는 티가 안 나요. set() 만 다시 부르면 값만 바뀌고 차례는 그대로라, delete() 를 먼저 해요. 개수만 지킬 뿐 낡은 값은 저절로 빠지지 않아요. 날씨처럼 바뀌는 것은 담은 시각도 적어 두고, 오래됐으면 새로 받아요.',
    tips: ['여기서는 get() 도 차례를 바꿔요. 건드리지 않고 들여다보려면 [...recent] 로 펼쳐 봐요.', '담은 값이 undefined 일 수도 있어요. 있는지는 get() 이 아니라 has() 로 물어요.', '몇 개까지 담을지는 재어 보고 정해요. 너무 적으면 다시 묻기도 전에 버려져서 캐시가 없는 것과 같아요.'],
    code: `class LruCache extends Map {
  constructor(max) {
    super();
    this.max = max;
  }

  get(key) {
    if (!this.has(key)) return undefined;
    const value = super.get(key);
    this.set(key, value);
    return value;
  }

  set(key, value) {
    this.delete(key);
    super.set(key, value);
    if (this.size > this.max) this.delete(this.keys().next().value);
    return this;
  }
}

const recent = new LruCache(3);
recent.set('서울', 18).set('부산', 21).set('강릉', 15);
console.log(recent);

recent.get('서울');
console.log('서울을 본 뒤:', recent);

console.log(recent.set('제주', 23));
console.log('부산은 버려졌어요:', recent.get('부산'));`,
    see: ['map', 'memoize', 'extends', 'map-iterate', 'make-linked-list', 'idea-http-cache'],
    kw: 'LRU cache 캐시 만들기 오래된 것 지우기 개수 제한 최근 본 목록 least recently used 메모리 아끼기',
  },
] satisfies JsEntry[]

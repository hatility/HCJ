// 비동기: 기다려야 하는 일을 다뤄요
import type { JsEntry } from '../../types'

export default [
  {
    id: 'set-timeout', name: 'setTimeout()', ko: '조금 뒤에 하기', cat: 'async', lv: 1, kind: 'func',
    easy: '정한 시간이 지난 뒤에 함수를 한 번 불러 줘요. 시간은 1000분의 1초(밀리초)로 적어서 1000 이 1초예요.',
    pro: '기다리는 동안 다음 코드는 계속 돌아가요. 시간은 최소한의 기다림이라서 하던 일이 길면 더 늦게 불려요. 0 을 줘도 지금 돌고 있는 코드가 끝난 뒤에 불려요. 돌려받은 id 를 clearTimeout 에 넘기면 취소돼요.',
    tips: ['함수를 넘겨요. setTimeout(hello(), 1000) 은 바로 불러 버려요.', '탭이 뒤에 가려져 있으면 브라우저가 간격을 늘려요.'],
    sig: 'setTimeout(fn, ms)', params: [['fn', '나중에 부를 함수'], ['ms', '기다릴 시간(밀리초). 안 적으면 0']], ret: '취소할 때 쓰는 타이머 id',
    code: `console.log('날씨를 물어봤어요');

setTimeout(() => {
  console.log('1초 뒤: 내일은 맑아요');
}, 1000);

console.log('기다리는 동안 다른 일을 해요');`,
    see: ['clear-timeout', 'set-interval', 'event-loop', 'promise', 'request-animation-frame'],
    kw: '타이머 지연 딜레이 나중에 기다리기 몇초뒤 셋타임아웃 몇초뒤에실행',
    mdn: 'Web/API/Window/setTimeout',
  },
  {
    id: 'set-interval', name: 'setInterval()', ko: '정한 간격마다 되풀이', cat: 'async', lv: 2, kind: 'func', tok: ['setInterval'],
    easy: '정한 시간마다 함수를 되풀이해서 불러요. 멈추려면 걸 때 돌려받은 id 를 clearInterval 에 넘겨요.',
    pro: '첫 호출도 ms 만큼 기다린 뒤에 해요. 콜백 안에서 시작한 fetch 같은 비동기 일이 끝났는지는 따지지 않아요. 그래서 그 일이 간격보다 오래 걸리면 요청이 겹쳐 쌓여요. 앞 일이 끝난 뒤에 다음을 걸어야 하면, 일을 마친 끝에서 setTimeout 을 다시 거는 방식을 써요. clearInterval 을 부르기 전까지는 멈추지 않아요.',
    tips: ['시작 단추를 두 번 누르면 타이머가 둘이 돼서 두 배로 빨라져요. 새로 걸기 전에 앞의 것을 clearInterval 로 멈춰요.', '간격마다 꼭 맞게 불린다는 보장이 없어요. 지난 시간은 불린 횟수로 세지 말고 Date.now() 로 재요.', '화면을 움직이는 일에는 requestAnimationFrame 이 더 부드러워요.'],
    sig: 'setInterval(fn, ms)', params: [['fn', '간격마다 부를 함수'], ['ms', '간격(밀리초). 1000 이 1초']], ret: '멈출 때 쓰는 타이머 id',
    code: `const temps = [18, 19, 21];
let i = 0;

const id = setInterval(() => {
  console.log((i + 1) + '초:', temps[i] + '도');
  i = i + 1;

  if (i === temps.length) {
    clearInterval(id);
    console.log('다 쟀어요. 멈춰요');
  }
}, 1000);

console.log('1초마다 기온을 재요');`,
    see: ['set-timeout', 'clear-timeout', 'request-animation-frame', 'event-loop', 'date-now'],
    kw: '반복실행 반복 타이머 주기 간격 되풀이 인터벌 매초 시계 카운트다운 몇초마다 셋인터벌',
    mdn: 'Web/API/Window/setInterval',
  },
  {
    id: 'clear-timeout', name: 'clearTimeout() · clearInterval()', ko: '걸어 둔 타이머 취소', cat: 'async', lv: 2, kind: 'func', tok: ['clearTimeout', 'clearInterval'],
    easy: 'setTimeout 이나 setInterval 로 걸어 둔 일을 취소해요. 걸 때 돌려받은 id 를 넘겨요.',
    pro: '이미 불렸거나 없는 id 를 넘기면 아무 일도 일어나지 않고 오류도 나지 않아요. 브라우저에서는 두 타이머가 같은 id 목록을 써서 바꿔 불러도 취소되지만, 읽기 쉽게 짝을 맞춰 써요. 입력할 때마다 앞 타이머를 지우고 새로 걸면, 입력이 멈춘 뒤에 한 번만 일하게 할 수 있어요. 이것을 디바운스라고 해요.',
    tips: ['id 를 담을 변수는 함수 바깥에 둬요. 안에서 만들면 다른 곳에서 취소할 수 없어요.', '취소한 뒤에도 변수에는 옛 id 가 남아요. 걸려 있는지 따질 거라면 null 을 넣어 둬요.', '요소를 화면에서 지워도 그 요소를 위해 건 setInterval 은 저절로 멈추지 않으니 clearInterval 로 멈춰요.'],
    sig: 'clearTimeout(id) · clearInterval(id)', params: [['id', 'setTimeout 이나 setInterval 이 돌려준 타이머 id']], ret: '없음 (undefined)',
    code: `const alarm = setTimeout(() => {
  console.log('우산을 챙기세요');
}, 1000);

const ticker = setInterval(() => {
  console.log('기온을 재요');
}, 500);

setTimeout(() => {
  clearInterval(ticker);
  console.log('기온 재기를 멈췄어요');
}, 1200);

clearTimeout(alarm);
console.log('비 소식이 없어져서 알림을 취소했어요');`,
    see: ['set-timeout', 'set-interval', 'event-input', 'abort-controller'],
    kw: '타이머 취소 멈추기 중지 해제 디바운스 debounce 클리어타임아웃',
    mdn: 'Web/API/Window/clearTimeout',
  },
  {
    id: 'promise', name: 'Promise', ko: '나중에 올 값의 약속', cat: 'async', lv: 2, kind: 'class', tok: ['Promise', 'resolve', 'reject'],
    easy: '시간이 걸리는 일의 결과를 나중에 주겠다는 약속 객체예요. 이것을 프로미스라고 하고, 일이 잘되면 결과를 then 으로, 실패하면 까닭을 catch 로 받아요.',
    pro: '상태는 대기(pending), 이행(fulfilled), 거부(rejected) 셋이에요. 대기에서 이행이나 거부로 한 번만 바뀌고, 그 뒤로는 그대로예요. new Promise 에 넘긴 함수는 그 자리에서 바로 실행되고 resolve 와 reject 를 받아요. 그 함수에서 바로 던진 오류는 거부로 바뀌지만, 안의 setTimeout 콜백에서 던진 오류는 잡히지 않아요. 이미 끝난 프로미스에 건 then 도 지금 코드가 다 끝난 뒤에 불려요.',
    tips: ['resolve 나 reject 를 여러 번 불러도 처음 한 번만 먹어요.', 'reject 에는 Error 객체를 넘겨요. 어디서 났는지 stack 이 남아요.', '이미 프로미스를 주는 fetch 같은 함수를 new Promise 로 다시 감싸지 않아요. then 이나 await 로 바로 이어요.'],
    sig: 'new Promise(executor)', params: [['executor(resolve, reject)', '바로 실행되는 함수. 잘되면 resolve(값), 실패하면 reject(오류)를 불러서 알려요']], ret: '새 프로미스',
    code: `function checkWeather(city) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (city === '제주') resolve('맑음');
      else reject(new Error('날씨를 모르는 곳이에요: ' + city));
    }, 1000);
  });
}

checkWeather('제주').then((sky) => console.log('제주:', sky));
checkWeather('강릉').catch((err) => console.log(err.message));
console.log('결과를 기다려요');`,
    see: ['promise-then', 'async-function', 'await', 'promise-all', 'microtask', 'callback', 'promise-states', 'msg-promise-resolver'],
    kw: '프로미스 약속 비동기 resolve reject pending fulfilled rejected 대기 이행 거부',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Promise',
  },
  {
    id: 'promise-then', name: '.then() · .catch()', ko: '끝나면 이어서 하기', cat: 'async', lv: 2, kind: 'method', async: true, tok: ['then', 'catch'],
    easy: '프로미스가 끝나면 부를 함수를 걸어요. then 은 결과를 받고, catch 는 실패한 까닭을 받고, finally 는 어느 쪽이든 마지막에 불려요.',
    pro: 'then 은 늘 새 프로미스를 돌려줘서 줄줄이 이을 수 있어요. 콜백이 돌려준 값이 다음 then 으로 가고, 프로미스를 돌려주면 그것이 끝날 때까지 기다려요. 콜백에서 오류를 던지면 사이의 then 을 건너뛰고 가장 가까운 catch 로 가요. 끝까지 catch 가 없으면 처리하지 않은 거부가 되어 콘솔에 오류가 떠요. finally 는 값을 받지 않고 앞의 결과를 그대로 넘겨요.',
    tips: ['then 안에서 return 을 빼먹으면 다음 then 은 undefined 를 받아요.', 'catch 는 줄의 맨 끝에 하나 두면 위에서 난 오류를 모두 받아요.', 'then 안에 then 을 겹쳐 넣지 말고, 프로미스를 돌려준 다음 바깥에서 이어요.'],
    sig: 'promise.then(onFulfilled, onRejected) · promise.catch(onRejected)', params: [['onFulfilled(value)', '이행됐을 때 결과를 받는 함수'], ['onRejected(reason)', '거부됐을 때 까닭을 받는 함수. then 의 둘째 칸이나 catch 에 줘요'], ['onFinally()', 'finally 에 주는 함수. 결과와 관계없이 마지막에 불려요']], ret: '새 프로미스',
    code: `const getTemp = (city) => new Promise((resolve) => {
  setTimeout(() => resolve({ city, temp: 18 }), 500);
});

getTemp('서울')
  .then((data) => {
    console.log(data.city, data.temp + '도');
    return data.temp + 3;
  })
  .then((temp) => {
    console.log('내일은', temp + '도');
    if (temp > 20) throw new Error('너무 더워요');
  })
  .then(() => console.log('이 줄은 건너뛰어요'))
  .catch((err) => console.log('잡았어요:', err.message))
  .finally(() => console.log('날씨 확인 끝'));`,
    see: ['promise', 'promise-all', 'async-function', 'await', 'try-catch', 'microtask', 'promise-finally', 'promise-chain'],
    kw: '덴 캐치 파이널리 체이닝 이어 붙이기 오류 처리 unhandledrejection 처리하지 않은 거부',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Promise/then',
  },
  {
    id: 'promise-all', name: 'Promise.all()', ko: '여럿을 한꺼번에 기다리기', cat: 'async', lv: 2, kind: 'method', async: true, tok: ['all'],
    easy: '프로미스 여럿을 한꺼번에 기다려서, 모두 끝나면 결과를 넣은 차례대로 배열로 받아요.',
    pro: '결과 배열은 끝난 차례가 아니라 넣은 차례를 따라요. 하나라도 거부되면 다른 것을 기다리지 않고 그 까닭으로 바로 거부돼요. 이때 나머지 일은 멈추지 않고 계속 돌지만 그 결과는 버려져요. 프로미스가 아닌 값은 그대로 결과에 담기고, 빈 배열을 주면 바로 빈 배열로 이행해요.',
    tips: ['서로 기다릴 필요가 없는 요청은 하나씩 await 하지 말고 Promise.all 로 함께 보내면 빨라요.', '하나만 실패해도 다른 결과까지 모두 받지 못해요. 되는 것만이라도 쓰려면 allSettled 를 써요.', '결과는 const [a, b] = await Promise.all([…]) 처럼 구조 분해로 받으면 편해요.'],
    sig: 'Promise.all(promises)', params: [['promises', '프로미스를 담은 배열 (이터러블이면 돼요)']], ret: '모든 결과를 넣은 차례대로 담은 배열을 주는 프로미스',
    code: `function weather(city, ms, fail) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log(city, '도착');
      if (fail) reject(new Error(city + ' 날씨를 못 받았어요'));
      else resolve(city + ' 맑음');
    }, ms);
  });
}

Promise.all([weather('서울', 300), weather('부산', 100), weather('제주', 200)])
  .then((list) => console.log(list));

Promise.all([weather('강릉', 100), weather('전주', 50, true)])
  .catch((err) => console.log('실패:', err.message));`,
    see: ['promise-all-settled', 'promise-race', 'promise', 'await', 'destructuring-array', 'fetch'],
    kw: '병렬 동시에 한꺼번에 여러 요청 모두 기다리기 프로미스올 parallel',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Promise/all',
  },
  {
    id: 'promise-all-settled', name: 'Promise.allSettled()', ko: '실패해도 모두 기다리기', cat: 'async', lv: 3, kind: 'method', async: true, tok: ['allSettled'],
    easy: '프로미스 여럿이 성공하든 실패하든 모두 끝날 때까지 기다려요. 하나하나가 어떻게 끝났는지 담긴 배열을 받아요.',
    pro: '결과는 넣은 차례대로 { status, value } 나 { status, reason } 객체로 와요. status 는 이행이면 fulfilled, 거부면 rejected 예요. 넣은 프로미스가 거부되어도 allSettled 자체는 거부되지 않아요. 그래서 되는 것은 쓰고 실패한 것만 따로 알릴 때 알맞아요. 하나만 실패해도 바로 거부되는 Promise.all 과 다른 점이에요.',
    tips: ['실패해도 catch 로 가지 않아요. status 를 보고 직접 나눠요.', '성공한 값만 모으려면 filter 로 fulfilled 만 남긴 뒤 map 으로 value 를 꺼내요.'],
    sig: 'Promise.allSettled(promises)', params: [['promises', '프로미스를 담은 배열']], ret: '{ status, value } 나 { status, reason } 객체의 배열을 주는 프로미스',
    code: `const tasks = [
  Promise.resolve('서울 맑음'),
  Promise.reject(new Error('부산 날씨를 못 받았어요')),
  Promise.resolve('제주 비'),
];

Promise.allSettled(tasks).then((results) => {
  console.log(results[0]);
  console.log(results[1].status, results[1].reason.message);

  const skies = results
    .filter((r) => r.status === 'fulfilled')
    .map((r) => r.value);
  console.log(skies);
});

Promise.all(tasks).catch((err) => console.log('all 은 거부:', err.message));`,
    see: ['promise-all', 'promise-race', 'promise', 'array-filter', 'error-object'],
    kw: '모두 기다리기 성공 실패 결과 모으기 settled status fulfilled rejected 올세틀드',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Promise/allSettled',
  },
  {
    id: 'promise-race', name: 'Promise.race()', ko: '가장 먼저 끝난 것 받기', cat: 'async', lv: 3, kind: 'method', async: true, tok: ['race'],
    easy: '프로미스 여럿 가운데 가장 먼저 끝난 것의 결과를 받아요. race 는 먼저 끝나면 실패라도 받고, any 는 가장 먼저 성공한 것을 받아요.',
    pro: 'race 는 가장 먼저 끝난 하나를 따라서, 그것이 거부면 race 도 거부돼요. any 는 거부는 건너뛰고 처음 이행한 값을 줘요. 모두 거부되면 까닭을 errors 배열에 모은 AggregateError 로 거부돼요. 둘 다 진 쪽의 일을 멈추지는 않아요. 빈 배열을 주면 race 는 영영 끝나지 않고, any 는 바로 거부돼요.',
    tips: ['정한 시간 뒤에 거부되는 프로미스와 race 하면 시간 제한을 걸 수 있어요. 진 요청까지 끊으려면 AbortController 를 써요.', 'any 가 거부되면 err.errors 에 모든 까닭이 들어 있어요.'],
    sig: 'Promise.race(promises) · Promise.any(promises)', params: [['promises', '프로미스를 담은 배열']], ret: '가장 먼저 끝난 것(any 는 먼저 이행한 것)의 결과를 주는 프로미스',
    code: `function later(ms, value, fail) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (fail) reject(new Error(value));
      else resolve(value);
    }, ms);
  });
}

const tasks = [later(300, '서울 맑음'), later(100, '부산 날씨 오류', true)];

Promise.race(tasks)
  .then((sky) => console.log('race 이행:', sky))
  .catch((err) => console.log('race 거부:', err.message));

Promise.any(tasks).then((sky) => console.log('any 이행:', sky));

Promise.any([later(200, '강릉 날씨 오류', true)])
  .catch((err) => console.log(err.name, err.errors.length + '개'));`,
    see: ['promise-any', 'promise-all', 'promise-all-settled', 'abort-controller', 'promise', 'set-timeout'],
    kw: '경주 먼저 끝난 가장 빠른 시간 제한 타임아웃 timeout 레이스 애니 AggregateError',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Promise/race',
  },
  {
    id: 'async-function', name: 'async function', ko: '기다릴 수 있는 함수', cat: 'async', lv: 2, kind: 'syntax', tok: ['async'],
    easy: '함수 앞에 async 를 붙이면 그 안에서 await 로 기다릴 수 있어요. 이 함수는 결과를 늘 프로미스에 담아 돌려줘요.',
    pro: '돌려주는 값은 늘 프로미스예요. return 한 값으로 이행하고, 안에서 오류를 던지면 그 오류로 거부돼요. 본문은 부르자마자 첫 await 까지 바로 실행되고, 거기서 멈춘 사이에 바깥 코드가 이어서 돌아요. 화살표 함수와 메서드에도 async () => {} 처럼 붙일 수 있어요.',
    tips: ['async 함수를 부른 값을 그대로 찍으면 결과가 아니라 프로미스가 나와요. await 나 then 으로 꺼내요.', 'forEach 에 async 콜백을 넘기면 기다려 주지 않아요. for...of 안에서 await 해요.', '안에서 난 오류는 부른 쪽에서 try 로 감싼 await 나 catch 로 받아요.'],
    code: `const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function getSky(city) {
  console.log(city, '날씨를 물어봐요');
  await wait(1000);
  if (city === '강릉') throw new Error('강릉 날씨를 못 받았어요');
  return city + ' 맑음';
}

getSky('제주').then((sky) => console.log(sky));
getSky('강릉').catch((err) => console.log(err.message));
console.log('기다리는 동안 다음 줄이 돌아요');`,
    see: ['await', 'promise', 'promise-then', 'try-catch', 'top-level-await', 'fetch'],
    kw: '어싱크 비동기 함수 어웨이트 기다리기 프로미스 돌려주기 asyncawait',
    mdn: 'Web/JavaScript/Reference/Statements/async_function',
  },
  {
    id: 'await', name: 'await', ko: '끝날 때까지 기다리기', cat: 'async', lv: 2, kind: 'syntax', tok: ['await'],
    easy: '프로미스가 끝날 때까지 기다렸다가 결과 값을 꺼내 줘요. async 함수 안에서만 쓸 수 있어요.',
    pro: 'async 함수 안에서만 쓸 수 있고, 모듈의 맨 바깥만 예외예요. 프로미스가 거부되면 그 자리에서 오류가 던져져서 try 와 catch 로 잡을 수 있어요. 기다리는 동안 멈추는 것은 그 함수뿐이고 페이지의 다른 코드는 계속 돌아요. 반복문 안의 await 는 하나가 끝나야 다음을 시작해서 차례대로 돌아요. 서로 기다릴 필요가 없으면 Promise.all 로 한꺼번에 시작해요.',
    tips: ['await 를 빼먹으면 값 대신 프로미스가 들어가고, 거부도 try 로 잡히지 않아요.', '서로 관계없는 요청을 하나씩 await 하면 걸린 시간이 다 더해져요.', 'async 가 없는 함수에서 쓰면 SyntaxError 가 나요.'],
    code: `const getTemp = (city, ms) => new Promise((resolve) => {
  setTimeout(() => {
    console.log(city, '받음');
    resolve(18);
  }, ms);
});

async function main() {
  const temp = await getTemp('서울', 1000);
  console.log('서울은', temp + '도');

  for (const [city, ms] of [['부산', 500], ['제주', 100]]) {
    await getTemp(city, ms);
  }

  await Promise.all([getTemp('강릉', 500), getTemp('전주', 100)]);
}

main();
console.log('기다리는 동안 이 줄이 먼저 돌아요');`,
    see: ['async-function', 'promise', 'promise-all', 'top-level-await', 'try-catch', 'async-iteration'],
    kw: '어웨이트 기다리기 비동기 결과 꺼내기 차례대로 순서대로 동기처럼 asyncawait',
    mdn: 'Web/JavaScript/Reference/Operators/await',
  },
  {
    id: 'top-level-await', name: '맨 바깥 await', ko: '모듈에서 바로 기다리기', cat: 'async', lv: 3, kind: 'syntax', module: true,
    easy: '모듈 파일에서는 async 함수로 감싸지 않아도 맨 바깥에서 바로 await 를 쓸 수 있어요.',
    pro: 'type="module" 인 script 나 모듈 파일에서만 돼요. 보통 script 에서 쓰면 SyntaxError 가 나요. 맨 바깥에서 기다리는 동안 이 모듈을 import 한 모듈도 실행을 미루고 함께 기다려요. 설정이나 처음 자료를 받아 온 뒤에 시작해야 하는 모듈에 알맞아요.',
    tips: ['맨 바깥에서 오래 기다리면 이 모듈을 불러 쓰는 모듈도 모두 늦어져요. 꼭 먼저 있어야 하는 것만 기다려요.', "await import('./ko.js') 처럼 조건에 따라 고른 모듈을 불러올 때도 잘 맞아요.", '사파리는 26 까지 여러 모듈이 이 모듈을 한꺼번에 불러오면 제대로 기다리지 못했어요. 27 부터 고쳐졌어요.'],
    html: '',
    code: `// 이 예시는 모듈로 돌아가서 async 함수로 감싸지 않아도 돼요
const url = 'data:application/json,{"city":"강릉","sky":"눈"}';
const response = await fetch(url);
const weather = await response.json();

console.log(weather.city, weather.sky);
console.log('위의 await 가 끝난 뒤에 이 줄이 돌아요');`,
    see: ['await', 'async-function', 'module-script', 'import-dynamic', 'fetch'],
    kw: '최상위 await top-level 탑레벨 모듈 type module 감싸지 않고',
    since: 2026,
    mdn: 'Web/JavaScript/Reference/Operators/await#최상위_await',
  },
  {
    id: 'event-loop', name: '이벤트 루프', ko: '할 일을 차례로 돌리는 틀', cat: 'async', lv: 3, kind: 'idea',
    easy: 'JS 는 한 번에 한 가지 일만 해요. 지금 코드가 다 끝나면 기다리던 일을 줄에서 하나씩 꺼내 돌리는데, 이 되풀이를 이벤트 루프라고 해요.',
    pro: '실행 중인 코드가 끝나 호출 스택이 비면, 태스크 줄에서 하나를 꺼내 돌려요. 타이머, 이벤트, 네트워크 응답이 태스크예요. 태스크 하나가 끝날 때마다 마이크로태스크 줄(프로미스의 then, queueMicrotask)을 끝까지 비워요. 그다음에야 화면을 그릴 수 있어요. 그래서 setTimeout(fn, 0) 은 이미 이행된 프로미스의 then 보다 늦게 불려요. 긴 반복문이 스택을 붙잡고 있으면 누르기도 화면 그리기도 모두 멈춰요.',
    tips: ['무거운 계산은 잘게 나눠 setTimeout 으로 이어 가거나 Web Worker 로 옮겨요. 그래야 화면이 멈추지 않아요.', 'setTimeout(fn, 0) 의 0 은 바로가 아니라 지금 일이 다 끝난 다음이라는 뜻이에요.', '차례가 헷갈리면 동기 코드, 마이크로태스크, 태스크 순서로 따져 봐요.'],
    code: `console.log('동기 1');

setTimeout(() => {
  console.log('태스크 1');
  Promise.resolve().then(() => console.log('태스크 1 안의 마이크로태스크'));
}, 0);
setTimeout(() => console.log('태스크 2'), 0);

Promise.resolve().then(() => console.log('마이크로태스크 1'));
queueMicrotask(() => console.log('마이크로태스크 2'));

console.log('동기 2');`,
    see: ['microtask', 'set-timeout', 'promise', 'request-animation-frame', 'web-worker', 'callback'],
    kw: '이벤트루프 콜스택 호출 스택 태스크 큐 매크로태스크 싱글 스레드 동시성 실행 순서 비동기 원리',
    mdn: 'Web/JavaScript/Event_loop',
  },
  {
    id: 'microtask', name: '마이크로태스크', ko: '지금 일 바로 뒤의 작은 일', cat: 'async', lv: 3, kind: 'idea',
    easy: '프로미스의 then 처럼, 지금 돌고 있는 코드가 끝나자마자 바로 도는 작은 일이에요. 타이머 같은 다른 일보다 먼저 돌아요.',
    pro: '프로미스의 then 과 catch, await 다음 줄, queueMicrotask 로 넣은 함수, MutationObserver 콜백이 마이크로태스크로 돌아요. 마이크로태스크 줄은 빌 때까지 돌고, 도는 중에 새로 넣은 것도 같은 차례에 이어서 돌아요. 그래서 마이크로태스크가 끝없이 새 마이크로태스크를 넣으면 타이머도 화면 그리기도 영영 오지 않아요.',
    tips: ['이미 이행된 프로미스라도 then 콜백은 바로 불리지 않고 지금 코드가 끝난 뒤에 불려요.', 'queueMicrotask(fn) 은 프로미스를 만들지 않아 가볍고, 안에서 난 오류는 거부가 아니라 보통 오류로 나와요.', '마이크로태스크 안에서 새 마이크로태스크를 끝없이 넣으면 페이지가 멈춰요.'],
    code: `setTimeout(() => console.log('타이머'), 0);

queueMicrotask(() => {
  console.log('마이크로태스크 1');
  queueMicrotask(() => console.log('마이크로태스크 1 안에서 넣은 것'));
});

Promise.resolve('맑음')
  .then((sky) => {
    console.log('then 1:', sky);
    return sky + ', 18도';
  })
  .then((text) => console.log('then 2:', text));

console.log('동기 코드');`,
    see: ['queue-microtask', 'event-loop', 'promise-then', 'await', 'set-timeout', 'mutation-observer'],
    kw: '마이크로태스크 microtask 큐 프로미스 잡 job 실행 순서',
    mdn: 'Web/API/HTML_DOM_API/Microtask_guide',
  },
  {
    id: 'request-animation-frame', name: 'requestAnimationFrame()', ko: '화면 그리기 직전에 하기', cat: 'async', lv: 3, kind: 'func', tok: ['requestAnimationFrame', 'cancelAnimationFrame'],
    easy: '브라우저가 다음 화면을 그리기 바로 전에 함수를 한 번 불러 줘요. 안에서 자기를 다시 걸면 장면마다 조금씩 움직이는 애니메이션이 돼요.',
    pro: '보통 화면이 바뀌는 빠르기에 맞춰 불려서, 60Hz 화면이면 1초에 60번쯤이고 120Hz 화면이면 더 자주 불릴 수 있어요. 그래서 움직임은 불린 횟수가 아니라 콜백이 받는 시각(밀리초)으로 계산해요. 한 번만 불리니 이어 가려면 콜백 안에서 다시 걸어요. 탭이 뒤에 가려지면 대개 멈추고, cancelAnimationFrame(id) 로 취소해요.',
    tips: ['1초에 몇 번 불릴지는 화면마다 달라요. 지난 시간만큼 움직이게 계산해요.', 'CSS 의 transition 이나 animation 으로 되는 움직임은 CSS 로 하는 편이 가볍고 쉬워요.', '멈출 때는 돌려받은 id 를 cancelAnimationFrame 에 넘겨요.'],
    sig: 'requestAnimationFrame(callback)', params: [['callback(time)', '다음 화면을 그리기 전에 불리는 함수. 이번 장면의 시각(페이지를 연 뒤 지난 밀리초)을 받아요']], ret: '취소할 때 쓰는 id',
    html: '<div id="track"><div id="box"></div></div>',
    css: `#track {
  position: relative;
  height: 40px;
  border-radius: 8px;
  background: #dbe1ff;
}
#box {
  position: absolute;
  width: 40px;
  height: 40px;
  border-radius: 8px;
  background: #3451c6;
}`,
    code: `const box = document.querySelector('#box');
const distance = document.querySelector('#track').clientWidth - 40;
let start = null;

function step(time) {
  if (start === null) start = time;
  // 지난 시간으로 자리를 정해서, 화면이 빠르든 느리든 2초 만에 끝에 닿아요
  const progress = Math.min((time - start) / 2000, 1);
  box.style.transform = 'translateX(' + progress * distance + 'px)';

  if (progress < 1) requestAnimationFrame(step);
  else console.log('끝에 닿았어요');
}

requestAnimationFrame(step);
console.log('출발해요');`,
    see: ['set-interval', 'event-loop', 'element-animate', 'performance-now', 'vs-timeout-raf', 'css:animation', 'request-idle-callback', 'canvas-loop'],
    kw: '애니메이션 프레임 움직임 rAF 60fps 부드럽게 cancelAnimationFrame 리퀘스트애니메이션프레임',
    mdn: 'Web/API/Window/requestAnimationFrame',
  },
  {
    id: 'fetch', name: 'fetch()', ko: '주소에서 받아 오기', cat: 'async', lv: 2, kind: 'func', async: true,
    easy: '주소에 요청을 보내 자료를 받아 와요. 시간이 걸리는 일이라 await 로 기다렸다가 결과를 써요.',
    pro: '응답 헤더가 도착하면 Response 로 이행하는 프로미스를 돌려줘요. 404 나 500 이어도 거부되지 않으므로 response.ok 를 꼭 확인해요. 거부되는 것은 네트워크가 끊기거나 CORS 로 막혔을 때예요. 본문은 json() 이나 text() 로 한 번만 읽을 수 있어요.',
    tips: ['response.ok 를 확인하지 않으면 오류 페이지를 자료인 줄 알고 읽어요.', 'await response.json() 처럼 본문을 읽을 때도 기다려야 해요.', '다른 사이트의 주소는 그쪽에서 허락(CORS)해야 읽을 수 있어요.'],
    sig: 'fetch(url, options)', params: [['url', '요청할 주소'], ['options', '{ method, headers, body, signal } 같은 설정. 안 줘도 돼요']], ret: 'Response 를 주는 프로미스',
    code: `// 연습용으로, 주소 대신 자료를 바로 담은 data: 주소를 써요
const url = 'data:application/json,{"city":"제주","temp":12}';

async function load() {
  const response = await fetch(url);
  if (!response.ok) throw new Error('받아 오지 못했어요');

  const weather = await response.json();
  console.log(weather.city, weather.temp);
}

load();`,
    see: ['fetch-options', 'response-json', 'response-object', 'headers', 'await', 'promise', 'abort-controller', 'idea-http'],
    kw: '데이터가져오기 서버에서가져오기 API호출 요청 통신 API 서버 ajax 페치 패치 가져오기 불러오기',
    mdn: 'Web/API/Window/fetch',
  },
  {
    id: 'fetch-options', name: 'fetch 설정', ko: '요청 방식과 보낼 내용', cat: 'async', lv: 2, kind: 'idea',
    easy: 'fetch 의 둘째 칸에 객체를 주면 요청을 어떻게 보낼지 정할 수 있어요. 자료를 보낼 때는 method 를 POST 로 하고 body 에 보낼 내용을 적어요.',
    pro: "method 를 안 적으면 GET 이고, GET 과 HEAD 요청에 body 를 주면 TypeError 가 나요. 객체는 그대로 보낼 수 없어서 JSON.stringify 로 바꾸고 Content-Type 을 application/json 으로 적어요. FormData 를 보낼 때는 브라우저가 Content-Type 을 알아서 정하니 적지 않아요. 다른 출처에 쿠키를 함께 보내려면 credentials: 'include' 를, 취소하려면 signal 을 줘요.",
    tips: ['body 에 객체를 그대로 넣으면 [object Object] 라는 글자가 가요.', 'FormData 를 보낼 때 Content-Type 을 직접 적으면 경계(boundary)가 빠져서 서버가 읽지 못해요.', 'POST 도 성공했는지 response.ok 로 확인해요.'],
    code: `const options = {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ city: '제주', days: 3 }),
};
console.log(options.body);

// 연습용 data: 주소는 무엇을 보내도 적힌 답을 그대로 돌려줘요
async function save() {
  const response = await fetch('data:application/json,{"saved":true}', options);
  console.log(response.ok, await response.json());
}

save();`,
    see: ['fetch', 'response-json', 'json-stringify', 'form-data', 'abort-controller', 'url-search-params', 'xml-http-request'],
    kw: 'POST PUT DELETE 메서드 헤더 headers body 보내기 전송 요청 옵션 credentials RequestInit 쿠키보내기',
    mdn: 'Web/API/RequestInit',
  },
  {
    id: 'response-json', name: 'response.json()', ko: '응답을 객체로 읽기', cat: 'async', lv: 2, kind: 'method', async: true, tok: ['json'],
    easy: 'fetch 로 받은 응답의 본문을 JSON 으로 읽어서 객체로 바꿔 줘요. 다 읽는 데 시간이 걸려서 프로미스를 돌려주니 await 로 기다려요.',
    pro: '본문을 끝까지 받아 JSON.parse 처럼 풀어요. 본문이 JSON 이 아니면 SyntaxError 로 거부되는데, 서버가 오류 페이지를 HTML 로 보낼 때 자주 생겨요. 본문은 한 번만 읽을 수 있어서 json() 을 두 번 부르거나 text() 뒤에 부르면 TypeError 로 거부돼요. 두 번 읽으려면 먼저 response.clone() 으로 사본을 만들어요. 글자는 text(), 파일은 blob() 으로 읽어요.',
    tips: ['await 를 빼먹으면 객체가 아니라 프로미스가 들어가요.', "Unexpected token '<' 오류는 JSON 대신 HTML 이 왔다는 뜻이에요. 주소와 response.ok 를 확인해요.", '본문은 한 번만 읽혀요. 찍어 보고 또 쓰려면 clone() 한 사본을 읽어요.'],
    sig: 'response.json()', ret: 'JSON 을 푼 값(객체, 배열 등)을 주는 프로미스',
    code: `async function main() {
  const url = 'data:application/json,{"city":"부산","temp":21}';
  const response = await fetch(url);
  const data = await response.json();
  console.log(data.city, data.temp);

  try {
    await response.json();
  } catch (err) {
    console.log('두 번째 읽기:', err.name);
  }

  const page = await fetch('data:text/html,<h1>오류</h1>');
  await page.json().catch((err) => console.log('HTML 을 읽으면:', err.name));
}

main();`,
    see: ['fetch', 'json-parse', 'fetch-options', 'await', 'try-catch'],
    kw: '제이슨 JSON 응답 본문 파싱 읽기 text blob 바디 body clone Unexpected token',
    mdn: 'Web/API/Response/json',
  },
  {
    id: 'abort-controller', name: 'AbortController', ko: '하던 요청 취소하기', cat: 'async', lv: 3, kind: 'class', tok: ['AbortController', 'abort', 'signal'],
    easy: '진행 중인 fetch 같은 일을 중간에 그만두게 해요. signal 을 fetch 에 건네 두었다가 abort() 를 부르면 취소돼요.',
    pro: 'abort() 를 부르면 그 signal 을 받은 fetch 가 AbortError 로 거부돼요. 한 번 취소된 signal 은 되돌릴 수 없으니 새 요청마다 컨트롤러를 새로 만들어요. 같은 signal 을 여러 fetch 와 addEventListener 에 주면 한 번에 모두 멈춰요. AbortSignal.timeout(ms) 로 만든 signal 은 시간이 지나면 TimeoutError 로 취소돼요.',
    tips: ['검색 칸처럼 요청이 이어질 때는 새 요청 전에 앞 요청을 abort 해요. 늦게 온 옛 답이 새 답을 덮어쓰지 않아요.', '사용자가 그만둔 것이면 오류 알림을 띄우지 않아요. 시간 제한도 걸었다면 signal.reason.name 이 TimeoutError 인지 먼저 봐요.'],
    sig: 'new AbortController()', ret: 'signal 과 abort() 를 가진 컨트롤러',
    code: `const url = 'data:application/json,{"city":"전주","sky":"맑음"}';

async function load(signal) {
  try {
    const response = await fetch(url, { signal });
    console.log(await response.json());
  } catch (err) {
    console.log('취소됐어요:', err.name);
  }
}

const first = new AbortController();
load(first.signal);
first.abort();

load(new AbortController().signal);`,
    see: ['fetch', 'fetch-options', 'promise-race', 'listener-options', 'remove-event-listener', 'clear-timeout', 'msg-abort'],
    kw: '취소 중단 요청 취소 타임아웃 timeout AbortError AbortSignal 어보트',
    mdn: 'Web/API/AbortController',
  },
  {
    id: 'async-iteration', name: 'for await...of', ko: '비동기 값을 차례로 돌기', cat: 'async', lv: 3, kind: 'syntax',
    easy: '차례로 도착하는 값을 하나씩 기다리면서 돌아요. 값이 올 때마다 몸통이 한 번씩 실행돼요.',
    pro: 'async function* 으로 만든 제너레이터처럼 Symbol.asyncIterator 를 가진 값을 돌아요. 프로미스가 든 보통 배열도 하나씩 기다리며 돌아요. await 와 같아서 async 함수 안이나 모듈 맨 바깥에서만 써요. 배열의 프로미스는 이미 모두 시작된 것이라서, 기다리기만 차례대로 하고 일 자체는 함께 돌아요. break 로 빠져나오면 이터레이터의 return() 이 불려서 제너레이터의 finally 가 돌아요.',
    tips: ['프로미스 배열을 돌 때 뒤의 것이 먼저 거부되면 처리하지 않은 거부가 될 수 있어요. 그럴 때는 Promise.all 이나 allSettled 를 써요.', '보통 for...of 안에서 await 해도 차례대로 돌아요. for await 는 값이 스스로 차례차례 오는 비동기 이터러블에 써요.'],
    code: `const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function* forecast() {
  for (const sky of ['맑음', '흐림', '비']) {
    await wait(1000);
    yield sky;
  }
}

async function show() {
  for await (const sky of forecast()) {
    console.log('예보:', sky);
  }

  for await (const temp of [Promise.resolve(18), wait(500).then(() => 21)]) {
    console.log(temp + '도');
  }
}

show();`,
    see: ['generator', 'iterator', 'await', 'for-of', 'promise-all', 'async-generator', 'symbol-async-iterator'],
    kw: '비동기 반복 async iterator 비동기 이터레이터 async generator 비동기 제너레이터 스트림 차례대로',
    mdn: 'Web/JavaScript/Reference/Statements/for-await...of',
  },
] satisfies JsEntry[]

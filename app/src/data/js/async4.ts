// 프로미스 더: 되든 안 되든 마지막에 하기, 세 상태, return 으로 줄 잇기
import type { JsEntry } from '../../types'

export default [
  {
    id: 'promise-finally', name: '.finally()', ko: '어느 쪽이든 마지막에 하기', cat: 'async', lv: 2, kind: 'method', async: true,
    easy: '잘되든 안 되든 마지막에 할 일을 걸어요. 불러오는 중 표시를 끄거나 단추를 다시 켜는 일을 then 과 catch 에 두 번 적지 않아도 돼요.',
    pro: '콜백은 아무것도 받지 않아서 이행인지 거부인지 몰라요. 앞의 결과는 그대로 지나가요. 콜백이 값을 돌려줘도 버려지고 다음 then 은 앞의 값을 받아요. 다만 프로미스를 돌려주면 그것이 끝날 때까지 기다리고, 콜백 안에서 오류를 던지면 그 오류로 거부돼요. then(f, f) 로 써도 비슷해 보이지만, 그쪽은 값을 받고 돌려준 값으로 결과가 바뀌어요.',
    tips: [
      '실패를 잡아 주지는 않아요. catch 없이 finally 만 걸면 거부가 그대로 지나가서 콘솔에 오류가 떠요.',
      'catch 앞에 두면 실패를 알리기 전에, 뒤에 두면 다 알린 다음에 불려요. 보통 맨 끝에 둬요.',
      'async 함수에서는 try 와 finally 로 같은 일을 해요.',
    ],
    sig: 'promise.finally(onFinally)', params: [['onFinally()', '끝나면 불리는 함수. 아무것도 받지 않아요']], ret: '새 프로미스. 앞의 결과를 그대로 넘겨요',
    html: `<button>제주</button>
<button>강릉</button>
<p id="out">도시를 눌러 보세요.</p>
<div id="spin" hidden></div>`,
    css: `#spin {
  width: 28px;
  height: 28px;
  border: 5px solid #dbe1ff;
  border-top-color: #3451c6;
  border-radius: 50%;
  animation: turn 0.8s linear infinite;
}
@keyframes turn {
  to { rotate: 360deg; }
}`,
    code: `const spin = document.querySelector('#spin');
const out = document.querySelector('#out');

function getTemp(city) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (city === '제주') resolve('제주 18도');
      else reject(new Error(\`\${city} 기온을 못 받았어요\`));
    }, 1000);
  });
}

function show(city) {
  spin.hidden = false;
  getTemp(city)
    .then((text) => { out.textContent = text; })
    .catch((error) => { out.textContent = error.message; })
    .finally(() => { spin.hidden = true; });
}

for (const button of document.querySelectorAll('button')) {
  button.addEventListener('click', () => show(button.textContent));
}

Promise.resolve('맑음')
  .finally(() => '비')
  .then((sky) => console.log('지나온 값:', sky));`,
    see: ['promise-then', 'promise-chain', 'promise-states', 'async-error', 'try-catch', 'promise-all-settled'],
    kw: '파이널리 로딩 끄기 스피너 로딩바 성공 실패 상관없이 무조건 실행 뒷정리 마무리 버튼 다시 켜기',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Promise/finally',
  },
  {
    id: 'promise-states', name: '프로미스의 세 상태', ko: '대기 · 이행 · 거부', cat: 'async', lv: 2, kind: 'idea', tok: [],
    easy: '프로미스는 기다리는 중(pending)이다가, 잘되면 이행(fulfilled), 안 되면 거부(rejected)로 바뀌어요. 한 번 바뀌면 되돌아가지 않아요.',
    pro: '이행과 거부를 묶어 끝났다(settled)고 해요. resolve 를 불렀다고 늘 바로 이행되지는 않아요. 아직 기다리는 프로미스를 넘기면 그것이 끝날 때까지 함께 pending 이고, 그것이 거부되면 같이 거부돼요. 상태를 바로 읽는 속성은 없어요. then 이나 await 로 끝나기를 기다리거나, 여럿이 어떻게 끝났는지는 Promise.allSettled 의 status 로 알아요. async 함수가 준 프로미스는 return 하면 이행, 오류를 던지면 거부예요.',
    tips: [
      '콘솔에 Promise { <pending> } 이 찍혔다면 await 나 then 없이 프로미스를 그대로 찍은 거예요.',
      '영영 pending 인 것을 await 하면 그 아래가 안 도는데 오류도 없어요. resolve 를 안 부르고 나가는 갈래가 있는지 봐요.',
      '끝난 프로미스에 then 을 또 걸어도 같은 값을 받아요. 한 번 받은 것을 담아 두고 여러 곳에서 써도 돼요.',
    ],
    html: `<div class="row">
  <p id="jeju">제주 <b></b></p>
  <p id="jeonju">전주 <b></b></p>
  <p id="busan">부산 <b></b></p>
</div>`,
    css: `.row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
p {
  margin: 0;
  padding: 14px;
  border: 2px dashed #8b93a7;
  border-radius: 10px;
}
.fulfilled {
  border: 2px solid #1f8a4c;
  background-color: #d9f5e3;
  color: #0d3b20;
}
.rejected {
  border: 2px solid #c62f2f;
  background-color: #ffe1e1;
  color: #5c1010;
}`,
    code: `watch('#jeju', wait(1500));
watch('#jeonju', fail(3000));
// 아무것도 안 부르면 영영 기다려요
watch('#busan', new Promise(() => {}));

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function fail(ms) {
  return wait(ms).then(() => {
    throw new Error('눈 때문에 길이 막혔어요');
  });
}

function watch(id, promise) {
  const card = document.querySelector(id);
  const turn = (state) => {
    card.className = state;
    card.querySelector('b').textContent = state;
    console.log(id, state);
  };
  turn('pending');
  promise.then(() => turn('fulfilled'), () => turn('rejected'));
}`,
    see: ['promise', 'promise-then', 'promise-all-settled', 'promise-resolve', 'promise-chain', 'async-function'],
    kw: '프로미스 상태 pending fulfilled rejected settled resolved 펜딩 안 끝나요 Promise pending 만 나와요 계속 기다려요',
  },
  {
    id: 'promise-chain', name: '프로미스 이어 쓰기', ko: 'return 으로 줄 잇기', cat: 'async', lv: 2, kind: 'idea', tok: [],
    easy: '앞의 일이 끝난 뒤에 다음 일을 하도록 then 을 줄줄이 이어요. 콜백에서 다음 프로미스를 return 해야 기다려 줘요. 빠뜨리면 바로 다음으로 넘어가요.',
    pro: 'then 이 돌려주는 새 프로미스는 콜백이 돌려준 것을 따라가요. 값을 주면 곧바로, 프로미스를 주면 그것이 끝난 뒤에 다음 then 이 불려요. return 을 빠뜨리면 undefined 를 준 셈이라 기다리지 않아요. 줄에서 떨어져 나간 프로미스가 실패하면 맨 끝의 catch 도 못 잡아요. 같은 프로미스에 then 을 따로따로 걸면 줄이 아니라 갈래예요. 갈래끼리는 서로 기다리지 않고 값도 나누지 않아요.',
    tips: [
      '() => ride(b) 처럼 중괄호가 없으면 저절로 돌려줘요. 중괄호를 열었으면 return 을 꼭 적어요.',
      'catch 다음에도 줄은 이어져요. catch 가 돌려준 값이 다음 then 으로 가니, 못 받은 값을 대신할 것을 여기서 줘요.',
      '할 일이 배열에 들어 있어 몇 개인지 모르면, async 함수 안에서 for 와 await 로 하나씩 돌려요.',
    ],
    html: `<p>return 이 있을 때 (숫자는 지나간 차례)</p>
<ol id="good">
  <li>서울</li><li>대전</li><li>부산</li><li>도착</li>
</ol>
<p>return 을 빠뜨렸을 때</p>
<ol id="bad">
  <li>서울</li><li>대전</li><li>부산</li><li>도착</li>
</ol>`,
    css: `ol {
  display: flex;
  gap: 6px;
  margin: 6px 0 16px;
  padding: 0;
  list-style: none;
}
li {
  padding: 8px 12px;
  border: 2px dashed #8b93a7;
  border-radius: 8px;
}
li.on {
  border: 2px solid #c98a00;
  background-color: #ffd65a;
  color: #1d2230;
}`,
    code: `const [a, b, c, d] = stops('#good');
ride(a)
  .then(() => ride(b))
  .then(() => ride(c))
  .then(() => light(d));

const [w, x, y, z] = stops('#bad');
ride(w)
  .then(() => { ride(x); })
  .then(() => { ride(y); })
  .then(() => light(z));

function stops(id) {
  return document.querySelectorAll(\`\${id} li\`);
}

function ride(stop) {
  return new Promise((resolve) => setTimeout(resolve, 900))
    .then(() => light(stop));
}

function light(stop) {
  const passed = stop.parentElement.querySelectorAll('.on').length;
  stop.classList.add('on');
  stop.textContent += \` \${passed + 1}\`;
}`,
    see: ['promise-then', 'promise-finally', 'return', 'vs-then-await', 'await', 'arrow-function'],
    kw: '체이닝 체인 then 안의 then 순서가 안 맞아요 undefined 나와요 기다리지 않아요 return 빠뜨림 콜백 지옥 순서대로 실행',
  },
] satisfies JsEntry[]

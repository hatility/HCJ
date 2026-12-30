// 이벤트: 누르기, 적기 같은 일이 일어날 때 답해요
import type { JsEntry } from '../../types'

export default [
  {
    id: 'add-event-listener', name: 'addEventListener()', ko: '일이 생기면 할 일 걸기', cat: 'event', lv: 1, kind: 'method',
    easy: '누르기, 적기 같은 일이 생겼을 때 부를 함수를 요소에 걸어 둬요. 이런 일을 이벤트, 걸어 둔 함수를 리스너라고 해요.',
    pro: '같은 이벤트에 리스너를 여럿 걸 수 있고 건 차례대로 불려요. 셋째 인수로 { once, passive, capture, signal } 을 줄 수 있어요. 같은 함수를 같은 옵션으로 두 번 걸면 한 번만 걸려요.',
    tips: ["이벤트 이름에는 on 을 붙이지 않아요. 'onclick' 이 아니라 'click' 이에요.", '함수를 넘길 때 괄호를 붙이면 그 자리에서 바로 불려요. handle() 이 아니라 handle 을 넘겨요.', '나중에 뗄 거라면 이름 있는 함수로 걸어요.'],
    sig: 'target.addEventListener(type, listener, options)', params: [['type', "이벤트 이름. 'click', 'input', 'keydown'"], ['listener', '이벤트가 생기면 불리는 함수. 이벤트 객체를 받아요'], ['options', '{ once: true } 처럼 주는 설정. 안 줘도 돼요']], ret: '없음 (undefined)',
    html: `<button id="btn">눌러 보세요</button>
<p id="out">아직 안 눌렀어요</p>`,
    code: `const btn = document.querySelector('#btn');
const out = document.querySelector('#out');
let count = 0;

btn.addEventListener('click', () => {
  count = count + 1;
  out.textContent = count + '번 눌렀어요';
  console.log('click', count);
});`,
    see: ['remove-event-listener', 'event-object', 'event-click', 'listener-options', 'event-delegation', 'html:attr-on'],
    kw: '이벤트 리스너 클릭 감지 핸들러 걸기 이벤트추가 애드이벤트리스너',
    mdn: 'Web/API/EventTarget/addEventListener',
  },
  {
    id: 'remove-event-listener', name: 'removeEventListener()', ko: '걸어 둔 할 일 떼기', cat: 'event', lv: 2, kind: 'method', tok: ['removeEventListener'],
    easy: 'addEventListener 로 걸어 둔 리스너를 떼어 내요. 걸 때와 같은 이벤트 이름과 같은 함수를 넘겨야 떨어져요.',
    pro: '이벤트 이름, 같은 함수(같은 참조), capture 값이 모두 맞아야 떼어져요. once 나 passive 는 따지지 않아요. 걸 때 그 자리에서 쓴 익명 함수는 다시 가리킬 수 없어서 뗄 수 없어요. 맞는 리스너가 없으면 아무 일도 일어나지 않고 오류도 나지 않아요. 여러 리스너를 한 번에 떼려면 걸 때 signal 을 주고 abort() 를 불러요.',
    tips: ["addEventListener('click', () => { … }) 처럼 건 것은 뗄 수 없어요. 함수를 변수에 담아서 걸어요.", 'bind 는 부를 때마다 새 함수를 만들어요. 한 번 만든 것을 담아 두고 걸고 떼요.', '한 번만 듣고 뗄 거라면 { once: true } 가 더 간단해요.'],
    sig: 'target.removeEventListener(type, listener, options)', params: [['type', '뗄 이벤트 이름'], ['listener', '걸 때 넘긴 바로 그 함수'], ['options', 'capture 로 걸었으면 { capture: true } 를 똑같이 줘요']], ret: '없음 (undefined)',
    html: `<button id="rain">비 소식 보내기</button>
<button id="stop">알림 끄기</button>
<p id="out">알림이 켜져 있어요</p>`,
    code: `const rain = document.querySelector('#rain');
const out = document.querySelector('#out');
let count = 0;

function notify() {
  count = count + 1;
  out.textContent = '우산을 챙기세요 (' + count + '번째 알림)';
  console.log('알림', count);
}

rain.addEventListener('click', notify);

document.querySelector('#stop').addEventListener('click', () => {
  rain.removeEventListener('click', notify);
  out.textContent = '알림을 껐어요. 비 소식을 눌러도 그대로예요';
  console.log('notify 를 뗐어요');
});`,
    see: ['add-event-listener', 'listener-options', 'abort-controller', 'event-click', 'bind'],
    kw: '리스너 제거 이벤트 떼기 해제 끄기 이벤트 삭제 리무브이벤트리스너',
    mdn: 'Web/API/EventTarget/removeEventListener',
  },
  {
    id: 'event-object', name: '이벤트 객체', ko: '일어난 일의 정보', cat: 'event', lv: 2, kind: 'prop',
    easy: '리스너는 이벤트가 일어날 때 그 일의 정보를 담은 객체를 받아요. 무슨 일인지(type), 어디서 났는지(target), 누른 키 같은 것이 들어 있어요.',
    pro: '모든 이벤트는 Event 를 바탕으로 하고, 종류에 따라 MouseEvent, KeyboardEvent, InputEvent 처럼 더 자세한 객체가 와요. type, target, currentTarget, timeStamp 같은 속성은 모든 이벤트에 있어요. preventDefault() 와 stopPropagation() 같은 메서드도 함께 있어요. isTrusted 는 브라우저가 알린 이벤트면 true, dispatchEvent() 나 click() 으로 코드가 만든 이벤트면 false 예요.',
    tips: ['currentTarget 은 리스너가 도는 동안에만 믿을 수 있어요. setTimeout 이나 fetch 를 기다린 뒤에는 null 이에요.', '매개변수 이름은 event 든 e 든 괜찮아요. 이름이 아니라 첫째 자리로 받아요.', 'event.type 을 보면 한 함수를 여러 이벤트에 걸어도 무슨 일인지 나눌 수 있어요.'],
    html: `<button id="btn">눌러 보세요</button>
<input id="city" placeholder="여기에 적어 보세요">
<p id="out">아직 아무 일도 없어요</p>`,
    code: `const out = document.querySelector('#out');

document.querySelector('#btn').addEventListener('click', (event) => {
  console.log(event.type, event.target, event.isTrusted);
  out.textContent = event.type + ' 이벤트가 일어났어요';
});

document.querySelector('#city').addEventListener('keydown', (event) => {
  console.log(event.type, event.target, event.key);
  out.textContent = '누른 키: ' + event.key;
});`,
    see: ['add-event-listener', 'event-target', 'prevent-default', 'stop-propagation', 'event-keydown', 'event-mouse', 'event-is-trusted'],
    kw: '이벤트 객체 event e evt 매개변수 isTrusted timeStamp 이벤트 정보',
    mdn: 'Web/API/Event',
  },
  {
    id: 'event-target', name: 'event.target · currentTarget', ko: '일이 난 요소와 건 요소', cat: 'event', lv: 2, kind: 'prop', tok: ['target', 'currentTarget'],
    easy: 'target 은 실제로 이벤트가 일어난 요소, 예를 들어 누른 바로 그 요소예요. currentTarget 은 지금 도는 리스너를 걸어 둔 요소예요.',
    pro: '안쪽 요소에서 난 이벤트는 부모로 올라와요(버블링). 이때 target 은 처음 일어난 가장 안쪽 요소이고, currentTarget 은 리스너를 건 요소예요. 일반 함수로 건 리스너에서는 this 도 currentTarget 과 같아요. 단추 안에 아이콘이나 b 가 있으면 target 이 그 안쪽 요소일 수 있어요. 그래서 단추를 찾을 때는 target.closest() 를 써요.',
    tips: ['단추 안의 아이콘을 누르면 target 은 아이콘이에요. 리스너를 건 단추가 필요하면 currentTarget 을 써요.', '화살표 함수 리스너에서 this 는 요소가 아니에요. event.currentTarget 을 써요.', '위임할 때는 event.target.closest(선택자) 로 원하는 요소를 찾아요.'],
    html: `<div id="card">
  <h3>제주 여행</h3>
  <button><b>3</b>일 일정 보기</button>
</div>
<p id="out">카드 안 여기저기를 눌러 보세요</p>`,
    css: `#card {
  padding: 4px 12px 12px;
  border-radius: 8px;
  background: #dbe1ff;
}`,
    code: `const card = document.querySelector('#card');
const out = document.querySelector('#out');

card.addEventListener('click', (event) => {
  console.log('target:', event.target);
  console.log('currentTarget:', event.currentTarget);

  const name = event.target.tagName.toLowerCase();
  const owner = event.currentTarget.id;
  out.textContent = \`누른 요소: \${name}, 리스너를 건 요소: #\${owner}\`;

  if (event.target.closest('button')) console.log('단추 안을 눌렀어요');
});`,
    see: ['event-object', 'event-bubbling', 'event-delegation', 'closest', 'this', 'event-composed-path', 'vs-target-current-target'],
    kw: '타깃 타겟 대상 누른 요소 커런트타깃 this 이벤트가 난 곳',
    mdn: 'Web/API/Event/target',
  },
  {
    id: 'prevent-default', name: 'preventDefault()', ko: '브라우저 기본 동작 막기', cat: 'event', lv: 2, kind: 'method', tok: ['preventDefault'],
    easy: '링크를 누르면 다른 페이지로 가고, 폼을 보내면 페이지가 새로 열리는 것처럼 브라우저가 원래 하는 일을 막아요.',
    pro: 'event.cancelable 이 true 인 이벤트에서만 먹고, passive 로 건 리스너에서는 무시돼요. 이벤트가 부모로 올라가는 것은 막지 않아요. 그것은 stopPropagation 이 해요. 리스너가 도는 동안에 불러야 해서, setTimeout 이나 fetch 를 기다린 뒤에 부르면 이미 늦어요. 막혔는지는 event.defaultPrevented 로 알 수 있어요.',
    tips: ['폼 보내기는 단추의 click 보다 form 의 submit 에서 막아요.', 'addEventListener 로 건 리스너에서는 return false 로 막히지 않아요. preventDefault() 를 불러요.', '체크 상자의 click 을 막으면 체크가 바뀌지 않아요.'],
    sig: 'event.preventDefault()', ret: '없음 (undefined)',
    html: `<a id="link" href="jeju.html">제주 날씨 보러 가기</a>
<p><input id="tag" placeholder="띄어쓰기 없는 태그 (예: 제주여행)"></p>
<p id="out">링크를 누르거나 칸에 적어 보세요</p>`,
    code: `const out = document.querySelector('#out');

document.querySelector('#link').addEventListener('click', (event) => {
  event.preventDefault();
  out.textContent = '링크를 눌렀지만 다른 페이지로 가지 않아요';
  console.log('링크를 막았나요?', event.defaultPrevented);
});

document.querySelector('#tag').addEventListener('keydown', (event) => {
  if (event.key !== ' ') return;
  event.preventDefault();
  out.textContent = '띄어쓰기는 들어가지 않아요';
  console.log('띄어쓰기를 막았어요');
});`,
    see: ['event-submit', 'stop-propagation', 'listener-options', 'event-object', 'event-click', 'html:a', 'event-default-prevented'],
    kw: '기본 동작 막기 기본 행동 취소 이동 막기 새로고침 막기 return false 프리벤트디폴트',
    mdn: 'Web/API/Event/preventDefault',
  },
  {
    id: 'stop-propagation', name: 'stopPropagation()', ko: '부모로 올라가지 않게 막기', cat: 'event', lv: 2, kind: 'method', tok: ['stopPropagation', 'stopImmediatePropagation'],
    easy: '이벤트가 부모 요소로 올라가는 것을 그 자리에서 멈춰요. 안쪽 단추를 눌렀을 때 바깥 상자의 click 까지 일어나지 않게 할 때 써요.',
    pro: '캡처와 버블링 어느 단계에서든 다음 요소로 넘어가지 못하게 해요. 같은 요소에 걸린 다른 리스너는 그대로 불리고, 그것까지 막으려면 stopImmediatePropagation() 을 써요. 기본 동작은 막지 않아서 링크는 그대로 이동해요. 문서 전체에 건 리스너(바깥을 누르면 닫기, 통계 모으기 등)도 이벤트를 받지 못하게 되니 꼭 필요할 때만 써요.',
    tips: ['바깥을 누르면 닫히는 메뉴가 안 닫히면, 어딘가에서 stopPropagation 을 부르는지 찾아봐요.', '부모 리스너에서 event.target 을 보고 나누는 편이 더 깔끔할 때가 많아요.', '기본 동작까지 막으려면 preventDefault() 를 함께 불러요.'],
    sig: 'event.stopPropagation()', ret: '없음 (undefined)',
    html: `<div id="card">
  <b>부산 여행</b>
  <button id="like">찜하기</button>
</div>
<p id="out">카드나 단추를 눌러 보세요</p>`,
    css: `#card {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px;
  border-radius: 8px;
  background: #dbe1ff;
  cursor: pointer;
}`,
    code: `const out = document.querySelector('#out');

document.querySelector('#card').addEventListener('click', () => {
  out.textContent = '카드를 눌러서 여행 일정을 열어요';
  console.log('card click');
});

document.querySelector('#like').addEventListener('click', (event) => {
  // 이 줄이 없으면 카드의 click 도 함께 불려요
  event.stopPropagation();
  out.textContent = '찜했어요. 일정은 열지 않아요';
  console.log('like click');
});`,
    see: ['event-bubbling', 'prevent-default', 'event-delegation', 'event-target', 'listener-options'],
    kw: '전파 막기 버블링 막기 이벤트 전파 중단 stopImmediatePropagation 부모 클릭 막기 스톱프로퍼게이션',
    mdn: 'Web/API/Event/stopPropagation',
  },
  {
    id: 'event-bubbling', name: '버블링', ko: '부모로 올라가는 이벤트', cat: 'event', lv: 2, kind: 'idea',
    easy: '안쪽 요소에서 일어난 이벤트는 거품처럼 부모, 그 부모로 차례차례 올라가요. 그래서 바깥 요소에 건 리스너도 안쪽을 누른 것을 알 수 있어요.',
    pro: '이벤트는 window 에서 대상까지 내려가는 캡처 단계, 대상 단계, 다시 window 까지 올라가는 버블링 단계를 거쳐요. addEventListener 는 기본으로 버블링 단계에서 듣고, { capture: true } 를 주면 내려가는 길에 먼저 들어요. focus, blur, mouseenter, mouseleave 처럼 올라가지 않는 이벤트도 있어서 event.bubbles 로 알아봐요.',
    tips: ['올라가지 않는 focus 대신 focusin 을 쓰면 부모에서 받을 수 있어요.', '캡처로 건 리스너는 버블링으로 건 리스너보다 먼저 불려요.', '중간에서 멈추려면 stopPropagation() 을 쓰지만, 되도록 target 을 보고 나눠요.'],
    html: `<div id="outer">바깥 상자
  <div id="inner">안쪽 상자
    <button id="btn">단추</button>
  </div>
</div>
<p id="out">단추나 상자를 눌러 보세요</p>`,
    css: `#outer, #inner {
  margin-top: 6px;
  padding: 10px;
  border: 2px solid #3451c6;
  border-radius: 8px;
}
#inner { background: #dbe1ff; }`,
    code: `const out = document.querySelector('#out');

document.getElementById('outer').addEventListener('click', () => {
  out.textContent = '지나간 차례: outer(캡처)';
}, { capture: true });

for (const id of ['outer', 'inner', 'btn']) {
  document.getElementById(id).addEventListener('click', (event) => {
    out.textContent += ', ' + id;
    console.log(id, '에서 받음. target:', event.target.id);
  });
}`,
    see: ['stop-propagation', 'event-delegation', 'event-target', 'listener-options', 'event-focus', 'event-phase'],
    kw: '버블링 bubbling 캡처링 capture 이벤트 전파 propagation 이벤트 흐름 단계 eventPhase 거품',
    mdn: 'Learn/JavaScript/Building_blocks/Event_bubbling',
  },
  {
    id: 'event-delegation', name: '이벤트 위임', ko: '부모 하나에 맡기기', cat: 'event', lv: 3, kind: 'idea',
    easy: '목록의 줄마다 리스너를 걸지 않고, 부모에 하나만 걸어서 어느 줄을 눌렀는지 target 으로 알아내요. 나중에 더한 줄도 따로 걸 필요가 없어요.',
    pro: '버블링 덕분에 자식에서 난 이벤트를 부모가 받을 수 있어서 쓰는 방법이에요. event.target 은 가장 안쪽 요소라서, target.closest() 로 원하는 요소까지 거슬러 올라가 찾아요. 리스너가 하나라서 가볍고, 줄을 지우고 더해도 다시 걸 일이 없어요. 올라가지 않는 focus 같은 이벤트는 위임이 안 되니 focusin 처럼 올라가는 이벤트를 써요.',
    tips: ['target 이 줄 안의 b 나 span 일 수 있어요. closest 로 줄을 찾아요.', 'closest 가 null 이면 줄 바깥의 빈 곳을 누른 것이에요. 그냥 돌아가요.', 'data-action 같은 속성을 붙여 두면 리스너 하나에서 할 일을 나눌 수 있어요.'],
    html: `<ul id="list">
  <li>우산 <button>챙김</button></li>
  <li>충전기 <button>챙김</button></li>
</ul>
<button id="add">물병 더하기</button>`,
    code: `const list = document.querySelector('#list');

list.addEventListener('click', (event) => {
  const btn = event.target.closest('button');
  if (!btn) return;

  const item = btn.closest('li');
  btn.remove();
  item.style.textDecoration = 'line-through';
  console.log('챙겼어요:', item.textContent.trim());
});

document.querySelector('#add').addEventListener('click', () => {
  list.insertAdjacentHTML('beforeend', '<li>물병 <button>챙김</button></li>');
  console.log('물병을 더했어요. 새 줄에 리스너를 따로 걸지 않아요');
});`,
    see: ['event-bubbling', 'event-target', 'closest', 'add-event-listener', 'dataset', 'insert-adjacent-html'],
    kw: '위임 델리게이션 delegation 부모에 리스너 하나 동적 요소 새로 더한 요소 목록 클릭 버튼여러개에이벤트걸기',
    mdn: 'Learn_web_development/Core/Scripting/Event_bubbling#event_delegation',
  },
  {
    id: 'listener-options', name: '리스너 설정 (once · passive)', ko: '리스너 거는 방식 정하기', cat: 'event', lv: 3, kind: 'idea',
    easy: 'addEventListener 의 셋째 칸에 객체를 주면 리스너를 어떻게 걸지 정할 수 있어요. once 는 한 번만 듣고, passive 는 기본 동작을 막지 않겠다고 미리 알려요.',
    pro: 'once: true 는 한 번 불린 뒤 스스로 떨어져요. passive: true 는 preventDefault 를 부르지 않겠다는 약속이에요. 그래서 브라우저가 리스너를 기다리지 않고 바로 스크롤해서, touchmove 와 wheel 에서 스크롤이 부드러워요. 몇몇 브라우저는 window, document, body 에 건 touchstart, touchmove, wheel 을 처음부터 passive 로 다뤄요. capture: true 는 캡처 단계에서 듣고, signal 을 주면 abort() 로 뗄 수 있어요.',
    tips: ['passive 리스너에서 부른 preventDefault() 는 무시돼요. 크롬은 콘솔에 경고도 띄워요.', '끌기처럼 스크롤을 막아야 하는 리스너에는 { passive: false } 를 직접 적어요.', '셋째 칸에 true 만 주면 { capture: true } 와 같아요.'],
    html: `<button id="stamp">기념 도장 찍기 (한 번만)</button>
<div id="box"><p>이 상자 안을 휠이나 손가락으로 스크롤해 보세요</p></div>
<p id="out">스크롤하려는 움직임 0번</p>`,
    css: `#box {
  height: 70px;
  margin-top: 8px;
  overflow: auto;
  padding: 0 10px;
  border: 2px solid #3451c6;
  border-radius: 8px;
}
#box p { height: 200px; }`,
    code: `const out = document.querySelector('#out');
let moves = 0;

document.querySelector('#stamp').addEventListener('click', (event) => {
  event.target.textContent = '도장 찍음 (다시 눌러도 그대로)';
  console.log('기념 도장을 찍었어요');
}, { once: true });

// preventDefault 를 부르지 않는다고 미리 알려요.
// 그러면 브라우저가 기다리지 않고 바로 스크롤해요.
for (const type of ['wheel', 'touchmove']) {
  document.querySelector('#box').addEventListener(type, () => {
    moves = moves + 1;
    out.textContent = '스크롤하려는 움직임 ' + moves + '번';
  }, { passive: true });
}`,
    see: ['add-event-listener', 'remove-event-listener', 'prevent-default', 'event-bubbling', 'abort-controller', 'event-scroll'],
    kw: 'once passive capture signal 옵션 한 번만 패시브 스크롤 성능 터치 휠 셋째 인수 useCapture',
    mdn: 'Web/API/EventTarget/addEventListener#options',
  },
  {
    id: 'event-click', name: 'click', ko: '누르기', cat: 'event', lv: 1, kind: 'event',
    easy: '요소를 눌렀다 뗐을 때 일어나요. 마우스뿐 아니라 손가락으로 누르거나, 단추에 초점을 두고 Enter 나 스페이스를 눌러도 일어나요.',
    pro: '같은 요소 위에서 누르고(mousedown) 뗄(mouseup) 때 일어나요. button 과 a 는 키보드로 눌러도 click 이 일어나서, div 에 click 을 거는 것보다 모두에게 좋아요. 주 단추(보통 왼쪽)만 click 이고, 가운데와 오른쪽 단추는 auxclick 과 contextmenu 가 따로 있어요. disabled 인 단추에서는 일어나지 않아요. 빠르게 두 번 누르면 click 두 번 뒤에 dblclick 이 한 번 일어나요.',
    tips: ['div 나 span 에 click 을 걸면 키보드로는 누를 수 없어요. 누르는 것은 button 으로 만들어요.', 'onclick 속성에는 함수가 하나만 들어가요. addEventListener 는 여러 리스너를 걸 수 있어요.', '결제처럼 한 번만 해야 하는 일은 누른 뒤 단추를 disabled 로 바꿔 두 번 눌리지 않게 해요.'],
    html: `<button id="like">가고 싶어요</button>
<p id="out">제주에 가고 싶은 사람: 0명</p>`,
    code: `const like = document.querySelector('#like');
const out = document.querySelector('#out');
let count = 0;

like.addEventListener('click', () => {
  count = count + 1;
  out.textContent = '제주에 가고 싶은 사람: ' + count + '명';
  console.log('click', count);
});

like.addEventListener('dblclick', () => {
  console.log('dblclick: 빠르게 두 번 눌렀어요');
});`,
    see: ['add-event-listener', 'event-mouse', 'event-pointer', 'prevent-default', 'html:button', 'css:cursor'],
    kw: '버튼클릭 클릭 버튼누르면 누르기 단추 누름 탭 터치 dblclick 더블클릭 onclick 마우스 눌렀을때 누르면',
    mdn: 'Web/API/Element/click_event',
  },
  {
    id: 'event-input', name: 'input · change', ko: '적은 값이 바뀔 때', cat: 'event', lv: 1, kind: 'event',
    easy: 'input 은 입력 칸의 값이 바뀔 때마다, 한 글자를 적을 때마다 일어나요. change 는 다 적고 칸을 벗어나거나 고르기를 마쳤을 때 한 번 일어나요.',
    pro: 'input 은 사용자가 값을 바꿀 때마다 바로 일어나요. change 는 값이 확정될 때 일어나요. 글 칸은 바뀐 채로 초점을 잃을 때, 체크 상자와 select 는 고르는 즉시, range 는 손을 뗄 때예요. 두 이벤트 모두 JS 로 el.value 를 바꿀 때는 일어나지 않아요. 한글을 적을 때는 글자를 조합하는 중에도 input 이 일어나요.',
    tips: ['적는 대로 보여 줄 때는 input, 다 적은 값을 한 번 받을 때는 change 를 써요.', '값은 늘 문자열이에요. 숫자로 계산하려면 Number() 나 valueAsNumber 를 써요.', '한글 조합 중에 일어난 input 은 event.isComposing 이 true 예요. 사파리는 한글을 칠 때 늘 false 예요. 검색 요청은 조합이 끝난 뒤에 보내요.'],
    html: `<input id="city" placeholder="도시 이름을 적어 보세요">
<p id="live">적는 중:</p>
<p id="done">다 적고 칸 바깥을 누르면 여기에 나와요</p>`,
    code: `const city = document.querySelector('#city');

city.addEventListener('input', () => {
  document.querySelector('#live').textContent = '적는 중: ' + city.value;
  console.log('input:', city.value);
});

city.addEventListener('change', () => {
  document.querySelector('#done').textContent = '다 적은 도시: ' + city.value;
  console.log('change:', city.value);
});`,
    see: ['input-value', 'event-keydown', 'event-submit', 'event-focus', 'html:input', 'html:select', 'vs-keydown-input', 'edit-context'],
    kw: '입력 변경 선택 이벤트 값 바뀜 체인지 인풋 실시간 onchange oninput 타이핑 글자 입력 입력할때 바뀌면 바뀌었을때 바뀔때',
    mdn: 'Web/API/Element/input_event',
  },
  {
    id: 'event-submit', name: 'submit', ko: '폼 보내기', cat: 'event', lv: 2, kind: 'event',
    easy: '폼을 보낼 때 form 요소에서 일어나요. 보내기 단추를 누르거나 입력 칸에서 Enter 를 누르면 일어나요.',
    pro: '이벤트는 단추가 아니라 form 에서 일어나요. required 같은 검사를 통과하지 못하면 submit 이 아예 일어나지 않아요. JS 로 보낼 때는 preventDefault() 로 페이지가 새로 열리는 것을 막고 new FormData(form) 으로 값을 모아요. form.submit() 은 검사와 submit 이벤트를 모두 건너뛰고, requestSubmit() 은 단추를 누른 것처럼 둘 다 거쳐요. 누른 단추는 event.submitter 로 알 수 있어요.',
    tips: ['보내기는 단추의 click 보다 form 의 submit 에서 받아요. Enter 로 보낸 것도 같은 곳으로 와요.', 'preventDefault() 를 빼먹으면 페이지가 새로 열려서 적던 값과 찍은 로그가 사라져요.', 'form 안의 button 은 type 을 안 적으면 submit 이에요. 보내지 않을 단추는 type="button" 을 적어요.'],
    html: `<form id="trip">
  <input name="city" placeholder="도시" required>
  <input name="days" type="number" min="1" placeholder="며칠" required>
  <button>계획 저장</button>
</form>
<p id="out">도시와 날수를 적고 저장해 보세요</p>`,
    code: `const form = document.querySelector('#trip');
const out = document.querySelector('#out');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  console.log(Object.fromEntries(data), '누른 단추:', event.submitter);

  const city = data.get('city');
  const days = data.get('days');
  out.textContent = \`\${city} 여행 \${days}일 계획을 저장했어요\`;
  form.reset();
});`,
    see: ['prevent-default', 'form-data', 'event-input', 'fetch-options', 'html:form', 'html:button', 'form-request-submit', 'event-formdata'],
    kw: '엔터 치면 전송 폼 전송 제출 서브밋 보내기 새로고침 막기 onsubmit FormData requestSubmit submitter',
    mdn: 'Web/API/HTMLFormElement/submit_event',
  },
  {
    id: 'event-keydown', name: 'keydown · keyup', ko: '키를 누르고 떼기', cat: 'event', lv: 2, kind: 'event', tok: ['keydown', 'keyup'],
    easy: '키보드의 키를 누를 때 keydown, 뗄 때 keyup 이 일어나요. 어떤 키인지는 event.key 로 알아요.',
    pro: 'key 는 그 키가 만든 글자나 이름(a, A, Enter, ArrowUp)이에요. code 는 자판 위의 자리(KeyA, Space)라서 언어 설정과 Shift 에 따라 달라지지 않아요. 키를 누르고 있으면 keydown 이 되풀이되고 event.repeat 이 true 예요. Shift · Ctrl · Alt · ⌘ 를 함께 눌렀는지는 event.shiftKey · ctrlKey · altKey · metaKey 로 알아요. 한글을 조합하는 중에는 event.isComposing 이 true 이고(사파리는 늘 false 예요), key 가 Process 로 올 수도 있어요. keypress 는 이제는 쓰지 않아요.',
    tips: ['단축키는 key 로, 게임처럼 자리가 중요한 키는 code 로 따져요.', '한글을 적다가 누른 Enter 는 조합 중인 keydown 으로 먼저 올 수 있어요. event.isComposing 이면 넘기고, 사파리까지 막으려면 event.keyCode === 229 도 함께 봐요.', 'keydown 은 초점이 있는 요소에서 일어나요. 페이지 전체의 단축키는 document 에 걸어요.'],
    html: `<input id="memo" placeholder="여기에서 키를 눌러 보세요">
<p id="out">아직 누른 키가 없어요</p>`,
    code: `const memo = document.querySelector('#memo');
const out = document.querySelector('#out');

memo.addEventListener('keydown', (event) => {
  out.textContent = 'key: ' + event.key + ', code: ' + event.code;
  console.log('keydown', event.key, event.code, event.repeat);

  // 한글을 조합하는 중에 누른 Enter 는 넘겨요
  if (event.key === 'Enter' && !event.isComposing) {
    console.log('Enter 로 저장:', memo.value);
  }
});

memo.addEventListener('keyup', (event) => console.log('keyup', event.key));`,
    see: ['key-names', 'key-code-vs-key', 'key-modifiers', 'event-composition', 'prevent-default', 'event-input', 'focus', 'make-snake'],
    kw: '키보드 엔터키 엔터누르면 키입력 키 입력 단축키 엔터 Enter keyCode keypress 키다운 키업 isComposing 한글 조합 방향키 키 컨트롤 시프트',
    mdn: 'Web/API/Element/keydown_event',
  },
  {
    id: 'event-pointer', name: 'pointer 이벤트', ko: '마우스와 터치를 함께', cat: 'event', lv: 2, kind: 'event', tok: ['pointerdown', 'pointermove', 'pointerup', 'pointercancel', 'pointerover', 'pointerout', 'pointerenter', 'pointerleave'],
    easy: '마우스, 손가락 터치, 펜을 한 가지 이벤트로 함께 다뤄요. pointerdown, pointermove, pointerup 처럼 이름 앞에 pointer 가 붙어요.',
    pro: 'PointerEvent 는 MouseEvent 를 이어받아서 clientX 같은 자리 정보가 그대로 있어요. 여기에 pointerType(mouse, touch, pen)과 pointerId, pressure 가 더해져요. 손가락 여러 개는 pointerId 로 나눠요. 터치로 끌면 브라우저가 스크롤로 가져가며 pointercancel 이 오니, 끌 곳에는 CSS touch-action: none 을 줘요. setPointerCapture() 를 부르면 요소 밖으로 나가도 move 를 계속 받아요.',
    tips: ['터치 화면에서 끌기가 자꾸 끊기면 touch-action: none 을 줬는지 봐요.', '마우스와 터치 이벤트를 따로 걸지 않고 pointer 이벤트 하나로 다뤄요.', 'pointermove 는 아주 자주 일어나요. 무거운 일은 requestAnimationFrame 으로 모아서 해요.'],
    html: `<div id="pad">여기를 누르고 움직여 보세요</div>
<p id="out">아직 누르지 않았어요</p>`,
    css: `#pad {
  height: 110px;
  display: grid;
  place-items: center;
  border-radius: 8px;
  background: #dbe1ff;
  touch-action: none;
  user-select: none;
}`,
    code: `const pad = document.querySelector('#pad');
const out = document.querySelector('#out');

pad.addEventListener('pointerdown', (event) => {
  pad.setPointerCapture(event.pointerId);
  console.log('pointerdown', event.pointerType);
});

pad.addEventListener('pointermove', (event) => {
  if (!pad.hasPointerCapture(event.pointerId)) return;
  const x = Math.round(event.offsetX);
  const y = Math.round(event.offsetY);
  out.textContent = \`\${event.pointerType} 로 끄는 중: \${x}, \${y}\`;
});

pad.addEventListener('pointerup', (event) => {
  console.log('pointerup', event.pointerType);
});`,
    see: ['event-mouse', 'event-click', 'event-drag', 'css:touch-action', 'request-animation-frame', 'pointer-capture', 'make-paint', 'make-magnifier'],
    kw: '포인터 터치 펜 손가락 pointerdown pointermove pointerup pointerType 끌기 드래그 멀티터치 touchstart 터치 이벤트',
    mdn: 'Web/API/Pointer_events',
  },
  {
    id: 'event-mouse', name: 'mouse 이벤트', ko: '마우스 움직임과 누르기', cat: 'event', lv: 2, kind: 'event', tok: ['mousedown', 'mouseup', 'mousemove', 'mouseover', 'mouseout', 'clientX', 'clientY', 'pageX', 'pageY', 'offsetX', 'offsetY', 'screenX', 'screenY'],
    easy: '마우스를 누르면 mousedown, 떼면 mouseup, 움직이면 mousemove 가 일어나요. 요소 위로 들어오고 나갈 때는 mouseenter 와 mouseleave 가 일어나요.',
    pro: 'clientX 와 clientY 는 화면(뷰포트) 기준 자리예요. pageX 와 pageY 는 스크롤까지 더한 문서 기준, offsetX 와 offsetY 는 이벤트가 난 요소 기준이에요. event.button 은 누른 단추로, 0 은 주 단추(보통 왼쪽), 1 은 가운데, 2 는 오른쪽이에요. mouseover 와 mouseout 은 올라가는 이벤트라 자식 사이를 오갈 때도 일어나요. mouseenter 와 mouseleave 는 올라가지 않고 그 요소를 드나들 때 한 번씩만 일어나요.',
    tips: ['마우스를 올렸을 때 꾸밈만 바꿀 거라면 CSS :hover 로 충분해요.', '손가락 터치에서는 mousemove 가 거의 오지 않아요. 둘 다 다루려면 pointer 이벤트를 써요.', '자식 위를 오갈 때 자꾸 불리면 mouseover 대신 mouseenter 를 써요.'],
    html: `<div id="map">지도 위에서 마우스를 움직여 보세요</div>
<p id="out">아직 지도 밖이에요</p>`,
    css: `#map {
  height: 110px;
  display: grid;
  place-items: center;
  border-radius: 8px;
  background: #dbe1ff;
}`,
    code: `const map = document.querySelector('#map');
const out = document.querySelector('#out');

map.addEventListener('mouseenter', () => {
  console.log('mouseenter: 지도에 들어왔어요');
});
map.addEventListener('mouseleave', () => {
  console.log('mouseleave: 지도를 벗어났어요');
  out.textContent = '아직 지도 밖이에요';
});

map.addEventListener('mousemove', (event) => {
  const x = Math.round(event.offsetX);
  const y = Math.round(event.offsetY);
  out.textContent = \`지도 안 자리: \${x}, \${y}\`;
});

map.addEventListener('mousedown', (event) => {
  console.log('mousedown, 누른 단추:', event.button);
});`,
    see: ['event-pointer', 'event-click', 'css:hover', 'get-bounding-client-rect', 'event-drag', 'event-mouseenter', 'vs-mouseover-mouseenter'],
    kw: '마우스 이벤트 mousemove mousedown mouseup mouseenter mouseleave mouseover 좌표 위치 clientX 호버 오른쪽 클릭',
    mdn: 'Web/API/MouseEvent',
  },
  {
    id: 'event-focus', name: 'focus · blur', ko: '초점을 얻고 잃을 때', cat: 'event', lv: 2, kind: 'event',
    easy: '입력 칸이나 단추가 초점을 받으면 focus, 잃으면 blur 가 일어나요. 초점(포커스)은 키보드로 적거나 누를 수 있게 골라진 상태예요.',
    pro: 'focus 와 blur 는 부모로 올라가지 않아요. 폼 전체에서 한 번에 받으려면 올라가는 focusin 과 focusout 을 써요. event.relatedTarget 은 blur 에서는 새로 초점을 받는 요소, focus 에서는 초점을 잃은 요소이고, 없으면 null 이에요. 다른 탭이나 창으로 옮겨 가도 blur 가 일어나요.',
    tips: ['부모에서 한꺼번에 받으려면 focus 대신 focusin 을 써요.', 'blur 에서 바로 오류를 띄우면 칸을 지나가기만 해도 빨개져요. 무언가 적었을 때만 따져요.', '꾸밈만 바꾸려면 CSS 의 :focus 나 :focus-within 이 더 쉬워요.'],
    html: `<input id="city" placeholder="도시">
<input id="date" placeholder="날짜">
<p id="tip">칸을 골라 보세요</p>`,
    code: `const tip = document.querySelector('#tip');

for (const input of document.querySelectorAll('input')) {
  input.addEventListener('focus', () => {
    tip.textContent = input.placeholder + ' 칸을 적는 중이에요';
    console.log('focus', input.id);
  });

  input.addEventListener('blur', (event) => {
    console.log('blur', input.id, '다음 초점:', event.relatedTarget);
  });
}`,
    see: ['focus', 'event-input', 'event-bubbling', 'css:focus', 'css:focus-within', 'event-visibility', 'event-focusin'],
    kw: '포커스 블러 focusin focusout 초점 입력 칸 선택 벗어남 onfocus onblur relatedTarget',
    mdn: 'Web/API/Element/focus_event',
  },
  {
    id: 'event-scroll', name: 'scroll', ko: '스크롤한 만큼 알기', cat: 'event', lv: 2, kind: 'event',
    easy: '페이지나 상자를 스크롤할 때 일어나요. 지금 얼마나 내려왔는지는 상자의 scrollTop 이나 window.scrollY 로 알아요.',
    pro: '스크롤된 요소에서 일어나고, 요소의 scroll 은 부모로 올라가지 않아요. 페이지 전체의 스크롤은 document 에서 일어나 window 까지 올라가요. 화면을 그리는 때에 맞춰 한 장면에 한 번쯤 일어나고, 취소할 수 없어서 preventDefault() 로 스크롤을 막지 못해요. 요소가 화면에 보이는지 알려면 IntersectionObserver 가 더 가벼워요.',
    tips: ['리스너 안에서 무거운 일을 하면 스크롤이 버벅여요. 값만 읽고 일은 줄여요.', '스크롤을 막으려면 scroll 이벤트가 아니라 CSS overflow: hidden 을 써요.', '끝까지 얼마나 남았는지는 scrollHeight - scrollTop - clientHeight 로 계산해요.'],
    html: `<div id="box">
  <p>서울: 맑음, 18도</p>
  <p>부산: 흐림, 21도</p>
  <p>제주: 비, 23도</p>
  <p>강릉: 눈, -3도</p>
  <p>전주: 맑음, 15도</p>
</div>
<p id="out">상자 안을 스크롤해 보세요</p>`,
    css: `#box {
  height: 90px;
  overflow: auto;
  padding: 0 12px;
  border: 2px solid #3451c6;
  border-radius: 8px;
}
#box p {
  margin: 0;
  line-height: 40px;
}`,
    code: `const box = document.querySelector('#box');
const out = document.querySelector('#out');

box.addEventListener('scroll', () => {
  const max = box.scrollHeight - box.clientHeight;
  const percent = Math.round((box.scrollTop / max) * 100);
  out.textContent = percent + '% 내려왔어요';

  if (box.scrollTop >= max - 1) console.log('끝까지 내려왔어요');
});`,
    see: ['scroll-to', 'scroll-into-view', 'intersection-observer', 'listener-options', 'css:overflow', 'css:scroll-behavior', 'event-scrollend', 'event-animation-frame-scroll'],
    kw: '스크롤 scrollTop scrollY 무한 스크롤 내려간 만큼 진행률 스크롤위치 onscroll 스크롤할때',
    mdn: 'Web/API/Element/scroll_event',
  },
  {
    id: 'event-resize', name: 'resize', ko: '창 크기가 바뀔 때', cat: 'event', lv: 2, kind: 'event',
    easy: '브라우저 창(화면)의 크기가 바뀔 때 window 에서 일어나요. 지금 크기는 innerWidth 와 innerHeight 로 알아요.',
    pro: 'div 같은 요소에서는 일어나지 않아서, 요소의 크기가 바뀐 것은 ResizeObserver 로 알아봐요. 창을 끌어 크기를 바꾸는 동안 아주 자주 일어나니 무거운 일은 모아서 해요. 휴대폰을 돌리거나 iframe 의 크기가 바뀔 때도 그 창의 resize 가 일어나요. 화면 너비에 따라 나누기만 하면 되는 일은 matchMedia 가 더 알맞아요.',
    tips: ['div 에 resize 를 걸어도 일어나지 않아요. 요소는 ResizeObserver 로 지켜봐요.', '모양만 바꿀 거라면 JS 없이 CSS @media 로 해요.', '페이지를 열 때는 resize 가 일어나지 않아요. 처음 크기는 직접 한 번 읽어요.'],
    html: `<p>브라우저 창의 크기를 바꾸거나 단추를 눌러 보세요.</p>
<p id="size"></p>
<button id="grow">줄 더하기</button>
<div id="more"></div>`,
    code: `const size = document.querySelector('#size');

function show() {
  size.textContent = '창 크기: ' + innerWidth + ' × ' + innerHeight;
}

show();
window.addEventListener('resize', () => {
  show();
  console.log('resize', innerWidth, innerHeight);
});

// 이 사전의 실행 창은 글 높이에 맞춰 커져서, 줄을 더하면 창 크기가 바뀌어요
document.querySelector('#grow').addEventListener('click', () => {
  const more = document.querySelector('#more');
  more.insertAdjacentHTML('beforeend', '<p>내일은 비가 와요.</p>');
});`,
    see: ['resize-observer', 'match-media', 'window', 'css:at-media', 'request-animation-frame'],
    kw: '창 크기 리사이즈 화면 크기 바뀜 innerWidth innerHeight 반응형 회전 onresize',
    mdn: 'Web/API/Window/resize_event',
  },
  {
    id: 'event-load', name: 'load · DOMContentLoaded', ko: '페이지를 다 읽었을 때', cat: 'event', lv: 2, kind: 'event',
    easy: 'DOMContentLoaded 는 HTML 을 다 읽어 요소가 모두 생겼을 때, load 는 그림 같은 파일까지 모두 받았을 때 일어나요.',
    pro: 'DOMContentLoaded 는 document 에서, load 는 window 에서 들어요. defer 나 type="module" 스크립트는 DOMContentLoaded 바로 전에 돌아서 따로 기다릴 필요가 없어요. 이미 지나간 뒤에 건 리스너는 불리지 않으니 document.readyState 를 먼저 봐요. 읽는 중이면 loading, HTML 을 다 읽었으면 interactive, 모두 받았으면 complete 예요. 그림 하나하나도 다 받으면 그 img 에서 load 가 일어나요.',
    tips: ['요소만 찾으면 되는 일에 load 를 기다리면 그림을 다 받을 때까지 늦어져요. DOMContentLoaded 를 써요.', 'script 를 body 끝에 두거나 defer 를 붙이면 기다리지 않아도 요소를 찾을 수 있어요.', '리스너를 늦게 걸면 이미 지나가서 불리지 않아요. readyState 가 loading 이 아니면 바로 실행해요.'],
    html: `<img id="photo" src="mountain.svg" alt="산과 해" width="160" height="100">
<p id="out">그림을 받는 중이에요</p>`,
    code: `const out = document.querySelector('#out');
console.log('스크립트가 돌아요:', document.readyState);

document.addEventListener('DOMContentLoaded', () => {
  console.log('DOMContentLoaded:', document.readyState);
});

window.addEventListener('load', () => {
  console.log('load:', document.readyState);
  out.textContent = '그림까지 모두 받았어요';
});`,
    see: ['document', 'html:script', 'html:attr-defer', 'html:img', 'module-script', 'event-pageshow'],
    kw: '로드 페이지 로딩 완료 준비 onload readyState 다 읽은 뒤 window.onload 문서 준비 온로드 페이지가열릴때',
    mdn: 'Web/API/Window/load_event',
  },
  {
    id: 'event-drag', name: 'drag · drop', ko: '끌어다 놓기', cat: 'event', lv: 3, kind: 'event', tok: ['drag', 'drop', 'dragstart', 'dragend', 'dragenter', 'dragleave', 'dragover', 'dataTransfer', 'setData', 'getData', 'setDragImage', 'dropEffect', 'effectAllowed'],
    easy: '요소를 마우스로 끌어서 다른 곳에 놓을 때 일어나는 이벤트들이에요. 끄는 쪽에서는 dragstart, 놓는 곳에서는 dragover 와 drop 이 일어나요.',
    pro: '끌 요소에는 draggable="true" 를 붙여요. 그림과 링크는 처음부터 끌 수 있어요. 놓을 곳의 dragover 에서 preventDefault() 를 불러야 drop 이 일어나요. 옮길 값은 dragstart 에서 event.dataTransfer.setData() 로 담고 drop 에서 getData() 로 꺼내요. 컴퓨터의 파일을 끌어 놓으면 dataTransfer.files 로 들어와요.',
    tips: ['drop 이 안 일어나면 dragover 에서 preventDefault() 를 불렀는지 봐요.', 'getData() 는 drop 에서 불러요. 크롬과 사파리는 dragover 에서 빈 문자열을 줘요.', '손가락 터치에서는 잘 안 될 수 있어요. 터치까지 다루려면 pointer 이벤트로 직접 만들어요.'],
    html: `<span id="item" draggable="true">우산</span>
<div id="bag">가방 (여기에 놓아요)</div>`,
    css: `#item {
  display: inline-block;
  padding: 6px 12px;
  border-radius: 8px;
  background: #ffd65a;
  cursor: grab;
}
#bag {
  margin-top: 12px;
  padding: 16px;
  border: 2px dashed #3451c6;
  border-radius: 8px;
}`,
    code: `const item = document.querySelector('#item');
const bag = document.querySelector('#bag');

item.addEventListener('dragstart', (event) => {
  event.dataTransfer.setData('text/plain', item.textContent);
  console.log('dragstart');
});

// 여기서 preventDefault 를 불러야 이곳에 놓을 수 있어요
bag.addEventListener('dragover', (event) => event.preventDefault());

bag.addEventListener('drop', (event) => {
  event.preventDefault();
  bag.append(item);
  console.log('drop:', event.dataTransfer.getData('text/plain'));
});`,
    see: ['event-pointer', 'event-mouse', 'prevent-default', 'html:attr-draggable', 'blob-file', 'pointer-capture'],
    kw: '드래그 드롭 끌어다 놓기 끌기 dragstart dragover dataTransfer 파일 올리기 draggable 드래그앤드롭',
    mdn: 'Web/API/HTML_Drag_and_Drop_API',
  },
  {
    id: 'event-clipboard', name: 'copy · paste', ko: '복사하고 붙여 넣을 때', cat: 'event', lv: 3, kind: 'event', tok: ['copy', 'cut', 'paste', 'clipboardData'],
    easy: '사용자가 글을 복사하면 copy, 잘라 내면 cut, 붙여 넣으면 paste 가 일어나요. 붙여 넣은 글은 event.clipboardData 로 읽을 수 있어요.',
    pro: "세 이벤트 모두 부모로 올라가서, document 에 걸면 페이지 어디에서 일어나든 받아요. paste 에서는 사용자가 붙여 넣은 것이라 허락을 묻지 않고 getData('text/plain') 로 읽을 수 있어요. copy 에서 복사될 내용을 바꾸려면 setData() 로 넣고 preventDefault() 를 불러요. clipboardData 는 리스너가 도는 동안에만 쓸 수 있고, 단추를 눌러 복사하는 일은 navigator.clipboard 로 해요.",
    tips: ['어느 요소에서 일어날지 헷갈리면 document 에 걸어요. 페이지 어디서 복사해도 받아요.', '사용자가 복사한 글을 몰래 바꾸면 믿음을 잃어요. 출처를 덧붙이는 정도로만 써요.', 'clipboardData.files 로 붙여 넣은 그림 파일도 받을 수 있어요.'],
    html: `<p id="note">제주는 내일 맑음, 18도예요.</p>
<input id="memo" placeholder="여기에 붙여 넣어 보세요">
<p id="out">위 글을 골라 복사한 뒤 칸에 붙여 넣어 보세요</p>`,
    code: `const out = document.querySelector('#out');

document.addEventListener('copy', (event) => {
  const text = String(document.getSelection());
  if (!text) return;
  // 바꾼 글이 들어가려면 preventDefault 를 함께 불러야 해요
  event.clipboardData.setData('text/plain', text + ' (나의 여행 기록)');
  event.preventDefault();
  console.log('copy:', text);
});

document.querySelector('#memo').addEventListener('paste', (event) => {
  const text = event.clipboardData.getData('text/plain');
  out.textContent = '붙여 넣은 글: ' + text;
  console.log('paste:', text);
});`,
    see: ['clipboard', 'prevent-default', 'event-input', 'event-object', 'exec-command'],
    kw: '복사 붙여넣기 잘라내기 cut 클립보드 clipboardData 복붙 Ctrl+C Ctrl+V',
    mdn: 'Web/API/Element/copy_event',
  },
  {
    id: 'event-visibility', name: 'visibilitychange', ko: '탭이 가려지거나 보일 때', cat: 'event', lv: 3, since: 2021, kind: 'event',
    easy: '다른 탭으로 옮기거나 창을 내려서 페이지가 가려질 때와 다시 보일 때 일어나요. 지금 보이는지는 document.visibilityState 로 알아요.',
    pro: 'document 에서 일어나고, visibilityState 가 visible 이나 hidden 으로 바뀌어요. 탭을 옮기거나 창을 내리거나 화면이 꺼지면 hidden 이 돼요. 휴대폰에서는 가려진 페이지가 언제 닫힐지 몰라요. 그래서 저장할 것은 unload 보다 이 이벤트에서 hidden 일 때 해요. 가려진 동안 영상, 애니메이션, 주기적인 요청을 멈추면 배터리를 아껴요.',
    tips: ['창 두 개를 나란히 띄우고 다른 창을 누르는 것만으로는 hidden 이 되지 않아요. 그것은 blur 로 알아요.', '가려진 동안 멈춘 일은 visible 로 돌아올 때 다시 시작해요.'],
    html: '<p id="out">다른 탭으로 옮겼다가 돌아와 보세요</p>',
    code: `const out = document.querySelector('#out');
let leftAt = 0;

document.addEventListener('visibilitychange', () => {
  console.log('visibilitychange:', document.visibilityState);

  if (document.visibilityState === 'hidden') {
    leftAt = Date.now();
  } else {
    const sec = Math.round((Date.now() - leftAt) / 1000);
    out.textContent = sec + '초 동안 다른 곳에 있다가 왔어요';
  }
});

console.log('지금:', document.visibilityState);`,
    see: ['event-focus', 'local-storage', 'set-interval', 'request-animation-frame', 'event-pageshow', 'idle-detector'],
    kw: '페이지 가시성 탭 전환 숨김 visibilityState hidden visible 백그라운드 화면 꺼짐 Page Visibility',
    mdn: 'Web/API/Document/visibilitychange_event',
  },
  {
    id: 'custom-event', name: 'CustomEvent', ko: '내가 만든 이벤트', cat: 'event', lv: 3, kind: 'event', tok: ['CustomEvent'],
    easy: '이름을 직접 지은 이벤트를 만들어서 dispatchEvent 로 일으켜요. 화면의 여러 부분끼리 무슨 일이 생겼는지 알릴 때 써요.',
    pro: 'new CustomEvent(이름, { detail }) 로 만들고 detail 에 함께 보낼 값을 담아요. bubbles 는 기본이 false 라서 부모에서 받으려면 bubbles: true 를 줘요. dispatchEvent 는 리스너를 그 자리에서 모두 부른 뒤에 돌아와요. cancelable 인 이벤트를 리스너가 preventDefault() 하면 dispatchEvent 는 false 를 돌려줘요. 코드로 일으킨 이벤트는 isTrusted 가 false 예요.',
    tips: ["이름은 'trip:saved' 처럼 브라우저 이벤트와 겹치지 않게 지어요.", 'dispatchEvent 는 리스너를 나중으로 미루지 않고 바로 불러요. 리스너가 다 끝나야 다음 줄로 가요.', '요소가 아니어도 new EventTarget() 으로 만든 객체로 이벤트를 주고받을 수 있어요.'],
    sig: 'new CustomEvent(type, options)', params: [['type', "지은 이벤트 이름. 'trip:saved'"], ['options', '{ detail, bubbles, cancelable } 같은 설정. detail 에 보낼 값을 담아요']], ret: '새 이벤트 객체. el.dispatchEvent(event) 로 일으켜요',
    html: `<button id="save">일정 저장</button>
<p id="out">저장한 일정이 없어요</p>`,
    code: `const save = document.querySelector('#save');
const out = document.querySelector('#out');

// 문서 어디에서 일어나든 올라와서 여기서 받아요
document.addEventListener('trip:saved', (event) => {
  const { city, days } = event.detail;
  out.textContent = \`\${city} \${days}일 일정을 저장했어요\`;
  console.log('받았어요:', event.detail, event.isTrusted);
});

save.addEventListener('click', () => {
  const event = new CustomEvent('trip:saved', {
    bubbles: true,
    detail: { city: '전주', days: 2 },
  });
  save.dispatchEvent(event);
  console.log('dispatchEvent 다음 줄');
});`,
    see: ['dispatch-event', 'add-event-listener', 'event-bubbling', 'event-object', 'remove-event-listener', 'idea-pub-sub'],
    kw: '커스텀 이벤트 사용자 정의 이벤트 이벤트 만들기 detail 이벤트 보내기 발생시키기 EventTarget',
    mdn: 'Web/API/CustomEvent',
  },
] satisfies JsEntry[]

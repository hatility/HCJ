// 이벤트 3: 포인터 붙잡기, 뒤로 가기 캐시, 스크롤 끝, 대화 상자, 미디어처럼 더 깊이 들어가는 이벤트
import type { JsEntry } from '../../types'

export default [
  {
    id: 'pointer-capture', name: 'setPointerCapture()', ko: '포인터 붙잡아 두기', cat: 'event', lv: 3, kind: 'method', tok: ['setPointerCapture', 'releasePointerCapture', 'hasPointerCapture', 'gotpointercapture', 'lostpointercapture'],
    easy: '누른 포인터(마우스, 손가락, 펜)를 한 요소에 붙잡아 둬요. 누른 채 요소 밖으로 나가도 그 요소가 움직임을 계속 받아서, 빨리 끌어도 놓치지 않아요.',
    pro: '붙잡은 동안 그 포인터의 pointermove 와 pointerup 은 포인터가 어디에 있든 붙잡은 요소에서 일어나고, target 도 그 요소예요. 보통 pointerdown 에서 event.pointerId 를 넘겨 붙잡아요. 붙잡으면 gotpointercapture, 놓이면 lostpointercapture 가 일어나요. 손을 떼거나 pointercancel 이 오면 저절로 놓이고, 그 전에 놓으려면 releasePointerCapture(번호) 를 불러요. 없는 번호를 주면 NotFoundError 가 나고, 단추를 누르지 않은 마우스는 붙잡히지 않아요.',
    tips: ['끌 요소에는 CSS touch-action: none 도 줘요. 없으면 손가락으로 끌 때 스크롤이 시작되며 pointercancel 이 와서 끌기가 끊겨요.', '끄는 동안만 document 에 move 리스너를 걸던 예전 방법 대신 쓸 수 있어요. 떼면 저절로 놓여서 치울 것도 없어요.', '끌기로만 되는 일은 키보드로 할 수 없어요. 화살표 키나 단추로 옮기는 길도 함께 만들어요.'],
    sig: 'el.setPointerCapture(pointerId)', params: [['pointerId', '붙잡을 포인터의 번호. event.pointerId 로 얻어요']], ret: '없음 (undefined)',
    html: `<div id="map">
  <button id="pin">숙소</button>
</div>
<p id="out">숙소를 누른 채 지도 밖까지 끌어 보세요</p>`,
    css: `#map {
  position: relative;
  width: 220px;
  height: 120px;
  border-radius: 8px;
  background: #dbe1ff;
}
#pin {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  touch-action: none;
}`,
    code: `const map = document.querySelector('#map');
const pin = document.querySelector('#pin');
const out = document.querySelector('#out');
const clamp = (value, max) => Math.min(max, Math.max(0, value));

pin.addEventListener('pointerdown', (event) => {
  pin.setPointerCapture(event.pointerId);
  out.textContent = '지도 밖으로 나가도 놓치지 않아요';
});

pin.addEventListener('pointermove', (event) => {
  if (!pin.hasPointerCapture(event.pointerId)) return;
  const box = map.getBoundingClientRect();
  pin.style.left = \`\${clamp(event.clientX - box.left, box.width)}px\`;
  pin.style.top = \`\${clamp(event.clientY - box.top, box.height)}px\`;
});

for (const type of ['gotpointercapture', 'lostpointercapture']) {
  pin.addEventListener(type, () => console.log(type));
}`,
    see: ['event-pointer', 'event-drag', 'event-mouse', 'pointer-lock', 'get-bounding-client-rect', 'css:touch-action', 'make-paint', 'make-split-view'],
    kw: '포인터 캡처 캡쳐 끌기 드래그 놓침 끊김 손잡이 슬라이더 만들기 지도 핀 밖으로 나가도 releasePointerCapture gotpointercapture',
    mdn: 'Web/API/Element/setPointerCapture',
  },
  {
    id: 'event-pageshow', name: 'pageshow · pagehide', ko: '페이지가 보이고 숨을 때', cat: 'event', lv: 3, kind: 'event', tok: ['pageshow', 'pagehide', 'persisted', 'PageTransitionEvent', 'onpageshow', 'onpagehide'],
    easy: '페이지가 나타나면 pageshow, 떠나면 pagehide 가 window 에서 일어나요. 뒤로 가기로 돌아올 때는 load 없이 pageshow 가 일어날 때가 많아요.',
    pro: '주요 브라우저는 떠난 페이지를 통째로 얼려 두었다가, 뒤로 가기를 누르면 그대로 되살려요. 이것을 뒤로 가기 캐시(bfcache)라고 해요. 되살릴 때는 DOMContentLoaded 와 load 가 다시 일어나지 않고, 대신 persisted 가 true 인 pageshow 가 와요. 처음 열 때는 load 바로 뒤에 persisted 가 false 로 와요. pagehide 의 persisted 가 true 면 얼려 둘 수도 있다는 뜻이지, 꼭 얼려 둔다는 뜻은 아니에요.',
    tips: ['되살아난 페이지는 떠날 때의 화면 그대로예요. 날씨나 로그인 상태처럼 그사이 바뀌었을 것은 persisted 가 true 일 때 다시 받아요.', '떠날 때 할 일은 unload 대신 pagehide 나 visibilitychange 에서 해요. unload 를 걸면 페이지를 얼려 두지 않는 브라우저가 있어요.', '크롬 개발자 도구의 Application 탭에 있는 Back/forward cache 에서 시험해 보면, 얼려 두지 못한 까닭도 알려 줘요.'],
    html: `<button id="back">뒤로 가기로 돌아온 흉내 내기</button>
<p id="out"></p>`,
    code: `const out = document.querySelector('#out');

window.addEventListener('load', () => console.log('load'));

window.addEventListener('pageshow', (event) => {
  console.log('pageshow, persisted:', event.persisted);
  // 되살아난 페이지는 옛 화면 그대로라서 날씨를 다시 받아요
  if (event.persisted) out.textContent = '돌아왔어요. 날씨를 다시 받아요';
  else out.textContent = '처음 열었어요';
});

window.addEventListener('pagehide', (event) => {
  console.log('pagehide, persisted:', event.persisted);
});

// 이 실행 창은 떠났다가 돌아올 수 없어서, 돌아올 때 오는 이벤트를 만들어 보내요
document.querySelector('#back').addEventListener('click', () => {
  const init = { persisted: true };
  window.dispatchEvent(new PageTransitionEvent('pageshow', init));
});`,
    see: ['event-load', 'event-dom-content-loaded', 'event-visibility', 'event-beforeunload', 'event-popstate', 'history'],
    kw: 'bfcache 뒤로 가기 캐시 뒤로가기 앞으로 가기 캐시 되살아난 페이지 뒤로 가면 옛날 화면 새로고침 안 됨 unload 대신 페이지쇼 페이지하이드',
    mdn: 'Web/API/Window/pageshow_event',
  },
  {
    id: 'event-scrollend', name: 'scrollend', ko: '스크롤이 멈췄을 때', cat: 'event', lv: 3, kind: 'event', tok: ['scrollend', 'onscrollend'],
    easy: '스크롤이 다 멈추면 한 번 일어나요. scroll 은 움직이는 동안 쉴 새 없이 일어나서, 멈춘 뒤에 한 번만 할 일은 scrollend 에서 해요.',
    pro: '손으로 스크롤하기를 마쳤을 때와, scrollTo() 나 scrollIntoView() 로 시작한 부드러운 스크롤이 끝났을 때 일어나요. scrollTop 에 값을 넣어 바로 옮겨도 한 번 일어나고, 자리가 그대로면 일어나지 않아요. 요소의 scrollend 는 부모로 올라가지 않고, 페이지 전체의 것은 document 에서 일어나 window 까지 올라가요. 취소할 수 없어요. 크롬 114, 파이어폭스 109 부터 되고, 사파리는 2025년 12월에 나온 26.2 부터 돼요.',
    tips: ["사파리 26.1 까지는 없어요. 'onscrollend' in window 로 먼저 살피고, 없으면 scroll 이 150밀리초쯤 조용할 때 끝난 것으로 쳐요.", '부드러운 스크롤이 끝나기를 setTimeout 으로 짐작하지 않아요. 기기마다 걸리는 시간이 달라요.', 'CSS scroll-snap 과 함께 쓰면, 딱 맞춰 멈춘 자리로 지금 보는 칸을 알 수 있어요.'],
    html: `<div id="strip">
  <p>서울: 맑음, 18도</p>
  <p>부산: 흐림, 21도</p>
  <p>제주: 비, 23도</p>
</div>
<button id="next">다음 도시</button>
<p id="out">옆으로 밀거나 단추를 눌러 보세요</p>`,
    css: `#strip {
  display: flex;
  width: 240px;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  border-radius: 8px;
  background: #dbe1ff;
}
#strip p {
  flex: none;
  width: 100%;
  margin: 0;
  padding: 24px 0;
  text-align: center;
  scroll-snap-align: start;
}`,
    code: `const strip = document.querySelector('#strip');
const out = document.querySelector('#out');
const now = () => Math.round(strip.scrollLeft / strip.clientWidth);
let moves = 0;

strip.addEventListener('scroll', () => {
  moves = moves + 1;
});

if ('onscrollend' in window) {
  strip.addEventListener('scrollend', () => {
    out.textContent = \`지금 보는 곳: \${strip.children[now()].textContent}\`;
    console.log(\`scroll \${moves}번, scrollend 한 번\`);
    moves = 0;
  });
} else {
  out.textContent = '이 브라우저는 아직 scrollend 를 지원하지 않아요';
}

document.querySelector('#next').addEventListener('click', () => {
  const left = ((now() + 1) % strip.children.length) * strip.clientWidth;
  strip.scrollTo({ left, behavior: 'smooth' });
});`,
    see: ['event-scroll', 'scroll-to', 'scroll-into-view', 'debounce', 'intersection-observer', 'css:scroll-snap-type'],
    kw: '스크롤 끝 스크롤 멈춤 스크롤 종료 다 내린 뒤 캐러셀 슬라이드 넘김 끝 지금 보는 칸 스냅 스크롤엔드 onscrollend',
    since: 2025,
    mdn: 'Web/API/Element/scrollend_event',
  },
  {
    id: 'event-selectionchange', name: 'selectionchange', ko: '고른 글자가 바뀔 때', cat: 'event', lv: 3, kind: 'event', tok: ['selectionchange', 'selectstart', 'onselectionchange'],
    easy: '글을 끌어 고르거나 커서를 옮길 때마다 일어나요. 몇 글자를 골랐는지 보여 주거나, 고른 글 위에 작은 메뉴를 띄울 때 써요.',
    pro: '페이지의 글을 고르면 document 에서 일어나요. input 과 textarea 안에서 고르면 2024년부터는 그 칸에서 일어나 document 까지 올라와요. 그래서 document 에서 들을 때는 event.target 으로 둘을 나눠요. 칸 안의 글은 그 칸의 selectionStart 와 selectionEnd 로 읽어요. 코드로 골라도 일어나고, 바꾼 그 줄이 아니라 조금 뒤에 와요. 취소할 수 없어서 고르기를 막지는 못해요. 고르기 시작할 때 일어나는 selectstart 는 막을 수 있어요.',
    tips: ['끌어서 고르는 동안 쉴 새 없이 일어나요. 무거운 일은 디바운스로 모아서 한 번만 해요.', '글을 고르지 못하게 하려면 CSS user-select: none 을 쓰거나, selectstart 에서 preventDefault() 를 불러요.'],
    html: `<p id="note">제주는 내일 비가 오고, 모레는 맑아요.</p>
<label for="memo">준비물</label>
<textarea id="memo" rows="2" cols="30">우산, 충전기, 물병</textarea>
<p id="out">위 글이나 칸 안의 글을 끌어서 골라 보세요</p>`,
    code: `const memo = document.querySelector('#memo');
const out = document.querySelector('#out');

document.addEventListener('selectionchange', (event) => {
  // 칸 안에서 고른 것은 그 칸에서 일어나 여기까지 올라와요
  if (event.target === memo) {
    const picked = memo.value.slice(memo.selectionStart, memo.selectionEnd);
    out.textContent = \`칸에서 고른 글: \${picked || '없음 (커서만 있어요)'}\`;
    return;
  }

  const text = document.getSelection().toString();
  out.textContent = \`페이지에서 고른 글: \${text || '없음'}\`;
  console.log('selectionchange, 고른 글자 수:', text.length);
});`,
    see: ['get-selection', 'input-selection', 'highlight-api', 'debounce', 'event-clipboard', 'css:user-select'],
    kw: '글자 선택 이벤트 텍스트 선택 드래그 선택 블록 지정 커서 이동 캐럿 위치 감지 선택 메뉴 고른 글 하이라이트 셀렉션체인지',
    mdn: 'Web/API/Document/selectionchange_event',
  },
  {
    id: 'event-focusin', name: 'focusin · focusout', ko: '묶음 안팎의 초점', cat: 'event', lv: 3, kind: 'event', tok: ['focusin', 'focusout', 'relatedTarget'],
    easy: 'focus 와 blur 처럼 초점을 얻고 잃을 때 일어나지만, 부모로 올라와요. 폼이나 메뉴에 리스너 하나만 걸어도 안쪽 칸들의 초점을 모두 알 수 있어요.',
    pro: '다음 칸으로 옮기면 blur, focusout, focus, focusin 차례로 일어나요. relatedTarget 은 focusout 에서는 새로 초점을 받을 요소, focusin 에서는 초점을 잃은 요소예요. 초점을 받을 수 없는 곳을 누르거나 다른 창으로 가면 null 이에요. 그래서 focusout 에서 relatedTarget 이 묶음 안에 있으면 칸만 옮긴 것이고, 아니면 묶음을 벗어난 것으로 봐요.',
    tips: ['맥의 사파리에서는 단추를 눌러도 단추가 초점을 받지 않아요. 묶음 안의 단추를 눌러도 relatedTarget 이 null 이라 벗어난 것으로 보여요.', 'focusout 이 한 번 왔다고 묶음을 벗어난 것은 아니에요. 칸과 칸 사이를 옮길 때도 일어나요.', '칸이 든 묶음의 꾸밈만 바꿀 거라면 JS 없이 CSS :focus-within 으로 돼요.'],
    html: `<form id="trip">
  <label>도시 <input id="city"></label>
  <label>며칠 <input id="days" type="number"></label>
</form>
<p><label>폼 밖의 칸 <input id="memo"></label></p>
<p id="out">도시 칸을 고르고 Tab 키로 옮겨 보세요</p>`,
    code: `const trip = document.querySelector('#trip');
const out = document.querySelector('#out');

trip.addEventListener('focusin', (event) => {
  const label = event.target.labels[0].textContent.trim();
  out.textContent = \`적는 중: \${label}\`;
  console.log('focusin', event.target.id);
});

trip.addEventListener('focusout', (event) => {
  const next = event.relatedTarget;
  console.log('focusout', event.target.id, '다음:', next);
  // 다음 초점이 폼 안이면 칸만 옮긴 것이에요
  if (trip.contains(next)) return;
  out.textContent = '폼을 벗어났어요. 적은 것을 저장해요';
});`,
    see: ['event-focus', 'active-element', 'contains', 'event-delegation', 'event-bubbling', 'css:focus-within'],
    kw: '포커스인 포커스아웃 포커스 벗어남 폼 벗어남 메뉴 밖으로 나가면 닫기 칸 옮기기 탭 키 자동 저장 포커스 버블링 onfocusin onfocusout',
    mdn: 'Web/API/Element/focusin_event',
  },
  {
    id: 'event-mouseenter', name: 'mouseenter · mouseleave', ko: '마우스가 드나들 때', cat: 'event', lv: 2, kind: 'event', tok: ['mouseenter', 'mouseleave', 'mouseover', 'mouseout'],
    easy: '마우스가 요소 위로 들어오면 mouseenter, 벗어나면 mouseleave 가 한 번씩만 일어나요. 그 안의 글자나 그림 사이를 오가는 것은 나간 것으로 치지 않아요.',
    pro: '요소와 그 안쪽 전체를 한 덩어리로 보고, 부모로 올라가지 않아요. 이름이 비슷한 mouseover 와 mouseout 은 올라가는 이벤트라서, 마우스가 안쪽 요소 사이를 지날 때마다 부모에서도 일어나요. relatedTarget 은 들어올 때는 떠나온 요소, 나갈 때는 새로 들어간 요소예요. 자식들의 mouseenter 를 부모 하나에서 모아 들으려면 { capture: true } 로 걸어요. 손가락과 펜까지 다루려면 pointerenter 와 pointerleave 를 써요.',
    tips: ['mouseover 로 메뉴를 여닫으면 안쪽 요소로 옮길 때마다 깜빡여요. mouseenter 와 mouseleave 로 바꿔요.', '터치 화면에는 마우스를 올려 두는 동작이 없어요. 올려야만 보이는 내용은 누르거나 초점을 받아도 보이게 해요.'],
    html: `<ul id="list">
  <li>서울 <b>맑음</b>, 18도</li>
  <li>부산 <b>흐림</b>, 21도</li>
  <li>제주 <b>비</b>, 23도</li>
</ul>
<p id="out">목록 위에서 마우스를 이리저리 움직여 보세요</p>`,
    css: `#list {
  margin: 0;
  padding: 12px 12px 12px 32px;
  border-radius: 8px;
  background: #dbe1ff;
}
#list b { background: #ffd65a; }`,
    code: `const list = document.querySelector('#list');
const out = document.querySelector('#out');
const count = { mouseenter: 0, mouseover: 0 };

for (const type of ['mouseenter', 'mouseover']) {
  list.addEventListener(type, (event) => {
    count[type] = count[type] + 1;
    const { mouseenter, mouseover } = count;
    out.textContent = \`mouseenter \${mouseenter}번, mouseover \${mouseover}번\`;
    console.log(type, '일어난 곳:', event.target);
  });
}

list.addEventListener('mouseleave', () => {
  console.log('mouseleave: 목록을 벗어났어요');
});`,
    see: ['event-mouse', 'event-pointer', 'event-bubbling', 'listener-options', 'css:hover', 'css:mq-hover'],
    kw: '마우스 올리기 마우스오버 호버 이벤트 hover mouseover 차이 깜빡임 툴팁 메뉴 열기 드나들기 onmouseenter onmouseleave pointerenter 마우스엔터',
    mdn: 'Web/API/Element/mouseenter_event',
  },
  {
    id: 'event-animation', name: 'animationstart · animationcancel', ko: '움직임 시작과 취소', cat: 'event', lv: 3, kind: 'event', tok: ['animationstart', 'animationcancel', 'AnimationEvent', 'pseudoElement', 'onanimationcancel'],
    easy: 'CSS animation 이 움직이기 시작하면 animationstart 가 일어나요. 끝까지 가지 못하고 중간에 그치면 animationend 대신 animationcancel 이 일어나요.',
    pro: "animationstart 는 animation-delay 가 지나 정말 움직이기 시작할 때 와요. 지연이 음수면 바로 오고, elapsedTime 에 이미 지난 시간이 들어 있어요. animationcancel 은 끝나기 전에 class 를 빼거나, display: none 이 되거나, 요소가 지워질 때 와요. 지연을 기다리다가 그치면 animationstart 없이 이것만 와요. ::before 같은 가상 요소의 이벤트는 그것이 붙은 요소에서 일어나고, event.pseudoElement 가 '::before' 예요. 둘 다 부모로 올라가요.",
    tips: ['infinite 로 끝없이 도는 움직임에는 animationend 가 오지 않아요. 멈춘 때를 알려면 animationcancel 을 들어요.', 'animationcancel 은 addEventListener 로 걸어요. 이벤트는 2020년부터 어디서나 되지만, onanimationcancel 속성은 크롬에 2026년에야 들어왔어요.', '움직임을 줄이는 설정에 맞춰 animation 을 끄면 이 이벤트들도 오지 않아요. 꼭 할 일을 여기에만 맡기지 않아요.'],
    html: `<button id="btn">날씨 받기</button>
<div id="spin"></div>
<p id="out">날씨 받기를 누르고, 도는 동안 한 번 더 눌러 보세요</p>`,
    css: `#spin {
  width: 24px;
  height: 24px;
  margin: 12px 4px;
  border: 4px solid #dbe1ff;
  border-top-color: #3451c6;
  border-radius: 50%;
}
#spin.on { animation: spin 1s linear 0.3s infinite; }
@keyframes spin {
  to { transform: rotate(360deg); }
}`,
    code: `const btn = document.querySelector('#btn');
const spin = document.querySelector('#spin');
const out = document.querySelector('#out');

btn.addEventListener('click', () => {
  const on = spin.classList.toggle('on');
  btn.textContent = on ? '그만 받기' : '날씨 받기';
  if (on) out.textContent = '0.3초 뒤에 돌기 시작해요';
});

spin.addEventListener('animationstart', (event) => {
  out.textContent = '날씨를 받는 중이에요';
  console.log('animationstart', event.animationName);
});

// 끝없이 도는 움직임은 animationend 가 없어서, 멈춘 때를 여기서 알아요
spin.addEventListener('animationcancel', (event) => {
  out.textContent = '그만 받았어요';
  console.log('animationcancel', event.animationName);
});`,
    see: ['event-animationend', 'event-transitionrun', 'css:animation', 'css:animation-delay', 'element-animate', 'css:mq-prefers-reduced-motion'],
    kw: '애니메이션 시작 애니메이션 취소 키프레임 시작 움직임 멈춤 중간에 끊김 로딩 표시 스피너 빙글빙글 시작할 때 그만둘 때 가상 요소 움직임 onanimationstart',
    mdn: 'Web/API/Element/animationstart_event',
  },
  {
    id: 'event-transitionrun', name: 'transitionrun · transitioncancel', ko: '천천히 바뀌기 시작과 취소', cat: 'event', lv: 3, kind: 'event', tok: ['transitionrun', 'transitionstart', 'transitioncancel', 'TransitionEvent', 'ontransitionrun', 'ontransitionstart', 'ontransitioncancel'],
    easy: 'CSS transition 으로 천천히 바뀌기가 시작될 때 transitionrun 이 일어나요. 다 바뀌기 전에 그치면 transitionend 대신 transitioncancel 이 일어나요.',
    pro: 'transitionrun 은 값이 바뀌어 움직임이 생길 때 와요. transitionstart 는 transition-delay 가 지나 정말 움직이기 시작할 때 와요. 지연이 없으면 둘이 잇따라 와요. 지연 중에 값을 되돌리면 transitionstart 없이 transitioncancel 로 끝나요. 움직이는 중에 되돌리면 transitioncancel 이 오고, 되돌아가는 움직임이 transitionrun 부터 새로 시작해요. display: none 이 되어도 취소돼요. 속성마다 따로 일어나고, padding 같은 단축 속성은 세부 속성마다 와요.',
    tips: ['transitionend 만 기다리는 코드는 중간에 그치면 그대로 멈춰 있어요. 마무리할 일은 transitioncancel 에서도 해요.', 'el.getAnimations() 로 얻은 움직임의 finished 프로미스로도 기다릴 수 있어요. 중간에 그치면 AbortError 로 거부돼요.'],
    html: `<button id="btn">넓혔다 좁히기</button>
<p>한 번 누르고, 움직이는 중에 또 눌러 보세요</p>
<div id="card">제주: 비</div>
<ol id="log"></ol>`,
    css: `#card {
  width: 100px;
  padding: 12px;
  border-radius: 8px;
  background: #dbe1ff;
  transition: width 1s 0.5s;
}
#card.wide { width: 240px; }
#log { min-height: 80px; }`,
    code: `const card = document.querySelector('#card');
const log = document.querySelector('#log');
const notes = {
  transitionrun: '바뀌기로 했어요. 0.5초 기다려요',
  transitionstart: '이제 움직이기 시작해요',
  transitionend: '끝까지 다 바뀌었어요',
  transitioncancel: '다 바뀌기 전에 그쳤어요',
};

document.querySelector('#btn').addEventListener('click', () => {
  log.replaceChildren();
  card.classList.toggle('wide');
});

for (const [type, note] of Object.entries(notes)) {
  card.addEventListener(type, (event) => {
    const li = document.createElement('li');
    li.textContent = \`\${type}: \${note}\`;
    log.append(li);
    console.log(type, event.propertyName);
  });
}`,
    see: ['event-transitionend', 'event-animation', 'css:transition', 'css:transition-delay', 'css:transition-behavior', 'class-list'],
    kw: '트랜지션 시작 트랜지션 취소 전환 시작 전환 취소 되돌림 중간에 끊김 움직이는 중 다시 누르기 단추 연타 transitionend 가 안 와요',
    since: 2020,
    mdn: 'Web/API/Element/transitionrun_event',
  },
  {
    id: 'event-beforetoggle', name: 'beforetoggle', ko: '열리고 닫히기 바로 전', cat: 'event', lv: 3, kind: 'event', tok: ['beforetoggle', 'ToggleEvent', 'oldState', 'newState', 'onbeforetoggle'],
    easy: '팝오버나 대화 상자가 열리거나 닫히기 바로 전에 일어나요. 보이기 전에 내용을 채우거나, 아직 열면 안 될 때 열리지 않게 막아요.',
    pro: "단추를 누르거나 showPopover() 를 부르면 화면에 나타나기 전에 곧바로 일어나요. newState 가 'open' 이면 열리려는 것, 'closed' 면 닫히려는 것이에요. 열리려는 것은 preventDefault() 로 막을 수 있지만 닫히는 것은 막지 못해요. 이어서 오는 toggle 은 이미 바뀐 뒤에 오고, 짧은 사이에 여러 번 바뀌면 한 번으로 합쳐져요. 부모로 올라가지 않아요. dialog 의 beforetoggle 은 2025년부터(크롬 132, 사파리 26, 파이어폭스 133) 돼요.",
    tips: ['details 에는 beforetoggle 이 없어요. 펼쳐지지 않게 하려면 summary 의 click 에서 preventDefault() 를 불러요.', "바깥을 눌러도 닫히지 않게 하는 일은 여기서 못 해요. popover=\"manual\" 로 적어요.", 'event.source 로 누른 단추를 알 수 있어요. 2026년에 나온 사파리 26.5 부터 세 브라우저에서 다 되고, 코드로 열면 null 이에요.'],
    html: `<label>
  도시
  <select id="city">
    <option value="">고르세요</option>
    <option>서울</option>
    <option>제주</option>
  </select>
</label>
<button popovertarget="weather">날씨 보기</button>
<div id="weather" popover></div>
<p id="out">도시를 고르지 않고 먼저 눌러 보세요</p>`,
    css: 'body { min-height: 150px; }',
    code: `const city = document.querySelector('#city');
const weather = document.querySelector('#weather');
const out = document.querySelector('#out');
const today = { 서울: '맑음, 18도', 제주: '비, 23도' };

weather.addEventListener('beforetoggle', (event) => {
  const { oldState, newState } = event;
  console.log('beforetoggle:', { oldState, newState });
  if (newState !== 'open') return;

  if (!city.value) {
    event.preventDefault();
    out.textContent = '도시를 먼저 골라 주세요';
    return;
  }
  // 보이기 전에 채워야 빈 상자가 잠깐이라도 보이지 않아요
  weather.textContent = \`\${city.value}: \${today[city.value]}\`;
  out.textContent = '';
});

weather.addEventListener('toggle', (event) => {
  console.log('toggle:', event.newState);
});`,
    see: ['event-toggle', 'popover-api', 'dialog-show-modal', 'event-dialog-close', 'html:attr-popover', 'html:attr-popovertarget'],
    kw: '팝오버 열리기 전 열기 막기 열리지 않게 닫히기 전 미리 채우기 팝업 열기 직전 비포토글 ToggleEvent source 대화 상자 열기 전',
    since: 2024,
    mdn: 'Web/API/HTMLElement/beforetoggle_event',
  },
  {
    id: 'event-dialog-close', name: 'cancel · close', ko: '대화 상자가 닫힐 때', cat: 'event', lv: 3, kind: 'event', tok: ['requestClose', 'returnValue', 'oncancel', 'onclose'],
    easy: 'dialog 로 만든 대화 상자에서 일어나요. Esc 키처럼 그만두겠다는 뜻이면 닫히기 전에 cancel 이, 어떻게 닫았든 닫히고 나면 close 가 와요.',
    pro: 'showModal() 로 연 대화 상자에서 Esc 를 누르면 cancel 이 먼저 와요. preventDefault() 를 부르면 닫히지 않고, 막지 않으면 닫힌 뒤에 close 가 와요. requestClose() 도 cancel 부터 거쳐요. close() 나 method="dialog" 폼으로 닫으면 cancel 없이 close 만 와요. close 는 이미 닫힌 뒤라 막을 수 없고, returnValue 로 어떻게 닫았는지 읽어요. 둘 다 부모로 올라가지 않아요.',
    tips: ['cancel 을 늘 막을 수 있는 것은 아니에요. 사용자가 갇히지 않게 브라우저가 막을 수 없는 cancel 을 보내기도 해서, 잃으면 안 되는 글은 따로 저장해 둬요.', 'requestClose() 는 2025년부터 크롬, 사파리, 파이어폭스에서 다 돼요. 닫기 단추도 Esc 와 같은 길을 거치게 할 때 써요.', 'show() 로 연 대화 상자는 따로 정하지 않으면 Esc 로 닫히지 않고, cancel 도 오지 않아요.'],
    html: `<button id="open">여행 메모 쓰기</button>
<dialog id="memo" aria-label="여행 메모">
  <form method="dialog">
    <label>
      글을 쓰고 Esc 키나 닫기를 눌러 보세요
      <textarea id="text"></textarea>
    </label>
    <p id="why"></p>
    <button value="저장했어요">저장</button>
    <button type="button" id="close">닫기</button>
  </form>
</dialog>
<p id="out"></p>`,
    css: `body { min-height: 220px; }
#why { color: #b3400a; }`,
    code: `const memo = document.querySelector('#memo');
const text = document.querySelector('#text');
const why = document.querySelector('#why');

document.querySelector('#open').addEventListener('click', () => {
  // 지난번 결과와 글이 남아 있을 수 있어서 비우고 열어요
  memo.returnValue = '';
  text.value = '';
  why.textContent = '';
  memo.showModal();
});

document.querySelector('#close').addEventListener('click', () => {
  memo.requestClose();
});

memo.addEventListener('cancel', (event) => {
  console.log('cancel, 막을 수 있나요:', event.cancelable);
  if (!text.value) return;
  event.preventDefault();
  why.textContent = '쓰던 글이 있어요. 저장하거나 글을 지워 주세요';
});

memo.addEventListener('close', () => {
  const result = memo.returnValue || '저장하지 않고 닫았어요';
  console.log('close:', result);
  document.querySelector('#out').textContent = result;
});`,
    see: ['dialog-show-modal', 'event-beforetoggle', 'event-keydown', 'prevent-default', 'html:dialog', 'html:attr-closedby', 'close-watcher'],
    kw: '모달 닫힐 때 다이얼로그 닫기 이벤트 esc 막기 이스케이프 키 닫기 막기 취소 저장 안 한 글 경고 returnValue 결과 받기 팝업 닫힘 감지',
    since: 2022,
    mdn: 'Web/API/HTMLDialogElement/cancel_event',
  },
  {
    id: 'event-reset', name: 'reset', ko: '폼을 처음으로 되돌릴 때', cat: 'event', lv: 3, kind: 'event', tok: ['reset', 'onreset', 'defaultValue', 'defaultChecked'],
    easy: '폼을 처음 값으로 되돌릴 때 일어나요. 되돌리기 단추(type="reset")를 누르거나 form.reset() 을 부르면 와요. 따로 보여 주던 합계나 미리보기를 이때 함께 고쳐요.',
    pro: '되돌리기 바로 전에 와서, 리스너 안에서 읽은 값은 아직 옛 값이에요. 되돌린 값은 setTimeout 으로 조금 뒤에 읽어요. 빈칸으로 만드는 것이 아니라 HTML 에 적은 처음 값으로 돌아가요. value, checked, selected 속성과 textarea 안의 글이 처음 값이에요. JS 에서는 defaultValue 와 defaultChecked 로 읽고 바꿔요. 되돌려도 칸에 input 이나 change 는 일어나지 않아요. preventDefault() 로 막을 수 있고, 부모로 올라가요.',
    tips: ['되돌리기 단추를 보내기 단추 옆에 두면 잘못 눌러 적은 것을 모두 잃기 쉬워요. 꼭 필요할 때만 넣어요.', '서버에서 받은 값을 JS 로 채웠다면 defaultValue 에도 넣어 둬요. 그래야 되돌릴 때 빈칸이 아니라 그 값으로 돌아가요.'],
    html: `<form id="trip">
  <label>
    도시
    <input name="city" value="제주">
  </label>
  <label>
    <input type="checkbox" name="umbrella" checked>
    우산
  </label>
  <button type="reset">되돌리기</button>
</form>
<p>도시와 우산을 바꾼 뒤 되돌리기를 눌러 보세요</p>
<p id="out"></p>`,
    code: `const trip = document.querySelector('#trip');
const out = document.querySelector('#out');
const { city, umbrella } = trip.elements;

const show = () => {
  const item = umbrella.checked ? '우산 챙김' : '우산 없음';
  out.textContent = \`\${city.value} 여행, \${item}\`;
};

trip.addEventListener('input', show);

trip.addEventListener('reset', () => {
  console.log('reset 안에서 읽은 값:', city.value);
  // 칸은 이 리스너가 끝난 뒤에 되돌아가서, 조금 뒤에 다시 읽어요
  setTimeout(() => {
    console.log('조금 뒤에 읽은 값:', city.value);
    show();
  }, 0);
});

show();`,
    see: ['event-submit', 'event-input', 'form-elements', 'set-timeout', 'html:input-reset', 'html:attr-type', 'form-reset'],
    kw: '폼 초기화 리셋 입력 지우기 처음 값 되돌리기 초깃값으로 폼 비우기 리셋 버튼 form.reset 다시 쓰기 기본값 defaultSelected',
    mdn: 'Web/API/HTMLFormElement/reset_event',
  },
  {
    id: 'event-formdata', name: 'formdata', ko: '폼 값을 모을 때', cat: 'event', lv: 3, kind: 'event', tok: ['formdata', 'FormDataEvent', 'onformdata'],
    easy: '폼에 적은 값을 한데 모을 때 일어나요. 보내기 바로 전에 값을 다듬거나, 화면에 칸이 없는 값을 더해 함께 보낼 수 있어요.',
    pro: '폼이 정말 보내질 때와, 코드에서 new FormData(form) 을 부를 때 일어나요. submit 을 preventDefault() 로 막으면 보내지 않으니 오지 않아요. event.formData 가 모은 값이고, 여기서 set() 이나 append() 로 고치면 보내는 값도 바뀌어요. form.submit() 은 submit 이벤트 없이 보내지만 formdata 는 일어나요. 부모로 올라가고, 여기서 보내기를 막지는 못해요. 리스너 안에서 같은 폼으로 new FormData(form) 을 또 만들면 InvalidStateError 가 나요.',
    tips: ['보내도 되는지 살피는 일은 submit 에서, 보낼 값을 다듬는 일은 formdata 에서 해요.', '값을 더하려고 숨은 칸(type="hidden")을 만들 필요가 없어요. contenteditable 로 만든 글쓰기 상자의 내용을 보낼 때 편해요.', 'new FormData() 처럼 폼을 넘기지 않고 만들면 일어나지 않아요.'],
    html: `<form id="trip">
  <label>
    도시
    <input name="city" value="제주">
  </label>
  <label>
    며칠
    <input name="days" type="number" value="3">
  </label>
  <button>보내기</button>
</form>
<p>도시 앞뒤에 빈칸을 넣고 보내 보세요</p>
<p id="out"></p>`,
    code: `const trip = document.querySelector('#trip');
const out = document.querySelector('#out');

trip.addEventListener('formdata', (event) => {
  console.log('formdata');
  const data = event.formData;
  data.set('city', data.get('city').trim());
  // 화면에 칸이 없는 경비도 함께 보내요
  data.append('budget', data.get('days') * 40000);
});

trip.addEventListener('submit', (event) => {
  console.log('submit');
  // 정말 보내면 페이지가 바뀌어서, 보낼 값만 모아 보여 줘요
  event.preventDefault();
  const data = new FormData(trip);
  const pairs = [...data].map(([name, value]) => \`\${name}=\${value}\`);
  out.textContent = pairs.join(', ');
});`,
    see: ['form-data', 'event-submit', 'form-request-submit', 'element-internals', 'html:form', 'fetch-options'],
    kw: '폼데이터 이벤트 보내기 직전 값 추가 값 다듬기 숨은 값 더하기 빈칸 지우기 trim 폼 전송 가로채기 form.submit 에디터 내용 보내기',
    since: 2021,
    mdn: 'Web/API/HTMLFormElement/formdata_event',
  },
  {
    id: 'event-media', name: 'play · pause · ended', ko: '소리와 영상 재생 알림', cat: 'event', lv: 2, kind: 'event', tok: ['timeupdate', 'loadedmetadata', 'canplay', 'volumechange', 'ratechange', 'seeked', 'onplay', 'onplaying', 'onpause', 'onended', 'onwaiting', 'ontimeupdate', 'onloadedmetadata'],
    easy: 'audio 와 video 를 틀면 play, 멈추면 pause, 끝까지 가면 ended 가 일어나요. 재생 단추의 글자를 바꾸거나 다음 영상으로 넘길 때 써요.',
    pro: 'play 는 멈춤이 풀릴 때 오고, 정말 소리나 그림이 나오기 시작하면 playing 이 와요. 데이터가 모자라 끊기면 waiting, 다시 이어지면 playing 이 와요. 끝까지 틀면 pause 가 먼저, 그다음 ended 가 와요. loop 로 되풀이하는 동안에는 ended 가 오지 않아요. 지금 위치는 timeupdate 로 알 수 있고, 1초에 네 번쯤 와요. 길이와 크기는 loadedmetadata 뒤에 읽어요. 미디어 이벤트는 부모로 올라가지 않아요.',
    tips: ['단추 글자는 누를 때가 아니라 play 와 pause 에서 바꿔요. 브라우저의 재생 막대나 키보드로 멈춰도 늘 맞아요.', '여러 미디어를 부모 하나에서 들으려면 { capture: true } 로 걸어요. 올라오지는 않아도 내려가는 길에서 잡을 수 있어요.', 'timeupdate 로 움직이는 막대는 뚝뚝 끊겨 보여요. 부드럽게 하려면 requestAnimationFrame 마다 currentTime 을 읽어요.'],
    html: `<audio id="sound" src="beep.wav" controls loop></audio>
<p>
  <button id="btn">틀기</button>
  <label>
    <input type="checkbox" id="loop" checked>
    되풀이
  </label>
</p>
<p>소리를 튼 채로 되풀이를 꺼 보세요</p>`,
    code: `const sound = document.querySelector('#sound');
const btn = document.querySelector('#btn');
const loop = document.querySelector('#loop');

btn.addEventListener('click', () => {
  if (sound.paused) {
    sound.play().catch((e) => console.log('틀지 못했어요:', e.name));
  } else {
    sound.pause();
  }
});

// 위쪽 재생 막대로 틀고 멈춰도 글자가 맞게, 클릭이 아니라 여기서 바꿔요
for (const type of ['play', 'pause', 'ended']) {
  sound.addEventListener(type, () => {
    btn.textContent = sound.paused ? '틀기' : '멈추기';
    console.log(type);
  });
}

loop.addEventListener('change', () => {
  sound.loop = loop.checked;
});`,
    see: ['media-element', 'audio-play', 'media-session', 'listener-options', 'html:audio', 'html:video'],
    kw: '재생 이벤트 오디오 비디오 동영상 음악 끝나면 다음 곡 자동으로 넘기기 재생 끝 감지 일시정지 감지 버퍼링 불러오는 중 진행 막대 재생 시간 onended',
    mdn: 'Web/API/HTMLMediaElement/play_event',
  },
  {
    id: 'event-slotchange', name: 'slotchange', ko: '끼운 내용이 바뀔 때', cat: 'event', lv: 3, kind: 'event', tok: ['slotchange', 'onslotchange', 'assignedElements', 'assignedNodes'],
    easy: '웹 컴포넌트의 slot 에 끼운 요소가 더해지거나 빠지면 일어나요. 몇 개가 끼워졌는지 세거나, 개수에 맞춰 모양을 바꿀 때 써요.',
    pro: '처음 끼워질 때도 한 번 일어나요. 바꾼 그 줄이 아니라 지금 코드가 끝난 뒤에 오고, 그사이 여러 번 바꿔도 slot 마다 한 번이에요. 요소의 slot 속성을 바꿔 자리를 옮기면 두 slot 에서 모두 일어나요. 끼운 요소 안의 글자만 바뀌면 일어나지 않아요. assignedElements() 는 지금 끼워진 요소만, assignedNodes() 는 줄바꿈 같은 글자까지 모아 줘요. 섀도 트리 안에서는 위로 올라가지만 밖으로는 나가지 않아요.',
    tips: ['컴포넌트 밖에서는 들을 수 없어요. slot 이나 shadowRoot 에 리스너를 걸어요.', '끼운 요소의 글자나 속성이 바뀌는 것까지 알아야 하면 MutationObserver 로 지켜봐요.', '이름 없는 slot 은 줄바꿈 글자만 남아도 끼운 것으로 쳐요. 요소를 다 빼도 slot 안에 적어 둔 기본 내용이 안 보이면 이 때문이에요.'],
    html: `<div id="bag">
  <span>우산</span>
  <span>충전기</span>
</div>
<button id="add">물병 더하기</button>
<button id="take">하나 빼기</button>`,
    css: '#bag span { margin-right: 8px; }',
    code: `const bag = document.querySelector('#bag');
const root = bag.attachShadow({ mode: 'open' });
root.innerHTML = '<p>준비물 <b>0</b>개</p><slot></slot>';
const slot = root.querySelector('slot');

slot.addEventListener('slotchange', () => {
  const items = slot.assignedElements();
  root.querySelector('b').textContent = items.length;
  console.log('slotchange:', items.map((item) => item.textContent));
});

document.querySelector('#add').addEventListener('click', () => {
  const item = document.createElement('span');
  item.textContent = '물병';
  bag.append(item);
});

document.querySelector('#take').addEventListener('click', () => {
  bag.lastElementChild?.remove();
});`,
    see: ['shadow-dom', 'custom-elements', 'mutation-observer', 'html:slot', 'html:attr-slot', 'css:slotted'],
    kw: '슬롯 바뀜 슬롯체인지 웹 컴포넌트 자식 추가 감지 자식 개수 세기 끼워 넣은 요소 섀도 돔 빈 슬롯 기본 내용 connectedCallback 자식이 없어요',
    mdn: 'Web/API/HTMLSlotElement/slotchange_event',
  },
  {
    id: 'event-is-trusted', name: 'event.isTrusted', ko: '진짜 이벤트인지 보기', cat: 'event', lv: 3, kind: 'prop', tok: ['isTrusted'],
    easy: '브라우저가 알린 이벤트면 true, 코드가 dispatchEvent() 나 click() 으로 만든 이벤트면 false 예요. 읽기만 할 수 있어요.',
    pro: 'true 라고 꼭 사람이 한 일은 아니에요. focus() 로 옮긴 초점, scrollTop 을 바꿔서 난 scroll, form.reset() 의 reset 처럼 코드가 시킨 일을 브라우저가 알릴 때도 true 예요. el.click() 만은 따로 false 로 정해져 있어요. 그런데 el.click() 으로 체크 상자를 바꿨다면, 뒤따르는 input 과 change 는 true 예요. 생성자에 넘기거나 값을 넣어서 바꿀 수 없어요.',
    tips: ['자동화 도구로 누른 것도 true 라서 봇이나 매크로를 막는 데는 쓸 수 없어요. 그런 검사는 서버에서 해요.', '전체 화면처럼 사용자가 눌러야만 되는 기능은 코드로 만든 click 만으로는 켜지지 않아요.', '테스트 코드가 만든 이벤트도 false 예요. isTrusted 를 따지는 코드는 테스트하기가 어려워져요.'],
    html: `<button id="real">우산 챙기기</button>
<button id="fake">코드로 누르기</button>
<p id="out">두 단추를 차례로 눌러 보세요</p>`,
    code: `const real = document.querySelector('#real');
const out = document.querySelector('#out');

real.addEventListener('click', (event) => {
  console.log('click, isTrusted:', event.isTrusted);
  const who = event.isTrusted ? '브라우저가 알린' : '코드가 만든';
  out.textContent = \`\${who} 누름이에요\`;
});

real.addEventListener('focus', (event) => {
  console.log('focus, isTrusted:', event.isTrusted);
});

document.querySelector('#fake').addEventListener('click', () => {
  real.click();
  real.dispatchEvent(new MouseEvent('click'));
  // 코드가 시켜도 초점을 옮기고 알리는 것은 브라우저예요
  real.focus();
});`,
    see: ['dispatch-event', 'event-object', 'event-click', 'custom-event', 'focus', 'fullscreen'],
    kw: '진짜 클릭 가짜 클릭 사람이 눌렀는지 코드로 누른 클릭 구별 자동 클릭 매크로 봇 막기 합성 이벤트 믿을 수 있는 이벤트 이즈트러스티드 userActivation',
    mdn: 'Web/API/Event/isTrusted',
  },
  {
    id: 'event-composed-path', name: 'event.composedPath()', ko: '이벤트가 지나는 길', cat: 'event', lv: 3, kind: 'method', tok: ['composedPath', 'composed'],
    easy: '이벤트가 지나가는 곳을 가장 안쪽 요소부터 window 까지 배열로 돌려줘요. 웹 컴포넌트 안에서 정말 눌린 요소가 무엇인지 알 수 있어요.',
    pro: '섀도 DOM 밖에서 들으면 event.target 은 컴포넌트 요소로 바뀌어 있어요. composedPath()[0] 은 섀도 루트가 open 이면 안쪽의 진짜 요소이고, closed 면 안쪽은 빠지고 컴포넌트부터 시작해요. composed 가 true 인 이벤트만 섀도 DOM 밖으로 나가요. click, input, keydown 은 true 이고 change 는 false 예요. 직접 만든 이벤트도 따로 주지 않으면 false 예요. 리스너가 모두 불린 뒤에는 빈 배열이 돼요.',
    tips: ['바깥을 눌러 닫는 메뉴는 event.composedPath().includes(menu) 로 봐요. 누른 요소가 그사이 지워져도 contains(event.target) 과 달리 맞게 나와요.', '컴포넌트 밖으로 알릴 이벤트는 new CustomEvent(이름, { bubbles: true, composed: true }) 로 만들어요.', 'await 나 setTimeout 뒤에는 빈 배열일 수 있어요. 그 전에 변수에 담아 둬요.'],
    sig: 'event.composedPath()', ret: '지나는 곳의 배열(안쪽부터). 리스너가 모두 불린 뒤에는 빈 배열',
    html: `<div id="open"></div>
<div id="closed"></div>
<p id="out">두 단추를 차례로 눌러 보세요</p>`,
    code: `const out = document.querySelector('#out');

for (const mode of ['open', 'closed']) {
  const root = document.querySelector(\`#\${mode}\`).attachShadow({ mode });
  root.innerHTML = \`<button>제주 날씨 보기 (\${mode})</button>\`;
}

document.addEventListener('click', (event) => {
  const path = event.composedPath();
  // window 에는 nodeName 이 없어서 이름을 따로 적어요
  const names = path.map((node) => node.nodeName ?? 'window');
  out.textContent = names.join(', ');
  console.log('target:', event.target);
  console.log('길의 처음:', path[0]);

  setTimeout(() => {
    console.log('다 불린 뒤의 길이:', event.composedPath().length);
  }, 0);
});`,
    see: ['shadow-dom', 'event-target', 'event-bubbling', 'custom-event', 'event-slotchange', 'contains'],
    kw: '이벤트 경로 이벤트 패스 컴포즈드패스 섀도 돔 안쪽 클릭 진짜 누른 요소 target 이 이상해요 바깥 누르면 닫기 웹 컴포넌트 이벤트 밖으로 bubbles event.path',
    mdn: 'Web/API/Event/composedPath',
  },
] satisfies JsEntry[]

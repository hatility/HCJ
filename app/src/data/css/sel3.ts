// 상태 · 가상 요소 (셋째 묶음): 링크 전체, 맞는 값, 글자 칠하기, 소리와 영상, 열림, 화면 전환, 인쇄 쪽
// 그리고 화면의 능력을 묻는 미디어 조건과 @namespace.
// JS 로 만든 상태(글자 칠하기 · 화면 전환 · 작은 창 영상)나 인쇄, 그림자 DOM 이 있어야 보이는 것은
// 선택자 무대로 보여 줄 수 없어서, pseudo2.ts 처럼 kind: 'idea' 로 두고 code 로 보여 줘요
import type { CssEntry } from '../../types'

export default [
  {
    id: 'any-link', name: ':any-link', ko: '방문과 상관없는 링크', cat: 'pseudo', lv: 3, kind: 'sel',
    easy: 'href 가 있는 링크를 가 봤든 안 가 봤든 모두 골라요. 링크 전체의 색이나 굵기를 한 번에 정할 때 써요.',
    pro: 'HTML 에서는 href 가 있는 a 와 area 에 맞아요. href 가 없는 a 와, CSS 파일을 잇는 link 요소는 고르지 않아요. :link 와 :visited 를 함께 적은 것과 같은 뜻이에요. 다만 :visited 와 달리 쓸 수 있는 속성에 제한이 없어서 굵기나 여백도 바꿀 수 있어요. 명시도는 다른 가상 클래스처럼 (0, 1, 0)이에요.',
    tips: ['방문한 링크의 색만 바꾸려면 a:visited 를 a:any-link 뒤에 적어요. 명시도가 같아서 나중에 적은 것이 이겨요.', '주소를 빠뜨린 링크는 a:not(:any-link) 로 찾아 눈에 띄게 칠해 볼 수 있어요.', '[href] 로도 비슷하게 고를 수 있어요. 하지만 [href] 는 href 를 쓰는 link 와 base 에도 맞아요.'],
    sel: {
      html: `<p><a href="#seoul">서울 날씨</a></p>
<p><a href="#jeju">제주 날씨</a></p>
<p><a>부산 날씨 (주소 없음)</a></p>
<p><span>강릉 날씨</span></p>`,
      pick: 'a:any-link',
    },
    see: ['link', 'hover', 'target', 'sel-attr', 'html:a', 'html:attr-href'],
    kw: '모든 링크 링크 전체 방문한 링크 방문 안 한 링크 앵커 anchor webkit-any-link 링크 색',
    mdn: 'Web/CSS/:any-link',
  },
  {
    id: 'user-valid', name: ':user-valid', ko: '건드린 뒤의 맞는 값', cat: 'pseudo', lv: 3, kind: 'sel', since: 2023,
    easy: '사용자가 칸을 고치고 떠난 뒤에, 값이 규칙에 맞으면 골라요. 맞게 적은 칸에 초록 테두리나 체크 표시를 보여 줄 때 써요.',
    pro: 'required, type, min, pattern 같은 규칙으로 따지는 것은 :valid 와 같아요. 다만 사용자가 값을 고치고 칸을 떠나거나, 폼을 보내려 한 뒤에야 맞아요. 그래서 처음부터 채워 둔 칸이 열자마자 초록으로 보이지 않아요. 그 뒤로는 글자를 고칠 때마다 바로 다시 따져요. 폼을 처음대로 되돌리면(reset) 다시 풀려요. disabled 나 readonly 인 칸은 검사하지 않아서 맞지 않아요.',
    tips: ['맞았다는 것을 색으로만 알리면 색을 잘 구별하지 못하는 사람은 알 수 없으니, 체크 글자나 문구도 함께 보여 줘요.', '칸 바로 뒤의 안내를 바꾸려면 input:user-valid + .ok 처럼 이어 적어요.', '모든 칸에 맞았다고 표시하면 화면이 어수선하니, 틀리기 쉬운 칸에만 써요.'],
    sel: {
      html: `<p>값을 적고 다른 곳을 눌러 보세요.</p>
<p><label>메일 <input type="email" required></label></p>
<p><label>기온 <input type="number" min="-20" max="40"></label></p>
<p><label>도시 <input required value="제주"></label></p>`,
      pick: 'input:user-valid',
      decl: 'background: #d9f2e1; outline: 2px solid #4f7a5a',
    },
    see: ['user-invalid', 'valid', 'required', 'has', 'html:attr-required', 'html:idea-form-validation'],
    kw: '사용자 입력 뒤 맞는 값 초록 표시 체크표시 유효성 검사 통과 폼 검사 성공 올바른 입력',
    mdn: 'Web/CSS/:user-valid',
  },
  {
    id: 'highlight', name: '::highlight()', ko: '이름 붙인 글자 칠하기', cat: 'pseudo', lv: 3, kind: 'idea', since: 2026,
    easy: 'JS 로 글자의 범위에 이름을 붙여 두면, 그 이름의 글자만 골라 칠해요. 검색해서 찾은 낱말을 형광펜처럼 보여 줄 때 써요.',
    pro: "JS 에서 CSS.highlights.set('rain', new Highlight(범위들)) 로 등록한 이름을 괄호에 적어요. 글자를 span 으로 감싸지 않아서 HTML 은 그대로 남아요. 글자 자리를 바꾸지 않는 속성만 먹어요. color, background-color, text-decoration, text-shadow 가 대표예요. 하이라이트끼리 겹치면 priority 가 큰 것이 위에 그려지고, 같으면 나중에 등록한 것이 위에 와요. 사용자가 끌어서 고른 글자(::selection)는 그보다 더 위에 그려져요.",
    tips: ['#note::highlight(rain) 처럼 앞에 요소를 적으면 그 요소 안의 글자에만 칠해요.', 'background-image 와 padding 은 먹지 않아요. 형광펜 느낌은 background-color 로 내요.', '사파리는 user-select: none 인 글자에는 칠하지 않아요. 파이어폭스는 149 판부터 text-shadow 까지 먹어요.'],
    code: `/* '비' 에 칠하는 규칙 */
::highlight(rain) {
  background-color: #dbe1ff;
  color: #3451c6;
}

/* '맑음' 에 칠하는 규칙 */
::highlight(sun) {
  background-color: #ffd65a;
  text-decoration: underline 2px #b3400a;
}

/* 글자 크기처럼 자리를 바꾸는 속성은 먹지 않아요 */
::highlight(sun) {
  font-size: 30px;
}`,
    html: `<p id="note">서울은 비, 부산은 맑음, 제주는 비 온 뒤 맑음이에요.</p>
<p>HTML 에는 span 이 하나도 없어요.</p>
<script>
  // 글 안에서 낱말이 나오는 곳마다 범위를 만들어요
  function find(word) {
    const text = document.querySelector('#note').firstChild;
    const ranges = [];
    let at = text.data.indexOf(word);
    while (at !== -1) {
      const range = new Range();
      range.setStart(text, at);
      range.setEnd(text, at + word.length);
      ranges.push(range);
      at = text.data.indexOf(word, at + word.length);
    }
    return new Highlight(...ranges);
  }
  if (CSS.highlights) {
    CSS.highlights.set('rain', find('비'));
    CSS.highlights.set('sun', find('맑음'));
  }
</script>`,
    see: ['js:highlight-api', 'selection', 'target-text', 'spelling-error', 'text-decoration', 'background-color'],
    kw: '형광펜 검색 결과 찾은 낱말 표시 하이라이트 커스텀 하이라이트 custom highlight Range 글자 강조 mark 대신',
    mdn: 'Web/CSS/::highlight',
  },
  {
    id: 'media-pseudo', name: ':playing · :paused · :muted · :seeking · :buffering · :stalled · :volume-locked', ko: '소리와 영상의 상태', cat: 'pseudo', lv: 3, kind: 'sel', since: 2026,
    easy: '영상이나 소리가 재생 중인지(:playing), 멈췄는지(:paused), 소리를 껐는지(:muted)로 골라요. 지금 나오는 것만 눈에 띄게 꾸밀 때 써요.',
    pro: 'audio 와 video 에만 맞아요. :playing 은 멈추지 않은 동안 맞고, 받는 속도가 느려 잠깐 멈칫해도 그대로 맞아요. :paused 는 재생하기 전, 멈춘 뒤, 끝까지 재생한 뒤에 맞아요. 재생할 자리를 옮기는 동안은 :seeking, 받은 자료가 모자라 기다리는 동안은 :buffering 이에요. 기다리는데 받는 것마저 끊기면 :stalled 도 맞아요. :muted 는 소리를 끈 동안, :volume-locked 는 페이지가 소리 크기를 바꿀 수 없는 기기에서 맞아요.',
    tips: ['audio[muted] 는 속성만 보지만, :muted 는 사용자가 소리 단추로 껐다 켠 것까지 따라가요.', '크롬은 158 판(2026년 11월), 파이어폭스는 150 판부터 돼요. 옛 판은 규칙을 통째로 버리니 다른 선택자와 쉼표로 묶지 않아요.', 'loop 를 주면 끝에 닿아도 멈추지 않고 처음으로 돌아가서 :playing 이 이어져요.'],
    sel: {
      html: `<p>재생을 눌러 보고, 선택자를 audio:muted 로도 바꿔 보세요.</p>
<p>제주 안내 방송</p>
<audio controls loop muted src="beep.wav"></audio>
<p>부산 안내 방송</p>
<audio controls loop muted src="beep.wav"></audio>`,
      pick: 'audio:playing',
      decl: 'outline: 3px solid #b3400a; outline-offset: 2px',
    },
    see: ['picture-in-picture', 'html:audio', 'html:video', 'js:media-element', 'js:event-media', 'html:attr-loop-muted'],
    kw: '재생 중 일시정지 멈춤 음소거 소리 끔 버퍼링 로딩 중 동영상 비디오 오디오 플레이어 상태 미디어 상태',
    mdn: 'Web/CSS/:playing',
  },
  {
    id: 'picture-in-picture', name: ':picture-in-picture', ko: '작은 창에 띄운 영상', cat: 'pseudo', lv: 3, kind: 'idea', since: 2026,
    easy: '다른 창 위에 떠 있는 작은 창(PiP)으로 띄운 영상을 골라요. 그동안 페이지에 남은 영상 자리를 흐리게 하거나 안내를 보여 줄 때 써요.',
    pro: '작은 창은 JS 의 video.requestPictureInPicture() 로 띄워요. 브라우저가 영상 위에 보여 주는 단추로 띄울 수도 있어요. 작은 창을 닫으면 바로 풀려요. 꾸밈은 페이지에 남은 video 자리에 들어가요. 떠 있는 작은 창은 브라우저가 그려서 CSS 로 바꿀 수 없어요. 지금 나가 있는 영상은 JS 의 document.pictureInPictureElement 로도 알 수 있어요. 명시도는 (0, 1, 0)이에요.',
    tips: ['requestPictureInPicture() 는 사용자가 무언가를 누른 뒤에만 되니, 단추의 click 안에서 불러요.', '파이어폭스는 153 판(2026년 7월)부터 알아들어요. 안드로이드용 파이어폭스는 아직 지원하지 않아요.', '영상을 담은 상자까지 바꾸려면 .player:has(:picture-in-picture) 처럼 써요.'],
    code: `video {
  display: block;
  width: 220px;
  border-radius: 8px;
}
.note {
  visibility: hidden;
}

/* 작은 창으로 나가 있는 동안 원래 자리 */
video:picture-in-picture {
  opacity: 0.3;
  outline: 3px dashed #3451c6;
}

/* 그동안만 안내를 보여 줘요 */
.player:has(:picture-in-picture) .note {
  visibility: visible;
}`,
    html: `<div class="player">
  <video muted autoplay playsinline></video>
  <p class="note">작은 창에서 보고 있어요.</p>
</div>
<button>작은 창으로 띄우기</button>
<script>
  const video = document.querySelector('video');
  const button = document.querySelector('button');
  // 영상 파일 대신, 캔버스에 시각을 그려서 영상처럼 틀어요
  const canvas = document.createElement('canvas');
  const pen = canvas.getContext('2d');
  pen.font = '28px system-ui';
  function draw() {
    pen.fillStyle = '#dbe1ff';
    pen.fillRect(0, 0, canvas.width, canvas.height);
    pen.fillStyle = '#16205e';
    pen.fillText(new Date().toLocaleTimeString('ko'), 20, 85);
  }
  video.srcObject = canvas.captureStream();
  draw();
  setInterval(draw, 500);
  button.addEventListener('click', async () => {
    try {
      await video.requestPictureInPicture();
    } catch {
      button.textContent = '이 브라우저에서는 띄우지 못해요';
    }
  });
</script>`,
    see: ['media-pseudo', 'fullscreen', 'has', 'html:video', 'html:canvas', 'js:media-element', 'js:picture-in-picture'],
    kw: '픽처 인 픽처 화면 속 화면 작은 창 떠 있는 영상 PiP 피아이피 영상 띄우기 미니 플레이어',
    mdn: 'Web/CSS/:picture-in-picture',
  },
  {
    id: 'details-content', name: '::details-content', ko: '접었다 펴는 내용 부분', cat: 'pseudo', lv: 3, kind: 'idea', since: 2025,
    easy: 'details 에서 제목(summary)을 뺀, 접었다 펴는 내용 부분을 골라요. 펼쳐질 때 서서히 나타나게 할 때 가장 많이 써요.',
    pro: 'summary 를 뺀 나머지 내용 전체를 감싼 상자예요. 닫혀 있을 때 브라우저는 이 상자에 content-visibility: hidden 을 줘서 내용을 숨겨요. 그래서 닫을 때도 서서히 사라지게 하려면 transition 에 content-visibility 를 allow-discrete 와 함께 넣어요. 그래야 움직임이 끝날 때까지 내용이 보여요. 높이를 0 에서 auto 로 이어 바꾸려면 interpolate-size: allow-keywords 도 있어야 해요.',
    tips: ['닫혀 있어도 이 상자의 padding 과 border 는 그려져요. 그런 꾸밈은 details[open]::details-content 에 줘요.', '높이를 잇는 interpolate-size 는 아직 크롬만 돼요. 사파리와 파이어폭스에서는 높이가 바로 0 이 되어서, 닫으면 내용이 바로 사라져요.', '::details-content::before 처럼 뒤에 ::before 나 ::after 를 이어 적을 수도 있어요.'],
    code: `details {
  width: 260px;
  padding: 8px 12px;
  background: #eef0ff;
  interpolate-size: allow-keywords;
}

/* 닫힌 모습 */
details::details-content {
  height: 0;
  overflow: hidden;
  opacity: 0;
  transition:
    height 0.4s,
    opacity 0.4s,
    content-visibility 0.4s allow-discrete;
}

/* 펼친 모습 */
details[open]::details-content {
  height: auto;
  opacity: 1;
}`,
    html: `<details>
  <summary>제주 날씨 자세히 보기</summary>
  <p>맑음, 낮 기온 18도예요.</p>
  <p>바람이 조금 불어서 모자를 챙겨요.</p>
</details>
<p>제목을 눌러 펴고 접어 보세요.</p>`,
    see: ['open', 'html:details', 'html:summary', 'transition-behavior', 'interpolate-size', 'content-visibility', 'make-slide-in', 'make-details-smooth'],
    kw: 'details 애니메이션 아코디언 접기 펴기 펼침 부드럽게 열기 토글 자주 묻는 질문 FAQ accordion',
    mdn: 'Web/CSS/::details-content',
  },
  {
    id: 'view-transition-pseudo', name: '::view-transition · ::view-transition-group() · ::view-transition-old() · ::view-transition-new()', ko: '화면 전환 꾸미기', cat: 'pseudo', lv: 3, kind: 'idea', since: 2025,
    easy: '화면이 바뀌는 동안 잠깐 생기는 옛 모습(old)과 새 모습(new)을 골라요. 서서히 바뀌는 대신 옆으로 밀려 들어오게 하는 식으로 움직임을 바꿀 때 써요.',
    pro: 'startViewTransition() 이나 @view-transition 으로 화면이 바뀌는 동안만 있어요. 모두 html 에 붙고, 화면 전체를 덮는 ::view-transition 안에 들어 있어요. 이름을 붙인 요소마다 group 이 생겨서 옛 자리와 크기에서 새 자리와 크기로 움직여요. 그 안의 image-pair 가 사라지는 old 와 나타나는 new 를 담아요. 괄호에는 view-transition-name 에 적은 이름이나, 모든 이름을 뜻하는 * 를 넣어요. 이름을 붙이지 않은 나머지 화면은 root 예요. group 에 준 animation-duration 은 안쪽 조각이 물려받아요. 기본은 0.25초예요.',
    tips: ['한쪽에만 있는 요소는 old 나 new 하나만 생겨요. ::view-transition-new(city):only-child 로 새로 나타난 것만 꾸며요.', 'old 와 new 는 그림처럼 다뤄져요. 글자색은 못 바꾸고 animation, opacity, object-fit 같은 속성을 줘요.', '움직임 줄이기를 켠 사람에게는 @media (prefers-reduced-motion: reduce) 안에서 group, old, new 의 animation 을 모두 none 으로 꺼요.'],
    code: `.city {
  width: 160px;
  padding: 24px;
  background: #dbe1ff;
  view-transition-name: city;
}

/* 조각이 카드 밖으로 나가면 잘라요 */
::view-transition-group(city) {
  animation-duration: 0.5s;
  overflow: clip;
}

/* 옛 모습은 왼쪽으로 나가고, 새 모습은 오른쪽에서 들어와요 */
::view-transition-old(city) {
  animation-name: leave;
}
::view-transition-new(city) {
  animation-name: enter;
}

@keyframes leave {
  to { translate: -100%; }
}
@keyframes enter {
  from { translate: 100%; }
}`,
    html: `<p class="city">서울: 맑음</p>
<button>다음 도시</button>
<script>
  const city = document.querySelector('.city');
  const days = ['서울: 맑음', '부산: 비', '제주: 흐림'];
  let now = 0;
  function change() {
    now = (now + 1) % days.length;
    city.textContent = days[now];
  }
  document.querySelector('button').addEventListener('click', () => {
    // 화면 전환이 없는 브라우저에서는 바로 바꿔요
    if (document.startViewTransition) document.startViewTransition(change);
    else change();
  });
</script>`,
    see: ['view-transition-name', 'view-transition-class', 'active-view-transition', 'at-view-transition', 'js:view-transition', 'mq-prefers-reduced-motion'],
    kw: '뷰 트랜지션 화면 전환 효과 페이지 전환 밀어내기 슬라이드 크로스페이드 전환 애니메이션 startViewTransition view transition ::view-transition-image-pair 옛 모습 새 모습',
    mdn: 'Web/CSS/::view-transition',
  },
  {
    id: 'active-view-transition', name: ':active-view-transition · :active-view-transition-type()', ko: '화면 전환 중인 문서', cat: 'pseudo', lv: 3, kind: 'idea', since: 2025,
    easy: '화면 전환이 일어나는 동안만 html 에 맞아요. 전환하는 동안의 꾸밈을 따로 정하거나, 다음과 이전에 따라 움직이는 방향을 다르게 할 때 써요.',
    pro: "startViewTransition() 을 부른 때부터 전환이 끝날 때까지 맞아요. html 에만 맞아서, 안쪽 요소는 html:active-view-transition button 처럼 이어 적어요. -type() 은 전환에 붙인 종류까지 따져요. 괄호에 여럿을 적으면 그중 하나만 같아도 맞아요. 종류는 startViewTransition({ update, types: ['next'] }) 로 붙여요. 페이지를 옮기는 전환은 @view-transition 의 types 로 붙여요. 명시도는 둘 다 (0, 1, 0)이에요.",
    tips: ['파이어폭스는 :active-view-transition 을 144 판부터, 종류를 따지는 -type() 은 147 판(2026년 1월)부터 알아들어요.', '옛 모습을 찍기 전부터 맞아요. 그래서 이 안에 적은 꾸밈은 옛 모습과 새 모습에 모두 들어가요.', 'view-transition-name 을 이 안에 적으면 전환하는 동안에만 이름이 붙어요. 평소 화면에는 쌓임 맥락이 생기지 않아요.'],
    code: `.city {
  width: 160px;
  padding: 24px;
  background: #dbe1ff;
  view-transition-name: city;
}

/* 전환하는 동안에만 단추를 흐리게 해요 */
html:active-view-transition button {
  opacity: 0.3;
}

/* 종류가 next 면 오른쪽에서, back 이면 왼쪽에서 들어와요 */
html:active-view-transition-type(next)::view-transition-new(city) {
  animation: from-right 0.6s;
}
html:active-view-transition-type(back)::view-transition-new(city) {
  animation: from-left 0.6s;
}

@keyframes from-right {
  from { translate: 100%; }
}
@keyframes from-left {
  from { translate: -100%; }
}`,
    html: `<p class="city">서울: 맑음</p>
<button>이전</button>
<button>다음</button>
<script>
  const city = document.querySelector('.city');
  const [back, next] = document.querySelectorAll('button');
  const days = ['서울: 맑음', '부산: 비', '제주: 흐림'];
  let now = 0;
  function go(step, type) {
    const update = () => {
      now = (now + step + days.length) % days.length;
      city.textContent = days[now];
    };
    // 전환의 종류를 모르는 브라우저에서는 바로 바꿔요
    if (CSS.supports('selector(:active-view-transition-type(next))')) {
      document.startViewTransition({ update, types: [type] });
    } else {
      update();
    }
  }
  back.addEventListener('click', () => go(-1, 'back'));
  next.addEventListener('click', () => go(1, 'next'));
</script>`,
    see: ['view-transition-pseudo', 'view-transition-name', 'at-view-transition', 'root', 'js:view-transition', 'js:css-supports'],
    kw: '뷰 트랜지션 전환 중 전환 종류 앞으로 뒤로 방향 다음 이전 types 전환 타입 view transition type',
    mdn: 'Web/CSS/:active-view-transition',
  },
  {
    id: 'open', name: ':open', ko: '열려 있는 요소', cat: 'pseudo', lv: 3, kind: 'sel', since: 2026,
    easy: '지금 열려 있는 details, dialog, select 를 골라요. 펼친 것만 테두리나 화살표를 다르게 꾸밀 때 써요.',
    pro: 'open 속성이 있는 details 와 dialog 에 맞아요. 한 줄짜리 select 는 목록을 펼친 동안, 날짜나 색을 고르는 input 은 고르기 창이 열린 동안 맞아요. select 와 input 에는 open 속성이 없어서 [open] 으로는 고를 수 없어요. 명시도는 [open] 과 같은 (0, 1, 0)이에요.',
    tips: ['사파리는 26.5 판(2026년 5월)부터 알아들어요. 그 전 판까지 챙기려면 details[open], dialog[open] 으로 적어요.', 'popover 로 띄운 것은 :popover-open 으로, 모달로 띄운 dialog 만은 :modal 로 골라요.', '닫힌 것만 고르려면 details:not(:open) 처럼 적어요.'],
    sel: {
      html: `<details open>
  <summary>제주 날씨</summary>
  맑음, 18도예요.
</details>
<details>
  <summary>부산 날씨</summary>
  비, 15도예요.
</details>
<select aria-label="도시">
  <option>서울</option>
  <option>강릉</option>
</select>`,
      pick: ':open',
      decl: 'background: #ffd65a; outline: 2px solid #b3400a',
    },
    see: ['popover-open', 'modal', 'details-content', 'html:details', 'html:dialog', 'html:select', 'pick-details-open'],
    kw: '열림 펼침 펼쳐진 열린 상태 아코디언 드롭다운 목록 펼침 닫힘 closed',
    mdn: 'Web/CSS/:open',
  },
  {
    id: 'page-pseudo', name: ':first · :left · :right', ko: '쪽마다 다른 인쇄 여백', cat: 'pseudo', lv: 3, kind: 'idea',
    easy: '인쇄할 때 첫 쪽(:first), 왼쪽 쪽(:left), 오른쪽 쪽(:right)의 여백을 따로 정해요. @page 뒤에 붙여 써요.',
    pro: '책처럼 펼쳤을 때 왼쪽에 오는 쪽이 :left, 오른쪽에 오는 쪽이 :right 예요. 왼쪽에서 오른쪽으로 쓰는 글은 첫 쪽이 :right 이고, 그다음부터 번갈아 바뀌어요. 규칙이 겹치면 적은 차례와 상관없이 :first 가 :left 와 :right 를 이겨요. 요소가 아니라 종이의 쪽을 고르는 것이라 @page 밖에서는 쓰지 못해요.',
    tips: ['파이어폭스는 :first 만 알아들어요(116 판부터). :left 와 :right 규칙은 무시해요.', '양면으로 찍어 책처럼 묶을 때는 :left 는 오른쪽, :right 는 왼쪽 여백을 넓혀요. 그쪽이 묶이는 안쪽이에요.', '단면으로 찍으면 쪽마다 여백이 번갈아 달라져 어색해요. 그때는 :left 와 :right 를 쓰지 않아요.'],
    code: `@page {
  size: A5;
  margin: 15mm;
}

/* 첫 쪽은 위를 넓게 비워요 */
@page :first {
  margin-top: 60mm;
}

/* 책처럼 묶이는 안쪽을 넓게 비워요 */
@page :left {
  margin-right: 35mm;
}
@page :right {
  margin-left: 35mm;
}

h2 {
  break-before: page;
}`,
    html: `<h1>나의 여행 기록</h1>
<p>화면에는 보이지 않아요. 인쇄 미리보기에서 쪽마다 여백을 견줘 보세요.</p>
<button onclick="print()">인쇄 미리보기</button>
<h2>첫째 날, 제주</h2>
<p>왼쪽 쪽이에요. 오른쪽 여백이 넓어요.</p>
<h2>둘째 날, 부산</h2>
<p>오른쪽 쪽이에요. 왼쪽 여백이 넓어요.</p>`,
    see: ['at-page', 'mq-print', 'break-before', 'orphans-widows', 'print-color-adjust', 'unit-pt'],
    kw: '첫 페이지 왼쪽 페이지 오른쪽 페이지 홀수 짝수 페이지 양면 인쇄 제본 여백 표지 프린트 쪽 선택자',
    mdn: 'Web/CSS/:first',
  },
  {
    id: 'spelling-error', name: '::spelling-error · ::grammar-error', ko: '맞춤법 틀린 글자', cat: 'pseudo', lv: 3, kind: 'idea',
    easy: '글을 적는 칸에서 브라우저가 맞춤법이 틀렸다고 표시한 글자를 골라요. 붉은 물결 밑줄의 색을 바꾸거나 바탕을 칠할 때 써요.',
    pro: 'textarea 나 contenteditable 처럼 고칠 수 있는 글에 생기는 가상 요소예요. 문법이 틀린 곳은 ::grammar-error 로 따로 골라요. ::selection 처럼 글자 자리를 바꾸지 않는 속성만 먹어요. color, background-color, text-decoration, text-shadow 가 대표예요. 크롬은 121 판, 사파리는 17.4 판부터 되고, 파이어폭스는 아직 지원하지 않아요.',
    tips: ['무엇을 틀렸다고 보는지는 브라우저와 기기의 언어 설정에 따라 달라요. 같은 글도 사람마다 다르게 표시돼요.', '물결 밑줄을 없애면 틀린 곳을 알아보기 어려워요. 색을 바꾸더라도 밑줄은 남겨요.', '아이디나 이름처럼 검사가 거슬리는 칸은 HTML 의 spellcheck="false" 로 꺼요.'],
    code: `textarea {
  display: block;
  width: 240px;
  font: inherit;
}

/* 맞춤법이 틀린 글자 */
::spelling-error {
  background-color: #ffd65a;
  text-decoration: underline wavy #b3400a;
}

/* 문법이 틀린 글자 */
::grammar-error {
  text-decoration: underline wavy #3451c6;
}

/* 알아듣는 브라우저에서는 안내를 감춰요 */
@supports selector(::spelling-error) {
  .note { display: none; }
}`,
    html: `<label for="memo">칸을 누르고 글을 고쳐 보세요.</label>
<textarea id="memo" lang="en" spellcheck="true">Tomorow will be suny.</textarea>
<p class="note">이 브라우저는 아직 ::spelling-error 를 지원하지 않아요.</p>`,
    see: ['html:attr-spellcheck', 'selection', 'highlight', 'text-decoration', 'html:textarea', 'at-supports'],
    kw: '철자 오타 맞춤법 검사 문법 검사 빨간 밑줄 빨간 줄 물결 밑줄 스펠링 스펠체크 spellcheck',
    mdn: 'Web/CSS/::spelling-error',
  },
  {
    id: 'has-slotted', name: ':has-slotted', ko: '내용이 채워진 슬롯', cat: 'pseudo', lv: 3, kind: 'idea',
    easy: '웹 컴포넌트의 그림자 DOM 안에서, 바깥에서 내용을 넣어 준 slot 만 골라요. 비어 있을 때와 꾸밈을 다르게 할 때 써요.',
    pro: '그림자 DOM 안에 둔 style 에서만 뜻이 있어요. 바깥에서 넣은 것이 하나라도 있는 slot 에 맞고, slot 안에 적어 둔 기본 내용이 대신 보일 때는 맞지 않아요. 그래서 채워졌을 때만 바탕이나 여백을 줄 수 있어요. 파이어폭스만 136 판부터 지원하고, 크롬과 사파리는 아직 지원하지 않아요. 그 브라우저에서는 JS 의 slotchange 이벤트와 assignedNodes() 로 알아내요.',
    tips: ['이름 없는 slot 은 빈칸이나 줄바꿈만 들어와도 채워진 것으로 쳐요. 이름을 붙인 slot 은 요소만 받아서 헷갈리지 않아요.', '모르는 브라우저는 이 규칙을 통째로 버려요. 꾸밈이 없어도 내용은 잘 읽히게 만들어요.', '슬롯에 넣은 요소를 꾸미려면 ::slotted() 를 써요. :has-slotted 는 slot 요소 자신을 골라요.'],
    code: `/* slot 을 고르는 규칙은 HTML 칸의 그림자 DOM 안에 있어요 */
weather-card {
  display: block;
  padding: 8px;
  border: 2px solid #3451c6;
}

/* 알아듣는 브라우저에서는 안내를 감춰요 */
@supports selector(:has-slotted) {
  .note { display: none; }
}`,
    html: `<weather-card>
  <template shadowrootmode="open">
    <style>
      slot {
        display: block;
        padding: 4px 8px;
      }
      slot:has-slotted {
        background: #ffd65a;
      }
    </style>
    <slot name="today">오늘 소식이 없어요.</slot>
    <slot name="tomorrow">내일 소식이 없어요.</slot>
  </template>
  <b slot="today">오늘은 비가 와요.</b>
</weather-card>
<p class="note">
  이 브라우저는 아직 :has-slotted 를 지원하지 않아요.
  지원하면 채워진 위 칸만 노랗게 칠해져요.
</p>`,
    see: ['slotted', 'host', 'html:slot', 'html:attr-slot', 'js:shadow-dom', 'at-supports'],
    kw: '빈 슬롯 채워진 슬롯 슬롯 비었는지 slot 그림자 돔 섀도 돔 웹 컴포넌트 slotchange assignedNodes',
    mdn: 'Web/CSS/:has-slotted',
  },
  {
    id: 'mq-color-gamut', name: 'color-gamut', ko: '화면 색 범위 조건', cat: 'at', lv: 3, kind: 'at', since: 2023,
    easy: '화면이 보통보다 더 선명한 색까지 보여 줄 수 있는지 알아내요. 그런 화면에서만 노을이나 꽃의 색을 더 진하게 칠할 때 써요.',
    pro: '값은 srgb, p3, rec2020 이고, 뒤로 갈수록 나타낼 수 있는 색이 많아요. srgb 는 거의 모든 화면이, p3 는 요즘 휴대폰과 노트북 화면의 상당수가 맞아요. p3 에 맞는 화면은 srgb 에도 맞아요. 그래서 srgb 색을 먼저 적고, p3 조건 안에서 color(display-p3 1 0.4 0) 이나 oklch() 같은 넓은 색으로 덮어써요. 파이어폭스는 아직 넓은 색을 그리지 못해서, 화면과 상관없이 srgb 에만 맞아요.',
    tips: ['개발자 도구의 렌더링 탭에서 color-gamut: p3 를 흉내 내면 조건이 맞을 때의 규칙을 볼 수 있어요.', '보통 화면에서는 넓은 색이 비슷한 색으로 바뀌어 보여요. 그래서 두 색의 차이로만 뜻을 전하지 않아요.', "JS 에서는 matchMedia('(color-gamut: p3)') 로 같은 조건을 읽어요."],
    code: `.sky {
  padding: 16px;
  background: rgb(255 90 0);
}
.on { display: none; }

/* 더 넓은 색을 보여 줄 수 있는 화면 */
@media (color-gamut: p3) {
  .wide { background: color(display-p3 1 0.4 0); }
  .off { display: none; }
  .on { display: block; }
}`,
    html: `<div class="sky">보통 색으로 칠한 노을</div>
<div class="sky wide">넓은 색으로 칠한 노을</div>
<p class="off">@media 조건이 맞지 않아서 두 노을이 같은 색이에요.</p>
<p class="on">@media 조건이 맞아서 아래 노을이 더 선명해요.</p>
<p>CSS 의 p3 를 srgb 나 rec2020 으로 바꿔 보세요.</p>`,
    see: ['fn-color', 'fn-oklch', 'idea-color-space', 'mq-dynamic-range', 'at-media', 'js:match-media', 'dynamic-range-limit', 'mq-monochrome'],
    kw: '색 영역 색역 색재현율 광색역 넓은 색 선명한 색 디스플레이 P3 wide gamut display-p3 rec2020 srgb',
    mdn: 'Web/CSS/@media/color-gamut',
  },
  {
    id: 'mq-dynamic-range', name: 'dynamic-range', ko: 'HDR 화면 조건', cat: 'at', lv: 3, kind: 'at', since: 2022,
    easy: '아주 밝은 곳과 아주 어두운 곳을 함께 또렷하게 보여 주는 HDR 화면인지 알아내요. 그런 화면에만 HDR 영상이나 사진을 보낼 때 써요.',
    pro: '값은 standard 와 high 예요. 최대 밝기가 높고, 밝고 어두운 차이가 크고, 색을 8비트보다 잘게 나타내는 화면이 high 에 맞아요. high 에 맞는 화면은 standard 에도 맞아요. 지금 HDR 로 보여 주는 중인지가 아니라, 브라우저와 화면이 할 수 있는지를 물어요. TV 처럼 영상을 따로 처리하는 기기를 위한 video-dynamic-range 도 있지만, 아직 파이어폭스만 지원해요.',
    tips: ['영상과 사진은 HTML 의 <source media="(dynamic-range: high)"> 로 HDR 파일을 골라 받게 해요.', '밝기의 폭과 색의 범위는 서로 달라요. 얼마나 선명한 색까지 되는지는 color-gamut 으로 따로 물어요.', "JS 에서는 matchMedia('(dynamic-range: high)') 로 같은 조건을 읽어요."],
    code: `.scene {
  padding: 20px;
  color: #fff;
  background: linear-gradient(#3451c6, #16205e);
}
.on { display: none; }

@media (dynamic-range: high) {
  .scene { background: linear-gradient(#b3400a, #16205e); }
  .off { display: none; }
  .on { display: block; }
}`,
    html: `<p class="scene">한라산 해돋이 영상</p>
<p class="off">@media 조건이 맞지 않아요. 보통 영상을 보내면 돼요.</p>
<p class="on">@media 조건이 맞아요. HDR 영상을 보내도 돼요.</p>
<p>CSS 의 high 를 standard 로 바꿔 보세요.</p>`,
    see: ['mq-color-gamut', 'at-media', 'html:source', 'html:video', 'js:match-media', 'dynamic-range-limit'],
    kw: '에이치디알 HDR SDR 명암비 최대 밝기 고명암 10비트 video-dynamic-range high dynamic range',
    mdn: 'Web/CSS/@media/dynamic-range',
  },
  {
    id: 'mq-scripting', name: 'scripting', ko: 'JS 사용 가능 조건', cat: 'at', lv: 3, kind: 'at', since: 2023,
    easy: '브라우저에서 JS 가 켜져 있는지 알아내요. 꺼져 있으면 눌러도 소용없는 단추를 감추고, 접어 둔 내용을 처음부터 펼쳐 보일 때 써요.',
    pro: '값은 none, initial-only, enabled 예요. 보통은 enabled 이고, 사용자가 브라우저 설정에서 JS 를 껐으면 none 이에요. initial-only 는 페이지를 여는 동안에만 JS 가 도는 드문 환경이에요. @media (scripting) 처럼 이름만 적으면 none 이 아닐 때 맞아요. HTML 의 noscript 는 JS 가 꺼졌을 때 쓸 내용을 넣고, 이 조건은 꾸밈을 바꿔요.',
    tips: ['확장 프로그램이 일부 JS 만 막았거나, JS 파일을 못 받았거나, 코드에 오류가 난 것은 이 조건으로 알 수 없어요.', '꼭 필요한 내용과 링크는 JS 없이도 보이게 만들고, 이 조건은 다듬는 데만 써요.', '크롬 개발자 도구의 명령 메뉴에서 Disable JavaScript 를 고르고 새로 고치면 none 일 때를 볼 수 있어요.'],
    code: `.on { display: none; }

@media (scripting: enabled) {
  .off { display: none; }
  .on { display: block; }
}`,
    html: `<button class="on">날씨 새로 받기</button>
<p class="off">JS 가 꺼져 있어서 단추를 감췄어요.</p>
<p class="on">JS 가 켜져 있어서 단추를 보여 줘요.</p>
<p>CSS 의 enabled 를 none 으로 바꿔 보세요.</p>`,
    see: ['html:noscript', 'html:script', 'at-media', 'at-supports', 'mq-update', 'js:match-media'],
    kw: '자바스크립트 켜짐 꺼짐 스크립트 차단 JS 없을 때 자바스크립트 비활성화 noscript 점진적 향상',
    mdn: 'Web/CSS/@media/scripting',
  },
  {
    id: 'mq-update', name: 'update', ko: '화면 갱신 속도 조건', cat: 'at', lv: 3, kind: 'at', since: 2023,
    easy: '화면이 얼마나 빨리 새로 그려지는지 알아내요. 전자 종이나 인쇄물처럼 움직임을 보여 주기 어려운 곳에서는 멈춘 모습을 보여 줄 때 써요.',
    pro: '값은 none, slow, fast 예요. 컴퓨터와 휴대폰의 화면은 fast 예요. 전자책 단말기처럼 다시 그리는 데 시간이 걸리는 화면은 slow, 한 번 찍으면 바뀌지 않는 인쇄물은 none 이에요. 그래서 인쇄할 때는 (update: none) 이 맞아요. @media (update) 처럼 이름만 적으면 slow 와 fast 에 모두 맞아요. 1초에 60번 그리는 화면과 120번 그리는 화면은 둘 다 fast 라서 구별하지 못해요.',
    tips: ['@media (update: fast) and (prefers-reduced-motion: no-preference) 로 엮으면 움직임을 원하는 사람에게만 움직여요.', '개발자 도구의 렌더링 탭에서 미디어 종류를 print 로 바꾸면 none 일 때의 모습을 볼 수 있어요.', "JS 에서는 matchMedia('(update: fast)') 로 같은 조건을 읽어요."],
    code: `.sun {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #ffd65a;
}
.on { display: none; }

@media (update: fast) {
  .sun { animation: rise 1.5s ease-in-out infinite alternate; }
  .off { display: none; }
  .on { display: block; }
}

@keyframes rise {
  to { translate: 160px; }
}`,
    html: `<div class="sun"></div>
<p class="off">@media 조건이 맞지 않아서 해가 멈춰 있어요.</p>
<p class="on">@media 조건이 맞아서 해가 움직여요.</p>
<p>CSS 의 fast 를 slow 로 바꿔 보세요.</p>`,
    see: ['mq-prefers-reduced-motion', 'mq-print', 'animation', 'at-keyframes', 'at-media', 'js:match-media'],
    kw: '화면 주사율 새로 고침 빈도 전자 종이 전자책 단말기 이잉크 eink e-ink 인쇄 움직임 끄기 refresh rate',
    mdn: 'Web/CSS/@media/update',
  },
  {
    id: 'at-namespace', name: '@namespace', ko: '이름 공간 정하기', cat: 'at', lv: 3, kind: 'at',
    easy: 'HTML 의 a 와 SVG 의 a 처럼, 이름은 같지만 서로 다른 언어의 태그를 구별해서 고르게 해 줘요. 언어마다 짧은 이름을 붙여 두고 써요.',
    pro: '언어를 나타내는 주소에 접두어를 붙여 두면, svg|a 처럼 접두어와 세로줄로 그 언어의 요소만 골라요. 주소는 이름으로만 쓰이고 받아 오지 않아요. @charset 과 @import 뒤, 다른 규칙보다 앞에 적어야 하고 그 CSS 안에서만 통해요. *|a 는 어느 언어든 모든 a 를, |a 는 이름 공간이 없는 a 를 골라요. 접두어 없이 @namespace url(…) 만 적으면, 접두어를 쓰지 않은 선택자가 모두 그 언어의 요소만 골라요.',
    tips: ['선언하지 않은 접두어를 쓰면 그 규칙이 통째로 무시돼요.', '다른 규칙 뒤에 적은 @namespace 는 아무 알림 없이 무시돼요.', 'HTML 문서 안에서는 svg a 처럼 조상으로 고르는 편이 간단해요. @namespace 는 SVG 나 XML 파일을 꾸밀 때 더 쓸모 있어요.'],
    code: `@namespace html url(http://www.w3.org/1999/xhtml);
@namespace svg url(http://www.w3.org/2000/svg);

/* HTML 의 a 만 골라요 */
html|a {
  color: #3451c6;
  font-weight: 700;
}

/* SVG 의 a 만 골라요 */
svg|a {
  fill: #b3400a;
  text-decoration: underline;
}

/* 접두어가 없으면 둘 다 골라요 */
a {
  font-size: 20px;
}`,
    html: `<p id="jeju"><a href="#busan">HTML 의 링크: 부산으로</a></p>
<svg id="busan" width="240" height="40">
  <a href="#jeju">
    <text y="24">SVG 의 링크: 제주로</text>
  </a>
</svg>`,
    see: ['sel-type', 'sel-universal', 'sel-attr', 'at-import', 'html:svg', 'html:math'],
    kw: '네임스페이스 이름공간 namespace 접두어 세로줄 파이프 SVG XML MathML xmlns 같은 이름 태그',
    mdn: 'Web/CSS/@namespace',
  },
] satisfies CssEntry[]

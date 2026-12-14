// 그림 · 소리 · 영상, 끼워 넣기, 열고 닫기, 스크립트 · 틀
import type { HtmlEntry } from '../../types'
import { BEEP, PIC, PIC2 } from '../stage'

// srcset 은 띄어쓰기에서 주소를 끊어요. 그래서 띄어쓰기가 든 data: 주소는 %20 으로 바꿔 넣어요
const PIC2_SET = PIC2.replace(/ /g, '%20')

export default [
  {
    id: 'img', name: '<img>', ko: '그림', cat: 'media', lv: 1, kind: 'el', box: 'inline', void: true,
    easy: '사진이나 그림을 보여 줘요. src 에 그림 주소를, alt 에 그림을 말로 풀어 쓴 글을 적어요.',
    pro: '대체 요소라서 글자처럼 줄 안에 놓이지만 너비와 높이를 가질 수 있어요. width 와 height 를 적어 두면 그림이 뜨기 전에 자리를 잡아 화면이 밀리지 않아요. loading="lazy" 는 화면 가까이 왔을 때 받아요.',
    tips: ['alt 는 꼭 적어요. 꾸밈용 그림이면 alt="" 로 비워 둬요.', 'width 와 height 를 같이 적어 화면 밀림을 막아요.', '닫는 태그가 없어요.'],
    code: `<img src="mountain.svg" alt="해가 뜬 산" width="160" height="100">`,
    view: `<img src="${PIC}" alt="해가 뜬 산" width="160" height="100">`,
    attrs: [['src', '그림 주소'], ['alt', '그림을 못 볼 때 대신 읽는 글'], ['width · height', '그림 크기 (픽셀)'], ['loading', '언제 받을지', 'eager · lazy'], ['srcset · sizes', '화면에 맞는 그림 고르기'], ['decoding', '그림을 푸는 때', 'async · sync · auto']],
    parent: ['figure', 'picture', 'a', 'p'], role: 'img',
    see: ['picture', 'figure', 'attr-alt', 'attr-src', 'attr-loading', 'attr-srcset', 'css:object-fit'],
    kw: '이미지 사진 그림 넣기',
  },
  {
    id: 'picture', name: '<picture>', ko: '골라 쓰는 그림', cat: 'media', lv: 2, kind: 'el', box: 'inline',
    easy: '화면 크기나 브라우저에 따라 다른 그림 파일을 보여 줘요. 안에 source 로 후보를 적고, 맨 끝에 img 를 둬요.',
    pro: '브라우저는 source 를 위에서부터 보고 media 와 type 이 맞는 첫 번째 것의 srcset 을 써요. 맞는 것이 없으면 img 에 적힌 그림을 써요. 그림을 실제로 그리는 것은 img 라서 alt, 크기, CSS 는 img 에 줘요. 같은 그림의 크기만 고를 때는 img 의 srcset 으로 충분해요. 화면마다 그림을 다르게 자르거나 AVIF 같은 새 꼴을 먼저 줄 때 picture 를 써요.',
    tips: ['img 를 빼면 아무것도 보이지 않아요. img 는 꼭 맨 끝에 둬요.', 'CSS 는 picture 가 아니라 안의 img 에 줘요.', 'source 에는 src 가 아니라 srcset 을 적어요.'],
    code: `<picture>
  <source srcset="night.svg" media="(min-width: 400px)"
    width="100" height="140">
  <img src="mountain.svg" alt="산 풍경" width="160" height="100">
</picture>
<p>화면 너비가 400px 이상이면 밤 그림으로 바뀌어요.</p>`,
    view: `<picture>
  <source srcset="${PIC2_SET}" media="(min-width: 400px)" width="100" height="140">
  <img src="${PIC}" alt="산 풍경" width="160" height="100">
</picture>
<p>화면 너비가 400px 이상이면 밤 그림으로 바뀌어요.</p>`,
    parent: ['figure', 'a', 'p', 'div'], child: ['source', 'img'], role: '없음',
    see: ['source', 'img', 'attr-srcset', 'figure', 'css:mq-width', 'css:object-fit', 'idea-image-formats'],
    kw: '픽처 반응형 이미지 아트 디렉션 webp avif 화면 크기별 그림',
  },
  {
    id: 'source', name: '<source>', ko: '파일 후보', cat: 'media', lv: 2, kind: 'el', box: 'hidden', void: true,
    easy: 'picture, video, audio 안에 넣는 파일 후보 하나예요. 후보를 여러 개 적어 두면 브라우저가 쓸 수 있는 것을 골라요.',
    pro: 'picture 안에서는 srcset 에 그림 주소를 적고 media, type, sizes 로 조건을 붙여요. width 와 height 도 적을 수 있어서 후보마다 비율이 달라도 자리가 미리 잡혀요. video 와 audio 안에서는 src 와 type 을 적어요. 브라우저는 재생할 수 있는 첫 후보를 쓰고, 그 파일을 받지 못하면 다음 후보로 넘어가요. video 나 audio 에 src 속성이 있으면 source 는 쓰지 않아요.',
    tips: ['type 을 적어 두면 브라우저가 못 쓰는 꼴은 받아 보지도 않고 건너뛰어요.', 'AVIF 나 WebM 처럼 새 꼴을 앞에, 널리 쓰이는 꼴을 뒤에 둬요.', '닫는 태그가 없어요. picture 안에서는 img 보다 앞에 둬요.'],
    code: `<picture>
  <source srcset="night.svg" media="(min-width: 400px)"
    width="100" height="140">
  <img src="mountain.svg" alt="산 풍경" width="160" height="100">
</picture>
<audio controls>
  <source src="beep.ogg" type="audio/ogg">
  <source src="beep.wav" type="audio/wav">
</audio>`,
    attrs: [['srcset', '그림 주소 (picture 안에서)'], ['media', '이 후보를 쓸 화면 조건', '(min-width: 400px)'], ['type', '파일의 꼴 (MIME)', 'image/avif · video/webm · audio/ogg'], ['src', '파일 주소 (video, audio 안에서)'], ['sizes', '그림이 차지할 너비 (srcset 에 w 를 쓸 때)'], ['width · height', '이 후보 그림의 크기 (picture 안에서)']],
    parent: ['picture', 'video', 'audio'], role: '없음',
    see: ['picture', 'video', 'audio', 'img', 'attr-srcset', 'attr-type', 'idea-media-formats'],
    kw: '소스 후보 대체 파일 mp4 webm webp avif mime 코덱',
  },
  {
    id: 'video', name: '<video>', ko: '영상', cat: 'media', lv: 2, kind: 'el', box: 'inline',
    easy: '영상을 페이지 안에서 재생해요. controls 를 적으면 재생 단추와 소리 조절 막대가 생겨요.',
    pro: '소리가 나는 영상의 저절로 재생(autoplay)은 브라우저가 대부분 막고, muted 를 함께 적으면 대개 허락해요. 아이폰에서는 playsinline 이 있어야 전체 화면으로 바뀌지 않고 그 자리에서 재생돼요. 파일 꼴은 MP4(H.264)가 가장 널리 재생되고, WebM 같은 꼴은 source 로 앞에 줘요. 자막은 track 으로 붙이고, JS 의 play(), pause(), currentTime 으로 다뤄요.',
    tips: ['width 와 height 를 적어 두면 영상이 뜨기 전에도 자리가 잡혀요.', '배경 영상처럼 소리 없이 저절로 틀 때는 autoplay, muted, playsinline, loop 를 함께 적어요.', '큰 영상은 영상 서비스에 올리고 iframe 으로 넣는 편이 빠르고 편해요.'],
    code: `<video controls width="240" poster="mountain.svg" preload="metadata">
  <source src="jeju.webm" type="video/webm">
  <source src="jeju.mp4" type="video/mp4">
</video>`,
    attrs: [['src', '영상 파일 주소 (꼴을 여럿 주려면 source)'], ['controls', '재생 단추와 소리 조절 막대를 보여 줘요'], ['poster', '재생하기 전에 보여 줄 그림'], ['autoplay · muted · loop', '저절로, 소리 없이, 되풀이해 재생해요'], ['playsinline', '아이폰에서 전체 화면으로 바꾸지 않고 재생해요'], ['preload', '미리 얼마나 받아 둘지', 'none · metadata · auto']],
    parent: ['figure', 'div', 'section'], child: ['source', 'track'], role: '없음',
    see: ['source', 'track', 'audio', 'attr-controls', 'attr-poster', 'attr-autoplay', 'idea-media-formats', 'css:media-pseudo'],
    kw: '비디오 동영상 플레이어 mp4 재생 배경 영상 자동 재생',
  },
  {
    id: 'audio', name: '<audio>', ko: '소리', cat: 'media', lv: 2, kind: 'el', box: 'inline',
    easy: '소리 파일을 페이지 안에서 재생해요. controls 를 적어야 재생 단추가 보이고, 없으면 화면에 아무것도 보이지 않아요.',
    pro: 'controls 가 없으면 display: none 으로 숨겨져서 JS 의 play() 로만 소리를 내요. 소리가 나는 autoplay 는 브라우저가 대부분 막아요. 사용자가 무언가를 누른 뒤에 play() 를 부르면 재생돼요. 파일 꼴은 MP3 가 가장 널리 재생되고, 여러 꼴을 주려면 source 를 써요. preload 의 초깃값은 브라우저마다 달라요.',
    tips: ['배경 음악을 저절로 틀지 않아요. 화면 낭독기의 소리와 겹쳐서 페이지를 쓰기 어려워져요.', 'controls 를 빼면 보이지 않으니, 재생 단추를 직접 만들어 함께 둬요.', '말소리가 든 파일은 같은 내용을 글로도 적어 둬요.'],
    code: `<p>도착을 알리는 소리</p>
<audio controls src="beep.wav"></audio>`,
    view: `<p>도착을 알리는 소리</p>
<audio controls src="${BEEP}"></audio>`,
    attrs: [['src', '소리 파일 주소'], ['controls', '재생 단추와 소리 조절 막대를 보여 줘요'], ['autoplay', '열리자마자 재생해요 (소리가 나면 대부분 막혀요)'], ['loop', '끝나면 처음부터 다시 재생해요'], ['muted', '소리를 끈 채로 시작해요'], ['preload', '미리 얼마나 받아 둘지', 'none · metadata · auto']],
    parent: ['figure', 'p', 'div'], child: ['source', 'track'], role: '없음',
    see: ['video', 'source', 'attr-controls', 'attr-autoplay', 'figure', 'idea-media-formats', 'css:media-pseudo'],
    kw: '오디오 음악 효과음 mp3 재생 배경 음악 플레이어 사운드',
  },
  {
    id: 'track', name: '<track>', ko: '자막 파일', cat: 'media', lv: 3, kind: 'el', box: 'hidden', void: true, nosee: true,
    easy: 'video 에 자막을 붙여요. 자막은 따로 만든 파일에 적어 src 로 잇고, 언어마다 track 을 하나씩 둬요.',
    pro: '자막 파일은 WebVTT 꼴이에요. 첫 줄에 WEBVTT 를 적고, 빈 줄 뒤에 00:00.000 --> 00:03.000 같은 시간 줄과 그때 보일 글을 적어요. kind 의 초깃값은 subtitles 이고, 이때는 srclang 을 꼭 적어요. label 은 자막 메뉴에 보일 이름이고, default 를 붙인 트랙이 처음부터 켜져요. 자막 파일이 다른 출처에 있으면 video 에 crossorigin 을 적고 서버도 CORS 를 허락해야 해요. 이 실행 창도 출처가 따로라서 예시에 적었어요.',
    tips: ['페이지를 파일로 바로 열면 자막이 뜨지 않을 수 있어요. 로컬 서버로 열어 봐요.', '소리를 못 듣는 사람을 위한 자막은 kind="captions" 로 두고 효과음도 적어요.', 'SRT 자막은 그대로 쓸 수 없어요. WebVTT 로 바꿔요.'],
    code: `<video controls width="240" src="jeju.mp4" crossorigin>
  <track kind="subtitles" src="jeju-ko.vtt" srclang="ko" label="한국어" default>
  <track kind="subtitles" src="jeju-en.vtt" srclang="en" label="영어">
</video>`,
    attrs: [['src', '자막 파일 주소', 'jeju-ko.vtt'], ['kind', '트랙의 종류', 'subtitles · captions · chapters · descriptions · metadata'], ['srclang', '자막의 언어', 'ko · en'], ['label', '자막 메뉴에 보일 이름', '한국어'], ['default', '처음부터 켜 둬요']],
    parent: ['video', 'audio'], role: '없음',
    see: ['video', 'audio', 'source', 'attr-lang', 'idea-a11y', 'attr-srclang'],
    kw: '자막 캡션 vtt webvtt subtitle 번역 청각 장애',
  },
  {
    id: 'map', name: '<map>', ko: '그림 링크 지도', cat: 'media', lv: 3, kind: 'el', box: 'hidden',
    easy: '그림 한 장 위에 누를 수 있는 자리를 여러 군데 만들어요. 자리 하나하나는 area 로 적고, img 의 usemap 으로 이어요.',
    pro: 'img 의 usemap 에 # 과 map 의 name 을 적어 둘을 이어요. area 의 좌표는 화면에 그려진 그림의 CSS 픽셀이라서, CSS 로 그림 크기를 바꾸면 자리가 어긋나요. 그래서 크기가 바뀌는 반응형 페이지와는 잘 맞지 않아요. 요즘은 SVG 안에 a 를 넣거나, 그림 위에 링크를 겹쳐 놓는 방법을 더 많이 써요.',
    tips: ['usemap 에는 # 을 붙이고, map 의 name 에는 붙이지 않아요.', 'area 마다 alt 를 적어요. 화면 낭독기는 그 글로 링크를 읽어요.', '누를 자리가 눈에 보이지 않으니, 같은 링크를 글로도 함께 둬요.'],
    code: `<img src="mountain.svg" alt="해가 뜬 산" width="160" height="100"
  usemap="#scene">
<map name="scene">
  <area shape="circle" coords="118,30,14" href="sun.html" alt="해 이야기">
  <area shape="poly" coords="0,100,48,44,84,78,112,56,160,100"
    href="hill.html" alt="산 이야기">
</map>`,
    view: `<img src="${PIC}" alt="해가 뜬 산" width="160" height="100" usemap="#scene">
<map name="scene">
  <area shape="circle" coords="118,30,14" href="sun.html" alt="해 이야기">
  <area shape="poly" coords="0,100,48,44,84,78,112,56,160,100" href="hill.html" alt="산 이야기">
</map>`,
    attrs: [['name', 'img 의 usemap 이 가리킬 이름', 'scene']],
    parent: ['div', 'figure', 'p'], child: ['area'], role: '없음',
    see: ['area', 'img', 'svg', 'attr-alt', 'a'],
    kw: '이미지 맵 image map usemap 클릭 영역 핫스팟 좌표',
  },
  {
    id: 'area', name: '<area>', ko: '그림 속 링크 자리', cat: 'media', lv: 3, kind: 'el', box: 'hidden', void: true,
    easy: 'map 안에 넣어서, 그림 위의 한 자리를 누를 수 있는 링크로 만들어요. 어디를 누르면 어디로 갈지 적어요.',
    pro: 'shape 로 꼴을 고르고 coords 에 좌표를 적어요. rect 는 왼쪽 위와 오른쪽 아래(x1,y1,x2,y2)를 적어요. circle 은 가운데와 반지름(x,y,r)을, poly 는 꼭짓점들(x1,y1,x2,y2,…)을 적어요. shape 를 안 적으면 rect 이고, default 는 그림 전체예요. href 가 있으면 a 처럼 링크가 되어 초점을 받고 target, download, rel 도 쓸 수 있어요. 이때는 alt 를 꼭 적어요.',
    tips: ['alt 에는 생김새가 아니라 갈 곳을 적어요.', '좌표는 그림 왼쪽 위가 0,0 이고, 오른쪽과 아래로 갈수록 커져요.', '닫는 태그가 없어요.'],
    code: `<img src="mountain.svg" alt="해가 뜬 산" width="160" height="100"
  usemap="#scene">
<map name="scene">
  <area shape="circle" coords="118,30,14" href="sun.html" alt="해 이야기">
  <area shape="rect" coords="0,50,160,100" href="hill.html" alt="산 이야기">
</map>`,
    view: `<img src="${PIC}" alt="해가 뜬 산" width="160" height="100" usemap="#scene">
<map name="scene">
  <area shape="circle" coords="118,30,14" href="sun.html" alt="해 이야기">
  <area shape="rect" coords="0,50,160,100" href="hill.html" alt="산 이야기">
</map>`,
    attrs: [['shape', '자리의 꼴', 'rect · circle · poly · default'], ['coords', '자리의 좌표 (CSS 픽셀)', '118,30,14'], ['href', '눌렀을 때 갈 곳'], ['alt', '링크를 대신 읽어 줄 글'], ['target', '어디에 열지', '_self · _blank'], ['download', '열지 않고 내려받아요 (같은 사이트의 파일만)']],
    parent: ['map'], role: 'link (href 가 있을 때)',
    see: ['map', 'img', 'a', 'attr-href', 'attr-alt', 'attr-target'],
    kw: '에어리어 클릭 영역 핫스팟 좌표 coords 이미지 맵 링크 영역',
  },
  {
    id: 'svg', name: '<svg>', ko: '벡터 그림', cat: 'media', lv: 2, kind: 'el', box: 'inline',
    easy: '선과 도형을 코드로 그리는 그림이에요. 아무리 키워도 깨지지 않아서 아이콘과 로고에 많이 써요.',
    pro: 'HTML 안에 바로 쓰면 xmlns 를 적지 않아도 되고, 안의 도형도 요소라서 CSS 와 JS 로 바꿀 수 있어요. viewBox 는 그림 안의 좌표 범위라서, width 와 height 를 바꾸면 그 비율대로 함께 커지고 작아져요. fill="currentColor" 를 쓰면 아이콘이 둘레 글자의 색을 따라가요. .svg 파일을 img 로 넣으면 간단하지만, 그때는 안의 도형을 CSS 로 고칠 수 없어요.',
    tips: ['뜻이 있는 그림이면 안에 title 을 두거나 role="img" 와 aria-label 로 이름을 붙여요.', '꾸밈용 아이콘에는 aria-hidden="true" 를 붙여 화면 낭독기가 건너뛰게 해요.', '.svg 파일로 따로 둘 때는 svg 태그에 xmlns="http://www.w3.org/2000/svg" 를 꼭 적어요.'],
    code: `<svg width="160" height="100" viewBox="0 0 160 100">
  <title>노란 동그라미와 파란 네모</title>
  <circle cx="50" cy="50" r="30" fill="#ffd65a" />
  <rect x="95" y="25" width="50" height="50" rx="6" fill="#3451c6" />
</svg>`,
    attrs: [['viewBox', '그림 안의 좌표 범위', '0 0 160 100'], ['width · height', '화면에 그릴 크기'], ['fill', '도형 안을 칠할 색', '#3451c6 · currentColor · none'], ['stroke', '도형의 선 색'], ['role · aria-label', '그림의 이름 (접근성)', 'img']],
    parent: ['button', 'a', 'figure', 'div'], role: 'graphics-document',
    see: ['img', 'canvas', 'figure', 'math', 'idea-a11y', 'css:fn-url', 'css:idea-svg-css'],
    kw: '에스브이지 벡터 아이콘 로고 도형 그리기 일러스트 scalable vector graphics',
    mdn: 'Web/SVG/Element/svg',
  },
  {
    id: 'canvas', name: '<canvas>', ko: '그림판', cat: 'media', lv: 2, kind: 'el', box: 'inline',
    easy: 'JS 로 점, 선, 도형을 그리는 빈 그림판이에요. 태그만 두면 아무것도 보이지 않고, JS 로 그려야 나타나요.',
    pro: 'width 와 height 속성은 그림판의 픽셀 수이고 초깃값은 300 과 150 이에요. CSS 로 크기만 바꾸면 그림이 늘어나 흐려지니 속성으로 픽셀 수를 맞춰요. getContext(\'2d\') 로 그리기 도구(컨텍스트)를 받은 뒤 fillRect() 같은 메서드로 그려요. 그린 것은 요소가 아니라 픽셀이라서, 고치려면 지우고 다시 그려요.',
    tips: ['그린 내용은 화면 낭독기가 읽지 못해요. role="img" 와 aria-label 로 무엇을 그렸는지 알려 줘요.', '고해상도 화면에서는 devicePixelRatio 를 곱한 픽셀 수로 그려야 선명해요.', '아이콘이나 도형처럼 바뀌지 않는 그림은 svg 가 더 다루기 쉬워요.'],
    code: `<canvas id="board" width="160" height="100">파란 네모를 그린 그림판</canvas>
<script>
  const ctx = document.querySelector('#board').getContext('2d');
  ctx.fillStyle = '#3451c6';
  ctx.fillRect(30, 20, 100, 60);
</script>`,
    css: `canvas { border: 1px solid #9aa5e8; }`,
    attrs: [['width', '그림판의 가로 픽셀 수 (초깃값 300)', '160'], ['height', '그림판의 세로 픽셀 수 (초깃값 150)', '100']],
    parent: ['div', 'figure', 'section'], role: '없음',
    see: ['js:canvas-2d', 'svg', 'img', 'attr-width-height', 'script'],
    kw: '캔버스 그리기 게임 차트 그래프 픽셀 2d 애니메이션',
  },
  {
    id: 'iframe', name: '<iframe>', ko: '페이지 속 창', cat: 'embed', lv: 2, kind: 'el', box: 'inline',
    easy: '다른 웹 페이지를 지금 페이지 안의 작은 창에 띄워요. 지도나 영상처럼 다른 곳의 화면을 넣을 때 써요.',
    pro: 'src 에 적은 문서를 따로 돌아가는 별개의 페이지로 띄워요. srcdoc 에 HTML 을 바로 적으면 src 보다 먼저 써요. 출처가 다르면 서로의 DOM 을 읽을 수 없고, 기본 크기는 300×150 픽셀이에요. sandbox 를 값 없이 적으면 스크립트, 폼 보내기, 팝업이 모두 막혀요. allow-scripts 처럼 필요한 것만 값으로 적어 다시 열어요. allow 는 카메라, 전체 화면 같은 기능을 쓰게 해 주고, referrerpolicy 는 어디서 왔는지를 얼마나 알릴지 정해요. title 은 화면 낭독기가 읽는 창의 이름이에요.',
    tips: ['title 을 꼭 적어요. 화면 낭독기가 무엇이 든 창인지 알려 줄 수 있어요.', '많은 사이트가 X-Frame-Options 나 CSP 로 자기 페이지를 iframe 에 못 띄우게 막아 둬요.', 'allow-scripts 와 allow-same-origin 을 함께 주지 않아요. 같은 출처의 문서라면 sandbox 를 스스로 풀 수 있어요.'],
    code: `<iframe src="mountain.svg" title="산 그림" width="160" height="100"></iframe>
<iframe srcdoc="<p>서울은 맑고 18도예요.</p>" title="오늘의 날씨"
  width="160" height="100" sandbox loading="lazy"></iframe>`,
    view: `<iframe src="${PIC}" title="산 그림" width="160" height="100"></iframe>
<iframe srcdoc="<p>서울은 맑고 18도예요.</p>" title="오늘의 날씨" width="160" height="100"
  sandbox loading="lazy"></iframe>`,
    attrs: [['src · srcdoc', '넣을 문서의 주소, 또는 주소 대신 바로 적는 HTML'], ['title', '창의 이름 (화면 낭독기가 읽어요)'], ['sandbox', '안의 페이지가 할 수 있는 일을 막아요', 'allow-scripts · allow-forms'], ['allow', '쓰게 해 줄 기능', 'fullscreen · camera'], ['loading', '언제 받을지', 'eager · lazy'], ['referrerpolicy', '어디서 왔는지 얼마나 알릴지', 'no-referrer · origin']],
    parent: ['figure', 'div', 'section'], role: '없음',
    see: ['attr-loading', 'attr-target', 'embed', 'object', 'video', 'js:window', 'idea-iframe-safety'],
    kw: '아이프레임 프레임 유튜브 넣기 지도 넣기 임베드 외부 페이지 넣기',
  },
  {
    id: 'embed', name: '<embed>', ko: '파일 끼워 넣기', cat: 'embed', lv: 3, kind: 'el', box: 'inline', void: true,
    easy: '그림이나 PDF 같은 바깥 파일을 페이지 안에 끼워 넣어요. 예전에 플래시 같은 플러그인을 넣던 태그라서 요즘은 거의 쓰지 않아요.',
    pro: 'src 의 파일을 type 에 맞게 보여 줘요. 플러그인이 사라진 지금은 그림, SVG, PDF 처럼 브라우저가 스스로 보여 줄 수 있는 파일만 보여요. 닫는 태그가 없어서 보여 주지 못할 때 대신 보일 내용을 넣을 수 없어요. 그림은 img, 영상과 소리는 video 와 audio, 다른 문서는 iframe 으로 바꿔 써요.',
    tips: ['플래시는 2020년 말에 지원이 끝났어요. 옛 코드의 embed 는 바꿔야 해요.', 'PDF 는 휴대폰 브라우저에서 안 보일 수 있어요. 내려받기 링크를 함께 둬요.', '대신 보일 내용이 필요하면 object 를 써요.'],
    code: `<embed src="mountain.svg" type="image/svg+xml" width="160" height="100">`,
    view: `<embed src="${PIC}" type="image/svg+xml" width="160" height="100">`,
    attrs: [['src', '끼울 파일 주소'], ['type', '파일의 꼴 (MIME)', 'image/svg+xml · application/pdf'], ['width · height', '차지할 크기 (픽셀)']],
    parent: ['div', 'figure', 'p'], role: '없음',
    see: ['object', 'iframe', 'img', 'video', 'svg'],
    kw: '임베드 플러그인 플래시 flash swf pdf 넣기 옛날 태그',
  },
  {
    id: 'object', name: '<object>', ko: '바깥 파일 넣기', cat: 'embed', lv: 3, kind: 'el', box: 'inline',
    easy: '그림이나 PDF 같은 바깥 파일을 페이지 안에 넣어요. 보여 줄 수 없으면 태그 사이에 적은 내용을 대신 보여 줘요.',
    pro: '파일 주소는 src 가 아니라 data 에 적어요. type 을 적어 두면, 보여 줄 수 없는 꼴일 때 받아 보지 않고 바로 대신 보일 내용으로 넘어갈 수 있어요. embed 와 달리 닫는 태그가 있어서 대신 보일 내용을 넣을 수 있어요. 플러그인이 사라진 지금은 그림은 img, 영상은 video, 다른 문서는 iframe 으로 바꿔 쓰는 편이 나아요.',
    tips: ['주소는 data 속성에 적어요. object 에는 src 속성이 없어요.', '대신 보일 내용에 내려받기 링크를 넣어 두면 안 보일 때도 파일을 열 수 있어요.', '옛 코드의 param 태그는 플러그인에 값을 넘기던 것이라 이제는 뜻이 없어요.'],
    code: `<object data="mountain.svg" type="image/svg+xml" width="160" height="100">
  <p>그림을 보여 줄 수 없어요. <a href="mountain.svg">그림 파일 열기</a></p>
</object>`,
    view: `<object data="${PIC}" type="image/svg+xml" width="160" height="100">
  <p>그림을 보여 줄 수 없어요. <a href="mountain.svg">그림 파일 열기</a></p>
</object>`,
    attrs: [['data', '넣을 파일 주소'], ['type', '파일의 꼴 (MIME)', 'image/svg+xml · application/pdf'], ['width · height', '차지할 크기 (픽셀)'], ['name', '링크의 target 으로 가리킬 이름']],
    parent: ['div', 'figure', 'p'], child: ['p', 'a', 'img'], role: '없음',
    see: ['embed', 'iframe', 'img', 'video', 'attr-type'],
    kw: '오브젝트 플러그인 플래시 pdf 넣기 대체 내용 옛날 태그',
  },
  {
    id: 'math', name: '<math>', ko: '수식', cat: 'embed', lv: 3, kind: 'el', box: 'inline',
    easy: '분수나 제곱 같은 수식을 그림 없이 글자로 적어요. 수식 속의 숫자, 기호, 변수를 저마다 다른 태그로 감싸요.',
    pro: 'MathML 이라는 수식 전용 마크업이에요. mi 는 변수, mn 은 숫자, mo 는 기호, mfrac 은 분수, msup 은 위첨자, msqrt 는 제곱근이에요. 글자라서 확대해도 깨지지 않고, 화면 낭독기가 수식의 구조를 읽어 줄 수 있어요. 기본은 글 줄 안에 놓이고, display="block" 을 주면 줄을 따로 차지하며 가운데에 놓여요.',
    tips: ['mfrac 에는 분자와 분모를 차례로 하나씩 넣어요. 여러 개로 된 분자는 mrow 로 묶어요.', '한 글자짜리 mi 는 기울어진 글꼴로 보여요.', '긴 수식은 손으로 쓰기 어려워요. LaTeX 를 MathML 로 바꿔 주는 도구를 써요.'],
    code: `<p>
  원의 넓이는
  <math><mi>π</mi><msup><mi>r</mi><mn>2</mn></msup></math>
  이에요.
</p>
<math display="block">
  <mfrac><mn>1</mn><mn>2</mn></mfrac>
  <mo>+</mo>
  <mfrac><mn>1</mn><mn>3</mn></mfrac>
  <mo>=</mo>
  <mfrac><mn>5</mn><mn>6</mn></mfrac>
</math>`,
    attrs: [['display', '글 줄 안에 둘지, 줄을 따로 차지할지', 'inline · block']],
    parent: ['p', 'div', 'figure'], role: 'math',
    see: ['svg', 'sup', 'sub', 'var', 'figure'],
    kw: '수학 공식 분수 제곱 루트 mathml latex 방정식 수학 기호',
    mdn: 'Web/MathML/Element/math',
    since: 2023,
  },
  {
    id: 'details', name: '<details>', ko: '접고 펴는 상자', cat: 'active', lv: 2, kind: 'el', box: 'block',
    easy: '눌러서 펼치고 접는 상자예요. 처음에는 summary 에 적은 제목만 보이고, 누르면 안의 내용이 나타나요. JS 가 없어도 돼요.',
    pro: 'open 속성이 있으면 펼쳐진 상태이고, 누를 때마다 브라우저가 open 을 붙였다 뗐다 해요. 그때마다 toggle 이벤트가 일어나요. 같은 name 을 준 details 끼리는 하나를 펼치면 나머지가 저절로 접혀서 아코디언이 돼요. 이 name 은 2024년부터 주요 브라우저가 모두 지원해요. summary 가 없으면 브라우저가 정한 제목을 대신 붙여요.',
    tips: ['펼친 상태를 CSS 로 꾸밀 때는 details[open] 선택자를 써요.', '같은 name 으로 묶은 것은 두 개를 함께 펼칠 수 없어요. 따로 펼쳐야 하면 name 을 빼요.', '여닫을 때 무언가 하려면 toggle 이벤트를 들어요. click 을 쓰지 않아도 돼요.'],
    code: `<details name="faq" open>
  <summary>비가 오면 여행은 어떻게 해요?</summary>
  <p>하루 전까지 날짜를 바꿀 수 있어요.</p>
</details>
<details name="faq">
  <summary>무엇을 챙겨 가요?</summary>
  <p>우산, 충전기, 물병을 챙겨요.</p>
</details>`,
    attrs: [['open', '펼친 채로 시작해요'], ['name', '같은 이름끼리는 하나만 펼쳐져요', 'faq']],
    parent: ['main', 'section', 'article', 'div'], child: ['summary', 'p', 'ul'], role: 'group',
    see: ['summary', 'dialog', 'attr-popover', 'css:marker', 'css:sel-attr', 'attr-details-name', 'css:details-content', 'css:open'],
    kw: '디테일 아코디언 접기 펼치기 토글 FAQ 자주 묻는 질문 더보기 드롭다운 접었다펴기',
  },
  {
    id: 'summary', name: '<summary>', ko: '접는 상자의 제목', cat: 'active', lv: 2, kind: 'el', box: 'block',
    easy: 'details 의 맨 처음에 두는 제목이에요. 접혀 있을 때도 보이고, 누르면 details 가 펼쳐지거나 접혀요.',
    pro: 'details 안의 첫 번째 summary 만 여닫는 단추로 동작해요. 키보드의 Enter 와 Space 로도 눌리고 초점도 받아요. 브라우저는 summary 를 list-item 으로 그려서 앞의 세모가 ::marker 예요. 사파리는 18.4 부터 그래요.',
    tips: ['세모를 없애려면 list-style: none 을 줘요. 사파리 18.3 까지는 ::-webkit-details-marker 도 숨겨야 했어요.', '제목 안에 링크나 단추를 넣지 않아요. 무엇이 눌릴지 헷갈려요.', '여닫기는 브라우저가 해 주니 summary 에 click 이벤트를 따로 걸지 않아요.'],
    code: `<details>
  <summary>준비물</summary>
  <p>우산, 충전기, 물병, 지도, 모자</p>
</details>`,
    parent: ['details'], child: ['span', 'strong', 'img'],
    see: ['details', 'css:marker', 'css:list-style', 'css:cursor', 'button'],
    kw: '서머리 요약 제목 접기 펼치기 세모 화살표 아코디언 제목',
  },
  {
    id: 'dialog', name: '<dialog>', ko: '대화 상자', cat: 'active', lv: 2, kind: 'el', box: 'etc',
    easy: '알림이나 확인 창처럼 페이지 위에 뜨는 상자예요. 평소에는 숨어 있다가 열면 나타나요.',
    pro: 'JS 의 showModal() 로 열면 모달(뒤를 막고 뜨는 창)이 돼요. 맨 위층(top layer)에 뜨고 뒤의 페이지는 누를 수 없어요. 뒤를 덮는 막은 CSS 의 ::backdrop 으로 꾸며요. 이때 Esc 로 닫을 수 있고, 초점도 브라우저가 상자 안으로 옮겨요. open 속성이나 show() 로 열면 모달이 아니라서 뒤의 페이지도 그대로 쓸 수 있어요. 안의 form 에 method="dialog" 를 적으면 보낼 때 상자가 닫혀요. 이때 누른 단추의 value 가 returnValue 에 남아요.',
    tips: ['모달로 쓰려면 open 속성 대신 showModal() 로 열어요. open 으로는 뒤가 막히지 않아요.', 'dialog 에 display: flex 를 주면 닫혀 있어도 보여요. dialog[open] 에만 줘요.', '닫히면 close 이벤트가 일어나요. 무엇을 눌렀는지는 returnValue 로 알아봐요.'],
    code: `<dialog open>
  <p>여행 기록을 저장했어요.</p>
  <form method="dialog">
    <button value="ok">닫기</button>
  </form>
</dialog>`,
    attrs: [['open', '열린 채로 보여요 (모달은 아니에요)'], ['method="dialog"', '안의 form 에 적어요. 보내면 상자가 닫혀요']],
    parent: ['body', 'main', 'div'], child: ['form', 'p', 'button', 'h1'], role: 'dialog',
    see: ['js:dialog-show-modal', 'js:event-dialog-close', 'css:backdrop', 'css:modal', 'attr-closedby', 'attr-command', 'attr-popover', 'form'],
    kw: '다이얼로그 모달 팝업 레이어 확인 창 알림 창 대화창 modal',
    since: 2022,
  },
  {
    id: 'script', name: '<script>', ko: 'JS 넣기', cat: 'script', lv: 1, kind: 'el', box: 'hidden', nosee: true,
    easy: 'JS 코드를 페이지에 넣어요. 태그 사이에 코드를 바로 적거나, src 에 JS 파일의 주소를 적어요.',
    pro: '보통 script 를 만나면 HTML 읽기를 멈추고 코드를 받아 바로 실행해요. 그래서 head 에 그냥 두면 아직 읽지 않은 body 의 요소를 찾지 못해요. body 끝에 두거나 defer 를 붙여요. defer 는 받는 동안 HTML 을 계속 읽고, 다 읽은 뒤 적힌 차례대로 실행해요. async 는 다 받는 대로 차례 없이 실행해요. type="module" 은 import 를 쓸 수 있고 defer 처럼 늦게 실행돼요.',
    tips: ['src 를 적은 script 는 태그 사이의 코드를 실행하지 않아요. 둘로 나눠 써요.', '모듈이 아닌 script 에서 defer 와 async 는 src 가 있을 때만 뜻이 있어요.', '<script src="app.js" /> 처럼 줄여 쓰면 닫히지 않아요. </script> 를 꼭 적어요.'],
    code: `<p id="weather">날씨를 불러오는 중이에요.</p>
<script>
  document.querySelector('#weather').textContent = '서울은 맑고 18도예요.';
</script>`,
    attrs: [['src', 'JS 파일 주소', 'app.js'], ['defer', '문서를 다 읽은 뒤 차례대로 실행해요'], ['async', '다 받는 대로 바로 실행해요'], ['type', '스크립트의 종류', 'module · importmap'], ['integrity', '받은 파일이 바뀌지 않았는지 확인하는 값'], ['crossorigin', '다른 출처의 파일을 CORS 로 받아요', 'anonymous']],
    parent: ['head', 'body'], role: '없음',
    see: ['attr-defer', 'attr-async', 'attr-nomodule', 'attr-blocking', 'noscript', 'head', 'js:module-script', 'js:event-load'],
    kw: 'js파일 스크립트 자바스크립트 javascript js 연결 외부 js 파일 defer async',
  },
  {
    id: 'noscript', name: '<noscript>', ko: 'JS 없을 때 내용', cat: 'script', lv: 3, kind: 'el', box: 'hidden', nosee: true,
    easy: 'JS 가 꺼진 브라우저에서만 보이는 내용이에요. JS 가 켜져 있으면 태그 안의 것은 없는 것처럼 다뤄요.',
    pro: 'body 안에서는 아무 내용이나 넣을 수 있고, head 안에서는 link, style, meta 만 넣을 수 있어요. JS 가 켜져 있으면 안의 내용을 글자로만 읽어서 요소를 만들지 않아요. JS 파일을 받지 못했거나 오류가 난 경우에도 JS 는 켜진 것이라 noscript 는 보이지 않아요.',
    tips: ['개발자 도구에서 JS 를 꺼 보면 noscript 가 어떻게 보이는지 확인할 수 있어요.', '중요한 내용은 JS 없이도 보이게 HTML 에 먼저 두는 편이 더 튼튼해요.'],
    code: `<noscript>
  <p>도시 찾기는 JS 를 켜야 쓸 수 있어요.</p>
</noscript>
<p>나의 여행 기록</p>`,
    parent: ['head', 'body'], child: ['p', 'a', 'link', 'style'], role: '없음',
    see: ['script', 'head', 'body', 'link', 'style', 'css:mq-scripting'],
    kw: '노스크립트 자바스크립트 꺼짐 비활성화 js 끔 대체 내용',
  },
  {
    id: 'template', name: '<template>', ko: '복사해 쓸 틀', cat: 'script', lv: 3, kind: 'el', box: 'hidden', nosee: true,
    easy: '화면에 보이지 않는 HTML 틀이에요. 같은 꼴의 목록이나 카드를 JS 로 여러 번 찍어 낼 때 이 틀을 복사해서 써요.',
    pro: '안의 내용은 문서 밖의 content(DocumentFragment)에 따로 담겨요. 그래서 그려지지도, querySelector 로 찾아지지도 않아요. 안의 그림도 받지 않고 script 도 실행하지 않아요. JS 에서 content.cloneNode(true) 로 복사한 뒤 원하는 곳에 붙여요. ul 이나 tbody 처럼 넣을 수 있는 태그가 정해진 곳에도 둘 수 있어요.',
    tips: ['template 자체를 붙이지 말고 content 를 복사해서 붙여요.', '복사한 조각은 붙이는 순간 속이 비어요. 붙이기 전에 글자를 먼저 채워요.', 'cloneNode 에 true 를 빼면 속은 빼고 빈 조각만 복사돼요.'],
    code: `<ul id="cities"></ul>
<template id="row">
  <li><b class="city"></b> <span class="weather"></span></li>
</template>
<script>
  const row = document.querySelector('#row').content.cloneNode(true);
  row.querySelector('.city').textContent = '제주';
  row.querySelector('.weather').textContent = '비, 12도';
  document.querySelector('#cities').append(row);
</script>`,
    attrs: [['shadowrootmode', 'JS 없이 그림자 DOM 을 만들어요', 'open · closed']],
    parent: ['body', 'head', 'ul', 'tbody'], child: ['li', 'tr', 'div', 'slot'], role: '없음',
    see: ['js:template-clone', 'slot', 'script', 'js:clone-node', 'js:document-fragment'],
    kw: '템플릿 틀 복제 반복 목록 만들기 카드 찍어 내기 웹 컴포넌트',
  },
  {
    id: 'slot', name: '<slot>', ko: '끼워 넣을 자리', cat: 'script', lv: 3, kind: 'el', box: 'hidden', nosee: true,
    easy: '직접 만든 태그(웹 컴포넌트)의 틀 안에 비워 둔 자리예요. 그 태그를 쓰는 쪽에서 넣은 내용이 이 자리에 나타나요.',
    pro: '그림자 DOM(shadow DOM) 안에서만 자리로 동작해요. 바깥 요소에 slot="sky" 처럼 적으면 name 이 같은 slot 에 보이고, 이름 없는 내용은 이름 없는 slot 에 모여요. 넣은 것이 없으면 slot 태그 사이의 기본 내용이 보여요. slot 자체는 display: contents 라서 상자를 만들지 않아요. 들어온 요소는 바깥 문서의 CSS 로 꾸미고, 그림자 DOM 안에서는 ::slotted() 로 꾸며요.',
    tips: ['slot 속성은 컴포넌트 요소의 바로 아래 자식에만 붙여요.', '이름이 맞는 slot 이 없으면 그 내용은 화면에 보이지 않아요.', '그림자 DOM 은 JS 의 attachShadow() 로 만들거나, template 의 shadowrootmode 로 만들어요.'],
    code: `<template id="card">
  <p>오늘의 날씨: <slot name="sky">알 수 없음</slot></p>
</template>
<weather-card><b slot="sky">맑음</b></weather-card>
<weather-card></weather-card>
<script>
  customElements.define('weather-card', class extends HTMLElement {
    constructor() {
      super();
      const tpl = document.querySelector('#card');
      this.attachShadow({ mode: 'open' }).append(tpl.content.cloneNode(true));
    }
  });
</script>`,
    attrs: [['name', '자리의 이름 (바깥 요소의 slot 속성과 짝)', 'sky']],
    parent: ['template', 'p', 'div'], role: '없음',
    see: ['template', 'script', 'js:template-clone', 'js:query-selector', 'css:has-slotted', 'js:event-slotchange'],
    kw: '슬롯 웹 컴포넌트 shadow dom 섀도 돔 그림자 돔 커스텀 요소 자리 끼우기',
  },
] satisfies HtmlEntry[]

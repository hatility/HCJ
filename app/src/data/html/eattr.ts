// 요소별 속성: 정해진 태그에서만 뜻이 있어요
import type { HtmlEntry } from '../../types'
import { BEEP, PIC, PIC2 } from '../stage'

export default [
  {
    id: 'attr-href', name: 'href', ko: '갈 곳의 주소', cat: 'eattr', lv: 1, kind: 'attr',
    easy: 'a 태그가 갈 곳을 정해요. 다른 사이트의 주소도, 같은 페이지 안의 자리도 적을 수 있어요.',
    pro: '상대 주소는 지금 문서의 주소를 기준으로 풀고, base 태그가 있으면 그 주소가 기준이에요. #id 는 같은 문서에서 그 id 가 붙은 요소로 가요. href 가 없는 a 는 링크가 아니라서 초점을 받지 않아요. link, area, base 태그에도 써요.',
    tips: ['href="#" 로 단추 흉내를 내지 않아요. 페이지를 옮기지 않는 일은 button 에 맡겨요.', '/ 로 시작하면 사이트의 맨 위에서부터, 아니면 지금 문서가 있는 폴더에서부터 찾아요.', '# 만 적거나 #top 을 적으면 문서의 맨 위로 가요.'],
    code: `<a href="https://example.com">다른 사이트로 가기</a>
<a href="#weather">오늘의 날씨로 내려가기</a>
<a href="mailto:hello@example.com">메일 보내기</a>
<a>href 가 없으면 링크가 아니에요</a>
<h2 id="weather">오늘의 날씨</h2>`,
    css: `a { display: block; }
:target { background: #ffd65a; }`,
    attrs: [['https://example.com/jeju', '다른 사이트까지 적는 전체 주소 (절대 주소)'], ['/jeju.html', '사이트의 맨 위에서부터 찾는 주소'], ['travel/jeju.html', '지금 문서가 있는 폴더에서부터 찾는 주소 (상대 주소)'], ['#weather', '같은 페이지에서 id 가 weather 인 곳'], ['mailto:hello@example.com', '메일 쓰기 창을 열어요'], ['tel:+82-2-123-4567', '전화를 걸어요']],
    mdn: 'Web/HTML/Element/a#href',
    see: ['a', 'attr-target', 'attr-download', 'link', 'base', 'css:target', 'idea-fragment-links', 'idea-special-links'],
    kw: '링크 주소 url 하이퍼링크 이동 경로 앵커 메일 전화',
  },
  {
    id: 'attr-target', name: 'target', ko: '링크를 열 곳', cat: 'eattr', lv: 2, kind: 'attr',
    easy: 'a 태그의 링크를 어디에 열지 정해요. _blank 를 적으면 새 탭에 열리고, 안 적으면 지금 보던 탭에서 열려요.',
    pro: '초깃값은 _self 예요. _blank 로 열면 요즘 브라우저는 rel="noopener" 를 적은 것처럼 다뤄요. 그래서 새 탭이 window.opener 로 원래 페이지를 건드리지 못해요. 그 밖의 이름을 적으면 그 이름을 가진 창이나 iframe 에 열고, 없으면 그 이름으로 새 탭을 만들어요. form, area, base 에도 써요.',
    tips: ['새 탭은 꼭 필요할 때만 써요. 뒤로 가기로 돌아올 수 없어서 길을 잃기 쉬워요.', '새 탭에 열리는 링크는 글에 ‘(새 탭)’ 이라고 알려 주면 좋아요.', '새 탭에서 window.opener 를 꼭 써야 하면 rel="opener" 를 적어요.'],
    code: `<a href="https://example.com">지금 탭에서 열기</a>
<a href="https://example.com" target="_blank">새 탭에서 열기</a>`,
    attrs: [['_self', '지금 보던 곳에 열어요 (초깃값)'], ['_blank', '새 탭에 열어요'], ['_parent', 'iframe 안에서 바로 위 문서에 열어요'], ['_top', 'iframe 안에서 맨 위 문서에 열어요'], ['이름', '그 이름을 가진 창이나 iframe 에 열어요', 'preview']],
    mdn: 'Web/HTML/Element/a#target',
    see: ['a', 'attr-href', 'attr-rel', 'iframe', 'form', 'base', 'idea-link-safety', 'rel-noopener'],
    kw: '새탭 새탭으로열기 새 탭 새 창 새창 새창으로열기 타깃 타겟 blank 열기',
  },
  {
    id: 'attr-rel', name: 'rel', ko: '링크와의 관계', cat: 'eattr', lv: 2, kind: 'attr',
    easy: 'a 태그와 link 태그에서, 이 문서와 가리키는 곳이 어떤 사이인지 알려 줘요. link 는 rel 을 보고 그 파일이 CSS 인지 아이콘인지 알아요.',
    pro: '값은 띄어쓰기로 여러 개 적을 수 있고, 쓸 수 있는 값은 태그마다 달라요. noreferrer 는 어디서 왔는지(Referer)를 보내지 않고 noopener 도 함께 적용해요. nofollow 와 external 은 브라우저의 동작을 바꾸지 않고 검색 엔진 같은 프로그램이 읽어요. area 와 form 에도 써요.',
    tips: ['link 에서 rel 을 빼면 아무 일도 일어나지 않아요.', 'target="_blank" 에는 요즘 브라우저가 noopener 를 알아서 적용해요.', 'preload 는 as 로 파일의 종류를 함께 적어요.'],
    code: `<a href="/diary">나의 여행 기록</a>
<a href="https://example.com" rel="external noreferrer" target="_blank">
  날씨 정보 사이트
</a>
<a href="https://example.com/blog" rel="nofollow">여행자가 남긴 링크</a>`,
    css: `a { display: block; }
a[rel~="external"]::after {
  content: " (다른 사이트)";
  color: #b3400a;
}`,
    attrs: [['noopener', '새 탭이 window.opener 로 원래 페이지를 건드리지 못하게 해요'], ['noreferrer', '어느 페이지에서 왔는지 알리지 않아요'], ['nofollow', '이 링크를 보증하지 않는다고 검색 엔진에 알려요'], ['external', '다른 사이트로 가는 링크라고 표시해요'], ['stylesheet', 'link 에서 CSS 파일을 불러와요'], ['icon', 'link 에서 탭에 보이는 작은 그림을 정해요'], ['preload', 'link 에서 곧 쓸 파일을 미리 받아 둬요'], ['canonical', 'link 에서 이 페이지의 대표 주소를 알려요']],
    see: ['a', 'link', 'attr-href', 'attr-target', 'rel-nofollow', 'idea-link-safety', 'rel-noopener', 'rel-noreferrer'],
    kw: '관계 릴 noopener noreferrer nofollow 스타일시트 파비콘 검색엔진',
    mdn: 'Web/HTML/Attributes/rel',
  },
  {
    id: 'attr-download', name: 'download', ko: '링크로 내려받기', cat: 'eattr', lv: 2, kind: 'attr',
    easy: 'a 태그의 링크를 누르면 열지 않고 파일로 내려받게 해요. 값을 적으면 그 이름으로 저장돼요.',
    pro: '같은 출처의 주소와 blob:, data: 주소에서만 동작해요. 다른 출처의 주소에 적으면 무시되고 평소처럼 열려요. 서버가 Content-Disposition 머리말로 파일 이름을 보내면 그 이름이 먼저 쓰여요.',
    tips: ['다른 사이트에 있는 파일은 download 를 적어도 그냥 열려요.', '값 없이 download 만 적으면 원래 파일 이름으로 받아요.', 'JS 로 만든 내용은 Blob 주소를 href 에 넣고 download 로 이름을 붙여요.'],
    code: `<a href="jeju-map.pdf">제주 지도 열어 보기</a>
<a href="jeju-map.pdf" download>제주 지도 내려받기</a>
<a href="jeju-map.pdf" download="제주 여행 지도.pdf">이름을 바꿔 내려받기</a>`,
    css: `a { display: block; }`,
    attrs: [['download', '값 없이 적으면 원래 파일 이름으로 받아요'], ['download="제주 지도.pdf"', '적은 이름으로 저장해요']],
    mdn: 'Web/HTML/Element/a#download',
    see: ['a', 'attr-href', 'attr-target', 'js:blob-file'],
    kw: '다운로드 파일 저장 받기 첨부',
  },
  {
    id: 'attr-src', name: 'src', ko: '불러올 파일 주소', cat: 'eattr', lv: 1, kind: 'attr',
    easy: 'img 태그가 보여 줄 그림 파일의 주소를 적어요. script, video, audio, iframe 도 src 에 적힌 파일을 불러와요.',
    pro: 'href 는 다른 곳을 가리키기만 하지만 src 는 그 파일을 받아 와 이 자리에 넣어요. 상대 주소는 지금 문서의 주소를 기준으로 풀어요. 받지 못하면 img 는 alt 글을 보여 주고 error 이벤트가 일어나요. source, track, embed, input type="image" 에도 써요.',
    tips: ['파일 이름은 대소문자와 확장자까지 똑같이 적어요. 내 컴퓨터에서는 보이다가 서버에 올리면 깨지는 일이 많아요.', 'C:\\ 로 시작하는 내 컴퓨터 경로를 적으면 다른 사람에게는 보이지 않아요.', 'src 를 적은 script 는 태그 안에 쓴 코드를 실행하지 않아요.'],
    code: `<img src="mountain.svg" alt="해가 뜬 산" width="160" height="100">
<img src="night.svg" alt="달이 뜬 밤의 산" width="100" height="140">`,
    view: `<img src="${PIC}" alt="해가 뜬 산" width="160" height="100">
<img src="${PIC2}" alt="달이 뜬 밤의 산" width="100" height="140">`,
    attrs: [['jeju.png', '이 문서와 같은 폴더에 있는 파일'], ['images/jeju.png', '아래 폴더 images 안에 있는 파일'], ['../jeju.png', '한 단계 위 폴더에 있는 파일'], ['/images/jeju.png', '사이트의 맨 위에서부터 찾는 주소'], ['https://example.com/jeju.png', '다른 사이트에 있는 파일의 전체 주소'], ['data:image/png;base64,…', '파일 내용을 주소 안에 통째로 담아요']],
    mdn: 'Web/HTML/Element/img#src',
    see: ['img', 'attr-alt', 'attr-srcset', 'attr-href', 'script', 'iframe'],
    kw: '소스 경로 이미지 주소 파일 불러오기 엑박 그림이 안 보여요',
  },
  {
    id: 'attr-alt', name: 'alt', ko: '그림을 대신하는 글', cat: 'eattr', lv: 1, kind: 'attr',
    easy: 'img 태그의 그림을 볼 수 없을 때 대신 보여 주거나 읽어 주는 글이에요. 그림이 전하는 뜻을 말로 풀어 적어요.',
    pro: '화면 낭독기가 읽고, 그림을 받지 못했을 때 그 자리에 보이고, 검색 엔진이 그림을 이해하는 데 써요. 생김새보다 그 자리에서 그림이 하는 일을 적고, 링크 안의 그림이면 갈 곳을 적어요. 꾸밈용 그림은 alt="" 로 비워야 낭독기가 건너뛰어요. 속성을 아예 빼면 파일 이름을 읽기도 해요.',
    tips: ['‘~의 그림’, ‘~ 사진’ 이라고 적지 않아요. 그림이라는 것은 낭독기가 이미 알려 줘요.', '꾸밈용 그림도 alt 를 빼지 말고 alt="" 로 비워 둬요.', '그림 안에 글자가 있으면 그 글자를 alt 에 그대로 옮겨 적어요.'],
    code: `<img src="mountain.svg" alt="해가 뜬 산" width="160" height="100">
<img src="missing.png" alt="비 오는 날의 제주 바다" width="160" height="100">`,
    view: `<img src="${PIC}" alt="해가 뜬 산" width="160" height="100">
<img src="missing.png" alt="비 오는 날의 제주 바다" width="160" height="100">`,
    attrs: [['그림을 풀어 쓴 글', '그림이 전하는 뜻을 한 문장으로 적어요', '해가 뜬 산'], ['""', '꾸밈용 그림이라는 뜻이에요. 화면 낭독기가 건너뛰어요']],
    mdn: 'Web/HTML/Element/img#alt',
    see: ['img', 'attr-src', 'figcaption', 'idea-a11y', 'attr-aria', 'attr-title', 'idea-alt-text', 'css:pick-no-alt'],
    kw: '대체 텍스트 알트 접근성 스크린리더 화면 낭독기 엑박',
  },
  {
    id: 'attr-width-height', name: 'width · height', ko: '너비와 높이', cat: 'eattr', lv: 2, kind: 'attr',
    easy: 'img 태그의 그림이 차지할 너비와 높이를 숫자로 적어요. 미리 적어 두면 그림이 뜨기 전에도 자리가 잡혀서 화면이 밀리지 않아요.',
    pro: '브라우저는 두 값으로 가로세로 비율을 먼저 구해 둬요. 그래서 CSS 로 width: 100%; height: auto 를 줘도 그림을 받기 전에 높이가 잡혀요. 이것이 레이아웃 이동(CLS)을 줄여요. CSS 의 width 와 height 가 있으면 CSS 가 이겨요. video, iframe, canvas 에도 쓰고, canvas 에서는 그림판의 픽셀 수를 정해요.',
    tips: ['px 을 붙이지 않아요. width="160" 처럼 숫자만 적어요.', '그림 파일의 실제 비율과 같은 비율로 적어요.', 'CSS 로 너비만 바꿀 때는 height: auto 를 함께 줘야 그림이 찌그러지지 않아요.'],
    code: `<img src="mountain.svg" alt="해가 뜬 산" width="160" height="100">
<img src="mountain.svg" alt="해가 뜬 산" width="80" height="50">`,
    view: `<img src="${PIC}" alt="해가 뜬 산" width="160" height="100">
<img src="${PIC}" alt="해가 뜬 산" width="80" height="50">`,
    attrs: [['width', '너비. 단위 없이 픽셀 숫자만 적어요', '160'], ['height', '높이. 단위 없이 픽셀 숫자만 적어요', '100']],
    mdn: 'Web/HTML/Element/img#width',
    see: ['img', 'video', 'canvas', 'css:aspect-ratio', 'css:width', 'css:object-fit'],
    kw: '크기 가로 세로 화면 밀림 레이아웃 이동 CLS 비율 덜컹 이미지크기 이미지크기조절',
  },
  {
    id: 'attr-loading', name: 'loading', ko: '그림을 받는 때', cat: 'eattr', lv: 2, kind: 'attr',
    easy: 'img 태그의 그림을 언제 받을지 정해요. lazy 를 적으면 스크롤해서 그림 가까이 왔을 때 받기 때문에 첫 화면이 빨리 떠요.',
    pro: '값은 eager(초깃값)와 lazy 예요. lazy 는 그림이 뷰포트에서 브라우저가 정한 거리 안에 들어오면 받기 시작해요. iframe 에도 쓸 수 있어요. JS 가 꺼져 있으면 lazy 가 동작하지 않고 바로 받아요.',
    tips: ['첫 화면에 보이는 그림에는 쓰지 않아요. 오히려 늦게 떠요.', 'width 와 height 를 함께 적어요. 안 적으면 그림이 뜰 때 화면이 밀려요.', 'CSS 의 background-image 에는 쓸 수 없어요.'],
    code: `<img src="mountain.svg" alt="해가 뜬 산" width="160" height="100">
<p>첫 화면의 그림은 바로 받아요.</p>
<img src="night.svg" alt="달이 뜬 밤의 산" width="100" height="140"
  loading="lazy">
<p>아래쪽 그림은 스크롤해서 가까이 왔을 때 받아요.</p>`,
    view: `<img src="${PIC}" alt="해가 뜬 산" width="160" height="100">
<p>첫 화면의 그림은 바로 받아요.</p>
<img src="${PIC2}" alt="달이 뜬 밤의 산" width="100" height="140" loading="lazy">
<p>아래쪽 그림은 스크롤해서 가까이 왔을 때 받아요.</p>`,
    attrs: [['lazy', '화면 가까이 왔을 때 받아요'], ['eager', '바로 받아요 (초깃값)']],
    mdn: 'Web/HTML/Element/img#loading',
    see: ['img', 'iframe', 'attr-width-height', 'attr-srcset', 'js:intersection-observer'],
    kw: '지연 로딩 레이지 lazy 늦게 불러오기 속도 성능',
    since: 2022,
  },
  {
    id: 'attr-srcset', name: 'srcset · sizes', ko: '화면에 맞는 그림', cat: 'eattr', lv: 3, kind: 'attr',
    easy: 'img 태그에 크기가 다른 그림 파일을 여러 개 알려 줘요. 브라우저가 화면에 맞는 것 하나만 골라서 받아요.',
    pro: 'srcset 은 주소와 서술자를 한 짝으로, 쉼표로 나열해요. 서술자가 1x, 2x 면 화면의 픽셀 밀도로 골라요. 480w 처럼 파일의 실제 너비를 적으면 sizes 에 적힌 표시 너비와 견줘 골라요. w 를 쓰면 sizes 를 꼭 적어야 하고, 없으면 100vw 로 봐요. x 와 w 는 한 srcset 안에서 섞을 수 없어요. 어느 것을 받을지는 브라우저가 정해요.',
    tips: ['w 는 그림 파일의 실제 가로 픽셀 수예요. 화면에 보일 크기가 아니에요.', 'src 는 꼭 남겨 둬요. srcset 을 모르는 프로그램이 src 를 써요.', '화면에 따라 그림의 내용을 바꾸려면 picture 와 source 를 써요.'],
    code: `<img src="mountain.png" srcset="mountain.png 1x, mountain-2x.png 2x"
  alt="해가 뜬 산" width="160" height="100">
<img src="mountain-480.png"
  srcset="mountain-480.png 480w, mountain-960.png 960w"
  sizes="(max-width: 600px) 100vw, 480px"
  alt="해가 뜬 산" width="480" height="300">`,
    view: `<img src="${PIC}" srcset="${PIC}" alt="해가 뜬 산" width="160" height="100">
<img src="${PIC}" srcset="${PIC}" alt="해가 뜬 산" width="480" height="300">`,
    css: `img {
  max-width: 100%;
  height: auto;
}`,
    attrs: [['srcset', '그림 후보들. 주소 뒤에 2x 나 480w 를 붙여 쉼표로 나열해요', 'a.png 1x, b.png 2x'], ['sizes', '그림이 화면에서 차지할 너비. % 는 쓸 수 없어요', '(max-width: 600px) 100vw, 480px'], ['1x · 2x', '화면의 픽셀 밀도에 맞춰 골라요'], ['480w', '그림 파일의 실제 가로 픽셀 수예요. sizes 와 견줘 골라요']],
    mdn: 'Web/HTML/Element/img#srcset',
    see: ['img', 'picture', 'source', 'attr-src', 'attr-width-height', 'css:mq-width', 'attr-sizes'],
    kw: '반응형 이미지 레티나 고해상도 해상도 소스셋 선명',
  },
  {
    id: 'attr-controls', name: 'controls', ko: '재생 단추 보이기', cat: 'eattr', lv: 2, kind: 'attr',
    easy: 'video 와 audio 태그에 재생 단추와 소리 조절 막대를 보여 줘요. audio 는 controls 가 없으면 화면에 아예 보이지 않아요.',
    pro: '불리언 속성이에요. 조작 막대의 생김새는 브라우저마다 달라요. controls 가 없는 audio 는 display: none 으로 그려지고 video 는 영상만 보여요. 직접 만든 단추를 쓰려면 controls 를 빼고 JS 의 play() 와 pause() 를 불러요. controlslist="nodownload" 로 내려받기 단추를 숨기는 것은 크롬 계열에서만 되고, 영상을 지켜 주지도 못해요.',
    tips: ['controls 없이 autoplay 만 쓰면 사용자가 멈출 방법이 없어요.', '단추 모양을 바꾸려면 controls 를 빼고 button 과 JS 로 직접 만들어요.'],
    code: `<p>controls 가 있어요.</p>
<audio src="beep.wav" controls></audio>
<p>controls 가 없어요. 아무것도 보이지 않아요.</p>
<audio src="beep.wav"></audio>`,
    view: `<p>controls 가 있어요.</p>
<audio src="${BEEP}" controls></audio>
<p>controls 가 없어요. 아무것도 보이지 않아요.</p>
<audio src="${BEEP}"></audio>`,
    attrs: [['controls', '값 없이 이름만 적어요. 있으면 켜지고 지우면 꺼져요']],
    mdn: 'Web/HTML/Element/video#controls',
    see: ['audio', 'video', 'attr-autoplay', 'attr-poster', 'track'],
    kw: '컨트롤 재생 막대 플레이어 소리 조절 볼륨 비디오 다운로드 막기 내려받기 단추 숨기기 controlslist nodownload disablepictureinpicture disableremoteplayback',
  },
  {
    id: 'attr-autoplay', name: 'autoplay · muted · loop', ko: '저절로 재생', cat: 'eattr', lv: 2, kind: 'attr',
    easy: 'video 와 audio 태그에서 페이지가 열리면 저절로 재생하게 해요. muted 는 소리를 끈 채로 시작하고, loop 는 끝나면 처음부터 다시 틀어요.',
    pro: '요즘 브라우저는 소리가 나는 자동 재생을 막아요. 그래서 autoplay 는 muted 와 함께 적어야 믿고 쓸 수 있어요. 사용자가 그 사이트에서 이미 무언가를 눌렀다면 소리가 있어도 재생되기도 해요. 아이폰의 사파리는 playsinline 이 없는 영상을 전체 화면으로만 틀어요. 그래서 배경 영상에는 autoplay, muted, loop, playsinline 을 함께 적어요. 막혔는지는 play() 가 돌려주는 프로미스가 거부되는지로 알 수 있어요.',
    tips: ['muted 없이 autoplay 만 적으면 재생이 막히는 일이 많아요.', '계속 움직이는 영상에는 멈출 방법을 줘요. controls 를 적거나 멈춤 단추를 둬요.', 'muted 속성은 처음 상태만 정해요. 지금 소리가 꺼졌는지는 JS 의 el.muted 로 읽어요.'],
    code: `<p>muted 와 loop 가 있어서 소리 없이 저절로 되풀이해요.</p>
<audio src="beep.wav" autoplay muted loop controls></audio>
<p>소리가 나는 자동 재생은 브라우저가 막기도 해요.</p>
<audio src="beep.wav" autoplay controls></audio>`,
    view: `<p>muted 와 loop 가 있어서 소리 없이 저절로 되풀이해요.</p>
<audio src="${BEEP}" autoplay muted loop controls></audio>
<p>소리가 나는 자동 재생은 브라우저가 막기도 해요.</p>
<audio src="${BEEP}" autoplay controls></audio>`,
    attrs: [['autoplay', '열리자마자 재생해요'], ['muted', '소리를 끈 채로 시작해요'], ['loop', '끝나면 처음부터 다시 틀어요'], ['playsinline', '아이폰에서 영상을 전체 화면이 아닌 제자리에서 틀어요']],
    mdn: 'Web/HTML/Element/video#autoplay',
    see: ['video', 'audio', 'attr-controls', 'attr-poster', 'css:mq-prefers-reduced-motion', 'attr-loop-muted', 'attr-preload'],
    kw: '자동 재생 오토플레이 음소거 반복 재생 무한 반복 배경 영상 playsinline 소리 끄기',
  },
  {
    id: 'attr-poster', name: 'poster', ko: '재생 전 그림', cat: 'eattr', lv: 2, kind: 'attr',
    easy: 'video 태그에서 영상을 틀기 전에 보여 줄 그림의 주소를 적어요. 적지 않으면 영상의 첫 장면이나 빈 화면이 보여요.',
    pro: '영상의 첫 장면을 받기 전이나 재생을 시작하기 전까지 그 자리에 보여요. 재생을 시작하면 사라지고, 멈춰도 다시 나오지 않아요. 그림은 비율을 지킨 채 video 의 크기 안에 맞춰 들어가서, 비율이 다르면 위아래나 양옆이 비어요. preload="none" 과 함께 쓰면 영상을 받지 않고도 자리를 채울 수 있어요. audio 에는 없는 속성이에요.',
    tips: ['그림의 비율을 영상과 같게 맞춰요. 다르면 빈 띠가 생겨요.', 'poster 의 그림에는 alt 가 없어요. 무엇을 담은 영상인지는 글로 따로 알려 줘요.', '영상의 첫 장면이 검은 화면이면 poster 를 꼭 적어요.'],
    code: `<p>poster 가 없어요.</p>
<video controls width="160" height="100" src="jeju.mp4"></video>
<p>poster 가 있어요.</p>
<video controls width="160" height="100" src="jeju.mp4"
  poster="mountain.svg"></video>`,
    attrs: [['그림 주소', '재생하기 전에 보여 줄 그림 파일', 'mountain.svg']],
    mdn: 'Web/HTML/Element/video#poster',
    see: ['video', 'attr-autoplay', 'attr-controls', 'attr-src', 'attr-width-height', 'css:object-fit'],
    kw: '포스터 썸네일 미리보기 영상 표지 대표 이미지 커버 이미지',
  },
  {
    id: 'attr-defer', name: 'defer · async', ko: '스크립트 실행 때', cat: 'eattr', lv: 2, kind: 'attr',
    easy: 'script 태그에서 JS 파일을 받는 동안 페이지 읽기를 멈추지 않게 해요. defer 는 페이지를 다 읽은 뒤 적힌 차례대로, async 는 받는 대로 바로 실행해요.',
    pro: '둘 다 없으면 브라우저는 script 를 만나는 순간 받고 실행하느라 HTML 읽기를 멈춰요. defer 는 문서를 다 읽은 뒤 DOMContentLoaded 바로 앞에서 적힌 차례대로 실행해요. async 는 받기를 마치는 대로 실행해서 차례가 정해지지 않아요. 보통 script 에서는 둘 다 src 가 있을 때만 뜻이 있어요. type="module" 은 defer 가 기본이라 적지 않아도 되고, 모듈에 async 를 적으면 받는 대로 실행해요.',
    tips: ['코드를 태그 안에 바로 쓴 script 에 defer 를 적으면 무시돼요.', '차례가 중요한 파일끼리는 defer 를 써요. async 는 통계처럼 홀로 도는 파일에 알맞아요.', 'defer 를 쓰면 script 를 head 에 두어도 body 의 요소를 찾을 수 있어요.'],
    code: `<!-- count.js 는 지금까지 생긴 li 를 세어 페이지에 적어요 -->
<script defer src="count.js" data-who="defer"></script>
<script src="count.js" data-who="그냥"></script>
<ul>
  <li>우산</li>
  <li>충전기</li>
</ul>`,
    attrs: [['defer', '문서를 다 읽은 뒤 적힌 차례대로 실행해요'], ['async', '받는 대로 바로 실행해요. 차례가 정해지지 않아요'], ['둘 다 없음', '만나는 순간 받고 실행해요. 그동안 문서 읽기가 멈춰요']],
    mdn: 'Web/HTML/Element/script#defer',
    see: ['script', 'head', 'js:module-script', 'js:event-load', 'js:dom-tree', 'attr-async', 'js:current-script', 'vs-defer-async'],
    kw: '디퍼 어싱크 비동기 스크립트 지연 실행 스크립트 로딩 렌더링 차단 DOMContentLoaded',
  },
  {
    id: 'attr-type', name: 'type', ko: '종류 정하기', cat: 'eattr', lv: 1, kind: 'attr',
    easy: 'input 태그에서 어떤 입력 칸을 만들지 정해요. button, script, ol 같은 다른 태그에도 있지만 태그마다 뜻이 달라요.',
    pro: 'input 에서는 칸의 종류를 정하고, 안 적거나 모르는 값이면 text 예요. button 에서는 누르면 할 일을 정하고, 안 적으면 submit 이라서 폼 안에서는 폼을 보내요. script 에서는 module, importmap 처럼 스크립트의 종류를 정해요. ol 에서는 번호의 꼴(1, a, A, i, I)을 정해요. link, source, embed, object 에서는 파일의 형식(MIME 타입)을 알려요.',
    tips: ['button 의 type 을 빼먹으면 폼 안에서 누를 때마다 폼이 보내져요.', 'input 의 type 에 모르는 값을 적으면 오류 없이 text 칸이 돼요.', 'script 에 type="text/javascript" 는 적지 않아도 돼요. 안 적으면 JS 로 읽어요.'],
    code: `<p><label>이름 <input type="text" value="글자 칸"></label></p>
<p><label><input type="checkbox" checked> 체크 상자</label></p>
<p><label>날짜 <input type="date" value="2026-12-10"></label></p>
<p><button type="button">그냥 단추</button></p>
<ol type="A">
  <li>서울</li>
  <li>부산</li>
</ol>`,
    attrs: [['text · email · checkbox · date …', 'input 의 칸 종류'], ['submit · button · reset', 'button 을 누르면 할 일'], ['module', 'script 를 모듈로 읽어요'], ['1 · a · A · i · I', 'ol 의 번호 꼴'], ['image/webp · video/mp4', 'source 와 link 에서 알리는 파일의 형식']],
    mdn: 'Web/HTML/Element/input#type',
    see: ['input', 'button', 'script', 'ol', 'source', 'input-text'],
    kw: '타입 종류 입력 종류 단추 종류 버튼 타입 모듈 MIME',
  },
  {
    id: 'attr-name', name: 'name', ko: '보낼 때의 이름', cat: 'eattr', lv: 1, kind: 'attr',
    easy: 'input, select, textarea 같은 입력 칸에 붙이는 이름이에요. 폼을 보내면 이 이름과 칸의 값이 짝을 지어 이름=값 꼴로 가요.',
    pro: 'name 이 없는 칸은 값이 있어도 보내지지 않아요. name 이 같은 radio 는 한 묶음이 되고, checkbox 는 체크한 값이 같은 이름으로 여럿 가요. get 으로 보내면 주소 뒤에 ?city=jeju&people=2 처럼 붙어요. 단추의 name 과 value 는 그 단추로 보냈을 때만 함께 가요. JS 에서는 form.elements 에서 이름으로 칸을 찾고, new FormData(form) 으로 보낼 값을 모아요. meta 와 iframe 의 name 은 뜻이 달라요.',
    tips: ['id 만 적은 칸은 보내지지 않아요. 보낼 칸에는 꼭 name 을 적어요.', 'name 이 다른 radio 는 서로 다른 묶음이라서 둘 다 골라져요.', 'name 은 서버와 맞춘 약속이에요. 화면의 글을 바꿔도 name 은 그대로 둬요.'],
    code: `<form action="#" method="get">
  <p><label>이름 <input name="who" value="봄"></label></p>
  <p><label>인원 <input type="number" name="people" value="2"></label></p>
  <p><label>메모 <input value="name 이 없어서 보내지지 않아요"></label></p>
  <button type="submit">여행 신청</button>
</form>`,
    attrs: [['이름', '보낼 때 이름=값 의 앞쪽이 돼요', 'people'], ['같은 이름 여럿', 'radio 는 한 묶음이 되고, checkbox 는 고른 값이 모두 가요', 'city']],
    mdn: 'Web/HTML/Element/input#name',
    see: ['attr-value', 'form', 'input', 'input-radio', 'attr-id', 'js:form-data'],
    kw: '네임 폼 전송 쿼리 스트링 키 서버 전송 파라미터 변수이름',
  },
  {
    id: 'attr-value', name: 'value', ko: '처음 값과 보낼 값', cat: 'eattr', lv: 1, kind: 'attr',
    easy: 'input 태그에 처음 들어 있을 값을 적어요. 폼을 보낼 때는 name 과 짝을 지어 이 값이 가요.',
    pro: '글자 칸의 value 속성은 처음 값일 뿐이에요. 사용자가 고친 지금 값은 JS 의 el.value 로, 처음 값은 el.defaultValue 로 읽어요. checkbox 와 radio 에서는 골랐을 때 보낼 값이고, 안 적으면 on 이에요. option 은 안 적으면 태그 사이의 글이 값이에요. button 에서는 그 단추로 보낼 때의 값이에요. li 에서는 번호, progress 와 meter 에서는 지금 수치예요.',
    tips: ['사용자가 고친 뒤에는 setAttribute 로 value 를 바꿔도 칸의 글이 그대로예요. JS 에서는 el.value 를 바꿔요.', 'checkbox 에 value 를 안 적으면 on 이 보내져서 무엇을 골랐는지 알기 어려워요.', '안내 글은 value 가 아니라 placeholder 에 적어요. value 는 진짜 값으로 보내져요.'],
    code: `<form action="#">
  <p>
    <label for="city">도시</label>
    <input id="city" name="city" value="제주">
  </p>
  <p>
    <input type="checkbox" id="umbrella" name="umbrella" value="yes" checked>
    <label for="umbrella">우산</label>
  </p>
  <p>
    <input type="checkbox" id="bottle" name="bottle" checked>
    <label for="bottle">물병 (value 가 없어요)</label>
  </p>
  <button type="submit" name="act" value="apply">신청하기</button>
</form>`,
    attrs: [['글자', '입력 칸에 처음 들어 있을 글', '제주'], ['보낼 값', '골랐을 때 보낼 값. checkbox 와 radio 는 안 적으면 on', 'yes'], ['숫자', 'li 의 번호, progress 와 meter 의 지금 수치', '3']],
    mdn: 'Web/HTML/Element/input#value',
    see: ['attr-name', 'attr-placeholder', 'input', 'option', 'attr-checked', 'js:input-value', 'input-hidden', 'make-profile-edit'],
    kw: '밸류 기본값 초기값 입력값 전송값 defaultValue',
  },
  {
    id: 'attr-placeholder', name: 'placeholder', ko: '빈 칸에 보이는 도움말', cat: 'eattr', lv: 1, kind: 'attr',
    easy: 'input 과 textarea 태그에서 칸이 비어 있을 때 흐리게 보이는 도움말을 적어요. 글자를 적기 시작하면 사라져요.',
    pro: '보여 주기만 할 뿐 값이 아니라서 보내지지 않아요. 적기 시작하면 사라지니 칸의 이름이나 꼭 지킬 조건은 label 과 설명 글에 따로 적어요. 기본 글자색이 흐려서 잘 안 보일 수 있으니 CSS 의 ::placeholder 로 색을 맞춰요. 도움말이 보이는 동안은 :placeholder-shown 으로 고를 수 있어요. text, search, url, tel, email, password, number 칸과 textarea 에 써요.',
    tips: ['placeholder 는 label 을 대신하지 못해요. 적기 시작하면 무엇을 적는 칸인지 사라져요.', '예시는 ‘예: 제주’ 처럼 적어서 이미 적힌 값과 헷갈리지 않게 해요.', '흐린 색이 잘 안 보이면 ::placeholder 로 글자색을 진하게 맞춰요.'],
    code: `<p>
  <label for="city">찾을 도시</label>
  <input type="search" id="city" placeholder="예: 제주">
</p>
<p>
  <label for="city2">찾을 도시</label>
  <input type="search" id="city2">
</p>
<p>
  <label for="memo">남길 말</label>
  <textarea id="memo" placeholder="여행에서 하고 싶은 일을 적어요"></textarea>
</p>`,
    attrs: [['도움말 글', '칸이 비어 있을 때 흐리게 보여요', '예: 제주']],
    see: ['label', 'input-text', 'textarea', 'attr-value', 'css:placeholder', 'css:placeholder-shown', 'vs-placeholder-label'],
    kw: '플레이스홀더 힌트 안내 문구 흐린 글씨 예시 글 입력 도움말 회색 글씨',
    mdn: 'Web/HTML/Attributes/placeholder',
  },
  {
    id: 'attr-required', name: 'required', ko: '꼭 채워야 하는 칸', cat: 'eattr', lv: 2, kind: 'attr',
    easy: 'input, select, textarea 태그에 붙여서 비워 두면 폼을 보내지 못하게 해요. 보내려 하면 브라우저가 그 칸을 가리키며 알려 줘요.',
    pro: '불리언 속성이에요. 보낼 때 값이 비었으면 브라우저가 막고 안내 풍선을 띄워요. checkbox 는 체크해야 하고, 같은 name 의 radio 는 하나를 골라야 통과해요. select 는 value 가 빈 첫 option 이 골라져 있으면 비었다고 봐요. 빈 동안 :invalid 가 걸리고, 사용자가 건드린 뒤에는 :user-invalid 도 걸려요. hidden, range, color 칸과 단추에는 듣지 않아요.',
    tips: ['띄어쓰기만 적어도 통과해요. 서버에서 앞뒤 빈칸을 지우고 다시 검사해요.', '꼭 채울 칸이라는 것을 label 에 글로도 알려 줘요. 별표만으로는 뜻이 잘 안 전해져요.', ':invalid 는 처음부터 걸려서 열자마자 빨갛게 보여요. 건드린 뒤에만 보이려면 :user-invalid 를 써요.'],
    code: `<form action="#">
  <p>
    <label for="who">이름 (꼭)</label>
    <input id="who" name="who" required>
  </p>
  <p>
    <label for="mail">이메일</label>
    <input type="email" id="mail" name="mail">
  </p>
  <p>
    <input type="checkbox" id="agree" name="agree" required>
    <label for="agree">안내를 읽었어요 (꼭)</label>
  </p>
  <button type="submit">여행 신청</button>
</form>`,
    css: `input:user-invalid { outline: 2px solid #b3400a; }`,
    attrs: [['required', '값 없이 이름만 적어요. 있으면 꼭 채워야 해요']],
    see: ['form', 'attr-pattern', 'attr-min-max', 'css:required', 'css:user-invalid', 'css:valid'],
    kw: '필수 입력 필수 항목 빈칸 막기 유효성 검사 폼 검증 validation 필수값',
    mdn: 'Web/HTML/Attributes/required',
  },
  {
    id: 'attr-disabled', name: 'disabled', ko: '못 쓰게 막기', cat: 'eattr', lv: 2, kind: 'attr',
    easy: 'button, input, select, textarea 태그에 붙여서 누르거나 고칠 수 없게 막아요. 흐리게 보이고, 폼을 보낼 때 그 칸의 값은 빠져요.',
    pro: '불리언 속성이에요. 막힌 요소는 초점을 받지 않아서 Tab 키로 가지 않고, 눌러도 click 이벤트가 일어나지 않아요. 값이 보내지지 않는 것이 readonly 와 가장 다른 점이에요. fieldset 에 붙이면 첫 legend 안의 것을 뺀 안의 칸이 모두 막히고, optgroup 과 option 에도 써요. CSS 에서는 :disabled 로 고르고, JS 에서는 el.disabled 로 켜고 꺼요.',
    tips: ['왜 막혔는지 모르면 답답해요. 막은 까닭을 글로 함께 적어요.', 'a 태그에는 disabled 가 없어요. 링크를 막으려면 href 를 지워요.', '초점을 받지 않아서 화면 낭독기 사용자가 단추가 있는 줄 모르기도 해요. 초점을 남기려면 aria-disabled="true" 를 적되, 알려 주기만 하니 누르는 일은 JS 로 막아요.'],
    code: `<form action="#">
  <p><label>도시 <input name="city" value="서울"></label></p>
  <p><label>도시 <input name="city2" value="부산" disabled></label></p>
  <button type="submit">보내기</button>
  <button type="button" disabled>마감</button>
</form>`,
    attrs: [['disabled', '값 없이 이름만 적어요. 있으면 막히고 지우면 풀려요']],
    see: ['attr-readonly', 'fieldset', 'button', 'attr-inert', 'css:disabled', 'attr-aria', 'make-color-options'],
    kw: '비활성 비활성화 막기 회색 클릭 금지 사용 불가 잠금 disable 버튼비활성화',
    mdn: 'Web/HTML/Attributes/disabled',
  },
  {
    id: 'attr-readonly', name: 'readonly', ko: '읽기만 하는 칸', cat: 'eattr', lv: 2, kind: 'attr',
    easy: 'input 과 textarea 태그에 붙여서 값을 볼 수는 있지만 고칠 수 없게 해요. disabled 와 달리 폼을 보낼 때 값이 함께 가요.',
    pro: '불리언 속성이에요. readonly 인 칸은 초점을 받고 글자를 골라 복사할 수 있어요. 값은 폼과 함께 보내지만 브라우저의 검사에서는 빠져서 required 가 듣지 않아요. 글자를 적는 칸(text, email, number, date 등)과 textarea 에만 뜻이 있어요. checkbox, radio, select 에는 쓸 수 없어요. CSS 에서는 :read-only 로 골라요.',
    tips: ['사용자가 고칠 수 없을 뿐 JS 로는 값을 바꿀 수 있어요.', 'checkbox 와 select 에는 readonly 가 듣지 않아요.', '보낸 값은 개발자 도구로 고칠 수 있어요. 서버에서 다시 확인해요.'],
    code: `<form action="#">
  <p><label>예약 번호 <input name="booking" value="A-102" readonly></label></p>
  <p><label>여행지 <input name="city" value="제주" disabled></label></p>
  <p><label>남길 말 <input name="memo"></label></p>
  <button type="submit">보내기</button>
</form>
<p>보내 보면 readonly 칸은 가고, disabled 칸은 빠져요.</p>`,
    attrs: [['readonly', '값 없이 이름만 적어요. 있으면 고칠 수 없어요']],
    see: ['attr-disabled', 'input-text', 'textarea', 'attr-required', 'css:read-only', 'vs-readonly-disabled'],
    kw: '읽기 전용 수정 불가 수정 금지 고칠 수 없게 보기만 리드온리',
    mdn: 'Web/HTML/Attributes/readonly',
  },
  {
    id: 'attr-checked', name: 'checked', ko: '처음부터 체크', cat: 'eattr', lv: 2, kind: 'attr',
    easy: 'checkbox 와 radio 의 input 태그에 붙여서 페이지가 열릴 때 이미 체크된 채로 보여 줘요.',
    pro: '불리언 속성이고 처음 상태만 정해요. 사용자가 누르면 화면은 바뀌어도 속성은 그대로 남아요. 지금 체크됐는지는 JS 의 el.checked 로, 처음 상태는 el.defaultChecked 로 읽어요. 폼을 reset 하면 속성에 적힌 처음 상태로 돌아가요. CSS 에서 지금 상태는 :checked 로, 속성은 [checked] 로 골라요.',
    tips: ['누른 뒤의 상태를 알려면 속성이 아니라 el.checked 를 읽어요.', 'checked="false" 라고 적어도 체크돼요. 끄려면 속성을 아예 지워요.', '같은 name 의 radio 여럿에 checked 를 적으면 마지막 것만 골라져요.'],
    code: `<p>
  <input type="checkbox" id="umbrella" checked>
  <label for="umbrella">우산 (checked 있음)</label>
</p>
<p>
  <input type="checkbox" id="charger">
  <label for="charger">충전기 (checked 없음)</label>
</p>
<p id="state"></p>
<script>
  const box = document.querySelector('#umbrella');
  const state = document.querySelector('#state');
  const show = () => {
    const attr = box.hasAttribute('checked');
    state.textContent = \`우산 지금: \${box.checked}, checked 속성: \${attr}\`;
  };
  box.addEventListener('change', show);
  show();
</script>`,
    attrs: [['checked', '값 없이 이름만 적어요. 있으면 처음부터 체크돼요']],
    mdn: 'Web/HTML/Element/input#checked',
    see: ['input-checkbox', 'input-radio', 'attr-selected', 'attr-value', 'css:checked', 'js:input-value'],
    kw: '체크 기본 선택 미리 체크 기본값 체크됨 defaultChecked 체크박스 기본',
  },
  {
    id: 'attr-selected', name: 'selected', ko: '처음부터 골라 두기', cat: 'eattr', lv: 2, kind: 'attr',
    easy: 'select 안의 option 태그에 붙여서 페이지가 열릴 때 그것이 골라져 있게 해요.',
    pro: '불리언 속성이고 처음 상태만 정해요. 펼침 목록에서 아무 option 에도 없으면, 막히지 않은 첫 option 이 골라져요. multiple 이 없는 select 에서 여럿에 적으면 마지막 것만 골라져요. 지금 고른 것은 JS 의 select.value 나 option.selected 로 읽어요. 처음 상태는 option.defaultSelected 로 읽어요. 폼을 reset 하면 selected 가 적힌 것으로 돌아가요.',
    tips: ['‘골라 주세요’ 같은 안내를 맨 앞의 option 으로 두면 selected 없이도 처음에 보여요.', 'multiple 이 없으면 selected 는 하나에만 적어요.', 'JS 로 고른 것을 바꿀 때는 select.value 에 option 의 value 를 넣어요.'],
    code: `<label>selected 있음
  <select name="city">
    <option>서울</option>
    <option selected>부산</option>
  </select>
</label>
<label>selected 없음
  <select name="city2">
    <option>서울</option>
    <option>부산</option>
  </select>
</label>`,
    attrs: [['selected', '값 없이 이름만 적어요. 있으면 처음부터 골라져요']],
    mdn: 'Web/HTML/Element/option#selected',
    see: ['option', 'select', 'attr-multiple', 'attr-checked', 'attr-value', 'css:checked'],
    kw: '기본 선택 미리 선택 드롭다운 기본값 셀렉트 기본 옵션 defaultSelected',
  },
  {
    id: 'attr-multiple', name: 'multiple', ko: '여러 개 고르기', cat: 'eattr', lv: 2, kind: 'attr',
    easy: 'select 와 input 태그에 붙여서 하나가 아니라 여러 개를 고르거나 적을 수 있게 해요. 파일 칸에서는 파일 여러 개를 한 번에 올려요.',
    pro: 'select 에 붙이면 펼침 목록 대신 목록 상자로 바뀌어요. PC 에서는 Ctrl(맥은 Command)이나 Shift 를 누른 채 골라요. 처음에는 아무것도 골라져 있지 않고, 고른 것마다 이름=값 이 따로 보내져요. input type="file" 은 파일 여러 개를, type="email" 은 쉼표로 나눈 주소 여러 개를 받아요. JS 에서 고른 option 은 selectedOptions 로, 파일은 files 로 읽어요.',
    tips: ['Ctrl 키를 누르며 고른다는 것을 모르는 사람이 많아요. 고를 것이 적으면 checkbox 가 나아요.', '서버에는 같은 이름으로 값이 여러 개 와요. 받는 쪽에서 목록으로 다뤄요.'],
    code: `<label>하나만
  <select name="one"><option>우산</option><option>충전기</option></select>
</label>
<label>여러 개
  <select name="items" multiple>
    <option>우산</option>
    <option>충전기</option>
    <option>물병</option>
  </select>
</label>
<p><label>여행 사진 <input type="file" name="photos" multiple></label></p>`,
    attrs: [['multiple', '값 없이 이름만 적어요. 있으면 여러 개를 받아요']],
    see: ['select', 'input-file', 'input-email', 'attr-selected', 'input-checkbox'],
    kw: '다중 선택 여러 개 선택 복수 선택 파일 여러 개 멀티 셀렉트 여러 파일 올리기',
    mdn: 'Web/HTML/Attributes/multiple',
  },
  {
    id: 'attr-pattern', name: 'pattern', ko: '맞아야 하는 꼴', cat: 'eattr', lv: 2, kind: 'attr',
    easy: 'input 태그에 정규식으로 꼴을 적어서, 값이 그 꼴과 맞지 않으면 폼을 보내지 못하게 해요. 정규식은 글자의 생김새를 적는 식이에요.',
    pro: '값 전체가 꼴과 맞아야 통과해요. 브라우저가 ^(?:꼴)$ 처럼 앞뒤를 감싸서 검사하기 때문이에요. 정규식은 v 플래그로 읽어요. 그래서 [ ] 안에 - ( ) { } / | 같은 기호를 글자 그대로 쓰려면 앞에 \\ 를 붙여요. 빈 값은 검사하지 않으니 꼭 받으려면 required 를 함께 적어요. text, search, url, tel, email, password 칸에 써요. title 에 꼴을 설명해 두면 안내 풍선에 함께 뜨기도 해요.',
    tips: ['정규식이 잘못되면 오류 없이 검사를 건너뛰어요. 콘솔에 경고가 뜨는지 봐요.', '^ 와 $ 를 붙이지 않아도 값 전체를 검사해요.', '브라우저의 검사는 쉽게 건너뛸 수 있어요. 서버에서 같은 꼴로 다시 검사해요.'],
    code: `<form action="#">
  <p>
    <label for="zip">우편번호 (숫자 다섯 개)</label>
    <input id="zip" name="zip" pattern="[0-9]{5}" title="숫자 다섯 개"
      inputmode="numeric" required>
  </p>
  <p>
    <label for="code">예약 코드 (영어 대문자와 숫자)</label>
    <input id="code" name="code" pattern="[A-Z0-9]+">
  </p>
  <button type="submit">보내기</button>
</form>`,
    css: `input:user-invalid { outline: 2px solid #b3400a; }`,
    attrs: [['[0-9]{5}', '숫자 다섯 개'], ['[A-Za-z]+', '영어 글자 하나 이상'], ['[가-힣]{2,5}', '한글 두 자에서 다섯 자'], ['010-[0-9]{4}-[0-9]{4}', '010 으로 시작하는 휴대폰 번호'], ['.{8,}', '아무 글자나 여덟 자 이상']],
    see: ['attr-required', 'attr-maxlength', 'input-tel', 'input-text', 'js:regex-literal', 'css:user-invalid'],
    kw: '정규식 정규 표현식 패턴 형식 검사 유효성 검사 regex 입력 형식 제한',
    mdn: 'Web/HTML/Attributes/pattern',
  },
  {
    id: 'attr-min-max', name: 'min · max · step', ko: '값의 범위와 간격', cat: 'eattr', lv: 2, kind: 'attr',
    easy: 'number, range, date 같은 input 태그에서 고를 수 있는 가장 작은 값과 가장 큰 값, 값의 간격을 정해요.',
    pro: 'number, range, date, time, datetime-local, month, week 칸에 써요. 날짜 칸에는 2026-12-01 처럼 그 칸의 값과 같은 꼴로 적어요. 범위를 벗어나거나 간격에 맞지 않으면 보낼 때 브라우저가 막아요. step 은 min 에서부터 세고(min 이 없으면 value 에서부터), 초깃값은 숫자 칸에서 1, time 에서 60초예요. step="any" 는 간격을 따지지 않아요. range 는 벗어난 값을 범위 안으로 맞춰 줘요.',
    tips: ['날짜 칸의 min 과 max 는 2026-12-10 꼴로만 적어요. 12/10 처럼 적으면 무시돼요.', 'step 을 안 적은 숫자 칸에 1.5 를 적으면 검사에 걸려요. 소수를 받으려면 step="0.1" 이나 any 를 적어요.', 'number 칸에는 범위 밖의 값도 적을 수 있어요. 보낼 때만 막혀요.'],
    code: `<form action="#">
  <p>
    <label for="people">인원</label>
    <input type="number" id="people" name="people" value="1" min="1" max="10">
  </p>
  <p>
    <label for="km">거리 (km)</label>
    <input type="number" id="km" name="km" min="0" step="0.5">
  </p>
  <p>
    <label for="day">떠나는 날</label>
    <input type="date" id="day" name="day" min="2026-12-01" max="2026-12-31">
  </p>
  <p>
    <label for="temp">기온 (도)</label>
    <input type="range" id="temp" name="temp" min="-10" max="35" step="5">
  </p>
  <button type="submit">보내기</button>
</form>`,
    attrs: [['min', '가장 작은 값', '1 · 2026-12-01'], ['max', '가장 큰 값', '10 · 2026-12-31'], ['step', '값의 간격. any 는 간격을 따지지 않아요', '1 · 0.5 · any']],
    see: ['input-number', 'input-range', 'input-date', 'attr-maxlength', 'attr-pattern', 'css:valid', 'attr-step'],
    kw: '최솟값 최댓값 최소 최대 범위 간격 스텝 단위 날짜 범위 제한 숫자 범위',
    mdn: 'Web/HTML/Attributes/min',
  },
  {
    id: 'attr-maxlength', name: 'minlength · maxlength', ko: '글자 수 범위', cat: 'eattr', lv: 2, kind: 'attr',
    easy: 'input 과 textarea 태그에서 적을 수 있는 글자 수의 아래와 위를 정해요. maxlength 를 넘으면 더는 적히지 않아요.',
    pro: 'maxlength 는 적는 것부터 막고, minlength 는 모자라면 보낼 때 막아요. 글자 수는 JS 문자열의 length 처럼 세어서, 이모지 하나가 2 이상이 되기도 해요. 빈 값은 minlength 로 검사하지 않으니 꼭 받으려면 required 를 함께 적어요. text, search, url, tel, email, password 칸과 textarea 에 써요. number 칸에는 듣지 않으니 max 를 써요.',
    tips: ['number 칸에는 maxlength 가 듣지 않아요. 숫자의 크기는 max 로 막아요.', 'value 로 미리 넣거나 JS 로 넣은 글은 maxlength 를 넘어도 잘리지 않아요.', '남은 글자 수를 칸 옆에 보여 주면 사용자가 덜 헷갈려요.'],
    code: `<form action="#">
  <p>
    <label for="nick">별명 (2~8자)</label>
    <input id="nick" name="nick" minlength="2" maxlength="8">
  </p>
  <p>
    <label for="nick2">별명 (제한 없음)</label>
    <input id="nick2" name="nick2">
  </p>
  <p>
    <label for="diary">한 줄 여행 기록 (40자까지)</label>
    <textarea id="diary" name="diary" maxlength="40"></textarea>
  </p>
  <button type="submit">보내기</button>
</form>`,
    attrs: [['maxlength', '적을 수 있는 가장 많은 글자 수', '8'], ['minlength', '보낼 때 있어야 하는 가장 적은 글자 수', '2']],
    see: ['input-text', 'textarea', 'attr-min-max', 'attr-pattern', 'attr-required', 'js:string-length', 'attr-minlength', 'make-memo-form'],
    kw: '글자 수 제한 글자수 최대 글자 최소 글자 길이 제한 맥스렝스 입력 제한',
    mdn: 'Web/HTML/Attributes/maxlength',
  },
  {
    id: 'attr-autocomplete', name: 'autocomplete', ko: '자동 완성 종류', cat: 'eattr', lv: 2, kind: 'attr',
    easy: 'input 과 form 태그에서 브라우저가 저장해 둔 이름, 이메일, 주소 같은 값을 채워 줄지, 무엇을 채울지 알려 줘요.',
    pro: 'on 과 off 말고도 칸에 들어갈 정보의 종류를 적어요. name, email, tel, street-address, postal-code 처럼 적으면 브라우저가 알맞은 값을 골라 채워요. 비밀번호 칸에는 로그인이면 current-password, 가입이나 바꾸기면 new-password 를 적어요. 그러면 비밀번호 관리 프로그램이 저장된 것을 채우거나 새로 만들어 줘요. 문자로 받은 인증 번호 칸에는 one-time-code 를 적어요. select 와 textarea 에도 써요.',
    tips: ['off 를 적어도 브라우저가 비밀번호 저장을 막지 않기도 해요. 막기보다 알맞은 값을 적는 편이 나아요.', '보낼 때의 이름은 name 에, 채울 정보의 종류는 autocomplete 에 적어요. 둘은 다른 것이에요.', '가입 화면의 비밀번호 칸에 new-password 를 적으면 브라우저가 튼튼한 비밀번호를 권하기도 해요.'],
    code: `<form action="#" method="post">
  <p>
    <label for="who">이름</label>
    <input id="who" name="who" autocomplete="name">
  </p>
  <p>
    <label for="mail">이메일</label>
    <input type="email" id="mail" name="mail" autocomplete="email">
  </p>
  <p>
    <label for="pw">새 비밀번호</label>
    <input type="password" id="pw" name="pw" autocomplete="new-password">
  </p>
  <p>
    <label for="otp">인증 번호</label>
    <input id="otp" name="otp" inputmode="numeric"
      autocomplete="one-time-code">
  </p>
  <button type="submit">가입하기</button>
</form>`,
    attrs: [['on · off', '자동 완성을 켜거나 꺼요'], ['name · email · tel', '이름, 이메일, 전화번호'], ['street-address · postal-code', '주소와 우편번호'], ['current-password', '로그인할 때 쓰는 지금의 비밀번호'], ['new-password', '가입하거나 바꿀 때 새로 만드는 비밀번호'], ['one-time-code', '문자로 받은 인증 번호']],
    see: ['input-password', 'input-email', 'form', 'attr-name', 'attr-inputmode', 'css:autofill', 'auto-off'],
    kw: '자동완성 끄기 자동 채우기 비밀번호저장 오토컴플리트 인증번호 OTP 자동 입력',
    mdn: 'Web/HTML/Attributes/autocomplete',
  },
  {
    id: 'attr-for', name: 'for', ko: '이어 줄 입력 칸', cat: 'eattr', lv: 2, kind: 'attr',
    easy: 'label 태그에 입력 칸의 id 를 적어서 둘을 이어요. 이어진 이름표를 누르면 그 칸에 커서가 들어가요.',
    pro: 'for 에 적은 id 의 요소는 label 을 이을 수 있는 칸이어야 해요. input, select, textarea, button, meter, output, progress 가 그래요. 이어지면 label 의 글이 그 칸의 이름이 되어 화면 낭독기가 함께 읽어요. label 로 칸을 감싸면 for 없이도 이어지지만, 떨어져 있으면 for 가 꼭 있어야 해요. output 태그의 for 는 뜻이 달라서, 계산에 쓰인 칸의 id 들을 띄어쓰기로 나눠 적어요.',
    tips: ['for 에는 name 이 아니라 id 를 적어요.', 'JS 에서는 for 가 예약어라서 label.htmlFor 로 읽고 써요.', '같은 id 가 둘 있으면 먼저 나오는 칸에만 이어져요.'],
    code: `<p>
  <label for="nick">별명 (for 있음)</label>
  <input id="nick" name="nick">
</p>
<p>
  <label>별명 (for 없음)</label>
  <input name="nick2">
</p>
<p>이름표를 눌러 보면 위의 칸에만 커서가 들어가요.</p>`,
    attrs: [['입력 칸의 id', 'label 과 이을 칸', 'nick']],
    see: ['label', 'attr-id', 'input', 'output', 'idea-a11y'],
    kw: '레이블 연결 라벨 포 htmlFor 입력 칸 연결 클릭 영역 넓히기',
    mdn: 'Web/HTML/Attributes/for',
  },
  {
    id: 'attr-colspan', name: 'colspan · rowspan', ko: '칸 합치기', cat: 'eattr', lv: 2, kind: 'attr',
    easy: '표의 td 와 th 태그에서 한 칸이 옆으로 몇 칸, 아래로 몇 줄을 차지할지 정해요. 여러 칸을 하나로 합칠 때 써요.',
    pro: 'colspan 은 가로로, rowspan 은 세로로 합칠 칸 수이고 초깃값은 둘 다 1 이에요. 합친 칸이 차지한 자리에는 td 를 적지 않아요. 그래서 줄마다 칸 수를 세어 맞춰야 해요. colspan 은 1000 까지, rowspan 은 65534 까지 쓸 수 있어요. 칸을 많이 합친 표는 화면 낭독기가 칸과 제목을 잇기 어려우니 되도록 단순하게 짜요.',
    tips: ['합친 만큼 다음 줄에서 td 를 빼야 해요. 안 빼면 칸이 표 밖으로 삐져나와요.', '겉모양을 맞추려고 합치지 말고, 같은 뜻의 칸을 묶을 때 써요.', 'col 과 colgroup 의 span 은 다른 것이에요. 세로줄을 묶어 꾸밀 때 써요.'],
    code: `<table>
  <tr><th colspan="2">오늘의 날씨</th></tr>
  <tr><td rowspan="2">서울</td><td>오전 맑음</td></tr>
  <tr><td>오후 흐림</td></tr>
  <tr><td>부산</td><td>하루 종일 비</td></tr>
</table>`,
    css: `table { border-collapse: collapse; }
th, td {
  border: 1px solid #7b88d9;
  padding: 4px 12px;
}
th { background: #eef0ff; }`,
    attrs: [['colspan', '옆으로 합칠 칸 수 (초깃값 1)', '2'], ['rowspan', '아래로 합칠 줄 수 (초깃값 1)', '2']],
    mdn: 'Web/HTML/Element/td#colspan',
    see: ['td', 'th', 'table', 'tr', 'attr-scope', 'colgroup', 'attr-rowspan'],
    kw: '셀 병합 행 병합 열 병합 표 합치기 셀 합치기 가로 병합 세로 병합',
  },
  {
    id: 'attr-scope', name: 'scope', ko: '제목 칸이 맡는 범위', cat: 'eattr', lv: 3, kind: 'attr',
    easy: '표의 th 태그에서 그 제목 칸이 아래 세로줄의 제목인지, 옆 가로줄의 제목인지 알려요. 화면 낭독기가 칸을 읽을 때 알맞은 제목을 함께 읽어요.',
    pro: '값은 col, row, colgroup, rowgroup 이에요. 안 적으면 브라우저와 화면 낭독기가 자리를 보고 짐작해요. 맨 윗줄만 제목인 단순한 표는 짐작이 잘 맞지만, 윗줄과 왼쪽 칸에 모두 제목이 있으면 scope 를 적는 것이 안전해요. 생김새는 바뀌지 않아요. 제목이 여러 단계로 얽힌 표는 td 의 headers 에 제목 칸의 id 들을 적어 이어요.',
    tips: ['맨 윗줄의 th 에는 scope="col" 을, 줄마다 맨 앞의 th 에는 scope="row" 를 적어요.', 'scope 는 th 에 적어요. 제목 칸을 td 로 쓰면 제목으로 읽히지 않아요.', '너무 얽힌 표는 표를 둘로 나누는 것도 생각해 봐요.'],
    code: `<table>
  <tr>
    <th scope="col">도시</th>
    <th scope="col">날씨</th>
    <th scope="col">기온</th>
  </tr>
  <tr><th scope="row">서울</th><td>맑음</td><td>18도</td></tr>
  <tr><th scope="row">부산</th><td>비</td><td>21도</td></tr>
</table>`,
    css: `table { border-collapse: collapse; }
th, td {
  border: 1px solid #7b88d9;
  padding: 4px 12px;
}
th[scope="col"] { background: #eef0ff; }
th[scope="row"] { text-align: left; }`,
    attrs: [['col', '아래 세로줄의 제목이에요'], ['row', '옆 가로줄의 제목이에요'], ['colgroup', '여러 세로줄 묶음의 제목이에요'], ['rowgroup', '여러 가로줄 묶음의 제목이에요']],
    mdn: 'Web/HTML/Element/th#scope',
    see: ['th', 'table', 'caption', 'attr-colspan', 'idea-a11y', 'make-score-board'],
    kw: '표 제목 칸 머리글 헤더 셀 접근성 스크린 리더 행 열 제목 셀',
  },
] satisfies HtmlEntry[]

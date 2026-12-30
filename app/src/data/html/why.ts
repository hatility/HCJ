// 왜 안 되지?: 화면이 뜻대로 안 나올 때. bad 는 안 되는 HTML, code 는 고친 HTML 이에요.
import type { HtmlEntry } from '../../types'

export default [
  {
    id: 'why-image-broken', name: '그림이 안 나와요', ko: '주소와 파일이 다름', cat: 'why', lv: 2, kind: 'why',
    easy: '그림 자리에 깨진 표시만 나오면, 대개 src 에 적은 주소에 그 파일이 없는 거예요. 글자 하나, 폴더 하나만 달라도 못 찾아요.',
    pro: '그림의 주소를 새 탭에 그대로 열어 보면 바로 알 수 있어요. 거기서도 안 열리면 주소가 틀린 거예요. 개발자 도구의 네트워크 창에는 404 로 나와요. 상대 주소는 지금 열린 HTML 이 있는 곳에서부터 찾아요.',
    tips: ['내 컴퓨터에서는 보이다가 올린 뒤에 안 보이면 대문자와 소문자를 견줘 봐요. 서버는 Mountain.svg 와 mountain.svg 를 다른 파일로 봐요.', 'C:\\ 로 시작하는 주소는 내 컴퓨터에만 있어요. 파일을 HTML 옆에 두고 이름만 적어요.'],
    bad: `<h3>한라산</h3>
<img src="montain.svg" alt="눈 덮인 한라산" width="200" height="120">
<p>12월에는 정상까지 눈이 쌓여요.</p>`,
    code: `<h3>한라산</h3>
<img src="mountain.svg" alt="눈 덮인 한라산" width="200" height="120">
<p>12월에는 정상까지 눈이 쌓여요.</p>`,
    see: ['img', 'attr-src', 'attr-alt', 'idea-url-path'],
    kw: '그림 이미지 엑박 img안나옴 img 사진 안나옴 엑스박스 깨짐 깨진그림 404 경로 주소 src net::ERR_FILE_NOT_FOUND',
  },
] satisfies HtmlEntry[]

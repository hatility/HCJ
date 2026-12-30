import type { JsEntry } from '../../types'

export default [
  {
    id: 'header-content-type', name: 'Content-Type', ko: '담긴 것의 형식', cat: 'http', lv: 2, kind: 'idea',
    easy: '지금 보내는 것이 HTML 인지 그림인지 JSON 인지 알려 주는 헤더예요. 브라우저는 파일 이름이 아니라 이 글을 보고 어떻게 다룰지 정해요.',
    pro: '요청에도 답에도 써요. text/html; charset=utf-8 처럼 형식 뒤에 글자를 적는 방식을 붙여요. fetch 는 본문을 보고 알아서 적어 줘요. 글이면 text/plain, FormData 면 multipart/form-data 예요. JSON 은 글로 바꾼 뒤라 알아채지 못하니 직접 적어요. 모듈 스크립트는 이 형식이 JavaScript 가 아니면 아예 돌지 않아요.',
    tips: [
      '한글이 깨지면 charset 이 utf-8 인지 봐요. 여기에 적힌 값이 HTML 의 meta charset 보다 먼저예요.',
      '페이지 대신 HTML 코드가 글자로 보이면 서버가 text/plain 으로 보낸 것이에요.',
    ],
    talk: [['브라우저', 'GET /jeju'], ['서버', 'Content-Type: text/html; charset=utf-8'], ['브라우저', '(페이지로 그려요)']],
    code: `const trip = { city: '제주', days: 3 };
const bodies = {
  글: '제주 3일',
  JSON: JSON.stringify(trip),
  폼: new URLSearchParams(trip),
  그림: new Blob(['<svg/>'], { type: 'image/svg+xml' }),
};

for (const [name, body] of Object.entries(bodies)) {
  // 적지 않으면 본문을 보고 골라 적어요. JSON 은 그냥 글이 돼요.
  const res = new Response(body);
  console.log(name, res.headers.get('content-type'));
}`,
    see: ['http-415', 'header-accept', 'header-nosniff', 'html:attr-enctype', 'html:idea-encoding', 'form-data'],
    kw: '콘텐트타입 컨텐츠타입 컨텐트타입 mime타입 마임타입 파일형식 한글깨짐 charset applicationjson',
    mdn: 'Web/HTTP/Reference/Headers/Content-Type',
  },
  {
    id: 'header-accept', name: 'Accept', ko: '받고 싶은 형식', cat: 'http', lv: 3, kind: 'idea',
    easy: '어떤 형식으로 받고 싶은지 서버에 알려 주는 헤더예요. 같은 주소라도 사람에게는 페이지를, 코드에는 JSON 을 줄 수 있어요.',
    pro: "바라는 형식을 쉼표로 잇고, 얼마나 바라는지를 q 로 0부터 1까지 적어요. 'text/html, */*;q=0.8' 처럼요. 적지 않으면 1 이에요. 브라우저는 페이지를 열 때와 그림을 받을 때 저마다 다른 목록을 보내요. fetch 는 아무거나 좋다는 '*/*' 를 보내요. 맞는 것이 없으면 서버는 406 으로 답하거나 그냥 가진 것을 줘요. 이 헤더를 보고 골랐으면 Vary 에 Accept 를 적어 둬요.",
    tips: [
      "API 가 JSON 대신 로그인 페이지를 주면 'Accept: application/json' 을 적어 봐요. 사람이 연 것으로 여겼을 수 있어요.",
      '한 주소에서 두 가지를 주면 캐시가 섞이기 쉬워요. 자료를 주는 주소를 따로 두면 더 단순해요.',
    ],
    talk: [['브라우저', 'Accept: text/html'], ['서버', '<h1>제주 18도</h1>'], ['브라우저', 'Accept: application/json'], ['서버', '{"temp":18}']],
    code: `function answer(request) {
  const want = request.headers.get('accept') ?? '';
  // 같은 주소의 답이 둘이니 캐시에게 나눠 담으라고 알려요.
  const headers = { Vary: 'Accept' };

  if (want.includes('application/json')) {
    return Response.json({ city: '제주', temp: 18 }, { headers });
  }
  return new Response('<h1>제주 18도</h1>', { headers });
}

for (const Accept of ['text/html', 'application/json']) {
  const headers = { Accept };
  const request = new Request('https://example.com/jeju', { headers });
  answer(request).text().then((body) => console.log(Accept, body));
}`,
    see: ['header-content-type', 'header-accept-language', 'header-vary', 'http-415', 'idea-rest-api', 'fetch-options'],
    kw: '억셉트 어셉트 받을형식 응답형식고르기 콘텐츠협상 json으로받기 406',
    mdn: 'Web/HTTP/Reference/Headers/Accept',
  },
  {
    id: 'header-accept-language', name: 'Accept-Language', ko: '읽고 싶은 언어', cat: 'http', lv: 3, kind: 'idea',
    easy: '처음 간 외국 사이트가 알아서 한국어로 열리는 것은 이 헤더 덕분이에요. 어떤 언어로 읽고 싶은지 브라우저가 미리 알려 줘요.',
    pro: "'ko-KR,ko;q=0.9,en;q=0.8' 처럼 언어를 잇고, 얼마나 바라는지를 q 로 적어요. 브라우저의 언어 설정에서 저절로 채워져요. 스크립트에서는 navigator.languages 로 비슷한 목록을 봐요. 사파리는 늘 하나만, 크롬은 시크릿 창에서 맨 앞 언어와 영어쯤만 알려 줘요. 사람을 알아보는 데 쓰이지 않게 하려는 것이에요. 서버는 고른 언어를 답의 Content-Language 에 적어요.",
    tips: [
      '첫 화면을 고르는 데만 써요. 사람이 직접 고른 언어가 있으면 그것을 먼저 따라요.',
      '언어마다 주소를 따로 둬요. 한 주소에서 글만 바꾸면 검색 엔진이 다른 언어를 찾지 못해요.',
    ],
    talk: [['브라우저', 'Accept-Language: ko-KR,ko;q=0.9'], ['서버', 'Content-Language: ko'], ['서버', '<h1>안녕하세요!</h1>']],
    code: `function pickLanguage(header, have) {
  const wanted = header.split(',').map((part) => {
    const [tag, q = 'q=1'] = part.trim().split(';');
    return { lang: tag.split('-')[0], q: Number(q.split('=')[1]) };
  });

  // 가장 바라는 것부터 보며, 가지고 있는 첫 언어를 골라요.
  wanted.sort((a, b) => b.q - a.q);
  return wanted.find(({ lang }) => have.includes(lang))?.lang ?? have[0];
}

const have = ['en', 'ko', 'ja'];
console.log(pickLanguage('ko-KR,ko;q=0.9,en;q=0.8', have));
console.log(pickLanguage('fr,en;q=0.5,ja;q=0.7', have));
console.log(pickLanguage('de', have));`,
    see: ['navigator-language', 'html:attr-hreflang', 'html:idea-language-tag', 'header-accept', 'header-vary'],
    kw: '언어설정 브라우저언어 다국어사이트 한국어로보기 언어감지 외국어사이트 국제화',
    mdn: 'Web/HTTP/Reference/Headers/Accept-Language',
  },
  {
    id: 'header-authorization', name: 'Authorization', ko: '나를 밝히는 헤더', cat: 'http', lv: 2, kind: 'idea',
    easy: '나를 알아보게 할 토큰이나 아이디를 요청에 실어 보내는 헤더예요. 로그인해야 볼 수 있는 API 를 부를 때 써요.',
    pro: '방식 이름을 적고 한 칸 띄운 뒤 값을 적어요. 요즘 API 는 대개 Bearer 뒤에 토큰을 둬요. Basic 은 아이디와 비밀번호를 Base64 로 바꿔 적는데, 암호가 아니라서 누구나 되돌릴 수 있어요. 그러니 둘 다 https 로만 보내요. 쿠키와 달리 토큰은 코드가 직접 붙여야 해요. 다른 출처로 보내면 미리 물어보기가 일어나고, 다른 출처로 옮겨 갈 때는 브라우저가 떼어 내요.',
    tips: [
      '로그인했는데 401 이 오면 Bearer 와 토큰 사이의 빈칸, 토큰에 딸려 간 따옴표를 봐요.',
      '네트워크 탭을 찍어 남에게 보여 줄 때는 이 줄을 가려요. 토큰만 있으면 나인 척할 수 있어요.',
    ],
    talk: [['브라우저', 'GET /my'], ['브라우저', 'Authorization: Bearer k3Jd'], ['서버', '200 OK (봄의 여행 기록)']],
    code: `const basic = \`Basic \${btoa('bom:jeju-2026')}\`;
console.log(basic);

// 암호가 아니라 글자만 바꾼 것이라 누구나 되돌릴 수 있어요.
console.log(atob(basic.split(' ')[1]));

const request = new Request('https://example.com/my', {
  headers: { Authorization: 'Bearer k3Jd.9sPq' },
});
const [scheme, token] = request.headers.get('authorization').split(' ');
console.log(scheme, token);`,
    see: ['http-401', 'idea-jwt', 'idea-api-key', 'idea-base64', 'header-cookie', 'header-preflight'],
    kw: '인증헤더 베어러토큰 bearer 토큰보내기 액세스토큰 api토큰 basic인증 로그인토큰 어써라이제이션',
    mdn: 'Web/HTTP/Reference/Headers/Authorization',
  },
  {
    id: 'header-cache-control', name: 'Cache-Control', ko: '얼마나 간직할지', cat: 'http', lv: 3, kind: 'idea',
    easy: '받은 파일을 얼마 동안 다시 묻지 않고 꺼내 써도 되는지 서버가 알려 주는 헤더예요. 잘 쓰면 두 번째부터 아주 빨리 열려요.',
    pro: 'max-age 는 초 단위로, 그동안은 서버에 묻지 않고 저장해 둔 것을 써요. no-cache 는 간직하지 말라는 말이 아니라 쓸 때마다 그대로인지 물어보라는 뜻이고, 아예 남기지 않으려면 no-store 예요. private 은 브라우저만, public 은 CDN 같은 중간 저장소도 간직해도 된다는 뜻이에요. 이름에 지문이 든 파일(app.3f9a.js)은 내용이 바뀌면 주소도 바뀌니 max-age 로 한 해를 줘도 돼요. 거기에 immutable 을 붙이면 파이어폭스와 사파리는 새로 고칠 때도 묻지 않아요. 크롬은 이 말을 몰라서 그냥 지나쳐요.',
    tips: [
      'HTML 은 no-cache, 이름이 바뀌는 CSS · JS · 그림은 길게 두는 것이 흔한 짝이에요.',
      '고쳤는데 옛 화면이 나오면 강력 새로 고침(⌘⇧R · Ctrl+Shift+R)으로 저장해 둔 것 때문인지 확인해요.',
    ],
    talk: [['브라우저', 'GET /map.3f9a.png'], ['서버', 'Cache-Control: max-age=31536000'], ['브라우저', '(다음부터는 묻지 않고 꺼내 써요)']],
    code: `const headers = new Headers({
  'Cache-Control': 'public, max-age=3600',
});

const rule = headers.get('cache-control');
console.log(rule);

const seconds = Number(rule.match(/max-age=(\\d+)/)[1]);
console.log(\`\${seconds / 60}분 동안 다시 묻지 않아요\`);`,
    see: ['header-etag', 'header-last-modified', 'http-304', 'idea-http-cache', 'idea-cdn', 'cache-api', 'html:meta-pragma'],
    kw: '캐시컨트롤 캐시 유효기간 maxage nocache nostore 옛날화면 새로고침 안바뀜',
    mdn: 'Web/HTTP/Reference/Headers/Cache-Control',
  },
  {
    id: 'header-etag', name: 'ETag · If-None-Match', ko: '내용의 지문', cat: 'http', lv: 3, kind: 'idea',
    easy: '서버가 파일의 지금 내용에 지문처럼 붙여 주는 글자예요. 다음에 이것을 들고 물으면, 그대로일 때는 내용을 다시 받지 않아요.',
    pro: '답에는 ETag 로 오고, 다시 물을 때는 If-None-Match 에 넣어 보내요. 같으면 서버는 본문 없이 304 로 답해요. 큰따옴표까지가 값이고, 무엇을 적을지는 서버 마음이에요. W/ 로 시작하면 뜻만 같아도 되는 약한 지문이에요. If-Modified-Since 와 함께 오면 이쪽만 봐요. 저장할 때 If-Match 에 넣으면 그사이 남이 고친 것을 덮어쓰지 않아요.',
    tips: [
      'ETag 만으로는 묻는 일이 줄지 않아요. 한동안 묻지 않게 하려면 Cache-Control 의 max-age 를 함께 줘요.',
      '서버가 여럿이면 같은 파일에 같은 값을 주는지 봐요. 서버마다 다르면 갈 때마다 통째로 다시 받아요.',
    ],
    talk: [['서버', 'ETag: "v7"'], ['브라우저', 'If-None-Match: "v7"'], ['서버', '200 OK, ETag: "v8"']],
    code: `// 한 글자만 달라도 다른 지문이 나오게 글자를 섞어요.
function etagOf(text) {
  let hash = 0;
  for (const letter of text) {
    hash = (hash * 31 + letter.codePointAt(0)) | 0;
  }
  return \`"\${(hash >>> 0).toString(36)}"\`;
}

function reply(text, asked) {
  const headers = { ETag: etagOf(text) };
  if (asked === headers.ETag) {
    return new Response(null, { status: 304, headers });
  }
  return new Response(text, { headers });
}

const saved = reply('제주 맑음').headers.get('etag');
console.log(saved);
console.log('그대로일 때', reply('제주 맑음', saved).status);
console.log('바뀌었을 때', reply('제주 비', saved).status);`,
    see: ['http-304', 'header-last-modified', 'header-cache-control', 'idea-http-cache', 'http-409'],
    kw: '이태그 엔티티태그 ifnonematch 캐시확인 바뀌었는지확인 파일지문 재검증 ifmatch',
    mdn: 'Web/HTTP/Reference/Headers/ETag',
  },
  {
    id: 'header-last-modified', name: 'Last-Modified · If-Modified-Since', ko: '마지막으로 고친 때', cat: 'http', lv: 3, kind: 'idea',
    easy: '서버가 이 파일을 마지막으로 고친 때예요. 다음에 그 시각을 들고 물으면, 그 뒤로 고치지 않았을 때는 다시 받지 않아요.',
    pro: '답에는 Last-Modified 로 오고, 다시 물을 때는 If-Modified-Since 에 넣어 보내요. 시각은 늘 GMT 로, 초까지만 적어요. 그래서 1초 안에 두 번 고친 것은 놓치고, 내용은 같은데 파일만 다시 올려도 새로 받아요. 이럴 때는 ETag 가 더 맞아요. Cache-Control 이 없으면 브라우저는 이 시각으로 얼마나 간직할지 어림잡아요. 흔히 고친 뒤 지난 시간의 10분의 1 이에요.',
    tips: [
      '고친 파일을 올렸는데 옛 화면이 나오면 이 어림 때문일 수 있어요. Cache-Control 을 분명히 적어 둬요.',
      '콘솔에서 document.lastModified 를 보면 이 시각이 나와요. 늘 지금 시각이면 서버가 보내지 않은 것이에요.',
    ],
    talk: [['서버', 'Last-Modified: Tue, 01 Dec 2026 00:00:00 GMT'], ['브라우저', '(그 뒤로 고쳤나요?)'], ['서버', '304 Not Modified']],
    code: `const file = { text: '제주 3일', saved: '2026-12-01T09:30:15.480Z' };

function reply(since) {
  // 헤더에는 초까지만 적으니 견줄 때도 초 아래를 버려요.
  const modified = Math.floor(Date.parse(file.saved) / 1000) * 1000;
  if (Date.parse(since) >= modified) {
    return new Response(null, { status: 304 });
  }
  const headers = { 'Last-Modified': new Date(modified).toUTCString() };
  return new Response(file.text, { headers });
}

const stamp = reply().headers.get('last-modified');
console.log(stamp);
console.log('그대로일 때', reply(stamp).status);

file.saved = '2026-12-02T08:00:00Z';
console.log('고친 뒤', reply(stamp).status);`,
    see: ['header-etag', 'http-304', 'header-cache-control', 'idea-http-cache'],
    kw: '라스트모디파이드 고친날짜 수정시각 ifmodifiedsince 파일날짜 캐시확인 옛날화면',
    mdn: 'Web/HTTP/Reference/Headers/Last-Modified',
  },
  {
    id: 'header-cookie', name: 'Cookie', ko: '쿠키 돌려보내기', cat: 'http', lv: 2, kind: 'idea',
    easy: '맡아 둔 쿠키를 서버에 도로 보여 주는 헤더예요. 브라우저가 요청마다 알아서 붙여서, 서버는 아까 온 그 사람인 줄 알아요.',
    pro: "'이름=값' 을 세미콜론으로 이어 한 줄로 보내요. 언제까지 쓰는지, 어느 주소의 것인지 같은 속성은 가지 않아요. 스크립트가 넣거나 바꿀 수 없는 헤더예요. fetch 의 headers 에 적어도 오류 없이 빠져요. 다른 출처로 보낼 때는 credentials 를 include 로 둬야 붙어요. 그래도 쿠키의 SameSite 설정이 막으면 빠져요.",
    tips: [
      '쿠키가 너무 많거나 크면 서버가 400 이나 431 로 거절해요. 그 사이트의 쿠키를 지우고 다시 열어 봐요.',
      '작은 그림 하나를 받을 때도 붙어 가니 큰 자료는 담지 않아요. 화면에서만 쓸 것은 localStorage 에 둬요.',
    ],
    talk: [['브라우저', 'GET /my'], ['브라우저', 'Cookie: sid=a1b2; lang=ko'], ['서버', '(아까 그 사람이네요)']],
    html: '',
    code: `function parse(header) {
  const pairs = header.split('; ').map((pair) => {
    // 값에도 = 가 들어갈 수 있어서 첫 = 에서만 잘라요.
    const at = pair.indexOf('=');
    return [pair.slice(0, at), decodeURIComponent(pair.slice(at + 1))];
  });
  return Object.fromEntries(pairs);
}
console.log(parse('sid=a1b2==; city=%EC%A0%9C%EC%A3%BC'));

// 스크립트가 적은 Cookie 는 브라우저가 말없이 빼요.
const request = new Request('https://example.com/my', {
  headers: { Cookie: 'sid=a1b2', 'Accept-Language': 'ko' },
});
console.log(request.headers.get('cookie'));
console.log(request.headers.get('accept-language'));`,
    see: ['header-set-cookie', 'cookie', 'idea-cookie-session', 'vs-local-cookie', 'fetch-options', 'idea-csrf'],
    kw: '쿠키헤더 쿠키전송 쿠키안보내짐 쿠키보내기 credentials 로그인풀림 431 쿠키너무큼',
    mdn: 'Web/HTTP/Reference/Headers/Cookie',
  },
  {
    id: 'header-set-cookie', name: 'Set-Cookie', ko: '쿠키 맡기기', cat: 'http', lv: 2, kind: 'idea',
    easy: '서버가 브라우저에 작은 글을 맡기는 헤더예요. 받아 둔 브라우저는 다음 요청부터 Cookie 헤더로 도로 보여 줘요.',
    pro: "쿠키 하나에 한 줄씩 보내요. '이름=값' 뒤에 조건을 세미콜론으로 이어요. 언제까지 둘지는 Max-Age, 어느 주소에 붙일지는 Path, 스크립트에 감추려면 HttpOnly 예요. Max-Age 와 Expires 가 함께 있으면 Max-Age 를 따라요. 스크립트에는 이 헤더가 보이지 않아요. 받은 답의 headers 에서 찾아도 없어요. 지울 때는 이름과 Path, Domain 을 똑같이 두고 Max-Age 를 0 으로 보내요.",
    tips: [
      '쿠키가 안 들어가면 크롬의 네트워크 탭에서 이 줄을 봐요. 노란 세모에 마우스를 올리면 막은 까닭이 나와요.',
      'SameSite 를 None 으로 둘 때는 Secure 도 적어요. 빠뜨리면 크롬과 파이어폭스가 쿠키를 버려요.',
    ],
    talk: [['서버', 'Set-Cookie: sid=a1b2; HttpOnly'], ['브라우저', '(간직해 둬요)'], ['브라우저', 'Cookie: sid=a1b2']],
    html: '',
    code: `const headers = new Headers();
// 날짜에도 쉼표가 있어서 한 줄로 잇지 않고 쿠키마다 따로 넣어요.
headers.append('Set-Cookie', 'sid=a1b2; HttpOnly; Secure; Path=/');
headers.append('Set-Cookie', 'lang=ko; Max-Age=31536000');
for (const line of headers.getSetCookie()) console.log(line);

// 답에 담기면 브라우저가 스크립트에게 감춰요.
const res = new Response('어서 오세요', { headers });
console.log(res.headers.get('set-cookie'));`,
    see: ['header-cookie', 'idea-cookie-session', 'cookie', 'cookie-store', 'idea-xss', 'headers'],
    kw: '셋쿠키 쿠키설정 쿠키저장안됨 쿠키굽기 httponly samesite secure 쿠키지우기',
    mdn: 'Web/HTTP/Reference/Headers/Set-Cookie',
  },
  {
    id: 'header-origin', name: 'Origin', ko: '요청이 떠난 사이트', cat: 'http', lv: 3, kind: 'idea',
    easy: '이 요청이 어느 사이트에서 떠났는지 브라우저가 붙여 주는 이름표예요. 서버는 이것을 보고 남의 사이트에서 온 요청을 가려내요.',
    pro: 'https:// 같은 방식과 도메인, 포트까지만 적고 경로는 빼요. 다른 출처로 보내는 fetch 와, GET 과 HEAD 가 아닌 요청에 붙어요. 주소창에 치거나 링크를 누를 때는 없어요. 스크립트는 넣거나 바꿀 수 없어요. 어디서 떠났는지 밝힐 수 없으면 null 이라고 적어요. sandbox 를 건 iframe 이나, 다른 출처를 거쳐 온 요청이 그래요.',
    tips: [
      '브라우저가 아닌 프로그램은 무엇이든 적어 보낼 수 있어요. 로그인 확인 대신 쓰지 않아요.',
      '서버에서 허락할 출처 목록에 null 은 넣지 않아요. 누구나 iframe 으로 null 을 만들 수 있어요.',
    ],
    talk: [['브라우저', 'POST /trips'], ['브라우저', 'Origin: https://example.com'], ['서버', '(아는 사이트라 받아요)']],
    code: `const allowed = ['https://trip.example', 'https://map.example'];

const origins = ['https://trip.example', 'https://bad-trip.example'];
for (const origin of origins) {
  // 끝 글자만 보면 이름을 비슷하게 지은 사이트도 지나가요.
  const loose = origin.endsWith('trip.example');
  const strict = allowed.includes(origin);
  console.log(origin, '끝만:', loose, '통째로:', strict);
}

// 경로가 든 주소라면 출처만 떼어 내서 견줘요.
console.log(new URL('https://trip.example/jeju?day=3').origin);`,
    see: ['header-allow-origin', 'idea-same-origin', 'idea-csrf', 'header-referer', 'header-preflight', 'fetch-cors'],
    kw: '오리진 출처 요청출처 어디서온요청 originnull cors 도메인확인 csrf막기',
    mdn: 'Web/HTTP/Reference/Headers/Origin',
  },
  {
    id: 'header-referer', name: 'Referer', ko: '바로 앞 페이지 주소', cat: 'http', lv: 3, kind: 'idea',
    easy: '어느 페이지에서 눌러 왔는지가 여기에 담겨요. 방문자가 어디서 왔는지 세는 통계가 이것을 봐요.',
    pro: '바른 철자는 Referrer 인데, 처음 표준에 틀리게 적힌 것이 그대로 굳었어요. 나중에 나온 Referrer-Policy 와 document.referrer 는 바른 철자예요. 요즘 브라우저는 다른 출처로 갈 때 경로를 빼고 보내요. 주소의 # 뒤와 아이디, 비밀번호는 늘 빼요. 주소창에 직접 치거나 즐겨찾기로 열면 보내지 않아요. 스크립트가 headers 에 적어 넣을 수도 없어요.',
    tips: [
      '비밀번호를 바꾸는 열쇠 같은 값을 주소의 ? 뒤에 오래 두지 않아요. 같은 사이트 안에서는 통째로 실려 가요.',
      '이 헤더가 없다고 막으면 멀쩡한 방문자도 막혀요. 요청을 가려낼 때는 Origin 이나 CSRF 토큰을 써요.',
    ],
    talk: [['브라우저', '(jeju.html 의 링크를 눌러요)'], ['브라우저', 'Referer: https://example.com/'], ['서버', '(example.com 에서 왔군요)']],
    code: `// 브라우저의 기본 규칙을 옮긴 것이에요.
function refererFor(from, to) {
  const a = new URL(from);
  const b = new URL(to);
  if (a.origin === b.origin) return a.origin + a.pathname + a.search;

  // http 는 남이 엿볼 수 있어서 어디서 왔는지도 감춰요.
  if (a.protocol === 'https:' && b.protocol === 'http:') return '(없음)';
  return \`\${a.origin}/\`;
}

const page = 'https://example.com/jeju?day=3#map';
console.log(refererFor(page, 'https://example.com/photos'));
console.log(refererFor(page, 'https://map.example/'));
console.log(refererFor(page, 'http://old.example/'));`,
    see: ['header-referrer-policy', 'document-referrer', 'header-origin', 'html:meta-referrer', 'html:rel-noreferrer', 'idea-csrf'],
    kw: '리퍼러 레퍼러 referrer 유입경로 어디서왔는지 이전페이지주소 방문통계',
    mdn: 'Web/HTTP/Reference/Headers/Referer',
  },
  {
    id: 'header-user-agent', name: 'User-Agent', ko: '브라우저 이름표', cat: 'http', lv: 3, kind: 'idea',
    easy: '어떤 브라우저와 기기인지 알려 주는 긴 글이에요. 서버의 방문 기록과 통계에서 흔히 봐요.',
    pro: "거의 모든 브라우저가 Mozilla/5.0 으로 시작해요. 옛날 사이트에 막히지 않으려고 서로 흉내 내던 흔적이라, 크롬의 글에도 Safari 가 들어 있어요. 요즘은 사람을 알아보는 데 쓰이지 않게 자세한 판을 감춰요. 안드로이드의 크롬은 어느 기기에서나 'Android 10; K' 라고 적어요. fetch 에서 바꿔 적으면 사파리와 파이어폭스는 바꾼 값을, 크롬은 원래 값을 보내요.",
    tips: [
      '기능이 되는지를 이것으로 짐작하지 않아요. 그 기능이 있는지 코드로 바로 물어보면 틀리지 않아요.',
      '방문 기록에서 로봇을 가려낼 때는 참고만 해요. 누구나 아무 글이나 적어 보낼 수 있어요.',
    ],
    talk: [['브라우저', 'User-Agent: Mozilla/5.0 (Linux; Android 10; K) …'], ['서버', '(안드로이드 기기군요)']],
    code: `const agent = [
  'Mozilla/5.0 (Linux; Android 10; K)',
  'AppleWebKit/537.36 (KHTML, like Gecko)',
  'Chrome/159.0.0.0 Mobile Safari/537.36',
].join(' ');

console.log('크롬', agent.match(/Chrome\\/(\\d+)/)[1]);
console.log('휴대폰:', agent.includes('Mobile'));

// 크롬인데도 맞다고 나와요. 이름만 찾아서는 가려낼 수 없어요.
console.log('사파리:', agent.includes('Safari'));`,
    see: ['user-agent', 'user-agent-data', 'headers', 'header-vary', 'idea-devtools'],
    kw: '유저에이전트 useragent 브라우저종류 기기구분 모바일구분 봇구분 접속기기 방문기록',
    mdn: 'Web/HTTP/Reference/Headers/User-Agent',
  },
  {
    id: 'header-content-length', name: 'Content-Length', ko: '본문의 바이트 수', cat: 'http', lv: 3, kind: 'idea',
    easy: '뒤에 올 본문이 몇 바이트인지 미리 적어 둔 숫자예요. 내려받기 막대는 이것으로 몇 퍼센트인지 셈해요.',
    pro: '글자 수가 아니라 바이트 수예요. UTF-8 에서 한글 한 글자는 3바이트예요. 압축해 보내면 압축한 뒤의 크기를 적어요. 내용을 만들면서 보내는 답에는 없을 수도 있어요. 적힌 것보다 적게 오면 브라우저는 덜 받은 것으로 보고 본문 읽기를 실패로 끝내요. 요청에는 브라우저가 셈해 적고, 스크립트는 바꿀 수 없어요.',
    tips: [
      '막대가 100% 를 넘으면 압축된 파일이에요. 이 값은 압축한 크기인데, 스크립트가 읽는 바이트는 푼 뒤의 것이에요.',
      '서버에서 글의 length 를 그대로 적으면 한글이 든 글은 끝이 잘려요. 바이트로 바꾼 뒤에 세요.',
    ],
    talk: [['브라우저', 'GET /jeju.zip'], ['서버', 'Content-Length: 52000'], ['브라우저', '(13000 받았으니 25% 예요)']],
    code: `const text = '제주 3일';
const bytes = new TextEncoder().encode(text);
console.log('글자', text.length, '바이트', bytes.length);

// 글자 수를 적어 보내면 받는 쪽은 거기까지만 읽어요.
const cut = bytes.slice(0, text.length);
console.log(new TextDecoder().decode(cut));`,
    see: ['text-encoder', 'fetch-stream-read', 'header-content-encoding', 'header-range', 'http-206', 'http-413'],
    kw: '콘텐트랭스 파일크기 내려받기진행률 다운로드퍼센트 바이트수 용량 진행막대',
    mdn: 'Web/HTTP/Reference/Headers/Content-Length',
  },
  {
    id: 'header-content-encoding', name: 'Content-Encoding', ko: '압축한 방식', cat: 'http', lv: 3, kind: 'idea',
    easy: '본문을 어떤 방식으로 압축해 보냈는지 알려 주는 헤더예요. 브라우저가 이것을 보고 저절로 풀어서, 같은 페이지도 훨씬 빨리 와요.',
    pro: '브라우저가 풀 줄 아는 방식을 Accept-Encoding 에 적으면, 서버가 그 가운데 하나를 골라요. gzip 은 어디서나 되고, br(Brotli)은 더 작게 눌러요. 더 나중에 나온 zstd 는 크롬 123, 파이어폭스 126, 사파리 26.3 부터예요. Content-Type 에는 압축하기 전의 형식을 그대로 적어요. 받는 쪽마다 답이 달라지니 Vary 에 Accept-Encoding 을 적어 둬요.',
    tips: [
      'HTML, CSS, JS, JSON 처럼 글로 된 것을 눌러요. jpg 나 mp4, zip 은 이미 줄인 것이라 더 줄지 않아요.',
      '압축해 놓고 이 헤더를 빠뜨리면 깨진 글자가 나와요. 미리 눌러 둔 .gz 파일을 올릴 때 자주 그래요.',
    ],
    talk: [['브라우저', 'Accept-Encoding: gzip, br'], ['서버', 'Content-Encoding: br'], ['브라우저', '(받아서 저절로 풀어요)']],
    code: `const best = ['zstd', 'br', 'gzip'];

function choose(type, accept) {
  // 이미 줄여 둔 사진과 영상은 또 눌러도 작아지지 않아요.
  if (/^(image\\/(jpeg|png|webp)|video)/.test(type)) return '그대로';

  const known = accept.split(', ');
  return best.find((name) => known.includes(name)) ?? '그대로';
}

console.log(choose('text/html', 'gzip, deflate, br, zstd'));
console.log(choose('text/html', 'gzip, deflate'));
console.log(choose('image/jpeg', 'gzip, deflate, br, zstd'));`,
    see: ['compression-stream', 'header-content-length', 'header-vary', 'header-content-type', 'idea-web-vitals'],
    kw: '압축 gzip brotli 브로틀리 zstd 지집 acceptencoding 용량줄이기 전송압축 글자깨짐',
    mdn: 'Web/HTTP/Reference/Headers/Content-Encoding',
  },
  {
    id: 'header-content-disposition', name: 'Content-Disposition', ko: '내려받기와 파일 이름', cat: 'http', lv: 3, kind: 'idea',
    easy: '받은 것을 화면에 보여 줄지, 파일로 내려받을지 정하는 헤더예요. 내려받을 때의 파일 이름도 여기에 적어요.',
    pro: "attachment 면 내려받고, inline 이면 화면에 보여 줘요. 이름은 filename 에 적는데, 헤더에는 한글을 그대로 못 넣어요. 그래서 한글 이름은 'filename*' 에 바꿔 적고, 둘 다 있으면 이쪽을 먼저 봐요. 링크의 download 속성에 적은 이름보다도 이 헤더의 이름이 이겨요. 폼으로 파일을 올릴 때는 조각마다 붙어서 칸의 이름과 파일 이름을 알려 줘요.",
    tips: [
      "한글 이름이 깨져 내려오면 filename 에만 적은 때가 많아요. 'filename*' 에 encodeURIComponent 로 바꾼 이름도 적어요.",
      '남이 올린 파일은 attachment 로 보내요. HTML 파일이 내 사이트의 페이지로 열리면 그 안의 스크립트도 돌아요.',
    ],
    talk: [['브라우저', 'GET /files/7'], ['서버', 'Content-Disposition: attachment'], ['브라우저', '(열지 않고 파일로 저장해요)']],
    code: `function attachment(name) {
  // encodeURIComponent 가 그냥 두는 글자도 마저 바꿔야 해요.
  const safe = encodeURIComponent(name).replace(
    /['()*]/g,
    (letter) => \`%\${letter.charCodeAt(0).toString(16).toUpperCase()}\`
  );
  return \`attachment; filename="trip.pdf"; filename*=UTF-8''\${safe}\`;
}

const headers = new Headers({
  'Content-Disposition': attachment('제주 일정(봄).pdf'),
});
const value = headers.get('content-disposition');
console.log(value);
console.log(decodeURIComponent(value.split("''")[1]));`,
    see: ['html:attr-download', 'download-file', 'encode-uri-component', 'form-data', 'header-content-type'],
    kw: '파일이름 다운로드파일이름 파일이름정하기 한글파일명깨짐 내려받기 attachment inline 첨부파일 바로열림',
    mdn: 'Web/HTTP/Reference/Headers/Content-Disposition',
  },
  {
    id: 'header-location', name: 'Location', ko: '옮겨 갈 주소', cat: 'http', lv: 3, kind: 'idea',
    easy: '이제 어느 주소로 가야 하는지가 여기에 담겨 와요. 301 이나 302 와 함께 오면 브라우저가 알아서 그 주소로 옮겨 가요.',
    pro: '201 과 함께 오면 방금 만든 것의 주소이고, 저절로 옮겨 가지는 않아요. 200 과 함께 보내면 아무 일도 일어나지 않아요. /login 처럼 짧게 적으면 요청한 주소를 기준으로 풀어요. 적은 주소에 # 뒤가 없으면 원래 주소의 것을 이어받아요. fetch 는 말없이 따라가서 이 헤더를 보여 주지 않아요. 마지막에 닿은 주소만 res.url 로 알 수 있어요.',
    tips: [
      '돌아갈 주소를 ?next= 로 받으면 내 사이트인지 꼭 확인해요. 그대로 넣으면 가짜 사이트로 보내는 데 쓰여요.',
      '한글이 든 주소는 그대로 넣을 수 없어요. new URL() 을 거치면 넣어도 되는 글자로 바꿔 줘요.',
    ],
    talk: [['서버', '302 Found'], ['서버', 'Location: /login?next=/my'], ['브라우저', 'GET /login?next=/my']],
    code: `const site = 'https://example.com';

function safeNext(next) {
  // 글자만 보면 속아요. 주소로 푼 뒤에 내 사이트인지 봐요.
  const url = new URL(next, site);
  // 경로만 떼어 돌려주면 '//bad.example' 이 되기도 해서, 주소를 통째로 돌려줘요.
  return url.origin === site ? url.href : '/';
}

const list = ['/my?tab=map', '/여행', '//bad.example', '/.//bad.example'];
for (const next of list) console.log(next, safeNext(next));`,
    see: ['http-302', 'http-301', 'http-201', 'http-303', 'html:meta-refresh', 'url'],
    kw: '로케이션 리다이렉트 리디렉션 이동주소 페이지이동 로그인후돌아가기 주소이동',
    mdn: 'Web/HTTP/Reference/Headers/Location',
  },
  {
    id: 'header-retry-after', name: 'Retry-After', ko: '기다렸다 올 시간', cat: 'http', lv: 3, kind: 'idea',
    easy: '얼마나 기다렸다가 다시 오면 되는지 서버가 적어 주는 시간이에요. 점검 중이거나 너무 자주 물었을 때 함께 와요.',
    pro: '120 처럼 초로 적거나 GMT 날짜로 적어요. 어느 쪽이 올지 모르니 받는 코드는 둘 다 읽을 줄 알아야 해요. 503 과 429 에 가장 많이 붙고, 3xx 에 붙으면 옮겨 가기 전에 기다려 달라는 뜻이에요. 부탁일 뿐이라 브라우저가 알아서 다시 보내 주지는 않아요. 다른 출처의 답에서는 Access-Control-Expose-Headers 에 적혀 있어야 스크립트가 읽어요.',
    tips: [
      '모두가 똑같이 30초를 기다리면 30초 뒤에 또 한꺼번에 몰려요. 무작위 시간을 조금 더해 흩어지게 해요.',
      '하루처럼 긴 값이 올 수도 있어요. 얼마까지 기다릴지 끝을 정하고, 넘으면 사람에게 알려요.',
    ],
    talk: [['서버', '503 Service Unavailable'], ['서버', 'Retry-After: Thu, 24 Dec 2026 01:00:00 GMT'], ['브라우저', '(아침 10시에 다시 와요)']],
    code: `function waitSeconds(res, now) {
  const value = res.headers.get('retry-after');
  if (!value) return 1;
  // 숫자면 초, 아니면 날짜예요. 지난 날짜면 바로 다시 해요.
  if (/^\\d+$/.test(value)) return Number(value);
  return Math.max((Date.parse(value) - now) / 1000, 0);
}

const now = Date.parse('2026-12-24T00:30:00Z');
for (const value of ['120', 'Thu, 24 Dec 2026 01:00:00 GMT']) {
  const headers = { 'Retry-After': value };
  const res = new Response('', { status: 503, headers });
  console.log(value, waitSeconds(res, now));
}`,
    see: ['http-503', 'http-429', 'idea-backoff', 'fetch-retry', 'idea-rate-limit', 'headers'],
    kw: '리트라이애프터 재시도시간 기다리는시간 다시시도 몇초뒤 점검끝나는시간',
    mdn: 'Web/HTTP/Reference/Headers/Retry-After',
  },
  {
    id: 'header-range', name: 'Range · Accept-Ranges', ko: '일부만 달라기', cat: 'http', lv: 3, kind: 'idea',
    easy: '파일에서 몇 번째 바이트부터 몇 번째까지만 달라고 하는 헤더예요. 영상을 중간부터 볼 때 브라우저가 알아서 써요.',
    pro: "'Range: bytes=0-499' 는 앞의 500바이트예요. 0부터 세고 끝 번호도 들어가요. 'bytes=500-' 은 거기부터 끝까지, 'bytes=-500' 은 마지막 500바이트예요. 나눠 줄 수 있는 서버는 'Accept-Ranges: bytes' 로 알려 줘요. 조각을 줄 때는 206 으로 답해요. 모르는 서버는 못 본 척하고 200 으로 통째로 줘요. fetch 에도 직접 적어 넣을 수 있어요.",
    tips: [
      '영상에서 앞으로 건너뛰지 못하면 서버가 조각을 못 주는 것일 수 있어요. 답에 Accept-Ranges 가 있는지 봐요.',
      '이어 받을 때는 If-Range 에 ETag 를 함께 보내요. 그사이 파일이 바뀌었으면 처음부터 통째로 와요.',
    ],
    talk: [['브라우저', '(절반에서 끊겼어요)'], ['브라우저', 'Range: bytes=26000-'], ['서버', '206 (나머지 절반이에요)']],
    code: `const file = 'seoul,busan,jeju';

function part(range) {
  const [, first, last] = range.match(/^bytes=(\\d*)-(\\d*)$/);
  // 앞이 비면 끝에서부터 세고, 뒤가 비면 끝까지예요.
  if (first === '') return file.slice(-Number(last));
  if (last === '') return file.slice(Number(first));
  return file.slice(Number(first), Number(last) + 1);
}

for (const range of ['bytes=0-4', 'bytes=6-', 'bytes=-4']) {
  console.log(range, part(range));
}`,
    see: ['http-206', 'header-etag', 'header-content-length', 'blob-slice', 'html:video'],
    kw: '레인지 부분요청 이어받기 영상탐색 건너뛰기안됨 바이트범위 acceptranges 조각내려받기',
    mdn: 'Web/HTTP/Reference/Headers/Range',
  },
  {
    id: 'header-vary', name: 'Vary', ko: '캐시를 나누는 기준', cat: 'http', lv: 3, kind: 'idea',
    easy: '요청의 어떤 헤더에 따라 답이 달라지는지 캐시에게 알려 주는 헤더예요. 적어 두면 한국어 페이지를 일본어 손님에게 꺼내 주는 일이 없어요.',
    pro: '캐시는 본디 주소만 보고 간직한 것을 꺼내요. Vary 에 적힌 헤더가 있으면 그 값까지 같아야 꺼내 써요. 압축하면 Accept-Encoding, 언어를 고르면 Accept-Language 를 적어요. 허락할 출처를 골라 답하면 Origin 을 적어요. 별표(*)만 적으면 간직해 둔 것을 쓰지 말고 늘 다시 물으라는 뜻이에요.',
    tips: [
      'User-Agent 나 Cookie 를 적으면 사람마다 값이 달라 거의 꺼내 쓰지 못해요. 꼭 필요한 것만 적어요.',
      '새로 고침하면 풀리는 CORS 오류는 여기에 Origin 이 빠진 때가 많아요. 다른 사이트용 답을 캐시가 꺼내 준 것이에요.',
    ],
    talk: [['브라우저', 'Accept-Language: ko'], ['서버', 'Vary: Accept-Language'], ['브라우저', '(언어마다 따로 담아 둬요)']],
    code: `const cache = new Map();

function visit(url, vary, headers) {
  // 주소 뒤에 헤더의 값을 붙여, 값이 다르면 다른 칸에 담아요.
  const values = vary.split(', ').map((name) => headers.get(name));
  const key = [url, ...values].join(' | ');
  const found = cache.has(key);
  cache.set(key, '담아 둔 페이지');
  console.log(key, found ? '꺼내 써요' : '새로 받아요');
}

for (const language of ['ko', 'ja', 'ko']) {
  const headers = new Headers({ 'Accept-Language': language });
  visit('/jeju', 'Accept-Language', headers);
}`,
    see: ['header-cache-control', 'header-accept-language', 'header-content-encoding', 'header-allow-origin', 'idea-http-cache', 'idea-cdn'],
    kw: '베리 배리 캐시섞임 캐시나누기 언어별캐시 캐시키 cors캐시오류 cdn캐시',
    mdn: 'Web/HTTP/Reference/Headers/Vary',
  },
  {
    id: 'header-allow-origin', name: 'Access-Control-Allow-Origin', ko: '읽어도 되는 사이트', cat: 'http', lv: 2, kind: 'idea',
    easy: '다른 사이트의 코드가 이 답을 읽어도 되는지 서버가 허락하는 헤더예요. 없으면 답이 왔어도 브라우저가 코드에 넘겨주지 않아요.',
    pro: '누구에게나 열려면 * 를, 한 곳에만 열려면 그 출처를 적어요. 하나만 적을 수 있어서, 여럿에게 열려면 요청의 Origin 을 보고 골라 적어요. 그때는 Vary 에 Origin 도 적어요. 쿠키를 함께 보낸 요청에는 * 를 쓸 수 없어요. Access-Control-Allow-Credentials 도 true 로 줘야 해요. 미리 물어보지 않는 요청이면 막히는 것은 읽는 일뿐이에요. 서버는 이미 부탁받은 일을 끝냈을 수도 있어요.',
    tips: [
      '출처 끝에 / 를 붙이지 않아요. https://example.com/ 이라고 적으면 한 글자가 달라서 막혀요.',
      '받은 Origin 을 확인 없이 되돌려 적지 않아요. 아무 사이트나 로그인한 사람의 자료를 읽게 돼요.',
    ],
    talk: [['브라우저', 'Origin: https://trip.example'], ['서버', 'Access-Control-Allow-Origin: *'], ['브라우저', '(누구나 된다니 넘겨줘요)']],
    code: `const allowed = new Set(['https://trip.example', 'https://map.example']);

function corsHeaders(origin) {
  // 답이 출처마다 다르니 캐시가 섞지 않게 Vary 는 늘 붙여요.
  const headers = new Headers({ Vary: 'Origin' });
  if (allowed.has(origin)) {
    headers.set('Access-Control-Allow-Origin', origin);
  }
  return headers;
}

for (const origin of ['https://map.example', 'https://bad.example']) {
  const answer = corsHeaders(origin).get('access-control-allow-origin');
  console.log(origin, answer ?? '허락 없음');
}`,
    see: ['fetch-cors', 'msg-cors', 'header-origin', 'header-preflight', 'header-vary', 'idea-same-origin'],
    kw: 'cors 코스오류 교차출처 허용출처 cors에러 막힘 blockedbycors 다른사이트요청',
    mdn: 'Web/HTTP/Reference/Headers/Access-Control-Allow-Origin',
  },
  {
    id: 'header-preflight', name: 'Access-Control-Allow-Methods · Headers', ko: '미리 물어보기', cat: 'http', lv: 3, kind: 'idea',
    easy: '다른 사이트에 지우기나 고치기를 부탁할 때, 브라우저는 해도 되는지 먼저 물어봐요. 서버는 되는 방법과 헤더를 여기에 적어 답해요.',
    pro: '물음은 OPTIONS 라는 방법으로 가요. PUT 과 DELETE, JSON 을 담은 POST 를 보낼 때 먼저 물어요. Authorization 처럼 따로 붙인 헤더가 있어도 물어요. 답은 200번대여야 해요. 401 이나 301 로 답하면 진짜 요청은 떠나지도 않아요. 이 물음에는 쿠키도 토큰도 실리지 않아요. 들은 답은 5초 동안 기억하고, Access-Control-Max-Age 로 늘릴 수 있어요. 크롬은 2시간, 파이어폭스는 24시간까지예요.',
    tips: [
      '로그인을 확인하는 코드가 OPTIONS 까지 막지 않게 해요. 토큰이 안 실려 오니 늘 401 로 답하게 돼요.',
      '네트워크 탭에 같은 주소가 두 줄이면 OPTIONS 로 간 줄이 이 물음이에요. 막혔으면 그 줄의 번호부터 봐요.',
    ],
    talk: [['브라우저', 'OPTIONS (지워도 되나요?)'], ['서버', 'Access-Control-Allow-Methods: DELETE'], ['브라우저', 'DELETE /trips/7']],
    code: `const METHODS = ['GET', 'HEAD', 'POST'];
const HEADERS = ['Accept', 'Accept-Language', 'Content-Language'];
const TYPES = [
  'text/plain',
  'multipart/form-data',
  'application/x-www-form-urlencoded',
];

// 옛날부터 링크와 폼이 보내던 꼴이면 묻지 않고 바로 보내요.
function asksFirst(method, headers = {}) {
  if (!METHODS.includes(method)) return true;
  return Object.entries(headers).some(([name, value]) =>
    name === 'Content-Type' ? !TYPES.includes(value) : !HEADERS.includes(name)
  );
}

const json = { 'Content-Type': 'application/json' };
const token = { Authorization: 'Bearer k3Jd' };
console.log('날씨 보기', asksFirst('GET'));
console.log('폼 보내기', asksFirst('POST', { 'Content-Type': 'text/plain' }));
console.log('JSON 보내기', asksFirst('POST', json));
console.log('토큰 붙이기', asksFirst('GET', token));
console.log('지우기', asksFirst('DELETE'));`,
    see: ['fetch-cors', 'header-allow-origin', 'http-405', 'header-authorization', 'idea-same-origin', 'msg-cors'],
    kw: '프리플라이트 preflight options요청 사전요청 예비요청 accesscontrolallowheaders 두번요청 cors 미리묻기 405',
    mdn: 'Web/HTTP/Reference/Headers/Access-Control-Allow-Methods',
  },
  {
    id: 'header-csp', name: 'Content-Security-Policy', ko: '불러와도 되는 곳', cat: 'http', lv: 3, kind: 'idea',
    easy: '이 페이지가 스크립트와 그림을 어디서 불러와도 되는지 정하는 헤더예요. 스크립트 규칙을 좁게 적어 두면, 누가 글에 스크립트를 몰래 넣어도 브라우저가 돌리지 않아요.',
    pro: '줄여서 CSP 라고 해요. 규칙은 세미콜론으로, 허락할 곳은 빈칸으로 나눠 적어요. default-src 는 따로 적지 않은 종류의 기본값이에요. 하지만 base-uri, form-action, frame-ancestors 는 덮어 주지 않으니 따로 적어요. HTML 의 meta 로도 적을 수 있지만 frame-ancestors 는 헤더로만 돼요. 헤더가 둘 오면 둘 다 지켜야 해서 더 좁아져요.',
    tips: [
      '없는 주소를 열었을 때 나오는 오류 페이지에도 붙어 있는지 봐요. 빠뜨린 페이지 하나가 뚫리는 곳이 돼요.',
      '옛 글에서 시키는 X-XSS-Protection 은 안 넣어도 돼요. 지금 브라우저들은 보지 않고, 이 헤더가 그 일을 해요.',
    ],
    talk: [['서버', "Content-Security-Policy: script-src 'self'"], ['브라우저', 'GET /app.js'], ['브라우저', '(남의 스크립트는 막아요)']],
    code: `const header = "default-src 'self'; img-src 'self' https://photo.example";

const policy = new Map(
  header.split('; ').map((rule) => {
    const [name, ...sources] = rule.split(' ');
    return [name, sources];
  })
);

function allows(kind, address) {
  // 따로 적지 않은 종류는 default-src 를 따라가요.
  const sources = policy.get(\`\${kind}-src\`) ?? policy.get('default-src');
  const { origin } = new URL(address);
  return sources.includes(origin === 'https://example.com' ? "'self'" : origin);
}

console.log('사진', allows('img', 'https://photo.example/jeju.jpg'));
console.log('남의 스크립트', allows('script', 'https://photo.example/ad.js'));
console.log('내 스크립트', allows('script', 'https://example.com/app.js'));`,
    see: ['idea-csp', 'html:meta-csp', 'idea-xss', 'header-frame-options', 'csp-violation', 'msg-csp-eval'],
    kw: 'csp 씨에스피 콘텐츠보안정책 스크립트막힘 외부스크립트차단 xssprotection 보안헤더',
    mdn: 'Web/HTTP/Reference/Headers/Content-Security-Policy',
  },
  {
    id: 'header-hsts', name: 'Strict-Transport-Security', ko: '늘 https 로 열기', cat: 'http', lv: 3, kind: 'idea',
    easy: '이 사이트는 앞으로 https 로만 열라고 브라우저에 일러두는 헤더예요. 그 뒤로는 http 로 적힌 링크를 눌러도 알아서 https 로 열어요.',
    pro: '줄여서 HSTS 라고 해요. max-age 에 적은 초 동안 기억하고, 다시 올 때마다 기한이 늘어나요. https 로 온 답에 있을 때만 믿고, http 로 온 것은 못 본 척해요. 기억하는 동안에는 인증서가 틀리면 경고를 넘기고 들어갈 수도 없어요. includeSubDomains 를 붙이면 아래 도메인까지 걸려요. 맨 처음 방문은 지켜 주지 못해서, 브라우저에 미리 넣어 두는 목록(preload)이 따로 있어요.',
    tips: [
      '처음에는 max-age 를 5분쯤으로 짧게 둬요. 1년으로 적은 뒤에 https 가 고장 나면 돌이키기 어려워요.',
      'includeSubDomains 를 붙이기 전에 아래 도메인이 모두 https 인지 봐요. 하나라도 아니면 그곳은 안 열려요.',
    ],
    talk: [['서버', 'Strict-Transport-Security: max-age=31536000'], ['브라우저', '(http 링크를 눌렀어요)'], ['브라우저', 'GET https://example.com/']],
    code: `const day = 24 * 60 * 60;
const until = new Map();

function remember(host, header, now) {
  const [, seconds] = header.match(/max-age=(\\d+)/);
  until.set(host, now + Number(seconds));
}

function visit(address, now) {
  const url = new URL(address);
  // 떠나기 전에 바꿔서, http 로는 한 번도 나가지 않아요.
  if (now < until.get(url.hostname)) url.protocol = 'https:';
  return url.href;
}

console.log('첫 방문', visit('http://example.com/jeju', 0));
remember('example.com', \`max-age=\${30 * day}\`, 0);
console.log('열흘 뒤', visit('http://example.com/jeju', 10 * day));
console.log('두 달 뒤', visit('http://example.com/jeju', 60 * day));`,
    see: ['idea-https', 'http-307', 'http-301', 'header-csp'],
    kw: 'hsts https강제 http를https로 인증서경고 보안연결 preload 항상https',
    mdn: 'Web/HTTP/Reference/Headers/Strict-Transport-Security',
  },
  {
    id: 'header-nosniff', name: 'X-Content-Type-Options', ko: '형식 짐작하지 않기', cat: 'http', lv: 3, kind: 'idea',
    easy: '서버가 적은 형식을 그대로 믿고, 내용을 들여다보며 짐작하지 말라는 헤더예요. 글 파일인 척 올라온 스크립트가 도는 일을 막아요.',
    pro: '넣을 값은 nosniff 하나뿐이에요. 스크립트와 CSS 는 Content-Type 이 맞지 않으면 쓰지 않아요. 이 헤더가 없으면 text/plain 으로 온 파일도 스크립트로 돌아요. 형식을 적지 않은 페이지는 짐작해서 그리지 않고, 글자로 보여 주거나 파일로 내려받아요. 모듈 스크립트는 이 헤더가 없어도 늘 형식을 따져요. PNG 나 JPEG 는 형식이 틀려도 대개 그대로 보이지만, SVG 는 안 보여요.',
    tips: [
      '콘솔에 MIME type 때문에 막혔다고 나오면 주소부터 봐요. 파일이 없어서 HTML 로 된 404 페이지가 온 때가 많아요.',
      '사람들이 파일을 올리는 사이트면 꼭 켜요. 켜기 전에 내 파일들의 Content-Type 이 맞는지 봐요.',
    ],
    talk: [['서버', 'Content-Type: text/plain'], ['서버', 'X-Content-Type-Options: nosniff'], ['브라우저', '(스크립트로 돌리지 않아요)']],
    code: `function runs(type, options) {
  if (options === 'nosniff') {
    return /^(text|application)\\/javascript$/.test(type);
  }
  // 헤더가 없으면 그림처럼 뻔한 것만 빼고 일단 돌려 봐요.
  return !/^(image|audio|video)\\//.test(type);
}

for (const type of ['text/javascript', 'text/plain', 'image/png']) {
  console.log(type, { 없을때: runs(type), 있을때: runs(type, 'nosniff') });
}`,
    see: ['header-content-type', 'header-csp', 'header-content-disposition', 'http-404', 'idea-xss'],
    kw: '노스니프 mime타입오류 스크립트안돌아감 형식추측 마임스니핑 보안헤더 refusedtoexecutescript',
    mdn: 'Web/HTTP/Reference/Headers/X-Content-Type-Options',
  },
  {
    id: 'header-referrer-policy', name: 'Referrer-Policy', ko: '앞 주소 알리는 정도', cat: 'http', lv: 3, kind: 'idea',
    easy: '다른 곳으로 갈 때 지금 페이지의 주소를 얼마나 알려 줄지 정하는 헤더예요. 다 보낼 수도, 도메인만 보낼 수도, 아예 감출 수도 있어요.',
    pro: '적지 않으면 strict-origin-when-cross-origin 이에요. 같은 출처 안에서는 주소를 다 보내고, 밖으로는 도메인까지만 보내요. no-referrer 는 어디에도 안 보내고, same-origin 은 안에서만 보내요. unsafe-url 은 밖에도 경로까지 다 보내니 쓰지 않아요. 쉼표로 여럿을 적으면 아는 것 가운데 맨 뒤의 것을 따라요. 그래서 옛 값을 앞에, 새 값을 뒤에 적어요.',
    tips: [
      '비밀번호를 바꾸는 링크처럼 주소에 열쇠가 든 페이지에는 no-referrer 를 줘요.',
      '모두 감추면 내 다른 페이지의 통계에서도 어디서 왔는지 알 수 없어요. 대개는 기본값이면 충분해요.',
    ],
    talk: [['서버', 'Referrer-Policy: no-referrer'], ['브라우저', '(다른 사이트 링크를 눌러요)'], ['브라우저', 'GET / (Referer 없음)']],
    code: `const page = new URL('https://example.com/jeju?day=3');

// 다른 사이트로 갈 때 정책마다 이만큼 알려 줘요.
const outside = {
  'unsafe-url': page.href,
  'strict-origin-when-cross-origin': \`\${page.origin}/\`,
  'same-origin': '(없음)',
  'no-referrer': '(없음)',
};
for (const [policy, sent] of Object.entries(outside)) {
  console.log(policy, sent);
}

// 요청 하나만 더 감추고 싶으면 fetch 의 옵션으로 줘요.
const request = new Request('https://map.example/', {
  referrerPolicy: 'no-referrer',
});
console.log('이 요청만', request.referrerPolicy);`,
    see: ['header-referer', 'html:attr-referrerpolicy', 'html:meta-referrer', 'html:rel-noreferrer', 'document-referrer'],
    kw: '리퍼러정책 레퍼러정책 유입주소감추기 noreferrer 주소숨기기 개인정보 보안헤더',
    mdn: 'Web/HTTP/Reference/Headers/Referrer-Policy',
  },
  {
    id: 'header-permissions-policy', name: 'Permissions-Policy', ko: '기기 기능 켜고 끄기', cat: 'http', lv: 3, kind: 'idea',
    easy: '카메라, 위치, 전체 화면 같은 기능을 이 페이지에서 쓰게 할지 정하는 헤더예요. 꺼 두면 안에 넣은 남의 iframe 도 쓰지 못해요.',
    pro: "'camera=()' 는 아무도 못 쓰게 해요. 'camera=(self)' 는 내 사이트만, 'camera=*' 는 allow 를 적어 준 iframe 까지 쓸 수 있어요. 다른 사이트를 허락할 때는 주소를 큰따옴표로 감싸요. 헤더로 끄면 iframe 의 allow 속성으로도 켤 수 없어요. 이 헤더를 아는 것은 크롬과 엣지뿐이에요. 사파리와 파이어폭스는 iframe 의 allow 속성만 지켜요. 옛 이름은 Feature-Policy 이고, 적는 꼴도 달라요.",
    tips: [
      '쓰지 않는 기능은 미리 꺼 둬요. 나중에 넣은 광고나 지도가 위치를 묻는 일을 막아요.',
      '사파리에서는 듣지 않으니 이것만 믿지 않아요. 남의 iframe 에는 allow 를 필요한 만큼만 적어요.',
    ],
    talk: [['서버', 'Permissions-Policy: camera=()'], ['브라우저', '(코드가 카메라를 켜려 해요)'], ['브라우저', '(묻지도 않고 막아요)']],
    code: `const rules = {
  camera: [],
  geolocation: ['self', 'https://map.example'],
  fullscreen: ['*'],
};

const parts = Object.entries(rules).map(([name, who]) => {
  if (who.includes('*')) return \`\${name}=*\`;
  // self 는 그대로, 주소는 큰따옴표로 감싸야 읽어요.
  const list = who.map((w) => (w === 'self' ? w : \`"\${w}"\`));
  return \`\${name}=(\${list.join(' ')})\`;
});

const headers = new Headers({ 'Permissions-Policy': parts.join(', ') });
console.log(headers.get('permissions-policy'));`,
    see: ['html:attr-allow', 'permissions-api', 'html:idea-iframe-safety', 'header-csp', 'html:iframe'],
    kw: '권한정책 카메라막기 위치막기 기능끄기 featurepolicy 아이프레임권한 보안헤더',
    mdn: 'Web/HTTP/Reference/Headers/Permissions-Policy',
  },
  {
    id: 'header-frame-options', name: 'X-Frame-Options', ko: '남의 틀에 넣기 막기', cat: 'http', lv: 3, kind: 'idea',
    easy: '내 페이지를 다른 사이트의 iframe 에 넣지 못하게 막는 헤더예요. 투명하게 겹쳐 놓고 엉뚱한 단추를 누르게 하는 속임수를 막아요.',
    pro: 'DENY 는 아무 데도 못 넣게, SAMEORIGIN 은 내 사이트 안에서만 넣게 해요. 지금은 Content-Security-Policy 의 frame-ancestors 가 이 일을 맡아요. 둘 다 있으면 이 헤더는 보지 않아요. 몇 곳만 허락하는 것도 frame-ancestors 로만 돼요. 옛 값인 ALLOW-FROM 을 적으면 헤더가 통째로 무시되어 누구나 넣을 수 있어요. HTML 의 meta 로 적어도 소용없어요.',
    tips: [
      'iframe 이 비거나 찡그린 종이 그림만 나오고 콘솔에 이 이름이 보이면 그 사이트가 막아 둔 것이에요. 내 쪽에서는 풀 수 없어요.',
      "새로 만드는 사이트면 frame-ancestors 를 'none' 이나 'self' 로 적어요. 이 헤더는 아주 옛 브라우저를 챙길 때만 더해요.",
    ],
    talk: [['브라우저', '(iframe 에 넣으려고 불러요)'], ['서버', 'X-Frame-Options: DENY'], ['브라우저', '(그리지 않고 비워 둬요)']],
    code: `function canFrame(headers, page, parent) {
  const csp = headers.get('content-security-policy') ?? '';
  const ancestors = csp.match(/frame-ancestors ([^;]+)/)?.[1];
  // 새 규칙이 있으면 X-Frame-Options 는 보지 않아요.
  if (ancestors) return ancestors.split(' ').includes(parent);

  const old = headers.get('x-frame-options');
  if (old === 'DENY') return false;
  return old !== 'SAMEORIGIN' || page === parent;
}

const mine = 'https://example.com';
const friend = 'https://trip.example';
const headers = new Headers({ 'X-Frame-Options': 'DENY' });
console.log('이것만 있을 때', canFrame(headers, mine, friend));

headers.set('Content-Security-Policy', \`frame-ancestors \${friend}\`);
console.log('허락한 사이트', canFrame(headers, mine, friend));
console.log('다른 사이트', canFrame(headers, mine, 'https://bad.example'));`,
    see: ['header-csp', 'html:why-iframe-blank', 'html:idea-iframe-safety', 'html:attr-sandbox', 'html:iframe'],
    kw: '아이프레임막힘 iframe안보임 연결을거부했습니다 클릭재킹 sameorigin deny frameancestors 퍼가기막기',
    mdn: 'Web/HTTP/Reference/Headers/X-Frame-Options',
  },
  {
    id: 'header-forwarded-for', name: 'X-Forwarded-For', ko: '거쳐 온 주소들', cat: 'http', lv: 3, kind: 'idea',
    easy: '앞 서버가 뒤 서버에게 넘겨주는 진짜 손님의 IP 주소예요. 이것이 없으면 뒤 서버에는 모두 앞 서버에서 온 것처럼 보여요.',
    pro: '앞 서버는 자기에게 물어 온 쪽의 주소를 오른쪽 끝에 덧붙여요. 그래서 맨 왼쪽이 손님이고, 오른쪽으로 갈수록 나중에 거친 서버예요. 하지만 손님이 처음부터 가짜를 적어 보낼 수 있어서 맨 왼쪽은 믿을 수 없어요. 앞 서버가 한 대면 맨 오른쪽, 두 대면 오른쪽에서 둘째를 봐요. 표준은 Forwarded 라는 헤더인데, 이 이름이 더 널리 쓰여요.',
    tips: [
      '앞에 서버를 두지 않았다면 이 헤더를 믿지 않아요. 누구나 아무 주소나 적어 보낼 수 있어요.',
      'https 로 옮기기가 끝없이 되풀이되면 X-Forwarded-Proto 를 봐요. 손님이 https 로 왔는지는 거기에 적혀 있어요.',
    ],
    talk: [['브라우저', 'GET / (203.0.113.7 에서)'], ['서버', 'X-Forwarded-For: 203.0.113.7'], ['서버', '(뒤 서버도 손님을 알아봐요)']],
    code: `// 내가 둔 앞 서버가 적은 것만 믿으려면 오른쪽에서부터 세요.
function clientIp(header, proxies) {
  const list = header.split(',').map((ip) => ip.trim());
  return list.at(-proxies);
}

// 손님이 192.0.2.1 인 척 거짓으로 적어 보냈고, 앞 서버는 두 대예요.
const header = '192.0.2.1, 203.0.113.7, 198.51.100.2';
console.log('맨 왼쪽', header.split(',')[0]);
console.log('진짜 손님', clientIp(header, 2));`,
    see: ['idea-ip-port', 'http-429', 'http-502', 'find-ip', 'idea-cdn', 'idea-https'],
    kw: 'xff 진짜ip 접속자ip 방문자ip 손님ip 클라이언트ip 프록시 아이피확인 리버스프록시',
    mdn: 'Web/HTTP/Reference/Headers/X-Forwarded-For',
  },
] satisfies JsEntry[]

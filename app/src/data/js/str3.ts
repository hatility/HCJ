// 글자 셋째 묶음: 글자와 번호, 한쪽 빈칸, 언어마다 다른 대소문자와 언어 태그, 옛 substr
import type { JsEntry } from '../../types'

export default [
  {
    id: 'string-char-code-at', name: 'str.charCodeAt()', ko: '글자를 번호로', cat: 'string', lv: 3, kind: 'method',
    easy: "그 자리에 있는 글자의 번호를 돌려줘요. 'A' 는 65, '가' 는 44032 예요. 알파벳의 몇 번째인지 세거나 한글의 첫소리를 알아낼 때 써요.",
    pro: 'UTF-16 코드 단위 하나를 0 부터 65535 까지의 정수로 돌려줘요. 자리를 안 주면 첫 글자를 보고, 글자가 없는 자리와 음수는 NaN 이에요. 이모지 같은 글자는 두 칸에 나뉘어 담겨서 반쪽 번호만 나와요. 온전한 번호는 codePointAt() 으로 읽어요. 한글 완성 글자는 가나다 차례로 놓여 있고, 첫소리 하나마다 588 글자씩이에요. 그래서 번호에서 44032 를 빼고 588 로 나누면 몇 번째 첫소리인지 알 수 있어요.',
    tips: ["글자를 견줄 때 쓰이는 차례가 이 번호예요. 'Z' 는 90, 'a' 는 97 이라서 대문자가 모두 소문자보다 앞이에요.", 'NaN 은 무엇과 견줘도 false 예요. 빈 문자열이 올 수 있으면 길이를 먼저 봐요.', '영어 글자인지 가릴 때는 번호를 견주는 것보다 정규식 /[a-z]/i 의 test() 가 읽기 쉬워요.'],
    sig: 'str.charCodeAt(index)', params: [['index', '자리 번호. 안 주면 0']], ret: '0 부터 65535 까지의 정수. 글자가 없으면 NaN',
    code: `console.log('A'.charCodeAt(0), '가'.charCodeAt(0));
console.log('C'.charCodeAt(0) - 'A'.charCodeAt(0));
console.log('A'.charCodeAt(5));

// 번호를 588 로 나눈 몫이 첫소리의 차례예요
const FIRST = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ';
const first = (ch) => FIRST[Math.floor((ch.charCodeAt(0) - 44032) / 588)];
console.log([...'부산'].map(first), [...'강릉'].map(first));

const rainbow = '🌈';
console.log(rainbow.charCodeAt(0), rainbow.codePointAt(0));`,
    see: ['string-code-point', 'string-from-char-code', 'string-from-code-point', 'string-char-at', 'make-josa', 'make-caesar', 'make-typing-effect'],
    kw: '차코드앳 charCode 아스키 ASCII 문자 코드 글자 번호 초성 첫소리 뽑기 알파벳 순서 몇 번째 유니코드',
    mdn: 'Web/JavaScript/Reference/Global_Objects/String/charCodeAt',
  },
  {
    id: 'string-from-code-point', name: 'String.fromCodePoint()', ko: '유니코드 번호로 글자', cat: 'string', lv: 3, kind: 'method',
    easy: '유니코드 번호를 넣으면 그 글자로 된 문자열을 만들어요. 이모지처럼 번호가 큰 글자도 번호 하나면 돼요.',
    pro: '0 부터 0x10FFFF 까지의 정수만 받아요. 그보다 크거나 음수이거나 소수이면 RangeError 가 나요. String.fromCharCode() 는 65535 를 넘는 번호를 잘라서 엉뚱한 글자를 만들지만, 이 메서드는 대리 쌍 두 칸으로 알아서 나눠 담아요. 그래서 글자는 하나여도 length 는 2 예요. 번호를 여러 개 넣으면 차례로 이어 붙여요. 국기도 나라 코드 두 글자를 국기용 번호 둘로 바꿔 이어서 만들어요.',
    tips: ["'1f308' 처럼 글로 적힌 번호는 parseInt('1f308', 16) 으로 읽어서 넣어요.", '번호가 여럿 든 배열은 ...codes 로 펼쳐 넣어요. 배열째 넣으면 RangeError 가 나요.', '윈도에서는 국기가 KR 같은 글자로 보일 수 있어요. 글꼴에 국기 그림이 없어서이고, 문자열은 맞게 만들어진 거예요.'],
    sig: 'String.fromCodePoint(code1, code2, …)', params: [['code1, code2, …', '유니코드 번호. 0 부터 0x10FFFF 까지의 정수']], ret: '새 문자열',
    code: `console.log(String.fromCodePoint(0x1f308));
console.log(String.fromCodePoint(0xac00, 0xb098, 0xb2e4));

const rainbow = 0x1f308;
console.log(String.fromCodePoint(rainbow).length);
console.log(String.fromCharCode(rainbow) === String.fromCodePoint(rainbow));

// 'A' 가 국기 글자 0x1F1E6 이 되도록 번호를 밀어요
const toFlag = (ch) => ch.charCodeAt(0) - 65 + 0x1f1e6;
console.log(String.fromCodePoint(...[...'KR'].map(toFlag)));

try {
  String.fromCodePoint(3.5);
} catch (e) {
  console.log(e.name);
}`,
    see: ['string-code-point', 'string-from-char-code', 'string-char-code-at', 'string-iterate', 'string-escape', 'msg-code-point'],
    kw: '프롬코드포인트 번호를 글자로 이모지 만들기 국기 이모지 코드 포인트 16진수 유니코드 문자 만들기 U+',
    mdn: 'Web/JavaScript/Reference/Global_Objects/String/fromCodePoint',
  },
  {
    id: 'string-trim-start', name: 'str.trimStart() · trimEnd()', ko: '한쪽 빈칸만 지우기', cat: 'string', lv: 2, kind: 'method',
    easy: 'trimStart() 는 글 앞의 빈칸만, trimEnd() 는 글 뒤의 빈칸만 지운 새 문자열을 돌려줘요. 들여쓰기처럼 한쪽 빈칸을 남겨야 할 때 써요.',
    pro: '지우는 글자는 trim() 과 같아서 빈칸, 탭, 줄바꿈이 모두 없어져요. 앞과 뒤는 화면의 왼쪽과 오른쪽이 아니라 글이 시작하는 쪽과 끝나는 쪽이에요. 오른쪽부터 쓰는 아랍어에서는 trimStart() 가 화면 오른쪽의 빈칸을 지워요. 옛 이름 trimLeft() 와 trimRight() 도 같은 함수를 가리켜요. 옛 페이지 때문에 남겨 둔 이름이라, 새 코드에는 trimStart() 와 trimEnd() 를 써요.',
    tips: ['앞을 지우기 전과 뒤의 길이를 견주면 몇 칸 들여 썼는지 알 수 있어요.', '줄마다 뒤 빈칸을 지우려면 먼저 줄로 나눠요. 글 전체에 trimEnd() 를 부르면 맨 끝만 지워요.', "빈칸만 지워요. '007' 의 앞 0 은 replace(/^0+/, '') 로 지워요."],
    sig: 'str.trimStart() · str.trimEnd()', ret: '한쪽 빈칸을 지운 새 문자열',
    code: `const memo = '  우산 챙기기  ';
console.log([memo.trimStart(), memo.trimEnd()]);

const lines = ['짐 싸기', '  옷  ', '    양말 '];
for (const line of lines) {
  const depth = (line.length - line.trimStart().length) / 2;
  console.log(\`\${depth}단계:\${line.trimEnd()}\`);
}

console.log(memo.trimLeft === memo.trimStart, memo.trimLeft.name);`,
    tok: ['trimStart', 'trimEnd', 'trimLeft', 'trimRight'],
    see: ['string-trim', 'string-pad-start', 'string-replace', 'string-split', 'find-extra-spaces'],
    kw: 'trimLeft trimRight 왼쪽 공백 제거 오른쪽 공백 제거 앞 빈칸 뒤 빈칸 들여쓰기 유지 ltrim rtrim 줄 끝 공백',
    mdn: 'Web/JavaScript/Reference/Global_Objects/String/trimStart',
  },
  {
    id: 'string-substr', name: 'str.substr()', ko: '자리와 글자 수로 자르기', cat: 'string', lv: 3, kind: 'method', old: true,
    easy: '시작 자리와 글자 수를 받아 잘라 내는 옛 메서드예요. 이제는 쓰지 않아요. 옛 코드에서 보이면 slice() 로 바꿔요.',
    pro: '표준에는 부록 B 에만 적혀 있어요. 옛 웹 페이지가 깨지지 않게 브라우저가 남겨 둔 기능이라는 뜻이에요. 둘째 값이 끝 자리가 아니라 글자 수인 점이 slice() 와 substring() 과 달라요. 시작이 음수이면 뒤에서부터 세요. 글자 수를 안 주면 끝까지, 0 이나 음수이면 빈 문자열이에요. str.substr(i, n) 은 str.slice(i, i + n) 으로 바꾸면 돼요.',
    tips: ['뒤에서 세는 꼴은 그대로 바꾸면 안 돼요. substr(-2, 2) 는 slice(-2, 0) 이 아니라 slice(-2) 예요.', '이름이 비슷한 substring() 은 둘째 값이 끝 자리예요. 같은 수를 넣어도 다른 글자가 나와요.', '편집기에서 이름에 취소선이 그어지는 것은 이제 쓰지 말라는 표시예요.'],
    sig: 'str.substr(start, length)', params: [['start', '시작 자리. 음수이면 뒤에서부터'], ['length', '잘라 낼 글자 수. 안 주면 끝까지']], ret: '잘라 낸 새 문자열',
    code: `const day = '2026-12-24';
console.log(day.substr(5, 2));
console.log(day.slice(5, 5 + 2));

console.log(day.substring(5, 2));
console.log(day.substr(-2), day.slice(-2));
console.log([day.substr(-2, 2), day.slice(-2, 0)]);
console.log([day.substr(5, 0), day.substr(20, 2)]);`,
    see: ['string-slice', 'string-substring', 'vs-substring-slice', 'string-at', 'string-index-of'],
    kw: '서브스트르 substr deprecated 취소선 글자 수로 자르기 부분 문자열 옛 메서드 대신 쓸 것 substr 대체 n글자 자르기',
    mdn: 'Web/JavaScript/Reference/Global_Objects/String/substr',
  },
  {
    id: 'string-to-locale-case', name: 'str.toLocaleUpperCase() · toLocaleLowerCase()', ko: '언어에 맞는 대소문자', cat: 'string', lv: 3, kind: 'method',
    easy: '언어마다 다른 규칙에 맞춰 대문자나 소문자로 바꿔요. 터키어는 i 의 대문자가 I 가 아니라 점이 있는 İ 라서, 터키어 이름을 보여 줄 때 필요해요.',
    pro: "locales 에 'tr' 같은 언어 태그나 그 배열을 줘요. 안 주면 브라우저의 언어를 따라요. 유니코드가 따로 정해 둔 언어는 터키어(tr), 아제르바이잔어(az), 리투아니아어(lt)예요. 다른 언어는 대개 toUpperCase() 와 결과가 같고, 한글과 숫자는 바뀌지 않아요. 원래 문자열은 그대로이고, 태그의 꼴이 틀리면 RangeError 가 나요.",
    tips: ["주소나 코드 값을 견줄 때는 toLowerCase() 를 써요. 터키어 컴퓨터에서 'TITLE'.toLocaleLowerCase() 는 'title' 과 달라요.", '그리스어(el)는 대문자로 바꿀 때 크롬과 사파리는 강세 표시를 빼고, 파이어폭스는 그대로 둬요.', '화면에만 대문자로 보이면 되면 CSS 의 text-transform 을 써요. html 태그의 lang 을 보고 언어 규칙까지 맞춰요.'],
    sig: 'str.toLocaleUpperCase(locales) · str.toLocaleLowerCase(locales)', params: [['locales', "언어 태그나 그 배열: 'tr'. 안 주면 브라우저의 언어"]], ret: '새 문자열',
    code: `console.log('istanbul'.toLocaleUpperCase('tr'));
console.log('istanbul'.toUpperCase());

const word = 'TITLE';
console.log(word.toLocaleLowerCase('tr'), word.toLowerCase());
console.log(word.toLocaleLowerCase('tr') === 'title');

console.log('seoul 서울'.toLocaleUpperCase('ko'));

try {
  word.toLocaleLowerCase('ko_KR');
} catch (e) {
  console.log(e.name);
}`,
    see: ['string-to-upper-case', 'string-locale-compare', 'intl-locale', 'intl-canonical-locales', 'css:text-transform', 'html:attr-lang'],
    kw: '터키어 i 점 없는 i 투로케일어퍼케이스 투로케일로어케이스 로케일 대문자 언어별 대문자 turkish i problem 다국어',
    mdn: 'Web/JavaScript/Reference/Global_Objects/String/toLocaleUpperCase',
  },
  {
    id: 'intl-canonical-locales', name: 'Intl.getCanonicalLocales()', ko: '언어 태그 바로잡기', cat: 'string', lv: 3, kind: 'method',
    easy: "'KO-kr' 처럼 대소문자가 뒤섞인 언어 태그를 'ko-KR' 같은 표준 꼴로 고쳐서 배열로 돌려줘요. 저장하거나 견주기 전에 써요.",
    pro: '태그 하나나 배열을 받아요. 언어는 소문자, 문자는 첫 글자만 대문자(Hant), 지역은 대문자로 고치고, 고친 뒤 같아진 것은 하나만 남겨요. 이름이 바뀐 옛 코드도 새것으로 바꿔요. 히브리어 iw 는 he 가 돼요. 꼴이 틀리면 RangeError 가 나지만, 그런 언어가 정말 있는지는 보지 않아요. 브라우저가 아는 언어인지는 Intl.DateTimeFormat.supportedLocalesOf() 로 물어요.',
    tips: ["밑줄로 이은 'ko_KR' 은 RangeError 예요. replaceAll('_', '-') 로 먼저 바꿔요.", '하나만 넣어도 배열이 나와요. 글자로 쓰려면 [0] 으로 꺼내거나 String(new Intl.Locale(tag)) 를 써요.', "'korean' 은 없는 언어인데도 꼴이 맞아서 그대로 통과해요. 오류가 없다고 맞는 태그는 아니에요."],
    sig: 'Intl.getCanonicalLocales(locales)', params: [['locales', "언어 태그나 그 배열: 'ko-kr'"]], ret: '표준 꼴로 고친 태그의 새 배열',
    code: `console.log(Intl.getCanonicalLocales('KO-kr'));
console.log(Intl.getCanonicalLocales(['EN-us', 'ko', 'en-US']));
console.log(Intl.getCanonicalLocales(['iw', 'zh-hant-tw', 'korean']));

const saved = 'ko-kr';
const [tag] = Intl.getCanonicalLocales(saved);
console.log(saved === 'ko-KR', tag === 'ko-KR');

try {
  Intl.getCanonicalLocales('ko_KR');
} catch (e) {
  console.log(e.name);
}

console.log(Intl.DateTimeFormat.supportedLocalesOf(['ko', 'korean']));`,
    see: ['intl-locale', 'intl-supported-values', 'navigator-language', 'msg-locale', 'html:attr-lang'],
    kw: '로케일 정리 언어 코드 표준화 정규화 BCP 47 대소문자 ko-kr ko_KR 언어 태그 검사 invalid language tag 다국어 인틀',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Intl/getCanonicalLocales',
  },
] satisfies JsEntry[]

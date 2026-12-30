// 문자열: 글자를 자르고, 찾고, 바꿔요
import type { JsEntry } from '../../types'

export default [
  {
    id: 'string-length', name: 'str.length', ko: '글자 수', cat: 'string', lv: 1, kind: 'prop',
    easy: '문자열이 몇 글자인지 알려 줘요. 빈칸과 문장 부호도 한 글자로 세요.',
    pro: '사람이 세는 글자 수가 아니라 UTF-16 코드 단위의 개수예요. 한글과 영어는 한 글자가 1 이지만, 이모지처럼 U+FFFF 를 넘는 글자는 대리 쌍(서로게이트 페어)이라 2 로 세요. 읽기 전용이라 값을 넣어도 바뀌지 않고, 엄격 모드에서는 TypeError 가 나요. 빈 문자열은 0 이에요.',
    tips: ['눈에 보이는 글자 수에 가깝게 세려면 [...str].length 를 써요.', '마지막 글자는 str[str.length - 1] 이나 str.at(-1) 로 꺼내요.', '빈칸만 적은 입력도 길이가 있어요. 비었는지는 str.trim().length 로 봐요.'],
    code: `const city = '제주';
console.log(city.length);

const title = '나의 여행 기록';
console.log(title.length);
console.log(''.length);

const rainbow = '🌈';
console.log(rainbow.length);
console.log([...rainbow].length);`,
    tok: ['length'],
    see: ['string-index', 'string-iterate', 'string-trim', 'string-code-point', 'array-length', 'make-bytes'],
    kw: '글자수 글자수세기 길이 문자 수 몇 글자 렝스 랭스 문자열 길이',
    mdn: 'Web/JavaScript/Reference/Global_Objects/String/length',
  },
  {
    id: 'string-index', name: 'str[0]', ko: '자리로 글자 꺼내기', cat: 'string', lv: 2, kind: 'syntax',
    easy: '문자열 뒤에 [자리 번호] 를 붙이면 그 자리의 글자 하나를 꺼내요. 자리 번호는 0 부터 세요.',
    pro: "str[i] 는 i 번째 UTF-16 코드 단위를 길이 1 인 문자열로 돌려주고, 범위 밖이면 undefined 예요. str.at(i) 는 음수를 받아서 -1 이 마지막 글자예요. 옛 메서드 charAt(i) 는 범위 밖에서 빈 문자열을 돌려줘요. 문자열은 바꿀 수 없는 값이라 str[0] = '서' 는 무시되고, 엄격 모드에서는 TypeError 가 나요.",
    tips: ['str[-1] 은 마지막 글자가 아니라 undefined 예요. 마지막 글자는 str.at(-1) 로 꺼내요.', '글자 하나를 바꾸려면 slice() 로 잘라 이은 새 문자열을 만들어요.', 'at() 은 2022년부터 주요 브라우저가 모두 지원해요.'],
    sig: 'str[index] · str.at(index)', params: [['index', '꺼낼 자리. 0부터 세요. at() 은 음수면 뒤에서부터 세요']], ret: '글자 하나(길이 1 문자열) 또는 undefined',
    code: `const city = '부산';
console.log(city[0], city[1]);
console.log(city[2]);
console.log(city.at(-1));

const title = '나의 여행 기록';
console.log(title[title.length - 1]);

city[0] = '서';
console.log(city);`,
    see: ['string-length', 'string-slice', 'string-iterate', 'array-index', 'array-at'],
    kw: '인덱스 대괄호 몇 번째 글자 첫 글자 마지막 글자 charAt at 문자 하나',
    mdn: 'Web/JavaScript/Reference/Global_Objects/String#character_access',
  },
  {
    id: 'string-slice', name: 'str.slice()', ko: '글자 잘라 내기', cat: 'string', lv: 2, kind: 'method',
    easy: '문자열에서 어디부터 어디 앞까지를 잘라 새 문자열로 돌려줘요. 원래 문자열은 그대로예요.',
    pro: '끝 인덱스의 글자는 들어가지 않아요. 음수는 뒤에서부터 세고, 끝을 안 적으면 맨 끝까지 잘라요. 시작이 끝보다 뒤면 빈 문자열을 돌려줘요. UTF-16 단위로 세기 때문에 이모지는 두 칸을 차지할 수 있어요.',
    tips: ['slice(-2) 는 뒤에서 두 글자예요.', 'substring 은 음수를 0 으로 보고, 시작이 끝보다 크면 둘을 서로 바꿔요. 헷갈리면 slice 만 써요.'],
    sig: 'str.slice(start, end)', params: [['start', '자르기 시작할 자리. 0부터 세요'], ['end', '이 자리 앞에서 멈춰요. 안 적으면 끝까지']], ret: '잘라 낸 새 문자열', mut: false,
    code: `const text = '제주도 여행';

console.log(text.slice(0, 3));
console.log(text.slice(4));
console.log(text.slice(-2));
console.log(text);`,
    see: ['string-substring', 'string-index', 'string-split', 'array-slice', 'vs-substring-slice'],
    kw: '문자열자르기 글자자르기 자르기 부분 문자열 substr 슬라이스',
    mdn: 'Web/JavaScript/Reference/Global_Objects/String/slice',
  },
  {
    id: 'string-substring', name: 'str.substring()', ko: '두 자리 사이 자르기', cat: 'string', lv: 2, kind: 'method',
    easy: '두 자리 번호 사이의 글자를 잘라 새 문자열로 돌려줘요. slice() 와 거의 같지만 음수를 뒤에서부터 세지 않아요.',
    pro: '끝 자리의 글자는 들어가지 않아요. 음수와 NaN 은 0 으로, 길이보다 큰 값은 길이로 바꿔서 봐요. 시작이 끝보다 크면 두 값을 서로 바꿔서 잘라요. 같은 때에 slice() 는 음수를 뒤에서부터 세고, 시작이 끝보다 크면 빈 문자열을 돌려줘요.',
    tips: ['substring(-2) 는 뒤에서 두 글자가 아니라 문자열 전체예요. 뒤에서 자를 때는 slice(-2) 를 써요.', 'substr(start, length) 는 이제는 쓰지 않아요. 옛 코드에서 보이면 slice() 로 바꿔요.'],
    sig: 'str.substring(start, end)', params: [['start', '자르기 시작할 자리. 0부터 세요'], ['end', '이 자리 앞에서 멈춰요. 안 적으면 끝까지']], ret: '잘라 낸 새 문자열', mut: false,
    code: `const text = '서울에서 부산까지';

console.log(text.substring(0, 2));
console.log(text.substring(5));

console.log([text.substring(7, 5), text.slice(7, 5)]);
console.log([text.substring(-2), text.slice(-2)]);
console.log(text);`,
    see: ['string-slice', 'string-index-of', 'string-split', 'string-index'],
    kw: '부분 문자열 자르기 잘라내기 substr 서브스트링',
    mdn: 'Web/JavaScript/Reference/Global_Objects/String/substring',
  },
  {
    id: 'string-index-of', name: 'str.indexOf()', ko: '글자 자리 찾기', cat: 'string', lv: 2, kind: 'method',
    easy: '찾는 글자가 처음 나오는 자리 번호를 알려 줘요. 없으면 -1 을 돌려줘요.',
    pro: '앞에서부터 찾아 처음 맞는 곳의 인덱스를 돌려주고, 없으면 -1 이에요. 둘째 인수로 찾기 시작할 자리를 줄 수 있어요. 대소문자를 가리고 정규식은 받지 않아요. 정규식으로 자리를 찾을 때는 search() 를 써요. lastIndexOf() 는 뒤에서부터 찾아요.',
    tips: ['if (str.indexOf(x)) 는 맨 앞(0)에서 찾았을 때 거짓이 돼요. 있는지만 볼 때는 includes() 를 써요.', '-1 을 그대로 slice() 에 넣으면 끝 글자 하나가 잘려요. 먼저 -1 인지 확인해요.'],
    sig: 'str.indexOf(search, from)', params: [['search', '찾을 글자'], ['from', '찾기 시작할 자리. 안 적으면 0']], ret: '처음 찾은 자리의 번호 또는 -1', mut: false,
    code: `const route = '서울, 부산, 제주, 부산';

console.log(route.indexOf('부산'));
console.log(route.indexOf('부산', 5));
console.log(route.lastIndexOf('부산'));
console.log(route.indexOf('강릉'));

const comma = route.indexOf(',');
console.log(route.slice(0, comma));`,
    tok: ['indexOf'],
    see: ['string-includes', 'string-slice', 'string-starts-with', 'string-match', 'array-index-of'],
    kw: '위치 찾기 자리 찾기 검색 몇 번째 인덱스오브 search lastIndexOf 마지막 위치',
    mdn: 'Web/JavaScript/Reference/Global_Objects/String/indexOf',
  },
  {
    id: 'string-includes', name: 'str.includes()', ko: '들어 있는지 확인', cat: 'string', lv: 2, kind: 'method',
    easy: '찾는 글자가 문자열 안에 들어 있으면 true, 없으면 false 를 돌려줘요.',
    pro: '대소문자와 빈칸까지 그대로 견줘요. 둘째 인수로 찾기 시작할 자리를 줄 수 있어요. 정규식을 넣으면 TypeError 가 나고, 빈 문자열을 찾으면 늘 true 예요. 대소문자 없이 견주려면 양쪽을 toLowerCase() 로 맞춘 뒤 찾아요.',
    tips: ["'Seoul'.includes('seoul') 은 false 예요. 대소문자를 가려요.", '모양으로 찾으려면 정규식의 test() 를 써요.', '배열의 includes() 는 칸의 값이 통째로 같은지를 봐요. 문자열은 일부만 맞아도 true 예요.'],
    sig: 'str.includes(search, from)', params: [['search', '찾을 글자'], ['from', '찾기 시작할 자리. 안 적으면 0']], ret: 'true 또는 false', mut: false,
    code: `const forecast = '내일은 비가 와요.';

console.log(forecast.includes('비'));
console.log(forecast.includes('눈'));
console.log(forecast.includes('내일', 1));

const city = 'Seoul';
console.log(city.includes('seoul'));
console.log(city.toLowerCase().includes('seoul'));`,
    see: ['string-index-of', 'string-starts-with', 'string-to-upper-case', 'regex-test', 'array-includes'],
    kw: '문자열포함 글자포함 포함 들어있는지 있는지 찾기 검색 contains 인클루드 인클루즈',
    mdn: 'Web/JavaScript/Reference/Global_Objects/String/includes',
  },
  {
    id: 'string-starts-with', name: 'str.startsWith() · endsWith()', ko: '앞뒤 글자 확인', cat: 'string', lv: 2, kind: 'method',
    easy: 'startsWith() 는 문자열이 그 글자로 시작하는지, endsWith() 는 그 글자로 끝나는지 true 나 false 로 알려 줘요.',
    pro: 'startsWith 의 둘째 인수는 이 자리에서 시작하는지 보고, endsWith 의 둘째 인수는 여기를 끝으로 치고 봐요. 대소문자를 가리고, 정규식을 넣으면 TypeError 가 나요. 빈 문자열은 늘 true 예요.',
    tips: ["파일 종류는 name.toLowerCase().endsWith('.jpg') 처럼 대소문자를 맞춰서 봐요.", '여러 낱말 가운데 하나로 시작하는지 볼 때는 정규식 /^(서울|부산)/ 이 짧아요.'],
    sig: 'str.startsWith(search, position) · str.endsWith(search, endPosition)', params: [['search', '확인할 글자'], ['position', 'startsWith 가 보기 시작할 자리. 안 적으면 0'], ['endPosition', 'endsWith 가 끝으로 칠 자리. 안 적으면 전체 길이']], ret: 'true 또는 false', mut: false,
    code: `const file = '제주-여행.JPG';

console.log(file.startsWith('제주'));
console.log(file.startsWith('부산'));
console.log(file.endsWith('.jpg'));
console.log(file.toLowerCase().endsWith('.jpg'));

console.log(file.startsWith('여행', 3));
console.log(file.endsWith('제주', 2));`,
    tok: ['startsWith', 'endsWith'],
    see: ['string-includes', 'string-index-of', 'string-to-upper-case', 'regex-anchors'],
    kw: '시작 끝 시작하는지 끝나는지 접두사 접미사 확장자 스타트위드 엔드위드 prefix suffix',
    mdn: 'Web/JavaScript/Reference/Global_Objects/String/startsWith',
  },
  {
    id: 'string-to-upper-case', name: 'str.toUpperCase() · toLowerCase()', ko: '대소문자 바꾸기', cat: 'string', lv: 2, kind: 'method',
    easy: '영어 글자를 모두 대문자나 모두 소문자로 바꾼 새 문자열을 돌려줘요. 한글과 숫자는 그대로예요.',
    pro: "유니코드 대소문자 규칙을 따라서, 독일어 ß 처럼 대문자로 바꾸면 SS 가 되어 길이가 달라지는 글자도 있어요. 터키어 i 처럼 언어마다 규칙이 다른 글자는 toLocaleUpperCase('tr') 처럼 언어를 줘요. 원래 문자열은 그대로예요.",
    tips: ['돌려준 값을 변수에 넣어야 바뀐 글자가 남아요.', '입력 값을 견줄 때는 trim() 과 toLowerCase() 로 다듬은 뒤 견줘요.', '첫 글자만 대문자로 하려면 str.charAt(0).toUpperCase() + str.slice(1) 처럼 써요. 빈 문자열이어도 오류가 없어요.'],
    sig: 'str.toUpperCase() · str.toLowerCase()', ret: '바꾼 새 문자열', mut: false,
    code: `const city = 'Seoul';

console.log(city.toUpperCase());
console.log(city.toLowerCase());
console.log(city);

const answer = ' JEJU ';
console.log(answer.trim().toLowerCase() === 'jeju');

console.log('서울 trip 2026'.toUpperCase());`,
    tok: ['toUpperCase', 'toLowerCase', 'toLocaleUpperCase', 'toLocaleLowerCase'],
    see: ['string-trim', 'string-includes', 'string-locale-compare', 'css:text-transform', 'string-to-locale-case'],
    kw: '대문자 소문자 대소문자 변환 uppercase lowercase 어퍼케이스 로어케이스',
    mdn: 'Web/JavaScript/Reference/Global_Objects/String/toUpperCase',
  },
  {
    id: 'string-trim', name: 'str.trim()', ko: '앞뒤 빈칸 지우기', cat: 'string', lv: 2, kind: 'method',
    easy: '문자열 앞뒤의 빈칸과 줄바꿈을 지운 새 문자열을 돌려줘요. 가운데 있는 빈칸은 그대로 둬요.',
    pro: "빈칸, 탭, 줄바꿈(\\n, \\r)과 U+00A0(줄 안 바뀌는 빈칸), U+3000(전각 빈칸), U+FEFF(BOM) 같은 공백 문자를 지워요. trimStart() 는 앞만, trimEnd() 는 뒤만 지워요. 원래 문자열은 그대로예요. 가운데 빈칸까지 하나로 줄이려면 replace(/\\s+/g, ' ') 를 같이 써요.",
    tips: ['빈칸만 적은 입력도 길이가 있어요. 비었는지는 trim() 한 뒤에 봐요.', '폭이 0 인 빈칸(U+200B)은 지우지 않아요. 붙여 넣은 글에 가끔 숨어 있어요.', 'trimLeft() 와 trimRight() 는 옛 이름이에요. trimStart() 와 trimEnd() 를 써요.'],
    sig: 'str.trim() · str.trimStart() · str.trimEnd()', ret: '앞뒤를 다듬은 새 문자열', mut: false,
    code: `const input = '  제주 여행  \\n';

console.log([input.trim()]);
console.log([input.trimStart()]);
console.log([input.trimEnd()]);
console.log([input]);

const blank = '   ';
console.log(blank.length, blank.trim().length);`,
    tok: ['trim', 'trimStart', 'trimEnd'],
    see: ['string-length', 'input-value', 'string-replace', 'regex-classes', 'string-to-upper-case', 'string-trim-start'],
    kw: '공백 제거 빈칸 지우기 공백 지우기 트림 whitespace strip 앞뒤 공백',
    mdn: 'Web/JavaScript/Reference/Global_Objects/String/trim',
  },
  {
    id: 'string-pad-start', name: 'str.padStart() · padEnd()', ko: '길이 맞춰 채우기', cat: 'string', lv: 2, kind: 'method',
    easy: '정한 길이가 될 때까지 문자열 앞이나 뒤에 글자를 채워요. 시각을 09:05 처럼 두 자리로 맞출 때 많이 써요.',
    pro: '채울 글자를 안 주면 빈칸으로 채워요. 채울 글자가 길면 모자란 만큼만 잘라 쓰고, 문자열이 이미 목표 길이 이상이면 그대로 돌려줘요. 길이는 UTF-16 단위로 세요. 숫자에는 이 메서드가 없어서 String() 으로 먼저 바꿔요.',
    tips: ["String(n).padStart(2, '0') 이 두 자리 숫자를 만드는 기본 꼴이에요.", '한글은 영어보다 폭이 넓어서, 글자 수를 맞춰도 줄이 어긋나 보일 수 있어요.', '목표 길이보다 긴 문자열은 자르지 않아요. 잘라야 하면 slice() 를 따로 써요.'],
    sig: 'str.padStart(targetLength, padString) · str.padEnd(targetLength, padString)', params: [['targetLength', '채운 뒤의 길이'], ['padString', "채울 글자. 안 주면 빈칸 ' '"]], ret: '채운 새 문자열', mut: false,
    code: `const hh = String(9).padStart(2, '0');
const mm = String(5).padStart(2, '0');
console.log(\`\${hh}:\${mm}\`);

const day = '7';
console.log(day.padStart(3, '0'), day);
console.log('제주'.padEnd(6, '.') + '18도');
console.log('강릉'.padEnd(6, '.') + '-3도');

console.log('12345'.padStart(3, '0'));
console.log('5'.padStart(4, 'ab'));`,
    tok: ['padStart', 'padEnd'],
    see: ['string-repeat', 'string-convert', 'string-length', 'to-fixed', 'date-get'],
    kw: '자릿수 채우기 앞에 0 붙이기 두 자리 패딩 zero pad 영 채우기 자리 맞추기',
    mdn: 'Web/JavaScript/Reference/Global_Objects/String/padStart',
  },
  {
    id: 'string-repeat', name: 'str.repeat()', ko: '글자 되풀이', cat: 'string', lv: 2, kind: 'method',
    easy: '문자열을 정한 횟수만큼 이어 붙인 새 문자열을 돌려줘요. 구분선이나 별점처럼 같은 글자를 여러 번 쓸 때 편해요.',
    pro: '횟수는 0 이상의 정수예요. 0 이면 빈 문자열을 돌려주고, 소수는 소수점 아래를 버려서 써요. 음수나 Infinity 를 주면 RangeError 가 나요. 결과가 문자열의 최대 길이를 넘어도 RangeError 예요.',
    tips: ['횟수를 계산으로 만들 때는 Math.max(0, n) 으로 음수를 막아요.', "구분선은 '-'.repeat(20) 처럼 만들면 길이를 바꾸기 쉬워요."],
    sig: 'str.repeat(count)', params: [['count', '되풀이할 횟수. 0 이상의 정수']], ret: '이어 붙인 새 문자열', mut: false,
    code: `const rain = '비';
console.log(rain.repeat(3), rain);
console.log('-'.repeat(12));

const score = 4;
console.log('★'.repeat(score) + '☆'.repeat(5 - score));

console.log(['맑음'.repeat(0), '하'.repeat(2.7)]);`,
    see: ['string-pad-start', 'op-string-concat', 'array-fill', 'array-join'],
    kw: '반복 되풀이 여러 번 리피트 구분선 별점 곱하기 별찍기',
    mdn: 'Web/JavaScript/Reference/Global_Objects/String/repeat',
  },
  {
    id: 'string-replace', name: 'str.replace()', ko: '찾아 바꾸기', cat: 'string', lv: 2, kind: 'method',
    easy: '찾은 글자를 다른 글자로 바꾼 새 문자열을 돌려줘요. 문자열로 찾으면 맨 처음 하나만 바꿔요.',
    pro: '찾는 값이 문자열이거나 g 플래그가 없는 정규식이면 처음 하나만, g 플래그가 있는 정규식이면 맞는 것을 모두 바꿔요. 바꿀 글에서 $& 는 찾은 글자, $1 은 첫째 묶음, $<이름> 은 이름 붙인 묶음, $$ 는 $ 글자예요. 바꿀 글 대신 함수를 주면 찾을 때마다 찾은 글자와 묶음을 넣어 부르고, 돌려준 값을 $ 표기 없이 그대로 넣어요.',
    tips: ['모두 바꾸려면 replaceAll() 이나 g 플래그를 써요.', "바꿀 글의 $ 는 특수 표기로 읽힐 수 있어요. 글자 $ 는 '$$' 로 적거나 함수로 돌려줘요.", '원래 문자열은 그대로예요. 돌려준 값을 변수에 넣어 써요.'],
    sig: 'str.replace(pattern, replacement)', params: [['pattern', '찾을 문자열이나 정규식'], ['replacement', '바꿀 글. 찾을 때마다 불리는 함수를 줘도 돼요']], ret: '바꾼 새 문자열', mut: false,
    code: `const forecast = '서울 비, 부산 비, 제주 비';

console.log(forecast.replace('비', '맑음'));
console.log(forecast.replace(/비/g, '맑음'));
console.log(forecast.replace(/비/g, '[$&]'));
console.log(forecast);

const date = '2026-12-24';
console.log(date.replace(/(\\d+)-(\\d+)-(\\d+)/, '$1년 $2월 $3일'));

const memo = '경비 120000원';
console.log(memo.replace(/\\d+/, (n) => Number(n).toLocaleString('ko-KR')));`,
    see: ['string-replace-all', 'regex-flags', 'regex-groups', 'regex-literal', 'string-split'],
    kw: '문자열바꾸기 글자바꾸기 문자바꾸기 바꾸기 치환 문자열치환 대체 교체 리플레이스 찾아 바꾸기 substitute',
    mdn: 'Web/JavaScript/Reference/Global_Objects/String/replace',
  },
  {
    id: 'string-replace-all', name: 'str.replaceAll()', ko: '모두 찾아 바꾸기', cat: 'string', lv: 2, kind: 'method', since: 2020,
    easy: '찾은 글자를 하나도 빠짐없이 모두 바꾼 새 문자열을 돌려줘요.',
    pro: '찾는 값이 문자열이면 겹치지 않게 앞에서부터 모두 바꿔요. 정규식을 줄 때는 g 플래그가 꼭 있어야 하고, 없으면 TypeError 가 나요. 바꿀 글의 $ 표기와 함수 넘기기는 replace() 와 같아요. 빈 문자열을 찾으면 글자 사이와 앞뒤에 모두 끼워 넣어요.',
    tips: ['. 이나 * 같은 글자도 문자열로 찾으면 글자 그대로 찾아요. 정규식처럼 이스케이프하지 않아도 돼요.', "옛 코드의 str.split('-').join('/') 는 replaceAll('-', '/') 와 같은 일을 해요."],
    sig: 'str.replaceAll(pattern, replacement)', params: [['pattern', '찾을 문자열이나 g 플래그가 붙은 정규식'], ['replacement', '바꿀 글이나 찾을 때마다 불리는 함수']], ret: '바꾼 새 문자열', mut: false,
    code: `const route = '서울-부산-제주';

console.log(route.replace('-', ' > '));
console.log(route.replaceAll('-', ' > '));
console.log(route);

const day = '2026.12.24';
console.log(day.replaceAll('.', '-'));
console.log(day.replace(/./g, '-'));

console.log('비비'.replaceAll('', '_'));`,
    see: ['string-replace', 'regex-flags', 'string-split', 'array-join'],
    kw: '전부 바꾸기 모두 치환 일괄 변경 리플레이스올 replace all',
    mdn: 'Web/JavaScript/Reference/Global_Objects/String/replaceAll',
  },
  {
    id: 'string-split', name: 'str.split()', ko: '나눠서 배열로', cat: 'string', lv: 2, kind: 'method',
    easy: '정한 구분 글자를 기준으로 문자열을 잘라 배열에 담아 돌려줘요. 쉼표로 이은 목록을 나눌 때 많이 써요.',
    pro: "구분자로 빈 문자열('')을 주면 UTF-16 단위로 한 칸씩 나눠서 이모지가 깨질 수 있어요. 둘째 인수는 담을 최대 개수예요. 구분자를 안 주면 문자열 통째로 든 배열을 돌려줘요. 정규식도 구분자로 쓸 수 있고, 정규식에 묶음 ( ) 이 있으면 찾은 구분자도 배열에 들어가요.",
    tips: ["빈 문자열을 split(',') 로 나누면 [] 가 아니라 [''] 예요. 길이가 1 이라서 비었는지 먼저 봐요.", "빈칸이 섞인 목록은 split(',').map((s) => s.trim()) 처럼 다듬어요.", "글자 하나씩 나눌 때는 split('') 보다 [...str] 이 이모지에 안전해요."],
    sig: 'str.split(separator, limit)', params: [['separator', '나누는 기준 글자나 정규식'], ['limit', '담을 최대 개수. 안 줘도 돼요']], ret: '나눈 조각이 든 새 배열', mut: false,
    code: `const cities = '서울,부산,제주,강릉';

console.log(cities.split(','));
console.log(cities.split(',', 2));
console.log(cities.split());

console.log('맑음'.split(''));
console.log('우산, 지도 ,  모자'.split(/\\s*,\\s*/));
console.log(''.split(','));

const [year, month] = '2026-12-24'.split('-');
console.log(year, month);`,
    see: ['array-join', 'string-iterate', 'regex-classes', 'string-slice', 'destructuring-array'],
    kw: '문자열나누기 나누기 자르기 분리 쪼개기 스플릿 배열로 csv 구분자',
    mdn: 'Web/JavaScript/Reference/Global_Objects/String/split',
  },
  {
    id: 'string-match', name: 'str.match()', ko: '모양으로 찾기', cat: 'string', lv: 2, kind: 'method',
    easy: '정규식에 맞는 글자를 찾아 배열로 돌려줘요. 못 찾으면 null 을 돌려줘요.',
    pro: 'g 플래그가 없으면 처음 찾은 글자와 묶음 ( ) 들을 담은 배열에 index(찾은 자리), input, groups 속성이 붙어서 와요. exec() 와 같은 결과예요. g 플래그가 있으면 찾은 글자만 모두 담은 배열이고 묶음은 빠져요. 정규식이 아닌 값을 넣으면 new RegExp() 로 바꿔서 찾아요.',
    tips: ['못 찾으면 빈 배열이 아니라 null 이에요. (str.match(re) ?? []).length 처럼 막아 둬요.', 'g 와 묶음을 같이 쓰려면 matchAll() 을 써요.', "문자열을 넣어도 정규식으로 읽혀서 '.' 은 아무 글자에나 맞아요."],
    sig: 'str.match(regexp)', params: [['regexp', '찾을 모양을 적은 정규식']], ret: '찾은 것을 담은 배열 또는 null', mut: false,
    code: `const memo = '서울 18도, 부산 21도, 제주 23도';

const first = memo.match(/(\\d+)도/);
console.log(first);
console.log(first.index, first[1]);

console.log(memo.match(/\\d+/g));
console.log(memo.match(/눈/));
console.log(memo.match(/눈/g));`,
    see: ['string-match-all', 'regex-test', 'regex-flags', 'regex-groups', 'string-index-of'],
    kw: '정규식 찾기 매치 검색 추출 뽑기 패턴 찾기',
    mdn: 'Web/JavaScript/Reference/Global_Objects/String/match',
  },
  {
    id: 'string-match-all', name: 'str.matchAll()', ko: '맞는 것 모두 꺼내기', cat: 'string', lv: 3, kind: 'method',
    easy: '정규식에 맞는 것을 모두 찾아서, 찾은 글자와 묶음 ( ) 을 하나씩 꺼낼 수 있게 돌려줘요. for...of 로 돌면서 써요.',
    pro: '돌려주는 값은 배열이 아니라 이터레이터라서 한 번만 돌 수 있어요. 하나하나는 exec() 결과와 같은 배열이라 [1] 같은 묶음과 index, groups 를 쓸 수 있어요. 정규식에 g 플래그가 없으면 TypeError 가 나요. 넘긴 정규식을 복사해서 쓰기 때문에 원래 정규식의 lastIndex 는 바뀌지 않아요.',
    tips: ['배열로 쓰려면 [...str.matchAll(re)] 나 Array.from() 으로 바꿔요.', '한 번 다 돈 이터레이터는 비어 있어요. 다시 돌려면 matchAll() 을 다시 불러요.', '못 찾아도 null 이 아니라 빈 이터레이터를 돌려줘요.'],
    sig: 'str.matchAll(regexp)', params: [['regexp', 'g 플래그가 붙은 정규식']], ret: '찾은 결과를 하나씩 주는 이터레이터', mut: false,
    code: `const memo = '서울 18도, 부산 21도, 제주 23도';
const re = /(\\S+) (\\d+)도/g;

for (const m of memo.matchAll(re)) {
  console.log(m[1], Number(m[2]), m.index);
}

const temps = [...memo.matchAll(re)].map((m) => m[2]);
console.log(temps);
console.log([...'맑음'.matchAll(/비/g)]);`,
    see: ['string-match', 'regex-groups', 'regex-flags', 'regex-test', 'iterator', 'for-of'],
    kw: '모두 찾기 전부 매치 매치올 반복 이터레이터 여러 개 추출',
    mdn: 'Web/JavaScript/Reference/Global_Objects/String/matchAll',
  },
  {
    id: 'string-locale-compare', name: 'str.localeCompare()', ko: '사전 차례로 견주기', cat: 'string', lv: 2, kind: 'method',
    easy: '두 문자열 가운데 어느 쪽이 사전 차례로 앞인지 알려 줘요. 앞이면 음수, 뒤면 양수, 같으면 0 이에요. 이름을 가나다 차례로 줄 세울 때 써요.',
    pro: "언어마다 정한 사전 차례(콜레이션)로 견줘요. 둘째 인수로 'ko' 같은 언어를, 셋째로 { numeric: true }(숫자를 크기로) 나 { sensitivity: 'base' }(대소문자 무시) 같은 설정을 줘요. 돌려주는 값이 늘 -1 과 1 은 아니라서 부호만 봐요. 한글 완성 글자는 코드 차례도 가나다라서 sort() 만으로 맞지만, 대소문자와 숫자가 섞이면 결과가 달라져요.",
    tips: ["< 나 sort() 는 UTF-16 코드 차례라서 '사진10' 이 '사진9' 보다 앞에 와요.", "언어를 안 주면 브라우저 설정을 따라요. 결과를 같게 하려면 'ko' 를 꼭 적어요.", "많이 견줄 때는 new Intl.Collator('ko') 를 한 번 만들고 그 compare 를 쓰면 빨라요."],
    sig: 'str.localeCompare(other, locales, options)', params: [['other', '견줄 문자열'], ['locales', "언어 코드. 'ko', 'en'"], ['options', '{ numeric: true } 같은 견주기 설정. 안 줘도 돼요']], ret: '앞이면 음수, 뒤면 양수, 같으면 0', mut: false,
    code: `console.log('가람'.localeCompare('나래', 'ko'));
console.log('하늘'.localeCompare('가람', 'ko'));
console.log('봄'.localeCompare('봄', 'ko'));

const cities = ['jeju', 'Seoul', 'busan'];
console.log([...cities].sort());
console.log([...cities].sort((a, b) => a.localeCompare(b, 'ko')));

const files = ['사진10', '사진9', '사진1'];
console.log([...files].sort());
const byNumber = (a, b) => a.localeCompare(b, 'ko', { numeric: true });
console.log([...files].sort(byNumber));`,
    see: ['array-sort', 'array-to-sorted', 'op-compare', 'string-normalize', 'string-to-upper-case'],
    kw: '정렬 가나다순 사전순 비교 한글 정렬 콜레이션 collator 로케일 자연 정렬',
    mdn: 'Web/JavaScript/Reference/Global_Objects/String/localeCompare',
  },
  {
    id: 'string-normalize', name: 'str.normalize()', ko: '유니코드 꼴 맞추기', cat: 'string', lv: 3, kind: 'method',
    easy: '눈에는 같아 보여도 속으로는 다르게 저장된 글자를 한 가지 꼴로 맞춰요. 맥에서 넘어온 파일 이름처럼 한글 자모가 나뉜 글자를 견줄 때 써요.',
    pro: "한글 '가' 는 글자 하나로 된 꼴(NFC)과 초성 ㄱ 과 중성 ㅏ 두 자모로 된 꼴(NFD)이 있어요. 화면에는 같아 보여도 ===, length, includes() 는 다르게 봐요. normalize() 는 기본으로 NFC 로 합치고, 'NFD' 를 주면 나눠요. NFKC 와 NFKD 는 ① 이나 전각 글자 같은 호환 문자까지 보통 글자로 풀어요.",
    tips: ['맥에서 만든 파일 이름은 NFD 로 들어올 때가 많아요. 견주거나 저장하기 전에 normalize() 해요.', '검색어와 저장된 글은 양쪽 다 normalize() 한 뒤 견줘요.', 'localeCompare() 는 두 꼴을 같은 글자로 봐서 0 을 돌려줘요.'],
    sig: 'str.normalize(form)', params: [['form', "'NFC', 'NFD', 'NFKC', 'NFKD' 가운데 하나. 안 주면 'NFC'"]], ret: '꼴을 맞춘 새 문자열', mut: false,
    code: `const typed = '제주';
const fromMac = '제주'.normalize('NFD');

console.log(typed, fromMac);
console.log(typed === fromMac);
console.log(typed.length, fromMac.length);

const fixed = fromMac.normalize('NFC');
console.log(typed === fixed, fixed.length);
console.log(fromMac.length);

console.log('①'.normalize('NFKC'));`,
    see: ['string-length', 'string-locale-compare', 'string-code-point', 'string-iterate', 'op-equality', 'msg-normalize-form', 'make-slug'],
    kw: '정규화 유니코드 NFC NFD 자소 분리 자모 분리 맥 파일명 한글 깨짐 노멀라이즈',
    mdn: 'Web/JavaScript/Reference/Global_Objects/String/normalize',
  },
  {
    id: 'string-code-point', name: 'codePointAt()', ko: '유니코드 번호', cat: 'string', lv: 3, kind: 'method',
    easy: '글자마다 정해진 유니코드 번호를 알려 줘요. 거꾸로 String.fromCodePoint() 에 번호를 넣으면 글자를 만들어요.',
    pro: 'str.codePointAt(i) 는 i 자리에서 시작하는 코드 포인트를 돌려줘서, 이모지처럼 대리 쌍 두 칸인 글자도 번호 하나로 읽어요. 자리는 UTF-16 칸으로 세서 대리 쌍의 뒤 칸을 가리키면 반쪽 번호가 나와요. charCodeAt(i) 는 한 칸(0~65535)만 읽어요. 자리가 범위 밖이면 codePointAt 은 undefined, charCodeAt 은 NaN 이에요.',
    tips: ["16진수로 보려면 toString(16) 을 붙여요. '가' 는 ac00 이에요.", '한글 완성 글자는 가(U+AC00)부터 힣(U+D7A3)까지 가나다 차례로 놓여 있어요.', 'String.fromCharCode() 는 0xFFFF 를 넘는 번호를 잘라 버려요. fromCodePoint() 를 써요.'],
    sig: 'str.codePointAt(index) · String.fromCodePoint(...codePoints)', params: [['index', '읽을 자리. 안 주면 0'], ['...codePoints', 'fromCodePoint 에 넣는 유니코드 번호. 여러 개를 줘도 돼요']], ret: 'codePointAt 은 번호 또는 undefined, fromCodePoint 는 새 문자열', mut: false,
    code: `const ch = '가';
console.log(ch.codePointAt(0));
console.log(ch.codePointAt(0).toString(16));
console.log(String.fromCodePoint(44032, 45208));

const rainbow = '🌈';
console.log(rainbow.length);
console.log(rainbow.codePointAt(0).toString(16));
console.log(rainbow.charCodeAt(0).toString(16));
console.log(String.fromCodePoint(0x1f308));`,
    tok: ['codePointAt', 'fromCodePoint', 'charCodeAt'],
    see: ['string-iterate', 'string-length', 'string-normalize', 'string-escape', 'string-index', 'string-from-char-code', 'make-josa'],
    kw: '유니코드 코드포인트 코드 포인트 문자 코드 아스키 ASCII fromCharCode 16진수 이모지 번호',
    mdn: 'Web/JavaScript/Reference/Global_Objects/String/codePointAt',
  },
  {
    id: 'string-convert', name: '문자열로 바꾸기', ko: '값을 글자로 바꾸기', cat: 'string', lv: 2, kind: 'func', tok: ['String'],
    easy: '숫자나 true 같은 값을 문자열로 바꿔요. String(값) 을 쓰거나, 값 뒤에 .toString() 을 붙이거나, 템플릿 리터럴에 끼워 넣어요.',
    pro: "String(x) 는 null 과 undefined 도 'null', 'undefined' 로 바꾸지만, x.toString() 은 TypeError 가 나요. 심볼은 String() 이나 toString() 으로는 바뀌지만, + '' 나 템플릿에 넣으면 TypeError 예요. 배열은 쉼표로 이어지고, 일반 객체는 '[object Object]' 가 돼요. 숫자는 toString(2) 처럼 진법을 줄 수 있어요.",
    tips: ['5.toString() 은 점이 소수점으로 읽혀서 문법 오류예요. (5).toString() 이나 String(5) 로 써요.', '값이 null 이나 undefined 일 수 있으면 toString() 대신 String() 을 써요.', '객체 안의 값까지 글로 보려면 JSON.stringify() 를 써요.'],
    sig: 'String(value) · value.toString(radix)', params: [['value', '문자열로 바꿀 값'], ['radix', '숫자를 바꿀 때 쓰는 진법. 2 에서 36 까지, 안 주면 10']], ret: '바꾼 새 문자열', mut: false,
    code: `const temp = 18;
console.log([String(temp), temp.toString(), \`\${temp}\`, temp + '']);

console.log([String(true), String(null), String(undefined)]);
console.log(String(['우산', '지도']));
console.log(String({ city: '제주' }));
console.log((255).toString(16), (5).toString(2));

const empty = null;
try {
  empty.toString();
} catch (err) {
  console.log(err.name);
}`,
    see: ['type-conversion', 'template-literal', 'op-string-concat', 'json-stringify', 'number-convert', 'string-pad-start'],
    kw: '문자열 변환 형변환 숫자를 문자열로 toString 스트링 캐스팅 진법 변환 2진수 16진수',
    mdn: 'Web/JavaScript/Reference/Global_Objects/String/String',
  },
  {
    id: 'string-escape', name: '\\n 이스케이프', ko: '특수 글자 적기', cat: 'string', lv: 2, kind: 'syntax',
    easy: '문자열 안에 줄바꿈이나 따옴표처럼 그냥 적기 어려운 글자는 앞에 역슬래시(\\)를 붙여 적어요. \\n 은 줄바꿈, \\t 는 탭이에요.',
    pro: "\\n 줄바꿈, \\t 탭, \\\\ 역슬래시, \\' 와 \\\" 따옴표, \\r 캐리지 리턴, \\0 널 문자가 있어요. \\uAC00 이나 \\u{1F308} 처럼 유니코드 번호로도 적고, \\x41 은 16진수 두 자리예요. 뜻이 없는 글자 앞의 역슬래시는 사라져서 '\\d' 는 'd' 가 돼요. 줄 끝에 \\ 를 두면 줄바꿈 없이 다음 줄로 이어져요.",
    tips: ["정규식을 문자열로 만들 때는 new RegExp('\\\\d+') 처럼 역슬래시를 두 번 적어요.", '따옴표가 많은 글은 다른 종류의 따옴표나 백틱(`)으로 감싸면 이스케이프가 줄어요.', '역슬래시를 그대로 두고 싶으면 String.raw`C:\\여행` 처럼 써요.'],
    code: `console.log('첫째 날: 서울\\n둘째 날: 부산');
console.log('도시\\t기온\\n서울\\t18');

console.log('내일은 \\'비\\' 가 와요.');

const folder = 'C:\\\\여행\\\\사진';
console.log(folder, folder.length);

console.log('\\uD55C\\uAE00', '\\u{AC00}');
console.log('\\d+', '\\\\d+');`,
    see: ['string-literal', 'template-literal', 'regex-literal', 'string-length', 'json-stringify'],
    kw: '이스케이프 escape 역슬래시 백슬래시 줄바꿈 개행 탭 특수문자 따옴표 넣기 유니코드 이스케이프 \\t \\r \\u \\" \\\'',
    mdn: 'Web/JavaScript/Reference/Lexical_grammar#escape_sequences',
  },
  {
    id: 'string-iterate', name: '글자 하나씩 꺼내기', ko: '한 글자씩 나누기', cat: 'string', lv: 2, kind: 'idea',
    easy: '문자열을 for...of 로 돌거나 [...str] 로 펼치면 글자를 하나씩 꺼낼 수 있어요. 이모지도 대부분 깨지지 않고 한 글자로 나와요.',
    pro: "문자열의 이터레이터는 UTF-16 칸이 아니라 코드 포인트 단위로 돌아요. 그래서 for...of, [...str], Array.from(str) 은 대리 쌍을 한 글자로 묶지만, str[i] 와 split('') 은 반쪽으로 나눠요. 국기나 가족 이모지처럼 여러 코드 포인트를 이은 글자는 이것으로도 나뉘어서, 눈에 보이는 글자 단위로 나누려면 Intl.Segmenter 를 써요.",
    tips: ["문자열을 뒤집을 때 split('').reverse() 는 이모지를 깨뜨려요. [...str].reverse().join('') 을 써요.", '글자 수는 length 보다 [...str].length 가 사람이 세는 수에 가까워요.', 'Intl.Segmenter 는 2024년부터 주요 브라우저가 모두 지원해요.'],
    code: `const word = '비🌈';
console.log(word.length);
console.log(word.split(''));
console.log([...word]);

for (const ch of '제주') {
  console.log(ch);
}

const flag = '🇰🇷';
console.log([...flag].length);
const seg = new Intl.Segmenter('ko', { granularity: 'grapheme' });
console.log([...seg.segment(flag)].length);`,
    see: ['for-of', 'op-spread', 'array-from', 'string-length', 'string-code-point', 'string-split'],
    kw: '한 글자씩 글자 나누기 문자 단위 반복 이모지 서로게이트 대리 쌍 그래핌 grapheme 문자열 뒤집기 Segmenter',
    mdn: 'Web/JavaScript/Reference/Global_Objects/String/Symbol.iterator',
  },
] satisfies JsEntry[]

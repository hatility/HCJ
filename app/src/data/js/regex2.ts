// 정규식 조각 하나씩 깊게: 글자, 되풀이, 자리, 묶음, 앞뒤 살피기, 플래그, 나누기와 바꾸기
import type { JsEntry } from '../../types'

export default [
  // ─── 글자 하나에 맞는 조각 ───
  {
    id: 'regex-escape-char', name: '\\. · \\/ · \\\\', ko: '특별한 글자 그대로 찾기', cat: 'regex', lv: 2, kind: 'syntax', tok: [],
    easy: '점이나 괄호처럼 정규식에서 따로 뜻이 있는 글자를 그냥 글자로 찾을 때, 바로 앞에 \\ 를 붙여요. 소수점까지 똑같은 3.5 만 찾으려면 /3\\.5/ 로 적어요.',
    pro: '따로 뜻이 있는 글자는 . * + ? ^ $ { } ( ) [ ] | \\ / 예요. 이 가운데 / 는 빗금으로 적는 정규식에서만 막고, new RegExp() 에 넣는 문자열에서는 그냥 둬도 돼요. 대괄호 안에서는 점과 별표 같은 기호가 이미 보통 글자예요. 거기서는 ] 와 \\ 를 막고, ^ 는 맨 앞에 둘 때만, - 는 글자 사이에 둘 때만 막아요. v 플래그를 붙이면 대괄호 안의 괄호와 | 도 막아야 해요. 거꾸로 영어 글자 앞에 붙이면 \\d, \\b 처럼 새 뜻이 생겨요. u 나 v 플래그가 있으면 쓸데없이 붙인 \\ 는 SyntaxError 예요.',
    tips: [
      '점을 막지 않은 /3.5/ 는 345 에도 맞아요. 오류가 안 나서 늦게 알아채니, 엉뚱한 것이 잡히면 점부터 살펴봐요.',
      '\\ 가 늘어서서 읽기 어려우면, 점 하나는 [.] 처럼 대괄호로 감싸도 돼요.',
      '사용자가 적은 낱말처럼 무엇이 들지 모르는 글은 손으로 막지 말고 RegExp.escape() 에 맡겨요.',
    ],
    code: `const memo = '3.5도, 3-5월, 345원';
console.log(memo.match(/3\\.5/g));
console.log(memo.match(/3.5/g));

const url = 'https://example.com/jeju';
console.log(url.split(/\\//).at(-1));

const path = 'C:\\\\trip\\\\jeju.jpg';
console.log(path.split(/\\\\/));

console.log('제주(맑음)'.match(/\\(.+\\)/)[0]);
console.log('3.5도'.replace(/[.]/, '점 '));`,
    see: ['regex-dot', 'regex-escape', 'regex-set', 'regex-literal', 'string-escape', 'find-parens'],
    kw: '역슬래시 백슬래시 이스케이프 특수문자 마침표찾기 점찾기 괄호찾기 슬래시찾기 물음표찾기',
    mdn: 'Web/JavaScript/Reference/Regular_expressions/Character_escape',
  },
  {
    id: 'regex-dot', name: '.', ko: '아무 글자 하나', cat: 'regex', lv: 2, kind: 'syntax', tok: [],
    easy: '어떤 글자든 하나에 맞아요. 한글과 숫자는 물론 빈칸과 기호도 한 글자로 쳐요. 무엇이 올지 모르는 자리마다 점을 하나씩 찍어요.',
    pro: '꼭 한 글자가 있어야 해요. ‘요일’ 앞에 점을 찍으면 ‘월요일’ 에는 맞고, 앞이 빈 ‘요일’ 에는 안 맞아요. 맞지 않는 글자는 줄바꿈 넷(\\n, \\r, \\u2028, \\u2029)뿐이고, s 플래그를 붙이면 이것까지 맞아요. u 나 v 가 없으면 글자를 담은 칸 하나에 맞아서, 두 칸을 쓰는 🌈 를 반쪽만 잡아요. 대괄호 안의 [.] 은 아무 글자가 아니라 진짜 점이에요. 여러 글자를 넘길 때는 .* 나 .+ 로 적어요.',
    tips: [
      '무엇이 올지 아는 자리에는 점 대신 \\d 나 [^,] 를 적어요. 점은 쉼표와 따옴표까지 지나가서 생각보다 길게 잡혀요.',
      '여러 줄로 된 글에서 점이 줄 끝에 멈추는 것은 고장이 아니에요. 줄을 넘겨 찾으려면 s 플래그를 붙여요.',
      '마침표나 소수점을 찾는 거라면 점 앞에 \\ 를 붙여요.',
    ],
    code: `const memo = '요일: 월요일 맑음, 화요일 비';
console.log(memo.match(/.요일/g));

console.log('12:30'.match(/..:../g), '9:30'.match(/..:../g));
console.log('오늘 요일'.match(/.요일/g));

console.log('일정\\n요일'.match(/.요일/g));
console.log('일정\\n요일'.match(/.요일/gs));

console.log('🌈'.match(/./g).length, '🌈'.match(/./gu).length);`,
    see: ['regex-escape-char', 'regex-dot-all', 'regex-star', 'regex-lazy', 'regex-not-set', 'regex-unicode'],
    kw: '점 마침표 와일드카드 아무글자 한글자 any dot 닷 모든문자',
    mdn: 'Web/JavaScript/Reference/Regular_expressions/Wildcard',
  },
  {
    id: 'regex-digit', name: '\\d · \\D', ko: '숫자 한 글자', cat: 'regex', lv: 2, kind: 'syntax', tok: [],
    easy: '\\d 는 0부터 9까지의 숫자 한 글자에 맞아요. 대문자 \\D 는 거꾸로 숫자가 아닌 한 글자예요. 글에서 숫자만 꺼내거나, 숫자가 아닌 것을 모두 지울 때 써요.',
    pro: '\\d 는 [0-9], \\D 는 [^0-9] 와 똑같아요. u 나 v 를 붙여도 넓어지지 않아서 전각 숫자 ７ 과 동그라미 숫자 ⑦ 은 맞지 않아요. 이런 글자까지 받으려면 u 와 함께 \\p{N} 을 써요. 한 번에 한 글자씩이라 18 을 통째로 꺼내려면 \\d+ 로 적어요. 빼기 기호와 소수점은 숫자로 치지 않으니 -3.5 는 3 과 5 로 쪼개져요. \\D 에는 한글, 빈칸, 쉼표와 줄바꿈까지 모두 맞아요.',
    tips: [
      '찾아낸 것은 숫자처럼 보여도 글자예요. 더하기 전에 Number() 로 바꿔요. 안 바꾸면 12 에 3 을 더한 값이 123 이 돼요.',
      '\\D 를 모두 지우면 빼기와 소수점도 사라져서 -3.5 가 35 가 돼요. 기온이나 금액에는 조심해서 써요.',
      "전각 숫자가 섞인 글은 normalize('NFKC') 로 먼저 고르면 보통 숫자가 돼요.",
    ],
    code: `const chars = ['7', '칠', '７', '⑦'];
console.log(chars.filter((c) => /\\d/.test(c)));

const memo = '강릉 -3도, 제주 12도';
console.log(memo.match(/\\d/g));
console.log(memo.match(/\\d+/g));

console.log('010-1234-5678'.replace(/\\D/g, ''));
console.log('-3.5도'.replace(/\\D/g, ''));

const temp = '12도'.match(/\\d+/)[0];
console.log(temp + 3, Number(temp) + 3);
console.log('７층'.normalize('NFKC'));`,
    see: ['regex-plus', 'regex-count', 'regex-word', 'regex-unicode', 'find-number', 'find-digits-only'],
    kw: '숫자만 숫자찾기 숫자추출 숫자아닌것 숫자만남기기 digit 디짓 [0-9] 전각숫자',
    mdn: 'Web/JavaScript/Reference/Regular_expressions/Character_class_escape',
  },
  {
    id: 'regex-word', name: '\\w · \\W', ko: '영어와 숫자 한 글자', cat: 'regex', lv: 2, kind: 'syntax', tok: [],
    easy: '\\w 는 영어 글자, 숫자, 밑줄(_) 가운데 한 글자에 맞아요. 한글에는 맞지 않아요. 영어로 된 아이디를 찾을 때 쓰고, 한글도 받으려면 [\\w가-힣] 처럼 더해 적어요.',
    pro: '\\w 는 [A-Za-z0-9_] 와 같고, 대문자 \\W 는 그 반대예요. 낱말(word)이라는 이름과 달리 영어만 생각하고 만든 것이라 한글, é, ñ 은 모두 \\W 쪽이에요. u 나 v 플래그를 붙여도 한글은 들어오지 않아요. 여러 나라 글자를 두루 받으려면 u 와 함께 [\\p{L}\\p{M}\\p{N}_] 로 적어요. 낱말 경계 \\b 도 \\w 를 기준으로 삼아서, 한글 낱말에서는 함께 어긋나요.',
    tips: [
      '기호를 지우려고 \\W 를 모두 지우면 한글까지 통째로 사라져요. [^\\w\\s가-힣] 을 지우면 글자와 빈칸은 남아요.',
      '이름 칸을 /^\\w+$/ 로 검사하면 한글 이름은 하나도 통과하지 못해요. 영어 아이디에만 써요.',
      '하이픈은 \\w 가 아니라서 jeju-trip 은 둘로 나뉘어요. 한 덩어리로 찾으려면 대괄호에 \\w 와 - 를 함께 넣어요.',
    ],
    code: `const memo = 'jeju_18 제주 trip-2026';
console.log(memo.match(/\\w+/g));
console.log(memo.match(/[\\w-]+/g));
console.log(memo.match(/[\\w가-힣]+/g));

const id = /^\\w+$/;
console.log(id.test('bom_2026'), id.test('봄'));

console.log(['제주 맑음!'.replace(/\\W/g, '')]);
console.log('제주 맑음!'.replace(/[^\\w\\s가-힣]/g, ''));
console.log('café'.match(/\\w+/)[0], 'café'.match(/\\p{L}+/u)[0]);`,
    see: ['regex-digit', 'regex-word-boundary', 'regex-set', 'regex-unicode', 'find-korean', 'find-username'],
    kw: '영어만 영문숫자 알파벳 밑줄 언더바 한글안됨 word 워드 단어문자',
    mdn: 'Web/JavaScript/Reference/Regular_expressions/Character_class_escape',
  },
  {
    id: 'regex-word-boundary', name: '\\b · \\B', ko: '낱말이 끊기는 자리', cat: 'regex', lv: 2, kind: 'syntax', tok: [],
    easy: '낱말이 시작하거나 끝나는 자리에 맞아요. /\\bbus\\b/ 로 적으면 bus 만 찾고, busan 이나 airbus 속에 든 bus 는 지나쳐요. 영어와 숫자에서만 뜻대로 돼요.',
    pro: '\\w 인 글자와 아닌 글자가 맞닿은 자리, 그리고 글의 처음과 끝에 \\w 가 놓인 자리예요. 글자가 아니라 자리라서 길이가 0 이고, 바꾸기에 쓰면 그 자리에 글을 끼워 넣어요. \\B 는 그 밖의 모든 자리예요. 한글은 \\w 가 아니라서 띄어쓴 한글 사이에는 경계가 없고, 오히려 ‘제주trip’ 처럼 영어와 붙은 곳에 생겨요. 대괄호 안의 [\\b] 는 경계가 아니라 백스페이스 글자예요.',
    tips: [
      '한글 낱말을 \\b 로 감싸면 하나도 안 찾아져요. 아래 예시처럼 앞뒤에 다른 한글이 붙어 있는지를 따로 살펴요.',
      '밑줄은 이어진 글자로, 하이픈은 끊긴 자리로 쳐요. bus_stop 의 bus 는 지나치고 bus-stop 의 bus 는 잡아요.',
      'new RegExp() 에 문자열로 넣을 때는 \\ 를 두 번 적어요. 한 번만 적으면 백스페이스 글자가 들어가서 조용히 안 맞아요.',
    ],
    code: `const memo = 'bus, busan, airbus';
console.log(memo.match(/\\bbus\\b/g));
console.log(memo.match(/bus\\b/g));

console.log('제주 trip 18도'.replace(/\\b/g, '|'));
console.log('busan'.replace(/\\B/g, '-'));

const rain = '비, 비행기, 여우비';
console.log(rain.match(/\\b비\\b/g));
console.log(rain.match(/(?<![가-힣])비(?![가-힣])/g));

console.log(new RegExp('\\bbus').test('bus'));
console.log(new RegExp('\\\\bbus').test('bus'));`,
    see: ['regex-word', 'regex-start-end', 'regex-lookbehind', 'regex-anchors', 'find-english', 'regex-constructor'],
    kw: '단어경계 단어만찾기 정확한단어 낱말만 word boundary 바운더리 한글안됨 백스페이스',
    mdn: 'Web/JavaScript/Reference/Regular_expressions/Word_boundary_assertion',
  },
  {
    id: 'regex-space', name: '\\s · \\S', ko: '빈칸 한 글자', cat: 'regex', lv: 2, kind: 'syntax', tok: [],
    easy: '\\s 는 빈칸, 탭, 줄바꿈처럼 글자 사이를 띄우는 것 하나에 맞아요. 대문자 \\S 는 그 밖의 모든 글자예요. 겹친 빈칸을 줄이거나 낱말로 나눌 때 써요.',
    pro: '맞는 글자는 trim() 이 앞뒤에서 지우는 것과 똑같아요. 보통 빈칸, 탭, 줄바꿈 말고도 웹에서 복사한 글에 섞이는 줄 안 바뀌는 빈칸(\\u00a0), 폭이 넓은 전각 빈칸(\\u3000), 파일 맨 앞에 붙는 표시(\\ufeff)도 들어요. 폭이 없는 글자(\\u200b)는 빈칸으로 치지 않아서 남아요. \\S+ 는 띄어쓴 덩어리 하나라서, 한글과 기호가 섞여 있어도 낱말을 꺼낼 수 있어요.',
    tips: [
      '\\s 는 줄바꿈까지 잡아요. 줄은 그대로 두고 빈칸만 줄이려면 \\s 대신 빈칸 글자를 그대로 적어요.',
      '똑같아 보이는 두 글이 === 로 다르면 \\u00a0 이 섞였는지 봐요. \\s 를 모두 보통 빈칸으로 바꾸면 같아져요.',
      '겹친 빈칸은 \\s+ 를 빈칸 하나로 바꿔 줄여요. 앞뒤에 남는 하나는 trim() 으로 마저 지워요.',
    ],
    code: `const memo = '서울\\t18도 맑음\\n부산  21도';
console.log(memo.replace(/\\s/g, '_'));
console.log(memo.split(/\\s+/));
console.log(memo.replace(/ +/g, ' '));

const copied = '18\\u00a0도';
console.log(copied === '18 도');
console.log(copied.replace(/\\s/g, ' ') === '18 도');

console.log(/\\s/.test('\\u3000'), /\\s/.test('\\u200b'));`,
    see: ['string-trim', 'regex-split', 'regex-plus', 'find-extra-spaces', 'find-blank-lines', 'string-escape'],
    kw: '공백 띄어쓰기 스페이스 탭 줄바꿈 공백제거 빈칸찾기 whitespace nbsp 안지워짐',
    mdn: 'Web/JavaScript/Reference/Regular_expressions/Character_class_escape',
  },
  {
    id: 'regex-set', name: '[abc] · [가-힣]', ko: '이 가운데 한 글자', cat: 'regex', lv: 2, kind: 'syntax', tok: [],
    easy: '대괄호 안에 적은 글자 가운데 아무거나 하나에 맞아요. [동서남북] 은 네 글자 가운데 하나예요. [0-9] 나 [가-힣] 처럼 - 로 이으면 그 사이의 글자를 모두 뜻해요.',
    pro: '몇 글자를 적어도 맞는 것은 한 글자예요. [서울] 은 ‘서울’ 이 아니라 ‘서’ 나 ‘울’ 이에요. 범위는 유니코드 번호 차례라서 [가-힣] 은 완성된 한글 11172자이고, 낱자 ㅋ 과 ㅠ 는 빠져요. [z-a] 처럼 거꾸로 적으면 SyntaxError 예요. 안에서는 점과 별표 같은 기호가 보통 글자라 \\ 없이 적어요. [\\d.,] 처럼 \\d 와 \\s 를 섞어 넣을 수도 있어요.',
    tips: [
      '글자 사이에 쉼표나 빈칸을 넣지 않아요. [동, 서] 로 적으면 쉼표와 빈칸에도 맞아요.',
      '[A-z] 는 영어만이 아니에요. 대문자와 소문자 사이에 밑줄 같은 기호 여섯 개가 끼어 있어요. [A-Za-z] 로 적어요.',
      '하이픈을 글자로 찾으려면 맨 끝에 둬요. [0-9-] 는 숫자와 하이픈이에요.',
    ],
    code: `const memo = '동쪽 바다, 남쪽 섬, 안쪽 길';
console.log(memo.match(/[동서남북]쪽/g));

console.log('서울 서쪽'.match(/[서울]/g));
console.log('ㅋㅋ 좋아요'.match(/[가-힣]+/g));
console.log('3.5도 1,200원'.match(/[\\d.,]+/g));

console.log(/[A-z]/.test('_'), /[A-Za-z]/.test('_'));
console.log('출발 2026-12-24'.match(/[0-9-]+/)[0]);`,
    see: ['regex-not-set', 'regex-or', 'regex-digit', 'regex-unicode', 'regex-v-flag', 'find-korean'],
    kw: '대괄호 문자집합 문자클래스 범위 한글만 [a-z] [0-9] 여러글자중하나 character class',
    mdn: 'Web/JavaScript/Reference/Regular_expressions/Character_class',
  },
  {
    id: 'regex-not-set', name: '[^abc]', ko: '이것만 빼고 한 글자', cat: 'regex', lv: 2, kind: 'syntax', tok: [],
    easy: '대괄호 맨 앞에 ^ 를 적으면, 적어 둔 글자만 빼고 어떤 글자든 하나에 맞아요. 쉼표가 나오기 전까지, 빗금이 나오기 전까지처럼 멈출 글자를 정해 꺼낼 때 잘 맞아요.',
    pro: '^ 는 맨 앞에 있을 때만 ‘빼고’ 라는 뜻이에요. 뒤에 적은 [a^] 에서는 그냥 글자이고, 대괄호 밖에서는 글의 처음이라는 뜻이에요. 빼고 남은 글자에는 줄바꿈도 들어 있어서, 점과 달리 줄 끝에서 멈추지 않아요. 빼더라도 한 글자는 꼭 있어야 해서, 글이 끝나는 자리에는 맞지 않아요. [^\\d\\s] 처럼 여러 가지를 함께 뺄 수 있고, [^] 만 적으면 줄바꿈까지 아무 글자 하나예요.',
    tips: [
      '낱말을 통째로 뺄 수는 없어요. [^서울] 은 ‘서’ 와 ‘울’ 두 글자를 빼는 거예요. 낱말을 피하려면 (?!서울) 을 써요.',
      '괄호 안을 꺼낼 때 .*? 대신 쓰면 뜻이 더 분명해요. 닫는 괄호를 넘어갈 일이 아예 없어요.',
      '줄을 넘기면 안 될 때는 [^,\\n] 처럼 \\n 도 같이 빼요.',
    ],
    code: `const path = 'trip/2026/jeju.jpg';
console.log(path.match(/[^/]+/g));

const memo = '서울, 부산\\n제주, 강릉';
console.log(memo.match(/[^,]+/g));
console.log(memo.match(/[^,\\s]+/g));

console.log('제주(맑음) 부산(비)'.match(/\\([^)]+\\)/g));

const noDigit = /^[^0-9]+$/;
console.log(noDigit.test('제주 여행'), noDigit.test('제주 2일'));
console.log(/비[^가]/.test('비는'), /비[^가]/.test('비'));`,
    see: ['regex-set', 'regex-dot', 'regex-start-end', 'regex-lookahead', 'find-between', 'find-quotes'],
    kw: '부정문자집합 제외 빼고 아닌글자 특정문자제외 캐럿 대괄호^ 까지꺼내기 negated',
    mdn: 'Web/JavaScript/Reference/Regular_expressions/Character_class',
  },
  // ─── 되풀이 ───
  {
    id: 'regex-star', name: 'x*', ko: '없거나 여러 번', cat: 'regex', lv: 2, kind: 'syntax', tok: [],
    easy: '바로 앞 글자가 몇 번 나와도 되고, 아예 없어도 돼요. 있을지 없을지, 몇 개일지 모르는 빈칸이나 느낌표 뒤에 * 를 붙여요.',
    pro: '0번 이상이라는 뜻이고 {0,} 와 같아요. 될 수 있는 대로 많이 가져갔다가, 뒤쪽 모양이 안 맞으면 하나씩 돌려줘요. 없어도 맞기 때문에 혼자 쓰면 어디에서나 빈 글자로 맞아요. /\\d*/ 로 숫자가 있는지 보면 늘 참이 나와요. 바로 앞의 한 글자에만 걸리니, 낱말을 되풀이하려면 (?:하하) 처럼 묶고 그 뒤에 붙여요. .* 는 줄 끝까지 아무 글자나 가져가요.',
    tips: [
      '적어도 하나는 있어야 하면 + 를 써요. 입력 칸을 /^\\d*$/ 로 검사하면 아무것도 안 적어도 통과해요.',
      '파일을 찾을 때 쓰는 *.jpg 의 별표와 달라요. 정규식의 별표는 혼자서 아무 글자나 뜻하지 않아서, 앞에 점을 붙여 .* 로 적어요.',
      '빈 글자에도 맞아서 바꾸기에 g 와 함께 쓰면 엉뚱한 자리마다 글이 끼어들어요. 바꿀 때는 + 를 써요.',
    ],
    code: `const memo = '비, 비!, 비!!!, 눈!';
console.log(memo.match(/비!*/g));
console.log(memo.match(/비!+/g));

const sky = /^제주\\s*맑음$/;
console.log(sky.test('제주맑음'), sky.test('제주   맑음'));

console.log(/\\d*/.test('맑음'), /\\d+/.test('맑음'));
console.log('18도'.match(/\\d*/g));
console.log('18도'.replace(/\\d*/g, '-'));`,
    see: ['regex-plus', 'regex-optional', 'regex-count', 'regex-lazy', 'regex-dot', 'regex-quantifiers'],
    kw: '별표 별 애스터리스크 0번이상 없어도됨 반복 .* 와일드카드 zero or more',
    mdn: 'Web/JavaScript/Reference/Regular_expressions/Quantifier',
  },
  {
    id: 'regex-plus', name: 'x+', ko: '한 번 이상', cat: 'regex', lv: 2, kind: 'syntax', tok: [],
    easy: '바로 앞 글자가 적어도 한 번 나오고, 이어지는 만큼 한 덩어리로 맞아요. 숫자 한 글자인 \\d 뒤에 붙이면 12000 같은 수를 통째로 꺼내요.',
    pro: '1번 이상이라는 뜻이고 {1,} 와 같아요. 하나도 없으면 맞지 않는다는 점이 * 와 달라요. 바로 앞의 한 글자에만 걸려서 /ab+/ 는 abbb 에 맞고, ab 를 되풀이하려면 /(?:ab)+/ 로 묶어요. 되풀이한 묶음을 ( ) 로 꺼내면 마지막 번에 잡은 글자만 남아요. (a+)+ 처럼 되풀이 안에 되풀이를 겹치면, 끝이 안 맞는 글에서 해 보는 가짓수가 글자마다 두 배로 늘어 화면이 멈출 수 있어요.',
    tips: [
      '+ 를 빼면 한 글자씩 따로 나와요. 찾은 개수가 생각보다 많으면 + 를 빠뜨렸는지 봐요.',
      '더하기 기호를 글자로 찾으려면 앞에 \\ 를 붙여요. /1+1/ 은 더하기 식이 아니라 11 에 맞아요.',
      '겹친 빈칸을 하나로 줄일 때도 + 가 있어야 해요. 없으면 빈칸을 하나씩 바꿔서 개수가 그대로예요.',
    ],
    code: `const chat = '도착ㅋ 바다다ㅋㅋㅋ 최고';
console.log(chat.match(/ㅋ+/g));
console.log(chat.match(/ㅋ/g));

console.log('경비 12000원'.match(/\\d+/)[0]);
console.log('경비 미정'.match(/\\d+/));

console.log(/^ab+$/.test('abbb'), /^(?:ab)+$/.test('abab'));
console.log('1-2-3'.match(/(?:(\\d)-?)+/));
console.log('제주   맑음'.replace(/ +/g, ' '));`,
    see: ['regex-star', 'regex-optional', 'regex-count', 'regex-digit', 'regex-non-capturing', 'find-repeat'],
    kw: '더하기 플러스 1번이상 연속 이어진글자 반복 통째로 one or more',
    mdn: 'Web/JavaScript/Reference/Regular_expressions/Quantifier',
  },
  {
    id: 'regex-optional', name: 'x?', ko: '있어도 없어도 되는 것', cat: 'regex', lv: 2, kind: 'syntax', tok: [],
    easy: '바로 앞 글자가 있어도 맞고 없어도 맞아요. ‘제주’ 뒤에 ‘도’ 를 적고 ? 를 붙이면 ‘제주’ 와 ‘제주도’ 를 함께 찾아요. 하이픈을 넣기도 하고 빼기도 하는 전화번호에 잘 맞아요.',
    pro: '0번이나 1번이고 {0,1} 과 같아요. 있으면 가져가는 쪽을 먼저 해 봐요. 바로 앞의 한 글자에만 걸려서, 여러 글자를 통째로 빼도 되게 하려면 (?:특별시) 처럼 묶고 그 뒤에 붙여요. 꺼내는 묶음 ( ) 에 붙였는데 그 부분이 없으면, 꺼낸 값은 빈 글자가 아니라 undefined 예요. *? 나 +? 처럼 되풀이 기호 바로 뒤에 온 물음표는 뜻이 달라서, 되도록 짧게 맞추라는 표시예요.',
    tips: [
      '물음표를 글자로 찾으려면 앞에 \\ 를 붙여요. 그냥 ‘갈까?’ 로 적으면 물음표가 아니라 ‘까’ 가 없어도 된다는 뜻이에요.',
      "빠진 묶음을 글에 그대로 이으면 undefined 가 찍혀요. m[2] ?? '' 처럼 빈 글자로 바꿔 둬요.",
      '물음표로 둔 곳이 많으면 빈 글자나 엉뚱한 글도 통과해요. 꼭 있어야 하는 글자를 하나는 남겨요.',
    ],
    code: `const memo = '제주 바다, 제주도 지도, 제도';
console.log(memo.match(/제주도?/g));
console.log('서울 -3도, 부산 8도'.match(/-?\\d+/g));

const phone = /^010-?\\d{4}-?\\d{4}$/;
console.log(phone.test('010-1234-5678'), phone.test('01012345678'));

const city = /^(서울|부산)(특별시|광역시)?$/;
const full = '부산광역시'.match(city);
const short = '부산'.match(city);
console.log(full[2], short[2]);
console.log(\`\${short[1]}\${short[2]}\`, \`\${short[1]}\${short[2] ?? ''}\`);`,
    see: ['regex-star', 'regex-plus', 'regex-count', 'regex-lazy', 'find-phone', 'op-nullish'],
    kw: '물음표 선택 생략가능 있거나없거나 0번또는1번 하이픈선택 optional 옵셔널',
    mdn: 'Web/JavaScript/Reference/Regular_expressions/Quantifier',
  },
  {
    id: 'regex-count', name: 'x{2} · x{2,4} · x{2,}', ko: '횟수를 정한 되풀이', cat: 'regex', lv: 2, kind: 'syntax', tok: [],
    easy: '바로 앞 글자가 몇 번 나와야 하는지 숫자로 정해요. {4} 는 딱 네 번, {2,4} 는 두 번에서 네 번, {2,} 는 두 번 이상이에요. 날짜나 우편번호처럼 자릿수가 정해진 글에 써요.',
    pro: '범위로 적으면 될 수 있는 대로 많이 가져가요. 앞뒤를 막지 않으면 더 긴 글의 일부에도 맞아서, /\\d{2,3}/ 은 2026 에서 202 를 잡아요. 글 전체를 볼 때는 ^ 와 $ 로, 글 속에서 찾을 때는 \\b 로 막아요. 앞을 비운 {,4} 는 JS 에 없어서 {0,4} 로 적어요. 쉼표 뒤에 빈칸을 넣은 {2, 4} 도 되풀이가 아니라 글자 그대로 읽혀요. u 나 v 를 붙여 두면 이런 실수를 SyntaxError 로 바로 알려 줘요.',
    tips: [
      '우편번호를 /\\d{5}/ 로만 보면 여섯 자리도 통과해요. /^\\d{5}$/ 처럼 앞뒤를 막아요.',
      '글자 수만 볼 거면 정규식보다 text.length 가 쉬워요. 몇 글자가 모자란지도 바로 알려 줄 수 있어요.',
      '여러 글자를 정한 횟수만큼 되풀이하려면 (?:하하){2} 처럼 묶고 그 뒤에 적어요.',
    ],
    code: `const memo = '7일, 24시간, 365일, 2026년';
console.log(memo.match(/\\b\\d{2,3}\\b/g));
console.log(memo.match(/\\d{2,3}/g));
console.log(memo.match(/\\d{3,}/g));

const day = /^\\d{4}-\\d{2}-\\d{2}$/;
console.log(day.test('2026-12-24'), day.test('2026-12-4'));

console.log(/^하{2,4}$/.test('하하하'), /^하{2, 4}$/.test('하하하'));
try {
  new RegExp('하{2, 4}', 'u');
} catch (e) {
  console.log(e.name);
}`,
    see: ['regex-star', 'regex-plus', 'regex-start-end', 'regex-word-boundary', 'find-zip', 'find-date'],
    kw: '중괄호 자릿수 글자수 몇번 n번 최소최대 반복횟수 quantifier {n} {n,m}',
    mdn: 'Web/JavaScript/Reference/Regular_expressions/Quantifier',
  },
  {
    id: 'regex-lazy', name: 'x*? · x+?', ko: '가장 짧게 맞추기', cat: 'regex', lv: 2, kind: 'syntax', tok: [],
    easy: '되풀이 기호 뒤에 ? 를 붙이면 될 수 있는 대로 짧게 맞춰요. 안 붙이면 가장 길게 잡아서, 첫 여는 괄호부터 마지막 닫는 괄호까지 한 덩어리가 돼요.',
    pro: '* 와 + 뿐 아니라 {2,4} 뒤에도 붙일 수 있어요. 가장 적은 개수로 먼저 맞춰 보고, 뒤쪽 모양이 안 맞으면 하나씩 늘려요. 그래서 뒤에 아무것도 없는 /\\d+?/ 는 숫자 하나에서 끝나요. 짧아지는 것은 끝나는 자리뿐이고, 시작은 늘 왼쪽에서 처음 맞는 자리예요. 이런 꼴을 게으른(lazy) 수량자, 안 붙인 꼴을 욕심 많은(greedy) 수량자라고 해요.',
    tips: [
      '끝나는 글자가 하나로 정해져 있으면 점 대신 /<[^>]+>/ 로 적어요. 뜻이 분명하고 되돌아볼 일도 적어요.',
      '짧게 잡아도 시작은 안 옮겨요. 여는 괄호가 둘 이어지면 첫째 것부터 잡혀요.',
      '맨 끝에 둔 .*? 는 늘 빈 글자예요. 어디서 끝나는지 뒤에 꼭 이어 적어요.',
    ],
    code: `const memo = '<서울> 맑음 <부산> 비';
console.log(memo.match(/<.+?>/g));
console.log(memo.match(/<.+>/g));
console.log(memo.match(/<[^>]+>/g));

console.log('<<서울>'.match(/<.+?>/)[0]);

const year = '2026년';
console.log(year.match(/\\d+?/)[0], year.match(/\\d+/)[0]);
console.log(year.match(/\\d+?년/)[0]);
console.log(year.match(/\\d{2,4}?/)[0]);`,
    see: ['regex-quantifiers', 'regex-star', 'regex-plus', 'regex-not-set', 'find-between', 'find-tag'],
    kw: '비탐욕 게으른 최소일치 탐욕 lazy greedy non-greedy 너무길게잡힘 짧게 *? +?',
    mdn: 'Web/JavaScript/Reference/Regular_expressions/Quantifier',
  },
  // ─── 자리와 묶음 ───
  {
    id: 'regex-start-end', name: '^ · $', ko: '글의 처음과 끝', cat: 'regex', lv: 2, kind: 'syntax', tok: [],
    easy: '^ 는 글이 시작하는 자리, $ 는 끝나는 자리예요. 앞뒤를 둘 다 막은 /^서울$/ 은 ‘서울’ 이라고만 적힌 글에 맞고, ‘서울역’ 이나 ‘남서울’ 에는 맞지 않아요.',
    pro: '글자가 아니라 자리라서 찾은 결과에는 들어가지 않아요. m 플래그가 없으면 글 전체의 처음과 끝만 뜻해요. 파이썬과 달리 $ 는 글 끝의 줄바꿈을 봐주지 않아서, 줄바꿈이 하나 딸려 온 숫자는 /^\\d+$/ 를 통과하지 못해요. | 와 함께 쓸 때는 /^(?:서울|부산)$/ 처럼 묶어요. 안 묶으면 서울로 시작하거나 부산으로 끝나는 글에 모두 맞아요.',
    tips: [
      '입력 칸을 검사할 때는 ^ 와 $ 를 둘 다 적어요. 하나라도 빠지면 그쪽에 무엇이 더 붙어도 통과해요.',
      "시작하는 말만 볼 거면 text.startsWith('서울') 이 쉬워요. 특별한 글자를 막을 일도 없어요.",
      'HTML 의 pattern 속성은 앞뒤가 저절로 막혀요. 거기에는 ^ 와 $ 를 안 적어도 돼요.',
    ],
    code: `const list = ['서울', '서울역', '남서울'];
console.log(list.filter((n) => /^서울$/.test(n)));
console.log(list.filter((n) => /^서울/.test(n)));
console.log(list.filter((n) => /서울$/.test(n)));

const loose = /^서울|부산$/;
const tight = /^(?:서울|부산)$/;
console.log(loose.test('서울 맑음'), tight.test('서울 맑음'));

console.log(/^\\d+$/.test('18'), /^\\d+$/.test('18\\n'));`,
    see: ['regex-anchors', 'regex-multiline', 'regex-word-boundary', 'regex-or', 'string-starts-with', 'html:attr-pattern'],
    kw: '캐럿 달러 시작 끝 전체일치 정확히일치 처음부터끝까지 통째로 앞뒤막기',
    mdn: 'Web/JavaScript/Reference/Regular_expressions/Input_boundary_assertion',
  },
  {
    id: 'regex-or', name: 'x|y', ko: '둘 가운데 하나', cat: 'regex', lv: 2, kind: 'syntax', tok: [],
    easy: '세로줄 | 의 왼쪽이나 오른쪽 가운데 하나에 맞아요. 비와 눈을 함께 찾을 때 둘 사이에 적어요. 셋, 넷으로 이어 적어도 돼요.',
    pro: '왼쪽부터 차례로 맞춰 보고, 맞는 것이 나오면 멈춰요. 그래서 ‘제주’ 를 ‘제주도’ 보다 앞에 적으면 ‘제주도’ 에서도 ‘제주’ 만 잡아요. 긴 것을 앞에 둬요. 정규식에서 가장 늦게 묶이는 기호라, 앞뒤에 적은 것을 모두 한쪽으로 데려가요. 일부만 고르려면 고를 곳을 괄호로 묶어요. 한쪽을 비워 두면 빈 글자에도 맞아서 늘 통과해요.',
    tips: [
      '한 글자씩 고를 때는 [비눈] 이 짧아요. | 는 두 글자 이상인 낱말을 고를 때 써요.',
      "낱말 배열은 words.join('|') 로 이어 new RegExp() 에 넣어요. 배열이 비면 무엇에나 맞으니 먼저 살펴요.",
      '낱말에 점이나 괄호가 들 수 있으면 잇기 전에 하나씩 RegExp.escape() 로 막아요.',
    ],
    code: `const week = '맑음, 비, 흐림, 눈';
console.log(week.match(/비|눈/g));

console.log('제주도 지도'.match(/제주|제주도/)[0]);
console.log('제주도 지도'.match(/제주도|제주/)[0]);

console.log('내일 눈'.match(/내일 비|눈/)[0]);
console.log('내일 눈'.match(/내일 (?:비|눈)/)[0]);

const words = ['우산', '모자'];
const re = new RegExp(words.join('|'), 'g');
console.log('모자, 지도, 우산'.match(re));`,
    see: ['regex-set', 'regex-non-capturing', 'regex-groups', 'regex-start-end', 'regex-constructor', 'regex-escape'],
    kw: '또는 여러단어찾기 여러낱말 파이프 세로줄 or alternation 둘중하나',
    mdn: 'Web/JavaScript/Reference/Regular_expressions/Disjunction',
  },
  {
    id: 'regex-named-group', name: '(?<이름>…)', ko: '이름 붙인 묶음', cat: 'regex', lv: 2, kind: 'syntax', since: 2020, tok: [],
    easy: '괄호로 묶은 부분에 이름을 붙여서, 찾은 뒤 번호 대신 그 이름으로 꺼내요. 날짜에서 연도를 m.groups.year 로 꺼내니 몇째 괄호인지 세지 않아도 돼요.',
    pro: '찾은 결과의 groups 에 이름과 글자가 담겨요. 번호도 그대로 붙어서 m[1] 로도 꺼낼 수 있어요. 이름 붙인 묶음이 하나도 없으면 groups 는 undefined 예요. 바꿀 글에서는 $<year>, 패턴 안에서는 \\k<year> 로 가리켜요. 이름은 변수처럼 지어서 한글은 되고 빈칸과 하이픈은 안 돼요. 같은 이름은 | 로 갈라진 서로 다른 쪽에서만 두 번 쓸 수 있는데, 2024년부터 되는 문법이에요.',
    tips: [
      '못 찾으면 결과가 null 이라 groups 를 읽다가 오류가 나요. m?.groups 로 꺼내거나 찾았는지 먼저 봐요.',
      'g 를 붙인 match() 는 글자만 줘서 groups 가 없어요. 모두 꺼낼 때는 matchAll() 을 써요.',
      '꺼낸 값은 모두 문자열이에요. 계산할 것은 Number() 로 바꿔요.',
    ],
    code: `const memo = '제주 18도';
console.log(memo.match(/(?<city>\\S+) (?<temp>\\d+)/).groups);

const date = /(?<year>\\d{4})-(?<month>\\d{2})/;
const { year, month } = '2026-12-24'.match(date).groups;
console.log(year, month);

const short = '2026-12'.replace(date, '$<month>/$<year>');
console.log(short);

const all = [];
for (const m of '서울 3도, 부산 8도'.matchAll(/(?<t>\\d+)도/g)) {
  all.push(Number(m.groups.t));
}
console.log(all);`,
    see: ['regex-groups', 'string-match-all', 'destructuring-object', 'regex-dollar', 'regex-backreference', 'regex-non-capturing'],
    kw: '이름붙인그룹 네임드그룹 named group groups 캡처이름 연월일 그룹이름',
    mdn: 'Web/JavaScript/Reference/Regular_expressions/Named_capturing_group',
  },
  {
    id: 'regex-non-capturing', name: '(?:…)', ko: '묶기만 하고 안 꺼내기', cat: 'regex', lv: 2, kind: 'syntax', tok: [],
    easy: '괄호로 묶되 찾은 결과에는 따로 담지 않아요. 고를 곳이나 되풀이할 곳을 정하려고 묶었을 뿐, 그 글자를 꺼낼 일은 없을 때 여는 괄호 뒤에 ?: 를 붙여요.',
    pro: '그냥 ( ) 로 묶으면 번호가 하나씩 붙어서, 앞에 괄호를 더할 때마다 m[1] 과 $1 의 자리가 밀려요. ?: 를 붙인 묶음은 번호를 쓰지 않아서 더하거나 빼도 다른 번호가 그대로예요. split() 에 넘긴 정규식에 ( ) 가 있으면 구분자까지 배열에 섞이는데, 이렇게 묶으면 안 섞여요. 어떤 글을 찾는지는 ( ) 와 똑같아요.',
    tips: [
      '꺼낼 것은 하나인데 m[1] 에 엉뚱한 글자가 들어 있으면, 앞쪽에 고르려고 쓴 ( ) 가 있는지 봐요.',
      '짧은 정규식이고 번호로 꺼내지도 않으면 ( ) 로 적어도 괜찮아요. 결과를 꺼낼 때부터 챙겨요.',
    ],
    code: `const memo = '부산 21도';
console.log(memo.match(/(?:서울|부산) (\\d+)도/));
console.log(memo.match(/(서울|부산) (\\d+)도/));

console.log('하하하하!'.match(/(?:하하)+/));
console.log('하하하하!'.match(/(하하)+/));

console.log('서울-부산/제주'.split(/(?:-|\\/)/));
console.log('서울-부산/제주'.split(/(-|\\/)/));`,
    see: ['regex-groups', 'regex-or', 'regex-named-group', 'regex-split', 'regex-modifiers', 'regex-dollar'],
    kw: '비캡처 넌캡처 non-capturing 물음표콜론 그룹번호밀림 캡처안하기 묶기만',
    mdn: 'Web/JavaScript/Reference/Regular_expressions/Non-capturing_group',
  },
  // ─── 앞뒤 살피기 ───
  {
    id: 'regex-lookahead', name: '(?=…) · (?!…)', ko: '뒤에 오는 것 살피기', cat: 'regex', lv: 3, kind: 'syntax', tok: [],
    easy: '바로 뒤에 무엇이 오는지 보기만 하고, 그 글자는 찾은 결과에 넣지 않아요. (?=행) 은 뒤에 ‘행’ 이 있을 때만, (?!행) 은 없을 때만 맞아요.',
    pro: '길이가 0 인 조건이라 보고 나서도 찾는 자리가 그대로예요. 그래서 맨 앞에 여러 개를 겹쳐 두면 모두 만족하는지 볼 수 있어요. 비밀번호에 숫자와 소문자가 다 있는지 볼 때 이렇게 해요. 앞에 되풀이가 있으면 한 글자씩 물러나며 맞는 자리를 찾아서, \\d+(?!원) 은 1500원 에서 150 을 잡아요. 전방 탐색(lookahead)이라고도 불러요.',
    tips: [
      '뒤에 없는지 볼 때는 물러나는 글자까지 막아요. 예시의 마지막 줄처럼 숫자도 함께 적으면 토막이 안 잡혀요.',
      '살핀 글자는 결과에 없으니 replace() 로 바꿔도 그대로 남아요. 뒷말은 두고 앞만 바꿀 때 좋아요.',
      '어떤 말이 들어 있으면 안 될 때는 정규식 맨 앞에 /^(?!.*비)/ 처럼 둬요.',
    ],
    code: `const trains = '제주행, 부산행, 서울발';
console.log(trains.match(/[가-힣]+(?=행)/g));
console.log(trains.match(/[가-힣]+행/g));

const memo = '제주 여행, 제주도 지도';
console.log(memo.replace(/제주(?!도)/g, '제주도'));

const strong = /^(?=.*\\d)(?=.*[a-z]).{6,}$/;
console.log(strong.test('jeju18'), strong.test('jejudo'));

console.log('1500원'.match(/\\d+(?!원)/)[0]);
console.log('1500원'.match(/\\d+(?![\\d원])/));`,
    see: ['regex-lookbehind', 'regex-lookaround', 'regex-word-boundary', 'find-password', 'find-not-contain', 'find-comma'],
    kw: '전방탐색 룩어헤드 lookahead 뒤에있을때만 뒤에없을때 부정전방 조건 비밀번호검사',
    mdn: 'Web/JavaScript/Reference/Regular_expressions/Lookahead_assertion',
  },
  {
    id: 'regex-lookbehind', name: '(?<=…) · (?<!…)', ko: '앞에 있는 것 살피기', cat: 'regex', lv: 3, kind: 'syntax', since: 2023, tok: [],
    easy: '바로 앞에 무엇이 있는지 보기만 하고, 그 글자는 찾은 결과에 넣지 않아요. (?<=#) 는 앞에 # 이 있을 때만, (?<!#) 는 없을 때만 맞아요.',
    pro: '이미 지나온 앞쪽을 돌아본다고 해서 lookbehind 이고, 후방 탐색이라고도 불러요. JS 에서는 조건 안에 \\s* 처럼 길이가 정해지지 않은 것도 넣을 수 있어요. 파이썬의 re 는 길이가 정해져 있어야 해서 옮길 때 달라요. 없을 때만 맞는 쪽은 글의 맨 앞처럼 앞에 아무것도 없을 때도 맞아요. 사파리는 16.4(2023년 3월)부터 되고, 그 전에는 이 정규식이 든 스크립트가 통째로 안 돌아요.',
    tips: [
      '옛 사파리도 챙기려면 묶음으로 바꿔요. /#(\\S+)/ 로 찾고 m[1] 을 꺼내면 같은 글자를 얻어요.',
      '(?<!-)\\d+ 는 -18 에서 8 을 잡아요. 8 의 바로 앞은 빼기가 아니라 1 이거든요. (?<![-\\d]) 로 숫자도 막아요.',
    ],
    code: `const post = '#제주 바다 #맑음 여행';
console.log(post.match(/(?<=#)\\S+/g));
console.log(post.match(/#\\S+/g));
console.log(post.match(/(?<!\\S)[^#\\s]+/g));

const temps = '-18도, 21도';
console.log(temps.match(/(?<!-)\\d+/g));
console.log(temps.match(/(?<![-\\d])\\d+/g));

console.log('경비:   5000'.match(/(?<=경비:\\s*)\\d+/)[0]);`,
    see: ['regex-lookahead', 'regex-lookaround', 'regex-groups', 'regex-word-boundary', 'find-hashtag', 'regex-exec'],
    kw: '후방탐색 룩비하인드 lookbehind 앞에있을때만 앞에없을때 부정후방 사파리오류',
    mdn: 'Web/JavaScript/Reference/Regular_expressions/Lookbehind_assertion',
  },
  // ─── 플래그 ───
  {
    id: 'regex-global', name: 'g 플래그 · global', ko: '하나 말고 모두 찾기', cat: 'regex', lv: 2, kind: 'syntax', tok: ['global'],
    easy: '정규식은 보통 처음 맞는 하나만 찾고 멈춰요. 끝에 g 를 붙이면 글 끝까지 맞는 것을 모두 찾거나 모두 바꿔요.',
    pro: '메서드마다 g 를 다르게 써요. match() 는 g 가 있으면 찾은 글자만 배열로 주고 자리와 묶음은 빼요. matchAll() 과 replaceAll() 은 g 가 없는 정규식을 받으면 TypeError 를 내요. split() 과 search() 는 있으나 없으나 같아요. test() 와 exec() 는 찾은 곳의 끝을 lastIndex 에 적어 두고 다음에 거기부터 이어 찾아요. 하나도 못 찾으면 match() 는 빈 배열이 아니라 null 을 줘요.',
    tips: [
      '들어 있는지만 볼 때는 g 를 빼요. 붙인 정규식 하나로 test() 를 거듭 부르면 참과 거짓이 번갈아 나올 수 있어요.',
      '개수를 셀 때는 예시처럼 ?? [] 를 이어요. 하나도 없으면 null 이라 바로 length 를 읽으면 오류가 나요.',
      '묶음까지 모두 꺼내려면 match() 가 아니라 matchAll() 을 써요.',
    ],
    code: `const week = '비, 맑음, 비, 비';
console.log(week.replace(/비/g, '눈'));
console.log(week.replace(/비/, '눈'));

console.log(week.match(/비/g), week.match(/눈/g));
console.log((week.match(/눈/g) ?? []).length);
console.log([...week.matchAll(/비/g)].map((m) => m.index));

try {
  week.matchAll(/비/);
} catch (e) {
  console.log(e.name);
}`,
    see: ['regex-flags', 'string-replace-all', 'string-match-all', 'why-regex-global', 'regex-last-index', 'why-replace-first'],
    kw: '전역 모두바꾸기 모두찾기 전부찾기 하나만바뀜 global g플래그 g옵션 개수세기',
    mdn: 'Web/JavaScript/Reference/Global_Objects/RegExp/global',
  },
  {
    id: 'regex-ignore-case', name: 'i 플래그 · ignoreCase', ko: '대소문자 안 가리기', cat: 'regex', lv: 2, kind: 'syntax', tok: ['ignoreCase'],
    easy: '끝에 i 를 붙이면 영어의 대문자와 소문자를 같은 글자로 봐요. 파일 이름 끝이 .jpg 든 .JPG 든 함께 찾아요.',
    pro: '영어뿐 아니라 É 와 é 처럼 대소문자가 있는 글자에 두루 통해요. 대괄호에도 걸려서 [a-z] 가 대문자에도 맞고, [^a-z] 는 대문자에도 안 맞아요. \\1 로 앞 묶음을 다시 가리킬 때도 가리지 않고 견줘요. 찾아낸 글자는 바뀌지 않고 적힌 그대로 나와요. ß 와 SS 처럼 글자 수가 달라지는 짝은 같은 글자로 보지 않아요. 한글에는 대소문자가 없어서 붙여도 그대로예요.',
    tips: [
      '바꿀 때 원래 글자의 대소문자를 지켜 주지는 않아요. 찾은 것이 모두 바꿀 글 그대로 돼요.',
      '두 글이 같은지만 볼 거면 둘 다 toLowerCase() 로 바꿔 === 로 견줘요.',
      '정규식의 한 부분만 안 가리려면 (?i:jeju) 처럼 감싸요. 2025년부터 주요 브라우저가 모두 지원해요.',
    ],
    code: `const files = 'sea.jpg, CITY.JPG, map.png';
console.log(files.match(/\\w+\\.jpg/gi));
console.log(files.match(/\\w+\\.jpg/g));

console.log(/[a-z]/i.test('B'), /[^a-z]/i.test('B'));
console.log(/é/i.test('É'), /ß/i.test('SS'));
console.log(/(\\w)\\1/.test('Aa'), /(\\w)\\1/i.test('Aa'));

console.log('Jeju, JEJU'.replace(/jeju/gi, 'busan'));`,
    see: ['regex-flags', 'regex-modifiers', 'regex-global', 'find-file-ext', 'regex-set'],
    kw: '대소문자무시 대소문자구분 구분없이 case insensitive i플래그 i옵션 확장자',
    mdn: 'Web/JavaScript/Reference/Global_Objects/RegExp/ignoreCase',
  },
  {
    id: 'regex-multiline', name: 'm 플래그 · multiline', ko: '줄마다 처음과 끝', cat: 'regex', lv: 2, kind: 'syntax', tok: ['multiline'],
    easy: '끝에 m 을 붙이면 ^ 와 $ 가 글 전체가 아니라 줄마다의 처음과 끝에 맞아요. 여러 줄로 적은 메모에서 # 으로 시작하는 줄만 고를 때 써요.',
    pro: '하는 일은 ^ 와 $ 의 뜻을 넓히는 것 하나뿐이에요. 줄바꿈 바로 뒤도 처음으로, 줄바꿈 바로 앞도 끝으로 쳐요. 점이 줄을 넘게 하는 것은 m 이 아니라 s 플래그예요. 모든 줄에서 찾으려면 g 도 함께 붙여 gm 으로 적어요. 줄바꿈으로 치는 글자는 \\n, \\r, \\u2028, \\u2029 예요.',
    tips: [
      '한 줄짜리 입력을 검사할 때는 m 을 붙이지 않아요. 줄바꿈 뒤에 다른 글이 숨어 있어도 통과해요.',
      '여러 줄에 걸친 글을 한 번에 잡고 싶은 거라면 m 이 아니라 s 를 붙여요.',
      '윈도에서 온 글은 줄 끝이 \\r\\n 이라 그 두 글자 사이도 빈 줄로 쳐요. split(/\\r?\\n/) 로 먼저 나눠요.',
    ],
    code: `const plan = '# 첫날\\n공항 도착\\n# 둘째 날\\n바다';
console.log(plan.match(/^#.+/gm));
console.log(plan.match(/^#.+/g));

console.log(plan.match(/.+$/gm));
console.log(plan.match(/.+$/g));

console.log('우산\\n지도'.replace(/^/gm, '- '));
console.log(/^\\d+$/.test('18\\n비밀'), /^\\d+$/m.test('18\\n비밀'));`,
    see: ['regex-start-end', 'regex-dot-all', 'regex-flags', 'regex-anchors', 'find-line-start', 'find-blank-lines'],
    kw: '여러줄 줄마다 줄단위 멀티라인 m플래그 m옵션 줄시작 줄끝',
    mdn: 'Web/JavaScript/Reference/Global_Objects/RegExp/multiline',
  },
  // ─── 나누기와 바꾸기 ───
  {
    id: 'regex-split', name: 'str.split(re)', ko: '모양으로 글 나누기', cat: 'regex', lv: 2, kind: 'method', tok: [],
    easy: '구분 글자가 여러 가지거나 개수가 들쭉날쭉할 때, 정규식에 맞는 곳마다 글을 잘라 배열로 돌려줘요. 쉼표, 빈칸, 줄바꿈이 섞인 목록을 한 번에 나눠요.',
    pro: '맞은 부분은 버려지고 그 사이의 글만 남아요. 구분자로 시작하거나 끝나는 글이면 맨 앞이나 맨 뒤에 빈 글자가 생겨요. 정규식에 ( ) 묶음이 있으면 묶음이 잡은 글자도 배열에 끼어들어서, 구분자를 남기려고 일부러 쓰기도 해요. (?=[A-Z]) 처럼 길이가 0 인 조건으로 나누면 버리는 글자 없이 그 자리에서만 잘려요. g 플래그는 있어도 없어도 같아요.',
    tips: [
      '끝에 쉼표가 남은 글은 마지막 칸이 빈 글자예요. 뒤에 .filter(Boolean) 을 이어 빈 칸을 걸러요.',
      "구분자가 글자 하나로 정해져 있으면 split(',') 처럼 문자열로 적는 편이 쉬워요.",
      '따옴표 안에 쉼표가 든 CSV 는 이렇게 나누면 칸이 깨져요. CSV 를 읽는 도구를 써요.',
    ],
    sig: 'str.split(regexp, limit)', params: [['regexp', '자를 곳의 모양'], ['limit', '담을 최대 개수. 안 줘도 돼요']], ret: '나눈 글의 배열',
    code: `const memo = '서울, 부산/제주  강릉';
console.log(memo.split(/[,/\\s]+/));

console.log('우산,지도,'.split(/,/));
console.log('우산,지도,'.split(/,/).filter(Boolean));
console.log('1일차 바다 2일차 산'.split(/\\d일차 /));

console.log('18도-21도'.split(/-/), '18도-21도'.split(/(-)/));
console.log('cityName'.split(/(?=[A-Z])/));`,
    see: ['string-split', 'regex-set', 'regex-lookahead', 'regex-non-capturing', 'find-csv', 'vs-split-spread'],
    kw: '쪼개기 여러구분자 스플릿 공백으로나누기 줄바꿈으로나누기 구분자여러개 split정규식',
    mdn: 'Web/JavaScript/Reference/Global_Objects/String/split',
  },
  {
    id: 'regex-dollar', name: '$1 · $<이름> · $&', ko: '바꿀 글에 찾은 것 넣기', cat: 'regex', lv: 2, kind: 'syntax', tok: [],
    easy: 'replace() 의 바꿀 글에 $1 을 적으면 첫째 묶음이 찾은 글자가 그 자리에 들어가요. 찾은 것을 버리지 않고 자리만 바꾸거나 앞뒤에 글자를 붙일 때 써요.',
    pro: '$1 은 첫째 묶음, $<year> 는 year 라고 이름 붙인 묶음, $& 는 찾은 글자 전체예요. 달러 기호 자체는 $$ 로 적어요. 없는 번호를 적으면 글자 그대로 들어가고, 맞지 않은 묶음은 빈 글자가 돼요. 전체를 뜻하는 $0 은 없어요. 정규식 안에서 앞 묶음을 가리킬 때는 \\1 을 써요. 찾을 것이 문자열이어도 $& 와 $$ 는 풀려요. 바꿀 글 대신 함수를 넘기면 아무것도 풀지 않아요.',
    tips: [
      '사용자가 적은 글을 바꿀 글에 바로 넣으면 그 안의 $ 가 풀려서 엉뚱하게 바뀌어요. () => typed 처럼 함수로 넘겨요.',
      '찾은 숫자로 계산해야 하면 $1 로는 안 돼요. 함수를 넘겨서 받은 값으로 셈해요.',
    ],
    code: `const way = '서울-부산';
console.log(way.replace(/(..)-(..)/, '$2-$1'));

const date = /(?<y>\\d+)-(?<m>\\d+)-(?<d>\\d+)/;
console.log('2026-12-24'.replace(date, '$<m>월 $<d>일'));
console.log('18도, 21도'.replace(/\\d+/g, '[$&]'));

console.log('5000'.replace(/\\d+/, '$$$&'));
console.log('제주'.replace(/(제주)/, '$0 $1 $2'));

const typed = '$&';
console.log('[이름]'.replace('[이름]', typed));
console.log('[이름]'.replace('[이름]', () => typed));`,
    see: ['string-replace', 'regex-replace-fn', 'regex-groups', 'regex-named-group', 'regex-backreference', 'string-replace-all'],
    kw: '달러 그룹참조 치환 자리바꾸기 순서바꾸기 캡처그룹넣기 찾은글자넣기',
    mdn: 'Web/JavaScript/Reference/Global_Objects/String/replace',
  },
] satisfies JsEntry[]

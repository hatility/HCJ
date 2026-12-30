// 정규식: 글자의 모양으로 찾아요
import type { JsEntry } from '../../types'

export default [
  {
    id: 'regex-literal', name: '/정규식/', ko: '정규식 만들기', cat: 'regex', lv: 2, kind: 'syntax',
    easy: '글자의 모양을 적어 두고, 그 모양에 맞는 글자를 찾는 식이에요. /패턴/ 처럼 빗금 두 개 사이에 적고, 이것을 정규식이라고 해요.',
    pro: "리터럴 /패턴/플래그 는 패턴이 코드에 고정돼서, 패턴이 틀리면 코드를 읽을 때 바로 문법 오류가 나요. new RegExp('패턴', '플래그') 는 실행하면서 문자열로 만들어서 변수 값을 넣을 수 있고, 틀린 패턴은 그때 SyntaxError 를 던져요. . * + ? ^ $ { } ( ) [ ] | \\ / 는 특수 문자라서 글자 그대로 찾으려면 앞에 \\ 를 붙여요. source 는 패턴, flags 는 플래그 글자예요.",
    tips: ["문자열로 만들 때는 new RegExp('\\\\d+') 처럼 역슬래시를 두 번 적어요. 한 번만 적으면 역슬래시가 사라져서 d 를 찾아요.", '사용자가 적은 글로 정규식을 만들 때는 RegExp.escape() 로 특수 문자를 막아요. 2025년부터 주요 브라우저가 모두 지원해요.', '도구 탭의 정규식 시험에서 칠해 볼 수 있어요.'],
    sig: '/pattern/flags · new RegExp(pattern, flags)', params: [['pattern', '찾을 글자의 모양'], ['flags', "찾는 방식. 'g', 'i' 같은 글자. 안 줘도 돼요"]], ret: '새 정규식 객체',
    code: `const phone = /\\d{3}-\\d{4}-\\d{4}/;
console.log(phone.test('010-1234-5678'));
console.log(phone.test('01012345678'));

const city = '부산';
const byName = new RegExp(city + '|서울');
console.log(byName.test('서울 맑음'), byName.source);

const nums = new RegExp('\\\\d+', 'g');
console.log(nums.source, nums.flags);
console.log('기온 18도, 습도 60%'.match(nums));

console.log(/1+1/.test('1+1'), /1\\+1/.test('1+1'));`,
    tok: ['RegExp'],
    see: ['regex-test', 'regex-flags', 'regex-classes', 'string-match', 'string-replace', 'string-escape', 'msg-invalid-regex', 'msg-regex-flags'],
    kw: '정규표현식 정규 표현식 regex regexp 레직스 레젝스 패턴 리터럴 빗금 슬래시 정규식 만들기',
    mdn: 'Web/JavaScript/Guide/Regular_expressions',
  },
  {
    id: 'regex-test', name: 're.test()', ko: '맞는지 보기', cat: 'regex', lv: 2, kind: 'method',
    easy: 're.test(글) 은 글이 정규식 모양에 맞으면 true, 아니면 false 를 돌려줘요. 맞은 글자까지 꺼내려면 re.exec() 를 써요.',
    pro: 'g 나 y 플래그가 있으면 test() 도 exec() 처럼 lastIndex 자리부터 찾고, 찾으면 lastIndex 를 찾은 글자 끝으로 옮겨요. 못 찾으면 0 으로 되돌려요. 그래서 g 가 붙은 정규식으로 같은 글을 거듭 test() 하면 결과가 흔들려요. 맞는 곳이 하나뿐인 글이면 true 와 false 가 번갈아 나와요.',
    tips: ['g 가 붙은 정규식을 test() 에 되풀이해 쓸 때는 g 를 빼거나 lastIndex 를 0 으로 되돌려요.', '글 전체가 모양에 맞는지 보려면 ^ 와 $ 로 앞뒤를 막아요. 안 막으면 일부만 맞아도 true 예요.', 'exec() 를 while 로 돌며 모두 꺼내던 옛 꼴은 matchAll() 로 바꾸면 짧아요.'],
    sig: 're.test(str) · re.exec(str)', params: [['str', '살펴볼 문자열']], ret: 'test 는 true 또는 false, exec 는 찾은 결과 배열 또는 null',
    code: `const zip = /^\\d{5}$/;
console.log(zip.test('63100'));
console.log(zip.test('6310'));

const re = /(\\d{4})-(\\d{2})-(\\d{2})/;
const m = re.exec('출발일: 2026-12-24');
console.log(m[0], m[1], m.index);
console.log(re.exec('출발일 미정'));

const rain = /비/g;
console.log(rain.test('비가 와요'), rain.lastIndex);
console.log(rain.test('비가 와요'), rain.lastIndex);
console.log(rain.test('비가 와요'), rain.lastIndex);`,
    tok: ['test'],
    see: ['regex-exec', 'regex-literal', 'regex-flags', 'regex-last-index', 'regex-anchors', 'string-match'],
    kw: '정규식 검사 확인 유효성 검사 형식 검사 일치 매칭 테스트 lastIndex',
    mdn: 'Web/JavaScript/Reference/Global_Objects/RegExp/test',
  },
  {
    id: 'regex-flags', name: '플래그', ko: '찾는 방식 바꾸기', cat: 'regex', lv: 2, kind: 'syntax',
    easy: '정규식 끝 빗금 뒤에 붙이는 글자예요. g 는 모두 찾기, i 는 대소문자 무시처럼 찾는 방식을 바꿔요.',
    pro: 'g 모두 찾기, i 대소문자 무시, m 은 ^ 와 $ 가 줄마다 맞게, s 는 . 이 줄바꿈에도 맞게 해요. u 는 유니코드 모드라서 대리 쌍을 한 글자로 보고 \\p{…} 를 쓸 수 있어요. y 는 lastIndex 자리에서만 맞춰 보고, d 는 묶음마다 시작과 끝 자리를 indices 에 담아요. v 는 u 를 넓혀 [\\p{L}--[a-z]] 같은 집합 계산을 써요. 붙이는 차례는 상관없어요.',
    tips: ['g 가 붙으면 test() 와 exec() 가 lastIndex 를 기억해요. 되풀이해 쓸 때 조심해요.', 'replaceAll() 과 matchAll() 에 정규식을 줄 때는 g 를 꼭 붙여요.', 'v 플래그는 2023년부터 주요 브라우저가 모두 지원해요. u 와 같이 붙일 수는 없어요.'],
    code: `const memo = 'Seoul 맑음\\nseoul 비';

console.log(memo.match(/seoul/));
console.log(memo.match(/seoul/gi));
console.log(memo.match(/^\\w+/gm));

console.log(/맑음.seoul/.test(memo), /맑음.seoul/s.test(memo));

const re = /비/gi;
console.log(re.flags, re.global, re.ignoreCase);

console.log('제주 Jeju'.match(/\\p{Script=Hangul}+/u)[0]);
console.log(/(\\d+)도/d.exec('기온 18도').indices[1]);`,
    see: ['regex-literal', 'regex-test', 'regex-anchors', 'regex-classes', 'string-replace-all', 'string-match-all', 'regex-dot-all', 'regex-modifiers'],
    kw: '플래그 옵션 수정자 modifier global ignoreCase multiline dotAll sticky unicode 대소문자 무시 전역 여러 줄',
    mdn: 'Web/JavaScript/Guide/Regular_expressions#advanced_searching_with_flags',
  },
  {
    id: 'regex-classes', name: '글자 묶음', ko: '글자 종류로 찾기', cat: 'regex', lv: 2, kind: 'syntax',
    easy: '\\d 는 숫자 하나, \\s 는 빈칸 하나처럼 여러 글자 가운데 아무거나 하나에 맞는 기호예요. [가-힣] 처럼 대괄호 안에 고를 글자를 직접 적을 수도 있어요.',
    pro: '\\d 는 [0-9], \\w 는 [A-Za-z0-9_] 라서 한글은 \\w 에 들지 않아요. \\s 는 빈칸, 탭, 줄바꿈과 유니코드 공백에 맞아요. 대문자 \\D \\W \\S 는 그 반대예요. . 은 줄바꿈을 뺀 아무 글자 하나예요. [abc] 는 그 가운데 하나, [^abc] 는 그것을 뺀 하나, [가-힣] 은 완성된 한글 한 글자예요. 대괄호 안에서는 . 과 * 가 글자 그대로예요.',
    tips: ['ㄱ, ㅏ 같은 낱자는 [가-힣] 에 들지 않아요. [ㄱ-ㅎㅏ-ㅣ가-힣] 처럼 더해요.', '- 를 글자 그대로 넣으려면 [-.] 처럼 대괄호의 맨 앞이나 맨 끝에 둬요.', 'u 플래그를 붙이면 \\p{Script=Hangul} 처럼 문자 종류로도 고를 수 있어요.'],
    code: `const text = '제주 18도, Busan 21도!';

console.log(text.match(/\\d/g));
console.log(text.match(/\\d+/g));
console.log(text.match(/[가-힣]+/g));
console.log(text.match(/\\w+/g));
console.log(text.match(/[^\\w\\s가-힣]/g));

console.log('3.5'.replace(/./g, '_'));
console.log('3.5'.replace(/[.]/g, '_'));`,
    see: ['regex-quantifiers', 'regex-anchors', 'regex-literal', 'regex-flags', 'string-split', 'string-match', 'regex-v-flag', 'regex-dot-all'],
    kw: '문자 클래스 문자 집합 숫자만 한글만 영어만 대괄호 범위 점 아무 글자 character class',
    mdn: 'Web/JavaScript/Guide/Regular_expressions/Character_classes',
  },
  {
    id: 'regex-quantifiers', name: '반복 횟수', ko: '몇 번 되풀이되는지 적기', cat: 'regex', lv: 2, kind: 'syntax',
    easy: '바로 앞 글자가 몇 번 이어지는지 정해요. + 는 한 번 이상, * 는 없거나 한 번 이상, ? 는 없거나 한 번, {3} 은 딱 세 번이에요.',
    pro: '* 는 0번 이상, + 는 1번 이상, ? 는 0번이나 1번, {n} 은 n번, {n,} 은 n번 이상, {n,m} 은 n번에서 m번까지예요. 기본은 될 수 있는 한 길게 맞추는 욕심 많은 꼴(greedy)이고, 뒤에 ? 를 붙인 *? +? ?? {n,m}? 는 될 수 있는 한 짧게 맞춰요. 바로 앞 한 글자에만 붙어서, 여러 글자를 되풀이하려면 (ab)+ 처럼 묶어요.',
    tips: ['{2, 3} 처럼 쉼표 뒤에 빈칸을 넣으면 반복으로 읽지 않아요.', '태그나 따옴표 사이를 꺼낼 때는 .*? 처럼 짧게 맞추는 꼴을 써요.', '(a+)+ 처럼 반복 안에 반복을 겹치면 맞지 않는 긴 글에서 아주 느려질 수 있어요.'],
    code: `const phones = '010-1234-5678, 02-123-4567, 0101234567';
console.log(phones.match(/\\d{2,3}-\\d{3,4}-\\d{4}/g));

console.log('비비비 와요'.match(/비+/)[0]);
console.log(/^서울시?$/.test('서울'), /^서울시?$/.test('서울시'));
console.log('서울'.match(/\\d*/));

const html = '<b>서울</b> <b>부산</b>';
console.log(html.match(/<b>.*<\\/b>/)[0]);
console.log(html.match(/<b>.*?<\\/b>/)[0]);
console.log(html.match(/<b>.*?<\\/b>/g));`,
    see: ['regex-classes', 'regex-groups', 'regex-anchors', 'regex-test', 'string-match'],
    kw: '수량자 반복 횟수 별표 더하기 물음표 중괄호 greedy lazy 탐욕 게으른 최소 일치 몇 번',
    mdn: 'Web/JavaScript/Guide/Regular_expressions/Quantifiers',
  },
  {
    id: 'regex-anchors', name: '자리 표시', ko: '처음과 끝 맞추기', cat: 'regex', lv: 2, kind: 'syntax',
    easy: '^ 는 글의 처음, $ 는 글의 끝을 뜻해요. /^\\d+$/ 처럼 앞뒤를 막으면 글 전체가 숫자일 때만 맞아요. \\b 는 낱말의 경계예요.',
    pro: "^ 와 $ 는 글자가 아니라 자리에 맞아서 길이가 0 이에요. m 플래그를 붙이면 줄마다의 처음과 끝에도 맞아요. \\b 는 \\w 글자와 \\w 가 아닌 글자 사이에 맞고, \\B 는 그 반대예요. \\w 는 영어, 숫자, _ 만이라서 한글 낱말의 경계는 \\b 로 잡히지 않아요. 대괄호 안의 [^ ] 는 처음이 아니라 '뺀 것' 이라는 다른 뜻이에요.",
    tips: ["입력 값 검사에서 ^ 와 $ 를 빼먹으면 '우편 63100' 처럼 일부만 맞아도 통과해요.", '한글 낱말을 \\b 로 감싸면 맞지 않아요. (^|\\s) 나 앞뒤 보기를 써요.', 'JS 의 $ 는 m 이 없으면 글의 맨 끝에서만 맞아요. 끝 줄바꿈 앞에서도 맞는 다른 언어와 달라요.'],
    code: `const isZip = /^\\d{5}$/;
console.log(isZip.test('63100'));
console.log(isZip.test('우편 63100'));
console.log(/\\d{5}/.test('우편 63100'));

const list = '서울 맑음\\n부산 비\\n제주 비';
console.log(list.match(/비$/g));
console.log(list.match(/비$/gm));
console.log(list.match(/^\\S+/gm));

console.log('rain rainbow'.match(/\\brain\\b/g));
console.log('rain rainbow'.replace(/\\brain\\b/, '비'));`,
    see: ['regex-classes', 'regex-flags', 'regex-lookaround', 'regex-test', 'string-starts-with'],
    kw: '앵커 시작 끝 경계 캐럿 달러 단어 경계 word boundary 전체 일치 줄 처음 줄 끝',
    mdn: 'Web/JavaScript/Guide/Regular_expressions/Assertions#boundary-type_assertions',
  },
  {
    id: 'regex-groups', name: '묶기 · 꺼내기', ko: '묶어서 꺼내기', cat: 'regex', lv: 2, kind: 'syntax',
    easy: '( ) 로 감싼 부분은 한 덩어리로 묶여서 반복을 붙일 수 있고, 맞은 글자를 따로 꺼낼 수 있어요. 날짜에서 연, 월, 일을 따로 뽑을 때 써요.',
    pro: '( ) 는 잡는 묶음이라 여는 괄호 차례로 1, 2, 3 번이 붙어요. (?<이름> ) 은 이름 붙인 묶음이라 결과의 groups.이름 으로 꺼내요. (?: ) 는 묶기만 하고 꺼내지 않아요. 바꾸기에서는 $1 과 $<이름> 으로, 패턴 안에서는 \\1 과 \\k<이름> 으로 같은 글자를 다시 가리켜요. 맞지 않은 묶음은 undefined 예요.',
    tips: ['묶음이 많아지면 번호가 헷갈려요. (?<이름> ) 으로 이름을 붙이면 읽기 쉬워요.', '묶기만 할 때는 (?: ) 를 써요. split() 에 준 정규식에 ( ) 가 있으면 구분자도 배열에 들어가요.', '바꿀 글을 함수로 주면 (찾은 글자, 묶음1, 묶음2, …) 차례로 받아요.'],
    code: `const re = /(?<year>\\d{4})-(?<month>\\d{2})-(?<day>\\d{2})/;
const m = '출발 2026-12-24'.match(re);

console.log(m[1], m[2], m[3]);
console.log(m.groups);
console.log(m.groups.month);

console.log('2026-12-24'.replace(re, '$<year>년 $<month>월 $<day>일'));
console.log('010-1234-5678'.replace(/(\\d{3})-(\\d{4})-(\\d{4})/, '$1-****-$3'));

console.log('비비 와요'.match(/(비)+/));
console.log('비비 와요'.match(/(?:비)+/));
console.log(/(\\S)\\1/.test('하하 웃어요'));`,
    see: ['regex-quantifiers', 'string-replace', 'string-match', 'string-match-all', 'regex-lookaround', 'destructuring-object'],
    kw: '그룹 캡처 캡쳐 괄호 묶음 이름 붙인 그룹 named group 역참조 backreference 비캡처 non-capturing',
    mdn: 'Web/JavaScript/Guide/Regular_expressions/Groups_and_backreferences',
  },
  {
    id: 'regex-lookaround', name: '앞뒤 보기', ko: '앞뒤 조건 걸기', cat: 'regex', lv: 3, kind: 'syntax',
    easy: "어떤 글자의 앞이나 뒤에 무엇이 있는지 조건으로만 보고, 그 부분은 찾은 결과에 넣지 않아요. '원' 앞에 있는 숫자만 꺼낼 때처럼 써요.",
    pro: "X(?=Y) 는 뒤에 Y 가 올 때의 X, X(?!Y) 는 뒤에 Y 가 오지 않을 때의 X 예요. (?<=Y)X 는 앞에 Y 가 있을 때, (?<!Y)X 는 앞에 Y 가 없을 때의 X 예요. 조건 부분은 길이가 0 인 자리 검사라서 찾은 글자와 바꾸기에 들어가지 않아요. 맨 앞에 조건을 여러 개 겹쳐 두면 '모두 만족' 을 적을 수 있어요.",
    tips: ['\\d+(?!원) 은 1500원 에서 150 을 꺼내요. 반복이 한 글자씩 물러나며 다시 맞춰 보기 때문이라 [\\d원] 처럼 숫자도 막아요.', '뒤 보기 (?<=) (?<!) 는 사파리 16.4(2023년)부터 돼요. 옛 사파리에서는 이 정규식 하나 때문에 스크립트 전체가 돌지 않아요.', '숫자에 쉼표를 찍을 때는 정규식보다 toLocaleString() 이 쉬워요.'],
    code: `const memo = '버스 1500원, 간식 2000원, 3시 출발';
console.log(memo.match(/\\d+(?=원)/g));
console.log(memo.match(/\\d+(?!원)/g));
console.log(memo.match(/\\d+(?![\\d원])/g));

console.log('제주 18도, 부산 21도'.match(/(?<=부산 )\\d+/)[0]);
console.log('제주여행, 부산여행'.replace(/(?<!제주)여행/g, '나들이'));

const strong = /^(?=.*\\d)(?=.*[a-z]).{8,}$/;
console.log(strong.test('jeju2026'), strong.test('jejutrip'));

console.log('120000'.replace(/\\B(?=(?:\\d{3})+$)/g, ','));`,
    see: ['regex-anchors', 'regex-groups', 'regex-quantifiers', 'regex-test', 'to-locale-string'],
    kw: '전방 탐색 후방 탐색 전방탐색 후방탐색 lookahead lookbehind 긍정 부정 조건 비밀번호검사 천 단위 쉼표',
    mdn: 'Web/JavaScript/Guide/Regular_expressions/Assertions#other_assertions',
  },
] satisfies JsEntry[]

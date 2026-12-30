// 왜 안 되지?: 오류는 없는데 결과가 이상할 때. bad 는 안 되는 코드, code 는 고친 코드예요. 둘이 찍는 것이 달라야 해요.
import type { JsEntry } from '../../types'

export default [
  {
    id: 'why-sort-number', name: '숫자 정렬이 이상해요', ko: '글자로 견줌', cat: 'why', lv: 2, kind: 'why',
    easy: 'sort() 는 견주는 법을 안 알려 주면 값을 모두 글자로 바꿔서 견줘요. 그래서 글자로는 앞인 1 로 시작하는 10 이 9 보다 앞에 와요.',
    pro: '비교 함수를 안 주면 요소를 문자열로 바꾼 뒤 UTF-16 코드 순서로 견줘요. (a, b) => a - b 는 음수면 a 가 앞, 양수면 b 가 앞이라는 뜻이라 작은 수부터 놓여요. 큰 수부터 놓으려면 b - a 로 적어요.',
    tips: ['sort() 는 원래 배열을 바꿔요. 그대로 두려면 toSorted() 를 써요.', '글자를 가나다 차례로 놓을 때는 a.localeCompare(b) 를 써요.'],
    bad: `const temps = [9, 10, 1, 25];

temps.sort();
console.log(temps);`,
    code: `const temps = [9, 10, 1, 25];

temps.sort((a, b) => a - b);
console.log(temps);`,
    see: ['array-sort', 'array-to-sorted', 'make-sort-by', 'string-locale-compare'],
    kw: '숫자정렬 정렬이상 sort 10이 9보다 앞 오름차순 내림차순 정렬안됨',
  },
] satisfies JsEntry[]

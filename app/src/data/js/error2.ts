// JS 항목: 오류와 콘솔 2 (진짜 오류인지 확인하기, 콘솔 비우기와 자잘한 기록)
import type { JsEntry } from '../../types'

export default [
  {
    id: 'error-is-error', name: 'Error.isError()', ko: '진짜 오류인지 확인', cat: 'error', lv: 3, kind: 'method',
    sig: 'Error.isError(value)', params: [['value', '살펴볼 값']], ret: 'true 나 false',
    easy: '받은 값이 정말 오류 객체인지 true 나 false 로 알려 줘요. throw 로는 글이나 숫자도 던질 수 있어서, catch 로 잡은 값의 message 를 읽기 전에 확인할 때 써요.',
    pro: '겉모습이 아니라 엔진이 오류로 만든 것인지를 봐요. name 과 message 를 흉내 낸 객체는 false 고, Error 를 물려받은 클래스로 만든 것은 true 예요. Object.create(Error.prototype) 으로 만든 가짜에 instanceof 는 true 지만 이쪽은 false 예요. 거꾸로 iframe 안에서 만든 오류는 instanceof 로 가려낼 수 없는데 이쪽은 true 예요. 2025년에 들어온 메서드라 옛 브라우저에는 없고, 사파리는 아직 DOMException 에 false 를 줘요.',
    tips: ['없는 브라우저까지 챙기려면 Error.isError?.(value) ?? value instanceof Error 로 적어요.', '한 페이지 안에서 던지고 잡는 값이면 instanceof Error 로도 충분해요. iframe 이나 다른 창에서 온 값을 다룰 때 이것을 써요.', '잡은 자리에서 바로 Error 로 맞춰 두면, 그 뒤의 코드는 늘 message 와 stack 이 있다고 믿고 쓸 수 있어요.'],
    code: `const fake = { name: 'TypeError', message: '숫자가 아니에요' };
console.log(Error.isError(fake));

const real = new TypeError('숫자가 아니에요');
console.log(Error.isError(real));

// 무엇을 던졌든 Error 하나로 맞춰요
function toError(value) {
  return Error.isError(value) ? value : new Error(String(value));
}

for (const thrown of [real, '기차를 놓쳤어요']) {
  try {
    throw thrown;
  } catch (caught) {
    const error = toError(caught);
    console.log(error.name, '·', error.message);
  }
}`,
    see: ['error-object', 'op-instanceof', 'try-catch', 'throw', 'error-types', 'idea-type-check'],
    kw: 'isError 에러인지 확인 오류 객체 판별 instanceof Error 대신 잡은 값 catch 문자열 throw iframe 오류',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Error/isError',
  },
  {
    id: 'console-clear', name: 'console.clear() · console.debug()', ko: '비우기 · 자잘한 기록', cat: 'error', lv: 2, kind: 'method',
    sig: 'console.clear() · console.debug(...values)', params: [['...values', '찍을 값. console.log 와 똑같이 쉼표로 여러 개를 줘요']], ret: '없음 (undefined)',
    easy: 'console.clear() 는 콘솔에 찍힌 글을 모두 비우고, console.debug() 는 평소에는 숨겨 둘 자잘한 기록을 남겨요. 둘 다 코드를 살펴볼 때 쓰는 도우미예요.',
    pro: 'clear 는 console.group 으로 열어 둔 묶음도 함께 닫아요. 크롬에서 Keep log(예전 이름은 Preserve log)를 켜 두면 비우지 않아요. Node 는 터미널에 바로 찍을 때만 비우고, 파일로 보낼 때는 아무 일도 하지 않아요. debug 는 log 와 같은 꼴로 찍지만 수준이 한 단계 낮아요. 크롬은 콘솔 위쪽의 수준 목록에서 Verbose 를 켜야 보여 주고, Node 는 log 와 똑같이 찍어요.',
    tips: ['앞의 오류가 자꾸 사라지면 페이지가 새로 열렸거나 어딘가에서 clear 를 부른 거예요. 크롬의 Keep log 를 켜면 남아요.', 'debug 로 찍었는데 안 보이면 코드보다 콘솔의 수준 목록부터 봐요.', '올리기 전에 지울 기록을 debug 로만 적어 두면 한꺼번에 찾아 지우기 쉬워요.'],
    code: `console.log('어제 남긴 기록');
console.log('아까 남긴 기록');
console.clear();

console.log('여기부터 새로 봐요');

const temps = { 서울: 18, 부산: 21, 제주: 23 };
for (const [city, temp] of Object.entries(temps)) {
  console.debug('살펴본 도시:', city, temp);
}
console.log('다 봤어요');`,
    see: ['console-log', 'console-warn', 'console-group', 'console-error', 'debugger', 'idea-devtools'],
    tok: ['debug'],
    kw: '콘솔 지우기 비우기 로그 지우기 clear 디버그 기록 debug verbose 안 보임 로그 수준 콘솔 정리',
    mdn: 'Web/API/console/clear_static',
  },
] satisfies JsEntry[]

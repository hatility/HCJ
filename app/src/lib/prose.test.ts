import { expect, it } from 'vitest'
import { ALL } from '../data'
import { LANGS } from '../data/plan'
import { codeParts, hug, sentence, tidy } from './prose'

/** 코드로 고른 조각만 */
const codes = (t: string) => codeParts(t).filter((_, i) => i % 2)

it('설명 글에서 코드 낱말을 골라요', () => {
  const t: [string, string[]][] = [
    ['가로줄은 tr, 머리 칸은 th 로 적어요.', ['tr', 'th']],
    ['overflow-x: auto 인 상자로 감싸요.', ['overflow-x: auto']],
    ['margin: 0 auto 를 줘요.', ['margin: 0 auto']],
    ['1fr 은 minmax(auto, 1fr) 이라서', ['1fr', 'minmax(auto, 1fr)']],
    ['filter(…)[0] 보다 find 가 나아요.', ['filter(…)[0]', 'find']],
    ['짝수인지는 n % 2 === 0 으로 봐요.', ['n % 2 === 0']],
    ['(-2) ** 2 처럼 괄호로 감싸요.', ['(-2) ** 2']],
    ['/ 는 나누기, % 는 나머지예요.', ['/', '%']],
    ['더하기는 +, 빼기는 - 로 적어요.', ['+', '-']],
    ['*, *::before, *::after 를 함께 적어요.', ['*', '*::before', '*::after']],
    ['draggable="true" 를 붙여요.', ['draggable="true"']],
    ["split(',') 로 '서울' 을 떼요.", ["split(',')", "'서울'"]],
    ['<label> 과 .card h2 와 :has(> img)', ['<label>', '.card h2', ':has(> img)']],
    ['TypeError 나 Math.max(...temps) 가', ['TypeError', 'Math.max(...temps)']],
    ['!important 와 &nbsp; 와 ...args', ['!important', '&nbsp;', '...args']],
    // 코드가 아닌 것: 줄임말 · 이름 · 풀이 · 우리말이 든 괄호
    ['CSS 와 HTML(HyperText Markup Language)은 UTF-8 로 저장해요.', []],
    ['맨 위 층(top layer)에 떠요.', []],
    ['Tab 과 Enter 를 눌러요. WebP 도 돼요.', []],
    ['th(머리 칸)를 써요.', ['th']],
    ['50% 를 주면 5 / 2 처럼', ['5 / 2']],
    ['(hover: none) 이면서 not (400px <= width < 700px) 이면', ['(hover: none)', 'not (400px <= width < 700px)']],
    ['width=device-width 와 aspect-ratio: 16/9 를', ['width=device-width', 'aspect-ratio: 16/9']],
    ['$= 는 끝, ^= 는 앞을 봐요.', ['$=', '^=']],
    ['https:// 로 시작하는 https://example.com/jeju 는', ['https://', 'https://example.com/jeju']],
    ['data-* 와 aria-* 를 써요.', ['data-*', 'aria-*']],
    ['/trips/2 와 /favicon.ico, ?page=5 를 file:// 로 열어요. OAuth 와 IPv4 는 이름이에요.', ['/trips/2', '/favicon.ico', '?page=5', 'file://']],
    ['icons.svg#sun 과 url(#달) 을 쓰고 letter-spacing 은 -0.3em 이에요.', ['icons.svg#sun', 'url(#달)', 'letter-spacing', '-0.3em']],
    ['색을 정하면(color: red) ::-webkit-scrollbar 는', ['color: red', '::-webkit-scrollbar']],
    // 기호로 시작하거나 끝나는 코드는 반쪽만 칠하지 않아요
    ['\\d 는 숫자, \\p{L} 은 글자, #3451c6 은 파랑이에요.', ['\\d', '\\p{L}', '#3451c6']],
    ['[[Prototype]] 을 따라가고 [...arr, 값] 을 새로 만들어요.', ['[[Prototype]]', '[...arr, 값]']],
    ['<!doctype html> 이 없으면 &:hover 와 -webkit- 을 봐요.', ['<!doctype html>', '&:hover', '-webkit-']],
    ['2^53 - 1 까지 세고 (255).toString() 은 글이 돼요. ||= 로 채워요.', ['2^53 - 1', '(255).toString()', '||=']],
    ['const f = () => {} 처럼 적고 (?<이름> ) 으로 묶고 ( ) 로 감싸요.', ['const f = () => {}', '(?<이름> )', '( )']],
    ['top: 50%; left: 50% 에 두면 넓이는 m² 예요.', ['top: 50%; left: 50%', 'm²']],
    ['정규식의 . 은 아무 글자예요. () => trip.show() 로 감싸요.', ['.', '() => trip.show()']],
    // 한 칸 띄었으면 부르기, 붙였으면 풀이예요
    ['<td>3도</td> 처럼 <b>가<i>나</i></b> 를 <p> 와 </p> 사이에 적어요.', ['<td>3도</td>', '<b>가<i>나</i></b>', '<p>', '</p>']],
    // 괄호까지 한 덩어리예요. 우리말 뒤의 괄호는 풀이예요
    ['if (a = 1) 은 틀렸고 for (const x of list) 는 돌고 @media (scripting) 은 봐요.', ['if (a = 1)', 'for (const x of list)', '@media (scripting)']],
    ["({ city: '제주' }) 로 감싸고 -(n + 1) 이 되고 (a || b) ?? c 처럼 묶어요.", ["({ city: '제주' })", '-(n + 1)', '(a || b) ?? c']],
    ['(n) => (console.log(n), n * 2) 처럼 써요. 돌려주는 값은 없음 (undefined)', ['(n) => (console.log(n), n * 2)', 'undefined']],
    ['String(값) 을 쓰고 identifier(이름)예요. f(x) 는 NaN(Not a Number)이에요.', ['String(값)', 'identifier', 'f(x)', 'NaN']],
    ['역슬래시(\\)를 적고 Ctrl + / (맥은 Cmd + /)를 눌러요.', []],
    // 쌍점까지가 이름이에요. 뒤에 풀이가 오면 쌍점은 글의 것이에요
    // 우리말로 적은 값, 주소의 물음표 뒤, 대문자로 시작하는 이름=값, CSS 의 글자 번호도 한 덩어리예요
    ["insertAdjacentHTML('beforeend', 글) 이나 new File([file], 이름) 이나 :global(.이름) 으로", ["insertAdjacentHTML('beforeend', 글)", 'new File([file], 이름)', ':global(.이름)']],
    ['/find?q=바다&rain=on 과 SameSite=None, --env-file=.env 와 \\FE0E 를', ['/find?q=바다&rain=on', 'SameSite=None', '--env-file=.env', '\\FE0E']],
    ['tel: 로 시작하는 주소와 blob:, data: 주소만 돼요. width: 너비예요.', ['tel:', 'blob:', 'data:', 'width']],
  ]
  for (const [text, want] of t) expect(codes(text), text).toEqual(want)
})
it('줄이 어색한 데서 끊기지 않게 빈칸을 붙여요', () => {
  const nb = (s: string) => tidy(s).replace(/\u00a0/g, '⍽')
  expect(nb('주소를 한 글자 틀렸더니 404 가 나왔어요.')).toBe('주소를 한 글자 틀렸더니 404⍽가 나왔어요.')
  expect(nb('지금은 CSS 의 animation 을 써요. 그래서 JS 에서는 안 해도 돼요.')).toBe('지금은 CSS⍽의 animation⍽을 써요. 그래서 JS⍽에서는 안 해도⍽돼요.')
  // 긴 우리말 낱말 앞은 그대로 끊을 수 있어요. 짧은 글(이름표)은 건드리지 않아요
  expect(nb('HTML 사전에는 그런 항목이 하나도 없다고 알려 드려요.')).toBe('HTML 사전에는 그런 항목이 하나도 없다고 알려⍽드려요.')
  expect(nb('작업대에서 열기')).toBe('작업대에서 열기')
  expect(tidy('두 칸을 하나로 합쳐요.', false)).toBe('두 칸을 하나로 합쳐요.')
  // 닫는 괄호에 붙여 쓴 우리말: 보이지 않는 글자로 이어요 (빈칸이 없어도 크롬은 괄호 뒤에서 줄을 바꿔요)
  expect(tidy('이런 배치를 격자(그리드)라고 해요.', false)).toBe('이런 배치를 격자\u2060(그리드)\u2060라고 해요.')
  expect(tidy('Ctrl + K 를 눌러요.', false)).toBe('Ctrl\u00a0+\u00a0K\u00a0를 눌러요.')
  // 긴 풀이는 그대로 끊을 수 있어요
  expect(tidy('맨 위 층(브라우저가 맨 위에 그리는 층)에', false)).toBe('맨 위 층(브라우저가 맨 위에 그리는 층)\u2060에')
  // 괄호 안이 짧은 코드일 때도 같아요. 긴 코드 앞은 그대로 끊을 수 있어요
  expect(hug('숫자, 짝수(', 'even')).toBe('숫자, 짝수\u2060(')
  expect(hug('보조 랜드마크(', 'complementary')).toBe('보조 랜드마크(')
  expect(hug('앞말 (', 'even') + hug('끝이에요.')).toBe('앞말 (끝이에요.')
  expect(tidy('느낌표는 ‘아니다’예요.', false)).toBe('느낌표는 ‘아니다’\u2060예요.')
  expect(tidy('앞에 #이름 을 적어요.', false)).toBe('앞에 #\u2060이름 을 적어요.')
  // 코드 낱말 뒤의 짧은 끝 토막도 글의 끝이면 붙여요
  expect(tidy(' 을 안 적어도 이 칸이 돼요.', true)).toBe(' 을 안 적어도 이 칸이\u00a0돼요.')
  expect(tidy('\u00a0을 써요.', true)).toBe('\u00a0을\u00a0써요.')
})
it('글은 한 글자도 달라지지 않고, 첫 문장은 우리말로 끝나요', () => {
  for (const l of LANGS) for (const e of ALL[l]) {
    for (const t of [e.easy, e.pro ?? '', ...(e.tips ?? [])]) expect(codeParts(t).join('')).toBe(t)
    expect(sentence(e.easy), e.id).toMatch(/[가-힣)][.?!]$/)
  }
})

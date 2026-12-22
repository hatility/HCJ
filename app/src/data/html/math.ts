// 수식: <math> 안에서 쓰는 태그들 (MathML)
import type { HtmlEntry } from '../../types'

export default [
  {
    id: 'math-mi', name: '<mi>', ko: '수식 속의 변수', cat: 'math', lv: 3, kind: 'el', box: 'math',
    easy: '수식에서 x, y 처럼 값에 붙인 이름을 감싸요. 한 글자면 기울어져 보여서 숫자나 보통 말과 구별돼요.',
    pro: 'mi 의 i 는 identifier(이름)예요. 영문자나 그리스 글자가 하나만 들어 있으면 기울어지고, sin 처럼 두 글자 이상이면 똑바로 서요. 한 글자를 세우고 싶으면 mathvariant="normal" 을 붙여요. 한글은 한 글자여도 기울어지지 않아요.',
    tips: ['v 와 t 를 곱한 vt 는 따로따로 감싸요. <mi> 하나에 함께 넣으면 vt 라는 이름 하나로 보고 똑바로 세워요.', '미터를 뜻하는 m 을 <mi> 에 넣으면 기울어져서 변수처럼 보여요. 한 글자 단위는 <mtext> 로 적어요.'],
    code: `<math>
  <mi>s</mi>
  <mo>=</mo>
  <mi>v</mi>
  <mi>t</mi>
</math>
<p>거리 s 는 빠르기 v 곱하기 시간 t</p>`,
    css: `math { font-size: 56px; }
mi { color: #3451c6; }
p { margin: 0; }`,
    attrs: [['mathvariant', '한 글자를 기울이지 않고 세우기', 'normal']],
    parent: ['math', 'math-mrow', 'math-mfrac', 'math-msup'],
    see: ['math', 'math-mn', 'math-mo', 'math-mtext', 'var', 'char-greek'],
    kw: '변수 미지수 엑스 와이 문자 기울임 이탤릭 수식 글자 이름 identifier variable',
    since: 2023,
  },
  {
    id: 'math-mn', name: '<mn>', ko: '수식 속의 숫자', cat: 'math', lv: 3, kind: 'el', box: 'math',
    easy: '수식에 나오는 숫자를 감싸요. 12.5 처럼 소수점이 있는 수도 나누지 않고 통째로 넣어요.',
    pro: 'mn 의 n 은 number(수)예요. 숫자는 기울지 않고 똑바로 서요. 소수점과 자릿수를 끊는 쉼표는 수의 한 부분이라 안에 함께 적어요. 빼기 부호는 수가 아니라 기호라서 밖에 <mo> 로 적어요.',
    tips: ['두 자리 수를 한 자리씩 나눠 감싸지 않아요. 나누면 제곱을 붙일 때 마지막 자리에만 붙어요.', '영하 3도는 <mo>&minus;</mo><mn>3</mn> 으로 적어요. 자판의 하이픈은 짧게 그려지는 브라우저가 있어요.'],
    code: `<math display="block">
  <mfrac>
    <mrow>
      <mn>18</mn><mo>+</mo><mn>21</mn><mo>+</mo><mn>15</mn>
    </mrow>
    <mn>3</mn>
  </mfrac>
  <mo>=</mo>
  <mn>18</mn>
</math>
<p>3일 동안의 평균 기온</p>`,
    css: `math { font-size: 32px; }
mn { color: #b3400a; }
p { text-align: center; }`,
    parent: ['math', 'math-mrow', 'math-mfrac', 'math-msup'],
    see: ['math', 'math-mi', 'math-mo', 'math-mfrac', 'math-mtext', 'char-times'],
    kw: '수 숫자 소수 평균 구하기 정수 자연수 number 평균 기온',
    since: 2023,
  },
  {
    id: 'math-mo', name: '<mo>', ko: '수식 속의 기호', cat: 'math', lv: 3, kind: 'el', box: 'math',
    easy: '더하기, 등호, 괄호 같은 기호를 감싸요. 기호마다 알맞은 사이를 양옆에 저절로 띄워 줘요.',
    pro: 'mo 의 o 는 operator(연산자)예요. 기호마다 양옆의 사이와 늘어나는 성질이 정해져 있어요. 괄호는 안에 든 분수의 높이만큼 늘어나고, stretchy="false" 를 주면 늘어나지 않아요. 맨 앞에 놓인 빼기는 부호로 보고 뒤의 수에 바짝 붙여요.',
    tips: ['빼기는 &minus;, 곱하기는 &times; 로 적어요. 자판의 하이픈이나 영문자 x 와는 모양이 달라요.', '괄호와 안에 든 것을 <mrow> 로 함께 묶어요. 묶지 않으면 괄호가 늘어나지 않는 브라우저가 있어요.'],
    code: `<math display="block">
  <mn>8</mn>
  <mo>&times;</mo>
  <mrow>
    <mo>(</mo>
    <mfrac><mn>1</mn><mn>2</mn></mfrac>
    <mo>+</mo>
    <mfrac><mn>1</mn><mn>4</mn></mfrac>
    <mo>)</mo>
  </mrow>
  <mo>=</mo>
  <mn>6</mn>
</math>
<p>8km 길의 절반과 4분의 1 을 걸었어요</p>`,
    css: `math { font-size: 32px; }
mo { color: #4f7a5a; }
p { text-align: center; }`,
    attrs: [['stretchy', '안에 든 것의 높이만큼 늘어날지', 'true · false'], ['lspace', '왼쪽의 사이', '0.5em'], ['rspace', '오른쪽의 사이', '0.5em']],
    parent: ['math', 'math-mrow', 'math-mover', 'math-munderover'],
    see: ['math', 'math-mrow', 'math-mi', 'math-mn', 'char-times', 'char-compare'],
    kw: '연산자 더하기 빼기 곱하기 등호 괄호 부호 사칙연산 operator 괄호 크기 늘리기',
    since: 2023,
  },
  {
    id: 'math-mrow', name: '<mrow>', ko: '여러 조각을 하나로 묶기', cat: 'math', lv: 3, kind: 'el', box: 'math',
    easy: '수식의 여러 조각을 한 덩어리로 묶어요. 분수의 위나 제곱의 본체처럼 하나만 들어갈 자리에 여러 조각을 넣을 때 써요.',
    pro: '묶기만 할 뿐 모양은 바뀌지 않아요. HTML 의 <span> 과 비슷해요. <msup> 은 첫째 자식을 본체, 둘째 자식을 제곱으로 봐요. 그래서 (x + 1) 을 통째로 제곱하려면 괄호까지 묶어서 첫째 자식으로 넣어요. 괄호의 높이도 이렇게 묶은 덩어리 안에서 맞춰져요.',
    tips: ['분수나 제곱의 자식 수가 맞지 않으면 조각이 한 줄로 늘어서요. 식이 이상하면 묶는 것을 빠뜨렸는지 봐요.', '<msqrt> 와 <mtd> 는 여러 조각을 바로 넣어도 돼요. 이때는 묶지 않아도 괜찮아요.'],
    code: `<math display="block">
  <msup>
    <mrow>
      <mo>(</mo>
      <mi>x</mi>
      <mo>+</mo>
      <mn>1</mn>
      <mo>)</mo>
    </mrow>
    <mn>2</mn>
  </msup>
</math>`,
    css: `math { font-size: 56px; }
mrow { background: #dbe1ff; }`,
    parent: ['math', 'math-mfrac', 'math-msup', 'math-munderover'], child: ['math-mi', 'math-mn', 'math-mo', 'math-mfrac'],
    see: ['math', 'math-mfrac', 'math-msup', 'math-mo', 'math-mstyle', 'span'],
    kw: '묶음 그룹 괄호 묶기 한 덩어리 여러 개 넣기 row group 전체 제곱',
    since: 2023,
  },
  {
    id: 'math-mfrac', name: '<mfrac>', ko: '분수', cat: 'math', lv: 3, kind: 'el', box: 'math',
    easy: '수식 안에 분수를 그려요. 안에 둘을 차례로 넣으면 첫째는 위(분자), 둘째는 아래(분모)에 놓여요.',
    pro: '자식은 꼭 둘이어야 해요. 위나 아래가 1 + x 처럼 여러 조각이면 mrow 로 묶어 하나로 만들어요. 글 줄 안에 놓인 수식에서는 줄이 벌어지지 않게 조금 작게 그려지고, display="block" 이면 제 크기로 그려져요. linethickness="0" 을 주면 가로선이 사라져서 조합의 수처럼 쓸 수 있어요.',
    tips: ['자식이 셋이면 브라우저가 잘못된 식으로 보고 그냥 한 줄로 늘어놓아요. 먼저 mrow 로 묶었는지 봐요.', '분수 안에 분수를 넣을 수 있지만, 깊어질수록 작아져서 읽기 어려워요.'],
    code: `<math display="block">
  <mfrac>
    <mn>1</mn>
    <mn>2</mn>
  </mfrac>
  <mo>+</mo>
  <mfrac>
    <mrow><mi>x</mi><mo>+</mo><mn>1</mn></mrow>
    <mn>3</mn>
  </mfrac>
</math>`,
    css: `math { font-size: 28px; }`,
    attrs: [['linethickness', '가로선의 굵기', '0 · 2px']],
    parent: ['math', 'math-mrow'], child: ['math-mn', 'math-mi', 'math-mrow'],
    see: ['math', 'math-mrow', 'math-msqrt', 'math-msup', 'math-display'],
    kw: '분자 분모 나누기 나눗셈 수학 공식 frac fraction 분수 쓰기',
    since: 2023,
  },
  {
    id: 'math-msqrt', name: '<msqrt> · <mroot>', ko: '루트 씌우기', cat: 'math', lv: 3, kind: 'el', box: 'math',
    easy: '안에 든 식에 루트 기호를 씌워요. 식이 길거나 높으면 루트의 지붕도 거기에 맞춰 늘어나요.',
    pro: '<msqrt> 는 제곱근이고, 안에 여러 조각을 바로 넣어도 돼요. 세제곱근처럼 왼쪽 위에 작은 숫자가 붙는 것은 <mroot> 로 적어요. <mroot> 의 자식은 꼭 둘이에요. 첫째가 지붕 안의 수, 둘째가 작은 숫자라서 읽는 차례와 거꾸로예요.',
    tips: ['<mroot> 의 지붕 안에 여러 조각을 넣으려면 먼저 <mrow> 로 묶어요.', 'JS 로 값을 구할 때는 Math.sqrt() 나 Math.cbrt() 를 써요.'],
    code: `<math display="block">
  <msqrt>
    <msup><mn>3</mn><mn>2</mn></msup>
    <mo>+</mo>
    <msup><mn>4</mn><mn>2</mn></msup>
  </msqrt>
  <mo>=</mo>
  <mn>5</mn>
</math>
<math display="block">
  <mroot><mn>8</mn><mn>3</mn></mroot>
  <mo>=</mo>
  <mn>2</mn>
</math>`,
    css: `math {
  margin-bottom: 12px;
  font-size: 36px;
}
msqrt, mroot { color: #3451c6; }`,
    parent: ['math', 'math-mrow', 'math-mfrac'], child: ['math-mn', 'math-mi', 'math-mo', 'math-msup', 'math-mrow'],
    see: ['math', 'math-msup', 'math-mrow', 'char-math', 'js:math-sqrt', 'js:math-hypot'],
    kw: '제곱근 세제곱근 근호 루트 안에 직선거리 피타고라스 square root cube root sqrt',
    since: 2023,
  },
  {
    id: 'math-msup', name: '<msup>', ko: '제곱처럼 위에 붙이기', cat: 'math', lv: 3, kind: 'el', box: 'math',
    easy: '제곱처럼 오른쪽 위에 작은 글자를 붙여요. 안에 둘을 차례로 넣으면 첫째가 본체, 둘째가 위에 붙는 글자예요.',
    pro: '자식은 꼭 둘이어야 해요. 본체가 괄호로 묶인 식이면 <mrow> 로 묶어 하나로 만들어요. 보통 글의 <sup> 은 글자를 줄여서 올리기만 해요. <msup> 은 본체가 분수처럼 높으면 그만큼 더 높은 자리에 붙여요.',
    tips: ['글 속에 m² 하나만 적을 때는 <sup> 이나 &sup2; 로도 넉넉해요.', 'JS 로 셈할 때는 10 ** 8 처럼 별표 둘로 적어요.'],
    code: `<math>
  <mn>3.8</mn>
  <mo>&times;</mo>
  <msup>
    <mn>10</mn>
    <mn>8</mn>
  </msup>
  <mtext>&nbsp;m</mtext>
</math>
<p>지구에서 달까지의 거리</p>`,
    css: `math { font-size: 44px; }
msup > :last-child { color: #b3400a; }
p { margin: 0; }`,
    parent: ['math', 'math-mrow', 'math-mfrac', 'math-msqrt'], child: ['math-mn', 'math-mi', 'math-mrow'],
    see: ['math', 'math-msub', 'math-mrow', 'sup', 'char-sup-digit', 'js:math-pow'],
    kw: '제곱 거듭제곱 지수 위첨자 승 세제곱 10의 8승 큰 수 superscript power exponent',
    since: 2023,
  },
  {
    id: 'math-msub', name: '<msub> · <msubsup>', ko: '아래에 붙는 작은 글자', cat: 'math', lv: 3, kind: 'el', box: 'math',
    easy: '오른쪽 아래에 작은 글자를 붙여요. 첫날 기온과 둘째 날 기온처럼 같은 값에 차례를 매길 때 써요.',
    pro: '<msub> 의 자식은 둘이고, 첫째가 본체, 둘째가 아래에 붙는 글자예요. 아래와 위에 함께 붙이려면 <msubsup> 에 본체, 아래, 위 차례로 셋을 넣어요. <msub> 을 <msup> 으로 한 번 더 감싸도 돼요. 그러면 두 글자가 위아래로 나란히 서지 않고 어긋나요.',
    tips: ['아래에 붙는 것이 i + 1 처럼 여러 조각이면 <mrow> 로 묶어요.', '보통 글에서 물의 H₂O 를 적을 때는 <sub> 을 써요.'],
    code: `<math display="block">
  <msub><mi>T</mi><mn>2</mn></msub>
  <mo>&minus;</mo>
  <msub><mi>T</mi><mn>1</mn></msub>
  <mo>=</mo>
  <mn>3</mn>
</math>
<math display="block">
  <msubsup><mi>x</mi><mn>1</mn><mn>2</mn></msubsup>
  <mo>+</mo>
  <msubsup><mi>x</mi><mn>2</mn><mn>2</mn></msubsup>
</math>`,
    css: `math {
  margin-bottom: 8px;
  font-size: 40px;
}
msub > :last-child { color: #4f7a5a; }
msubsup > :nth-child(2) { color: #4f7a5a; }`,
    parent: ['math', 'math-mrow', 'math-mfrac'], child: ['math-mi', 'math-mn', 'math-mrow'],
    see: ['math', 'math-msup', 'math-munderover', 'math-mrow', 'sub', 'char-sup-digit'],
    kw: '아래첨자 첨자 번호 붙이기 기온 차이 순서 subscript 위아래 첨자 같이',
    since: 2023,
  },
  {
    id: 'math-munderover', name: '<munderover> · <munder>', ko: '위아래에 붙이기', cat: 'math', lv: 3, kind: 'el', box: 'math',
    easy: '기호의 바로 위와 바로 아래에 작은 글자를 붙여요. 어디부터 어디까지 더하는지 시그마에 적을 때 써요.',
    pro: '<munderover> 에는 본체, 아래, 위 차례로 셋을 넣어요. 아래에만 붙일 때는 <munder> 에 본체와 아래, 둘을 넣어요. 중괄호를 붙이면 식의 너비만큼 늘어나요. 글 줄 안에 놓인 수식에서는 줄이 벌어지지 않게, 시그마의 위아래 글자가 오른쪽 옆으로 옮겨 가요. display="block" 을 주면 바로 위와 아래에 놓여요.',
    tips: ['시그마는 그리스 글자 &Sigma; 가 아니라 합 기호 &sum; 로 적어요. 그래야 저절로 크게 그려져요.', '아래에 붙는 i = 1 은 조각이 셋이에요. <mrow> 로 묶어서 하나로 넣어요.'],
    code: `<math display="block">
  <munderover>
    <mo>&sum;</mo>
    <mrow><mi>i</mi><mo>=</mo><mn>1</mn></mrow>
    <mn>7</mn>
  </munderover>
  <msub><mi>T</mi><mi>i</mi></msub>
</math>
<math display="block">
  <munder>
    <mrow><mn>18</mn><mo>+</mo><mn>21</mn><mo>+</mo><mn>15</mn></mrow>
    <mo>&UnderBrace;</mo>
  </munder>
</math>`,
    css: `math {
  margin-bottom: 16px;
  font-size: 32px;
}
munderover { color: #3451c6; }
munder > :last-child { color: #b3400a; }`,
    parent: ['math', 'math-mrow'], child: ['math-mo', 'math-mrow', 'math-mn', 'math-mtext'],
    see: ['math', 'math-mover', 'math-msub', 'math-display', 'char-math', 'js:array-reduce'],
    kw: '시그마 합 범위 모두 더하기 부터 까지 극한 리미트 lim 아래 글자 sum sigma underover',
    since: 2023,
  },
  {
    id: 'math-mover', name: '<mover>', ko: '위에 줄이나 화살표 얹기', cat: 'math', lv: 3, kind: 'el', box: 'math',
    easy: '글자 바로 위에 줄이나 화살표를 얹어요. 평균을 나타내는 윗줄이나, A 에서 B 로 가는 방향을 그릴 때 써요.',
    pro: '자식은 둘이고, 첫째가 본체, 둘째가 위에 얹는 기호예요. 그냥 두면 크롬과 사파리에서는 얹은 기호가 작은 글자로 줄어들어요. accent="true" 를 주면 줄이지 않고 본체에 가까이 붙여요. 화살표는 본체의 너비에 맞춰 옆으로 늘어나요. 다만 맥의 크롬에서는 수식 글꼴 탓에 오른쪽 화살표가 짧게 남아요.',
    tips: ['윗줄은 &OverBar; 로 적어요. 비슷하게 생긴 &macr; 는 브라우저마다 길이가 다르게 그려져요.', '윗줄이 평균이라는 것을 모르는 사람도 있어요. 처음 나올 때는 말로도 적어 줘요.'],
    code: `<p>
  <math><mover accent="true">
    <mi>T</mi>
    <mo>&OverBar;</mo>
  </mover></math>
  3일 동안의 평균 기온
</p>
<p>
  <math><mover accent="true">
    <mrow><mi>A</mi><mi>B</mi></mrow>
    <mo>&rarr;</mo>
  </mover></math>
  A 에서 B 로
</p>`,
    css: `p {
  margin: 0 0 8px;
  white-space: nowrap;
}
math { font-size: 48px; }
mover > :last-child { color: #b3400a; }`,
    attrs: [['accent', '얹은 기호를 줄이지 않고 가까이 붙일지', 'true · false']],
    parent: ['math', 'math-mrow', 'math-mfrac'], child: ['math-mi', 'math-mo', 'math-mrow'],
    see: ['math', 'math-munderover', 'math-mo', 'char-arrow', 'css:text-decoration-line', 'math-msup'],
    kw: '평균 기호 바 윗줄 벡터 화살표 위에 줄 긋기 오버라인 모자 hat bar vector overline',
    since: 2023,
  },
  {
    id: 'math-mtable', name: '<mtable> · <mtr> · <mtd>', ko: '행렬과 식의 표', cat: 'math', lv: 3, kind: 'el', box: 'math',
    easy: '수식 안에서 가로줄과 세로줄을 맞춰 놓아요. 숫자를 네모꼴로 늘어놓는 행렬이나, 여러 줄짜리 식에 써요.',
    pro: '<mtable> 이 표 전체, <mtr> 이 가로줄, <mtd> 가 칸이에요. HTML 의 <table>, <tr>, <td> 와 하는 일이 같아요. 괄호는 저절로 생기지 않아요. 표의 앞뒤에 <mo> 로 적고 <mrow> 로 함께 묶으면 표의 높이만큼 늘어나요. 선과 안쪽 여백은 속성 대신 CSS 로 줘요.',
    tips: ['여러 줄의 등호를 맞출 때도 써요. 등호를 따로 한 칸에 두면 줄마다 같은 자리에 서요.', '자료를 보여 주는 표는 <table> 로 만들어요. 이 태그는 식의 한 부분일 때만 써요.'],
    code: `<math display="block">
  <mrow>
    <mo>(</mo>
    <mtable>
      <mtr><mtd><mn>18</mn></mtd><mtd><mn>21</mn></mtd></mtr>
      <mtr><mtd><mn>15</mn></mtd><mtd><mn>19</mn></mtd></mtr>
    </mtable>
    <mo>)</mo>
  </mrow>
</math>
<p>윗줄은 서울, 아랫줄은 부산 기온</p>`,
    css: `math { font-size: 32px; }
mtr:first-child { color: #3451c6; }
mtr:last-child { color: #b3400a; }
p { margin: 8px 0 0; }`,
    parent: ['math', 'math-mrow'], child: ['math-mn', 'math-mi', 'math-mo', 'math-mtext'],
    see: ['math', 'math-mrow', 'math-mo', 'table', 'tr', 'td'],
    kw: '행렬 매트릭스 표 연립방정식 등호 맞추기 경우 나누기 줄 맞춤 matrix mtr mtd',
    since: 2023,
  },
  {
    id: 'math-mtext', name: '<mtext>', ko: '수식 속의 말', cat: 'math', lv: 3, kind: 'el', box: 'math',
    easy: '수식 안에 보통 말을 넣어요. 값의 이름을 우리말로 적거나, 또는, 이면 같은 이음말을 넣을 때 써요.',
    pro: '앞뒤에 넣은 보통 빈칸은 사라져서 옆의 글자와 붙어 버려요. 띄우고 싶으면 안쪽에 &nbsp; 를 넣어요. 한글은 수식 글꼴에 들어 있지 않아서 기기에 있는 다른 글꼴로 그려져요. 그래서 브라우저마다 고딕으로도, 바탕으로도 나와요.',
    tips: ['한글의 모양을 맞추려면 CSS 로 mtext 의 font-family 를 정해 줘요.', '긴 설명은 수식 밖에 적어요. 수식은 줄이 나뉘지 않는 브라우저가 많아서 좁은 화면을 넘쳐요.'],
    code: `<math display="block">
  <mtext>빠르기</mtext>
  <mo>=</mo>
  <mfrac>
    <mtext>거리</mtext>
    <mtext>시간</mtext>
  </mfrac>
</math>
<math display="block">
  <mi>x</mi><mo>=</mo><mn>2</mn>
  <mtext>&nbsp;또는&nbsp;</mtext>
  <mi>x</mi><mo>=</mo><mn>3</mn>
</math>`,
    css: `math {
  margin-bottom: 8px;
  font-size: 30px;
}
mtext {
  color: #4f7a5a;
  font-family: sans-serif;
}`,
    parent: ['math', 'math-mrow', 'math-mfrac', 'math-mtable'],
    see: ['math', 'math-mi', 'math-mspace', 'char-nbsp', 'css:font-family', 'math-mtable'],
    kw: '한글 수식 글자 넣기 설명 또는 이면 빠르기 속력 공식 거리 시간 text 단위',
    since: 2023,
  },
  {
    id: 'math-mspace', name: '<mspace>', ko: '수식 속의 빈칸', cat: 'math', lv: 3, kind: 'el', box: 'math',
    easy: '수식 조각 사이를 띄워요. 숫자와 단위 사이처럼 저절로 벌어지지 않는 곳에 빈자리를 넣을 때 써요.',
    pro: '안에 아무것도 넣지 않는 태그예요. 너비는 width, 기준선 위의 높이는 height, 아래의 깊이는 depth 로 정해요. 값은 0.3em 처럼 CSS 의 길이로 적고, 퍼센트는 쓸 수 없어요. 수식 태그는 <mspace width="0.3em" /> 처럼 끝에 / 를 적어 바로 닫아도 돼요.',
    tips: ['width 에는 단위를 꼭 붙여요. 20 처럼 숫자만 적으면 조금도 벌어지지 않아요.', '더하기와 등호의 양옆은 <mo> 가 알아서 띄워요. 거기에는 넣지 않아요.'],
    code: `<p>
  <math><mn>5</mn><mi>km</mi></math>
</p>
<p>
  <math>
    <mn>5</mn>
    <mspace width="0.4em" height="0.7em"></mspace>
    <mi>km</mi>
  </math>
</p>`,
    css: `p {
  margin: 0;
  font-size: 44px;
  line-height: 1.3;
}
mspace { background: #ffd65a; }`,
    attrs: [['width', '너비', '0.4em'], ['height', '기준선 위의 높이', '0.7em'], ['depth', '기준선 아래의 깊이', '0.2em']],
    parent: ['math', 'math-mrow', 'math-mfrac'],
    see: ['math', 'math-mo', 'math-mtext', 'char-spaces', 'char-nbsp', 'css:unit-em'],
    kw: '수식 띄어쓰기 간격 벌리기 단위 띄우기 여백 space gap 칸 띄우기',
    since: 2023,
  },
  {
    id: 'math-mstyle', name: '<mstyle>', ko: '크기와 모양 바꾸기', cat: 'math', lv: 3, kind: 'el', box: 'math',
    easy: '안에 든 수식의 크기나 색을 한꺼번에 바꿔요. 글 줄 안에서 작아진 분수를 제 크기로 키울 때 써요.',
    pro: '태그가 하는 일은 <mrow> 처럼 묶는 것이고, 모양은 속성이 바꿔요. displaystyle="true" 를 주면 글 줄 안의 분수와 시그마도 따로 한 줄에 놓은 것처럼 크게 그려요. 이 속성들은 <mrow> 나 <mfrac> 같은 다른 수식 태그에도 바로 쓸 수 있어요. 그래서 새로 만들 때는 꼭 있어야 하는 태그는 아니에요.',
    tips: ['색과 글자 크기는 CSS 의 color 와 font-size 로 바꾸는 편이 나아요.', '분수를 키우면 그 줄만 높아져서 줄 사이가 들쭉날쭉해져요. 중요한 식은 따로 한 줄에 놓아요.'],
    code: `<p>하늘의 <math>
  <mfrac><mn>3</mn><mn>4</mn></mfrac>
</math> 이 구름</p>
<p>하늘의 <math>
  <mstyle displaystyle="true" mathcolor="#b3400a">
    <mfrac><mn>3</mn><mn>4</mn></mfrac>
  </mstyle>
</math> 이 구름</p>`,
    css: `p {
  margin: 0 0 8px;
  font-size: 28px;
  line-height: 1.3;
}`,
    attrs: [['displaystyle', '분수와 시그마를 제 크기로 그릴지', 'true · false'], ['scriptlevel', '작은 글자의 단계. 클수록 작아요', '0 · 1 · 2'], ['mathcolor', '글자색', '#b3400a'], ['mathbackground', '바탕색', '#dbe1ff'], ['mathsize', '글자 크기', '24px']],
    parent: ['math', 'math-mrow'], child: ['math-mfrac', 'math-mi', 'math-mn', 'math-mo', 'math-munderover'],
    see: ['math', 'math-display', 'math-mfrac', 'math-mrow', 'css:math-style', 'css:color'],
    kw: '수식 크기 수식 색 분수 크게 글자색 바탕색 스타일 displaystyle style 모양',
    since: 2023,
  },
  {
    id: 'math-display', name: 'display="block"', ko: '따로 한 줄에 놓는 수식', cat: 'math', lv: 3, kind: 'attr',
    easy: '수식을 글 줄 안에 놓을지, 한 줄을 따로 줄지 정해요. 따로 주면 가운데에 놓이고 분수와 시그마가 제 크기로 커져요.',
    pro: '<math> 에 붙이는 속성이에요. 적지 않으면 inline 이라 글과 함께 흘러요. 이때는 줄이 벌어지지 않게 분수가 작아지고, 시그마의 위아래 글자가 오른쪽 옆으로 옮겨 가요. 자리는 그대로 두고 크기만 바꾸고 싶으면 CSS 의 math-style 을 써요.',
    tips: ['긴 식과 중요한 식은 따로 한 줄에 놓아요. 글 줄 안에 두면 작아서 읽기 어려워요.', '휴대폰에서 넘칠 만큼 긴 식은 <div> 로 감싸고 overflow-x: auto 를 줘요. 그러면 옆으로 밀어 볼 수 있어요.'],
    code: `<p>일주일 기온의 합
  <math><munderover>
    <mo>&sum;</mo>
    <mrow><mi>i</mi><mo>=</mo><mn>1</mn></mrow>
    <mn>7</mn>
  </munderover><msub><mi>T</mi><mi>i</mi></msub></math>
</p>
<math display="block"><munderover>
    <mo>&sum;</mo>
    <mrow><mi>i</mi><mo>=</mo><mn>1</mn></mrow>
    <mn>7</mn>
  </munderover><msub><mi>T</mi><mi>i</mi></msub></math>`,
    css: `p {
  margin: 0 0 8px;
  font-size: 18px;
}
math { font-size: 26px; }
math[display="block"] {
  padding: 8px 0;
  background: #dbe1ff;
}`,
    attrs: [['inline', '글 줄 안에 놓아요 (초깃값)'], ['block', '한 줄을 따로 쓰고 가운데에 놓아요']],
    mdn: 'Web/MathML/Element/math#display',
    see: ['math', 'math-mstyle', 'math-munderover', 'math-mfrac', 'css:math-style', 'css:display'],
    kw: '수식 가운데 정렬 수식 한 줄 인라인 블록 수식 크게 줄 바꿈 displaystyle 수식 위치',
    since: 2023,
  },
] satisfies HtmlEntry[]

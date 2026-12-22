// HTML 배우기: 처음 배우는 사람을 위한 열다섯 단계. 단계를 따라가며 ‘나의 여행 기록’ 페이지를 조금씩 완성해요.
import type { Lesson } from '../../types'

export default [
  {
    id: 'html-01', title: '첫 태그',
    goal: '제목과 문단을 태그로 쓸 수 있어요.',
    body: [
      'HTML 은 글에 **태그**를 붙여서 그 글이 무엇인지 알려 줘요. 지금은 태그가 없어서 두 줄이 한 줄로 이어져 보여요.',
      '`<h1>` 은 제목, `<p>` 는 문단이라는 뜻이에요. 여는 태그와 닫는 태그 사이에 글을 넣어요. 닫는 태그는 `</p>` 처럼 이름 앞에 빗금(/)이 붙어요.',
      '여는 태그부터 닫는 태그까지를 통틀어 **요소**라고 해요. 제목과 문단은 줄 하나를 다 차지해서 위아래로 쌓여요.',
    ],
    start: { html: `나의 여행 기록
가 본 도시와 그날의 날씨를 적어요.` },
    edit: ['html'],
    steps: [
      { text: '첫 줄을 h1 태그로 감싸 제목으로 만들어요.', check: "text('h1') !== ''", hint: '<h1>나의 여행 기록</h1> 처럼 글 앞에 여는 태그, 뒤에 닫는 태그를 붙여요.' },
      { text: '둘째 줄을 p 태그로 감싸 문단으로 만들어요.', check: "text('p') !== ''", hint: '<p> 와 </p> 사이에 글을 넣어요.' },
      { text: '그 아래에 문단을 하나 더 써요.', check: "$$('p').filter((p) => p.textContent.trim()).length >= 2", hint: '<p>첫 여행지는 제주예요.</p> 처럼 한 줄 더 적어요.' },
    ],
    answer: { html: `<h1>나의 여행 기록</h1>
<p>가 본 도시와 그날의 날씨를 적어요.</p>
<p>첫 여행지는 제주예요.</p>` },
    see: ['html:h1', 'html:p', 'html:idea-tag'],
  },
  {
    id: 'html-02', title: '제목의 단계',
    goal: 'h1, h2, h3 로 글의 차례를 세울 수 있어요.',
    body: [
      '제목은 `<h1>` 부터 `<h6>` 까지 여섯 단계예요. 숫자가 작을수록 큰 제목이에요.',
      '책의 차례처럼 써요. `<h1>` 은 페이지의 주제라서 하나만 두는 것이 좋아요. 그 아래 큰 덩어리는 `<h2>`, 그 안의 작은 덩어리는 `<h3>` 로 적어요.',
      '제목은 글자 크기가 아니라 **차례**를 만들어요. 화면 낭독기(글을 소리로 읽어 주는 프로그램)를 쓰는 사람은 제목만 골라 들으며 페이지를 훑어요. 그래서 `<h2>` 다음에 `<h4>` 처럼 단계를 건너뛰지 않아요.',
    ],
    start: { html: `<h1>나의 여행 기록</h1>
<h1>제주 여행</h1>
<p>첫째 날</p>
<p>비가 와서 박물관에 갔어요.</p>
<p>둘째 날</p>
<p>맑아서 바닷가를 걸었어요.</p>` },
    edit: ['html'],
    steps: [
      { text: '‘제주 여행’ 을 h2 로 바꿔서 h1 이 하나만 남게 해요.', check: "$$('h1').length === 1 && text('h2') !== ''", hint: '여는 태그와 닫는 태그를 둘 다 h2 로 바꿔요.' },
      { text: '‘첫째 날’ 과 ‘둘째 날’ 을 h3 로 바꿔요.', check: "$$('h3').filter((h) => h.textContent.trim()).length >= 2", hint: 'p 를 h3 로 바꿔서 <h3>첫째 날</h3> 처럼 적어요.' },
      { text: '맨 아래에 h2 로 ‘강릉 여행’ 을 더하고, 그 아래에 h3 로 ‘첫째 날’ 을 적어요.', check: "$$('h2').length >= 2 && $$('h3').length >= 3", hint: '<h2>강릉 여행</h2> 아래에 <h3>첫째 날</h3> 처럼 적어요.' },
    ],
    answer: { html: `<h1>나의 여행 기록</h1>
<h2>제주 여행</h2>
<h3>첫째 날</h3>
<p>비가 와서 박물관에 갔어요.</p>
<h3>둘째 날</h3>
<p>맑아서 바닷가를 걸었어요.</p>
<h2>강릉 여행</h2>
<h3>첫째 날</h3>
<p>눈이 와서 길이 하얗게 덮였어요.</p>` },
    see: ['html:h1', 'html:hgroup', 'html:section', 'html:idea-semantic'],
  },
  {
    id: 'html-03', title: '글에 뜻 주기',
    goal: 'strong 과 em 으로 문장 속 낱말에 뜻을 더할 수 있어요.',
    body: [
      '문장 안의 일부에만 뜻을 더할 때는 `<strong>` 과 `<em>` 을 써요. 문단 안에 끼워 넣어도 줄이 바뀌지 않아요.',
      '`<strong>` 은 **중요하다**는 뜻이에요. 꼭 알아야 할 안내나 주의에 써요. 보통 굵게 보여요.',
      '`<em>` 은 **힘주어 읽는다**는 뜻이에요. 말할 때 목소리에 힘이 들어가는 낱말에 써요. 보통 기울어져 보여요.',
      '그냥 굵게 보이고 싶을 뿐이라면 CSS 의 `font-weight` 를 써요. 태그는 생김새가 아니라 뜻으로 골라요.',
    ],
    start: { html: `<p>내일은 비가 와요. 우산을 꼭 챙겨요.</p>
<p>제주의 바다는 정말 맑아요.</p>` },
    edit: ['html'],
    steps: [
      { text: '첫 문단에서 꼭 알아야 할 부분을 strong 으로 감싸요.', check: "text('p strong') !== ''", hint: '<strong>우산을 꼭 챙겨요</strong> 처럼 문단 안의 일부만 감싸요.' },
      { text: '둘째 문단에서 힘주어 읽을 낱말을 em 으로 감싸요.', check: "text('p em') !== ''", hint: '<em>정말</em> 처럼 낱말 하나만 감싸도 돼요.' },
    ],
    answer: { html: `<p>내일은 비가 와요. <strong>우산을 꼭 챙겨요</strong>.</p>
<p>제주의 바다는 <em>정말</em> 맑아요.</p>` },
    see: ['html:strong', 'html:em', 'html:b', 'html:mark', 'css:font-weight'],
  },
  {
    id: 'html-04', title: '링크',
    goal: 'a 와 href 로 다른 페이지로 가는 링크를 만들 수 있어요.',
    body: [
      '`<a>` 는 누르면 다른 곳으로 가는 링크예요. 어디로 갈지는 `href` 에 적어요. href 가 없으면 눌러도 아무 데도 가지 않아요.',
      '`href` 처럼 여는 태그 안에 `이름="값"` 꼴로 붙이는 덧붙임 정보를 **속성**이라고 해요. `<a href="jeju.html">` 은 같은 폴더의 jeju.html 로 가라는 뜻이에요.',
      '링크 글은 어디로 가는지 알 수 있게 써요. ‘여기’ 보다 ‘제주 여행 보기’ 가 좋아요.',
      '실행 화면에서 링크를 누르면 다른 페이지로 가지 않아요. 어디로 가려 했는지 알림으로 보여 줘요.',
    ],
    start: { html: `<h1>나의 여행 기록</h1>
<p>제주 여행 보기</p>
<p>강릉 여행 보기</p>` },
    edit: ['html'],
    steps: [
      { text: '‘제주 여행 보기’ 를 jeju.html 로 가는 링크로 만들어요.', check: "$$('a[href]').some((a) => a.getAttribute('href').trim() && a.textContent.trim())", hint: '<a href="jeju.html">제주 여행 보기</a> 처럼 글을 a 로 감싸고 href 를 적어요.' },
      { text: '‘강릉 여행 보기’ 도 gangneung.html 로 가는 링크로 만들어요.', check: "$$('a[href]').filter((a) => a.getAttribute('href').trim() && a.textContent.trim()).length >= 2", hint: '같은 꼴로 한 번 더 써요. href 만 gangneung.html 로 바꿔요.' },
    ],
    answer: { html: `<h1>나의 여행 기록</h1>
<p><a href="jeju.html">제주 여행 보기</a></p>
<p><a href="gangneung.html">강릉 여행 보기</a></p>` },
    see: ['html:a', 'html:attr-href', 'html:attr-target', 'html:idea-attr'],
  },
  {
    id: 'html-05', title: '그림',
    goal: 'img 로 그림을 넣고 alt 로 그림을 말로 풀어 쓸 수 있어요.',
    body: [
      '`<img>` 는 그림을 보여 줘요. 안에 넣을 글이 없어서 **닫는 태그가 없어요**.',
      '`src` 에 그림 파일의 주소를 적어요. 여기에는 연습 그림 `mountain.svg`, `weather.svg`, `night.svg` 가 있어요. 긴 주소 없이 파일 이름만 적으면 돼요.',
      '`alt` 에는 그림을 말로 풀어 쓴 글을 적어요. 그림을 불러오지 못하면 그 자리에 보이고, 화면 낭독기는 이 글을 읽어 줘요.',
      '꾸밈으로만 넣은 그림이면 `alt=""` 로 비워 둬요. 그러면 화면 낭독기가 건너뛰어요.',
    ],
    start: { html: `<h1>나의 여행 기록</h1>
<p>제주에서 본 아침 하늘이에요.</p>
<img src="">` },
    edit: ['html'],
    steps: [
      { text: 'src 에 mountain.svg 를 적어 그림이 보이게 해요.', check: "$$('img').some((img) => img.complete && img.naturalWidth > 0)", hint: 'src="mountain.svg" 처럼 따옴표 안에 파일 이름을 적어요.' },
      { text: 'alt 에 그림을 말로 풀어 쓴 글을 적어요.', check: "$$('img').some((img) => (img.getAttribute('alt') || '').trim() !== '')", hint: '<img src="mountain.svg" alt="해가 뜬 산"> 처럼 src 뒤에 한 칸 띄우고 적어요.' },
      { text: 'weather.svg 그림을 하나 더 넣고 alt 도 적어요.', check: "$$('img').filter((img) => img.naturalWidth > 0 && (img.getAttribute('alt') || '').trim()).length >= 2", hint: 'img 를 한 줄 더 쓰고 src 와 alt 만 바꿔요.' },
    ],
    answer: { html: `<h1>나의 여행 기록</h1>
<p>제주에서 본 아침 하늘이에요.</p>
<img src="mountain.svg" alt="해가 뜬 산">
<img src="weather.svg" alt="구름 사이로 나온 해">` },
    see: ['html:img', 'html:attr-src', 'html:attr-alt', 'html:attr-width-height', 'html:figure'],
  },
  {
    id: 'html-06', title: '목록',
    goal: '차례가 없는 목록과 차례가 있는 목록을 만들 수 있어요.',
    body: [
      '여러 가지를 늘어놓을 때는 목록을 써요. 목록의 한 줄 한 줄은 `<li>` 로 감싸요.',
      '차례가 상관없으면 `<ul>` 로 묶어요. 줄마다 앞에 점이 찍혀요.',
      '차례가 중요하면 `<ol>` 로 묶어요. 앞에 1, 2, 3 번호가 저절로 붙어서 줄을 끼워 넣어도 번호를 고칠 필요가 없어요.',
      '`<ul>` 과 `<ol>` 바로 안에는 `<li>` 만 넣어요.',
    ],
    start: { html: `<h2>챙길 것</h2>
<ul>
  <li>우산</li>
</ul>
<h2>떠나는 날 할 일</h2>
<p>짐 싸기</p>
<p>기차 타기</p>
<p>숙소에 짐 풀기</p>` },
    edit: ['html'],
    steps: [
      { text: 'ul 안에 li 로 챙길 것을 둘 더 적어요.', check: "$$('ul > li').filter((li) => li.textContent.trim()).length >= 3", hint: '<li>충전기</li> 처럼 한 줄에 하나씩 적어요.' },
      { text: '떠나는 날 할 일 세 줄을 ol 과 li 로 바꿔요.', check: "$$('ol > li').filter((li) => li.textContent.trim()).length >= 3", hint: '세 줄을 <ol> 과 </ol> 로 감싸고, 줄마다 p 를 li 로 바꿔요.' },
    ],
    answer: { html: `<h2>챙길 것</h2>
<ul>
  <li>우산</li>
  <li>충전기</li>
  <li>물병</li>
</ul>
<h2>떠나는 날 할 일</h2>
<ol>
  <li>짐 싸기</li>
  <li>기차 타기</li>
  <li>숙소에 짐 풀기</li>
</ol>` },
    see: ['html:ul', 'html:ol', 'html:li', 'html:dl', 'css:list-style'],
  },
  {
    id: 'html-07', title: '표',
    goal: 'table 로 줄과 칸이 있는 표를 만들 수 있어요.',
    body: [
      '표는 `<table>` 로 감싸요. 가로줄 하나는 `<tr>`, 그 줄 안의 칸 하나는 `<td>` 예요.',
      '머리 칸은 `<td>` 대신 `<th>` 로 적어요. 굵게, 가운데 맞춰 보이고, 화면 낭독기는 칸을 읽을 때 머리 칸을 함께 알려 줘요.',
      '칸은 줄마다 왼쪽부터 차례로 놓여요. 그래서 세로줄을 하나 늘리려면 모든 `<tr>` 에 칸을 하나씩 더해요.',
      '칸의 테두리는 보기 쉽게 곁들인 CSS 가 그려요. 표는 자료를 보여 줄 때만 쓰고, 화면 배치에는 쓰지 않아요.',
    ],
    start: {
      html: `<table>
  <tr>
    <td>도시</td>
    <td>날씨</td>
  </tr>
  <tr>
    <td>서울</td>
    <td>맑음</td>
  </tr>
</table>`,
      css: `table {
  border-collapse: collapse;
}

th,
td {
  padding: 4px 12px;
  border: 1px solid #c9cdd6;
}`,
    },
    edit: ['html'],
    steps: [
      { text: '첫 줄의 두 칸을 th 로 바꿔 머리 칸으로 만들어요.', check: "$$('th').length >= 2", hint: 'td 를 th 로 바꿔서 <th>도시</th> 처럼 적어요.' },
      { text: '부산 흐림 줄을 하나 더 넣어요.', check: "$$('tr').length >= 3", hint: '<tr> 안에 <td> 두 개를 넣은 줄을 맨 아래에 더해요.' },
      { text: '‘기온’ 세로줄을 더해서 줄마다 칸이 셋이 되게 해요.', check: "$$('tr').length > 0 && $$('tr').every((tr) => tr.cells.length >= 3)", hint: '머리 줄에는 <th>기온</th>, 다른 줄에는 <td>3도</td> 처럼 칸을 하나씩 더해요.' },
    ],
    answer: {
      html: `<table>
  <tr>
    <th>도시</th>
    <th>날씨</th>
    <th>기온</th>
  </tr>
  <tr>
    <td>서울</td>
    <td>맑음</td>
    <td>3도</td>
  </tr>
  <tr>
    <td>부산</td>
    <td>흐림</td>
    <td>9도</td>
  </tr>
</table>`,
      css: `table {
  border-collapse: collapse;
}

th,
td {
  padding: 4px 12px;
  border: 1px solid #c9cdd6;
}`,
    },
    see: ['html:table', 'html:tr', 'html:th', 'html:td', 'html:caption', 'html:attr-colspan'],
  },
  {
    id: 'html-08', title: '폼',
    goal: '값을 적고 보내는 폼을 만들 수 있어요.',
    body: [
      '`<form>` 은 사용자가 적은 값을 모아 보내는 틀이에요. 안에 입력 칸 `<input>` 과 보내기 단추 `<button>` 을 넣어요.',
      '입력 칸마다 `<label>` 로 이름표를 붙여요. label 로 칸을 감싸면 둘이 이어져서, 이름표를 눌러도 칸에 커서가 들어가요.',
      '값은 `name` 이 있는 칸만 보내져요. 보낼 때는 `name=값` 꼴로 묶여서 가요.',
      '실행 화면에서 단추를 누르면 실제로 보내지는 않아요. 대신 무엇이 보내지는지 알림으로 보여 줘요.',
    ],
    start: { html: `<form>
  <p>
    <label>도시 <input name="city"></label>
  </p>
  <p>
    기온 <input type="number">
  </p>
</form>` },
    edit: ['html'],
    steps: [
      { text: '‘기온’ 글과 칸을 label 로 감싸 이어요.', check: "$$('input').length >= 2 && $$('input').every((input) => input.labels && input.labels.length > 0)", hint: '<label>기온 <input type="number"></label> 처럼 글과 칸을 함께 감싸요.' },
      { text: '기온 칸에 name 을 붙여요.', check: "$$('input').length >= 2 && $$('input').every((input) => input.name.trim() !== '')", hint: 'name="temp" 처럼 영어로 짧게 지어요.' },
      { text: '폼 맨 아래에 보내기 단추를 넣어요.', check: "$$('form button').some((button) => button.type === 'submit' && button.textContent.trim() !== '')", hint: '</form> 바로 위에 <button type="submit">기록하기</button> 처럼 적어요.' },
    ],
    answer: { html: `<form>
  <p>
    <label>도시 <input name="city"></label>
  </p>
  <p>
    <label>기온 <input type="number" name="temp"></label>
  </p>
  <button type="submit">기록하기</button>
</form>` },
    see: ['html:form', 'html:label', 'html:input', 'html:button', 'html:attr-name', 'html:attr-for'],
  },
  {
    id: 'html-09', title: '페이지 나누기',
    goal: '페이지를 머리, 길잡이, 본문, 꼬리로 나눌 수 있어요.',
    body: [
      '페이지는 보통 네 부분으로 나눠요. 맨 위의 머리는 `<header>`, 주요 링크를 모은 길잡이는 `<nav>` 예요. 이 페이지만의 본문은 `<main>`, 맨 아래 꼬리는 `<footer>` 예요.',
      '`<div>` 로 나눠도 생김새는 같아요. 하지만 div 에는 뜻이 없고, 이 태그들은 어디가 무엇인지 알려 줘요. 화면 낭독기를 쓰는 사람은 이것을 보고 본문으로 바로 건너뛸 수 있어요.',
      '`<main>` 은 한 페이지에 하나만 둬요. 점선은 나눈 부분이 잘 보이게 곁들인 CSS 가 그려요.',
    ],
    start: {
      html: `<div>
  <h1>나의 여행 기록</h1>
</div>
<div>
  <a href="jeju.html">제주</a>
  <a href="gangneung.html">강릉</a>
</div>
<div>
  <h2>오늘의 날씨</h2>
  <p>제주는 비가 오고 12도예요.</p>
</div>
<div>
  <p>가람이 적은 여행 기록이에요.</p>
</div>`,
      css: `header,
nav,
main,
footer {
  margin: 6px 0;
  padding: 4px 12px;
  border: 1px dashed #9aa3b5;
}`,
    },
    edit: ['html'],
    steps: [
      { text: '제목이 든 div 를 header 로 바꿔요.', check: "text('header') !== ''", hint: '<div> 와 </div> 를 <header> 와 </header> 로 바꿔요.' },
      { text: '링크 두 개가 든 div 를 nav 로 바꿔요.', check: "$('nav a[href]') !== null", hint: '여는 태그와 닫는 태그를 둘 다 nav 로 바꿔요.' },
      { text: '오늘의 날씨가 든 div 를 main 으로 바꿔요.', check: "$$('main').length === 1 && text('main') !== ''", hint: 'main 은 하나만 둬요.' },
      { text: '맨 아래 div 를 footer 로 바꿔요.', check: "text('footer') !== ''", hint: '누가 썼는지처럼 페이지 끝에 늘 붙는 정보가 footer 에 들어가요.' },
    ],
    answer: {
      html: `<header>
  <h1>나의 여행 기록</h1>
</header>
<nav>
  <a href="jeju.html">제주</a>
  <a href="gangneung.html">강릉</a>
</nav>
<main>
  <h2>오늘의 날씨</h2>
  <p>제주는 비가 오고 12도예요.</p>
</main>
<footer>
  <p>가람이 적은 여행 기록이에요.</p>
</footer>`,
      css: `header,
nav,
main,
footer {
  margin: 6px 0;
  padding: 4px 12px;
  border: 1px dashed #9aa3b5;
}`,
    },
    see: ['html:header', 'html:nav', 'html:main', 'html:footer', 'html:div', 'html:idea-semantic'],
  },
  {
    id: 'html-10', title: '문서 뼈대',
    goal: '모든 페이지가 쓰는 문서의 뼈대를 쓸 수 있어요.',
    body: [
      '지금까지는 실행 화면이 뼈대를 대신 둘러 줬어요. 진짜 페이지 파일은 모두 이 뼈대로 시작해요.',
      '맨 위의 `<!doctype html>` 은 지금의 표준대로 그리라는 표시예요. 빠뜨리면 브라우저가 옛 방식으로 그려서 모양이 어긋날 수 있어요. 그 아래 `<html>` 이 모두를 감싸고, `lang="ko"` 로 한국어 페이지라고 알려요.',
      '`<head>` 에는 화면에 안 보이는 정보를 둬요. `<meta charset="utf-8">` 은 한글이 깨지지 않게 해요. `<title>` 은 브라우저 탭에 보이는 이름이에요.',
      '화면에 보일 것은 모두 `<body>` 안에 넣어요. 실행 화면에는 탭이 없어서 title 은 보이지 않아요.',
    ],
    start: { html: `<html>
<head>
  <meta charset="utf-8">
</head>
<h1>나의 여행 기록</h1>
<p>가 본 도시와 그날의 날씨를 적어요.</p>
</html>` },
    edit: ['html'],
    steps: [
      { text: '맨 첫 줄에 <!doctype html> 을 적어요.', check: String.raw`/^\s*<!doctype\s+html\s*>/i.test(src.html)`, hint: 'html 태그보다 위, 맨 첫 줄에 적어요.' },
      { text: 'html 여는 태그에 lang="ko" 를 붙여요.', check: String.raw`/<html[^>]*\slang\s*=\s*["']?ko\b/i.test(src.html)`, hint: '<html lang="ko"> 처럼 여는 태그 안에 적어요.' },
      { text: 'head 안에 title 을 넣고 페이지 이름을 적어요.', check: String.raw`/<title[^>]*>\s*[^<\s]/i.test(src.html) && src.html.search(/<title/i) < src.html.search(/<\/head>/i)`, hint: '<meta charset="utf-8"> 아래에 <title>나의 여행 기록</title> 처럼 적어요.' },
      { text: '제목과 문단을 body 로 감싸요.', check: String.raw`/<body[^>]*>[\s\S]*<h1[\s\S]*<\/body>/i.test(src.html)`, hint: '</head> 아래에 <body> 를, </html> 바로 위에 </body> 를 적어요.' },
    ],
    answer: { html: `<!doctype html>
<html lang="ko">
<head>
  <meta charset="utf-8">
  <title>나의 여행 기록</title>
</head>
<body>
  <h1>나의 여행 기록</h1>
  <p>가 본 도시와 그날의 날씨를 적어요.</p>
</body>
</html>` },
    see: ['html:doctype', 'html:html', 'html:head', 'html:title', 'html:meta', 'html:body'],
  },
  {
    id: 'html-11', title: '입력 칸의 종류',
    goal: 'type 으로 칸의 종류를 정하고 required 로 꼭 적게 할 수 있어요.',
    body: [
      '`<input>` 은 `type` 에 따라 다른 칸이 돼요. 안 적으면 한 줄 글자 칸이에요. `type="date"` 는 달력에서 날짜를 고르는 칸이에요.',
      '종류를 맞게 적으면 브라우저가 일을 덜어 줘요. `type="email"` 인 칸은 보내기 전에 이메일 꼴인지 검사해요. 휴대폰에서는 종류에 맞는 자판이 떠요.',
      '`required` 는 **꼭 적어야 하는 칸**이라는 표시예요. 값 없이 이름만 적는 속성이라서, 적혀 있기만 하면 켜져요.',
      '실행 화면에서 도시 칸을 비운 채 단추를 누르면 브라우저가 그 칸을 가리키며 알려 줘요. 폼은 보내지지 않아요.',
    ],
    start: { html: `<form>
  <p>
    <label>도시 <input name="city"></label>
  </p>
  <p>
    <label>떠나는 날 <input name="day"></label>
  </p>
  <p>
    <label>이메일 <input name="mail"></label>
  </p>
  <button type="submit">기록하기</button>
</form>` },
    edit: ['html'],
    steps: [
      { text: '떠나는 날 칸에 type="date" 를 적어 날짜 칸으로 바꿔요.', check: "$$('input').some((input) => input.type === 'date')", hint: '<input type="date" name="day"> 처럼 여는 태그 안에 적어요.' },
      { text: '이메일 칸에 type="email" 을 적어요.', check: "$$('input').some((input) => input.type === 'email')", hint: '<input type="email" name="mail"> 처럼 적어요.' },
      { text: '도시 칸에 required 를 붙여 꼭 적게 해요.', check: "$$('input').some((input) => input.type === 'text' && input.required)", hint: '<input name="city" required> 처럼 값 없이 이름만 적어요.' },
    ],
    answer: { html: `<form>
  <p>
    <label>도시 <input name="city" required></label>
  </p>
  <p>
    <label>떠나는 날 <input type="date" name="day"></label>
  </p>
  <p>
    <label>이메일 <input type="email" name="mail"></label>
  </p>
  <button type="submit">기록하기</button>
</form>` },
    see: ['html:attr-type', 'html:input-date', 'html:input-email', 'html:attr-required', 'html:idea-boolean-attr', 'html:idea-form-validation'],
  },
  {
    id: 'html-12', title: '고르는 칸',
    goal: 'radio, checkbox, select 로 고르는 칸을 만들 수 있어요.',
    body: [
      '여럿 가운데 **하나만** 고를 때는 `type="radio"` 를 써요. `name` 이 같은 것끼리 한 묶음이 돼요. 하나를 고르면 같은 묶음의 다른 것은 풀려요.',
      '`type="checkbox"` 는 눌러서 켜고 끄는 네모 칸이에요. 여러 개를 함께 고를 수 있어요.',
      '두 칸 모두 보내지는 값은 `value` 에 적어요. 화면에 보이는 글자는 `<label>` 에, 보내지는 값은 `value` 에 적는 거예요.',
      '고를 것이 많으면 `<select>` 를 써요. 고를 것 하나하나를 `<option>` 으로 적으면, 눌렀을 때 목록이 펼쳐져요.',
    ],
    start: { html: `<form>
  <p>
    <label><input type="radio" name="sky" value="sunny"> 맑음</label>
    <label><input type="radio" name="weather" value="rain"> 비</label>
  </p>
  <p>
    <label><input type="checkbox" name="pack" value="umbrella"> 우산</label>
  </p>
  <p>
    <label>
      도시
      <select name="city">
        <option>서울</option>
      </select>
    </label>
  </p>
</form>` },
    edit: ['html'],
    steps: [
      { text: '두 radio 의 name 을 같게 고쳐서 하나만 골라지게 해요.', check: "$$('input[type=\"radio\"]').length >= 2 && $$('input[type=\"radio\"]').every((radio) => radio.name !== '' && radio.name === $('input[type=\"radio\"]').name)", hint: '둘째 radio 의 name 도 sky 로 바꿔요.' },
      { text: '챙길 것에 checkbox 를 하나 더 넣어요.', check: "$$('input[type=\"checkbox\"]').length >= 2", hint: '우산 줄을 그대로 한 줄 더 쓰고 value 와 글자만 바꿔요.' },
      { text: 'select 에 option 을 둘 더 넣어요.', check: "$$('select option').filter((option) => option.textContent.trim()).length >= 3", hint: '<option>부산</option> 처럼 한 줄에 하나씩 적어요.' },
    ],
    answer: { html: `<form>
  <p>
    <label><input type="radio" name="sky" value="sunny"> 맑음</label>
    <label><input type="radio" name="sky" value="rain"> 비</label>
  </p>
  <p>
    <label><input type="checkbox" name="pack" value="umbrella"> 우산</label>
    <label><input type="checkbox" name="pack" value="charger"> 충전기</label>
  </p>
  <p>
    <label>
      도시
      <select name="city">
        <option>서울</option>
        <option>부산</option>
        <option>제주</option>
      </select>
    </label>
  </p>
</form>` },
    see: ['html:input-radio', 'html:input-checkbox', 'html:select', 'html:option', 'html:attr-value', 'html:fieldset'],
  },
  {
    id: 'html-13', title: '접고 펴는 글',
    goal: 'details 와 summary 로 눌러서 펴고 접는 글을 만들 수 있어요.',
    body: [
      '`<details>` 는 눌러서 펴고 접는 상자예요. JS 없이 태그만으로 돼요. 긴 안내나 자주 묻는 것을 접어 둘 때 써요.',
      '`<summary>` 는 접혀 있을 때도 늘 보이는 제목이에요. details 안의 맨 처음에 하나만 적어요. 나머지 내용은 summary 를 눌러야 보여요.',
      '처음부터 펼쳐 두려면 details 에 `open` 을 적어요. 값 없이 이름만 적는 속성이에요.',
      'summary 를 빼먹으면 브라우저가 정한 글이 제목 자리에 대신 들어가요. 무엇이 들었는지 알 수 있게 직접 적어요.',
    ],
    start: { html: `<h2>제주 여행 준비</h2>
<div>
  <p>챙길 것</p>
  <p>우산과 충전기를 챙겨요.</p>
</div>
<div>
  <p>가는 길</p>
  <p>서울에서 비행기로 한 시간쯤 걸려요.</p>
</div>` },
    edit: ['html'],
    steps: [
      { text: '첫 div 를 details 로, 그 안의 ‘챙길 것’ 문단을 summary 로 바꿔요.', check: "text('details > summary') !== ''", hint: '<div> 와 </div> 를 details 로, <p>챙길 것</p> 을 <summary>챙길 것</summary> 으로 바꿔요.' },
      { text: '둘째 div 도 같은 꼴로 바꿔요.', check: "$$('details > summary').filter((summary) => summary.textContent.trim()).length >= 2", hint: '‘가는 길’ 이 summary 가 돼요.' },
      { text: '첫 details 에 open 을 적어 처음부터 펼쳐 둬요.', check: "$('details') !== null && $('details').open", hint: '<details open> 처럼 여는 태그 안에 적어요.' },
    ],
    answer: { html: `<h2>제주 여행 준비</h2>
<details open>
  <summary>챙길 것</summary>
  <p>우산과 충전기를 챙겨요.</p>
</details>
<details>
  <summary>가는 길</summary>
  <p>서울에서 비행기로 한 시간쯤 걸려요.</p>
</details>` },
    see: ['html:details', 'html:summary', 'html:attr-open', 'html:attr-details-name', 'html:dialog'],
  },
  {
    id: 'html-14', title: '그림에 설명 붙이기',
    goal: 'figure 와 figcaption 으로 그림과 설명 글을 한 덩어리로 묶을 수 있어요.',
    body: [
      '그림 아래에 설명 글을 붙일 때는 `<figure>` 로 그림과 글을 한 덩어리로 묶어요. 설명은 그 안에 `<figcaption>` 으로 적어요.',
      '`<p>` 로 적어도 생김새는 비슷해요. 하지만 figure 로 묶어야 이 글이 이 그림의 설명이라는 것이 전해져요.',
      '`figcaption` 은 모두에게 보이는 설명이에요. `alt` 는 그림을 볼 수 없을 때 그림을 대신하는 글이에요. 쓰임이 달라서 figcaption 이 있어도 alt 는 따로 적어요.',
      '`width` 와 `height` 에는 그림의 가로와 세로 크기를 단위 없이 숫자로 적어요. 브라우저가 자리를 미리 잡아 둬서, 그림이 뜰 때 아래 글이 밀리지 않아요.',
    ],
    start: { html: `<h2>제주 여행 첫째 날</h2>
<img src="mountain.svg" alt="해가 뜬 산">
<p>숙소 창밖으로 본 아침 산이에요.</p>` },
    edit: ['html'],
    steps: [
      { text: '그림을 figure 로 감싸요.', check: "$('figure img') !== null", hint: 'img 위에 <figure> 를, 아래에 </figure> 를 적어요.' },
      { text: '설명 문단을 figure 안으로 옮기고 figcaption 으로 바꿔요.', check: "text('figure > figcaption') !== ''", hint: '<figcaption>숙소 창밖으로 본 아침 산이에요.</figcaption> 을 img 아래, </figure> 위에 둬요.' },
      { text: 'img 에 width="160" 과 height="100" 을 적어요.', check: "$$('img').some((img) => Number(img.getAttribute('width')) > 0 && Number(img.getAttribute('height')) > 0)", hint: 'alt 뒤에 한 칸 띄우고 width="160" height="100" 을 적어요. px 는 붙이지 않아요.' },
    ],
    answer: { html: `<h2>제주 여행 첫째 날</h2>
<figure>
  <img src="mountain.svg" alt="해가 뜬 산" width="160" height="100">
  <figcaption>숙소 창밖으로 본 아침 산이에요.</figcaption>
</figure>` },
    see: ['html:figure', 'html:figcaption', 'html:attr-alt', 'html:attr-width-height', 'html:idea-alt-text'],
  },
  {
    id: 'html-15', title: '영상과 소리',
    goal: 'video 와 audio 로 영상과 소리를 넣을 수 있어요.',
    body: [
      '`<video>` 는 영상을, `<audio>` 는 소리를 틀어요. `<img>` 처럼 `src` 에 파일 주소를 적어요. img 와 달리 닫는 태그가 있어요.',
      '`controls` 를 적어야 재생 단추와 소리 조절 막대가 보여요. 안 적으면 영상은 멈춘 채로만 보이고, 소리는 화면에 아무것도 보이지 않아요.',
      '`poster` 에는 영상을 틀기 전에 보여 줄 그림의 주소를 적어요. 재생을 시작하면 그림은 사라져요.',
      '여기에는 연습 파일 `jeju.mp4` 와 `beep.wav` 가 있어요. 영상에는 소리가 없고, beep.wav 는 짧은 알림 소리예요.',
    ],
    start: { html: `<h2>제주의 아침</h2>
<video src="jeju.mp4" width="240"></video>
<h2>도착을 알리는 소리</h2>` },
    edit: ['html'],
    steps: [
      { text: 'video 에 controls 를 적어 재생 단추가 보이게 해요.', check: "$$('video').some((video) => video.controls)", hint: '<video src="jeju.mp4" width="240" controls> 처럼 값 없이 이름만 적어요.' },
      { text: 'video 에 poster="mountain.svg" 를 적어 틀기 전에 보일 그림을 정해요.', check: "$$('video').some((video) => (video.getAttribute('poster') || '').trim() !== '')", hint: 'controls 뒤에 한 칸 띄우고 poster="mountain.svg" 를 적어요.' },
      { text: '맨 아래에 audio 를 넣고 src 에 beep.wav 를, 그리고 controls 를 적어요.', check: "$$('audio').some((audio) => audio.controls && (audio.getAttribute('src') || audio.querySelector('source[src]')))", hint: '<audio src="beep.wav" controls></audio> 처럼 닫는 태그까지 적어요.' },
    ],
    answer: { html: `<h2>제주의 아침</h2>
<video src="jeju.mp4" width="240" controls poster="mountain.svg"></video>
<h2>도착을 알리는 소리</h2>
<audio src="beep.wav" controls></audio>` },
    see: ['html:video', 'html:audio', 'html:attr-controls', 'html:attr-poster', 'html:source', 'html:idea-media-formats'],
  },
] satisfies Lesson[]

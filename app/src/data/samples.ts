// 사전 밖에서 보여 주는 본보기 코드: 작업대의 시작 틀.
// 여기도 배우는 사람이 보고 따라 쓰는 코드라서 사전 예시와 같은 읽기 시험을 받아요 (data.test.ts 의 readable)
import type { Src } from '../types'

/** 작업대의 시작 틀 */
export const TEMPLATES: { name: string; line: string; src: Src }[] = [
  { name: '빈 페이지', line: '아무것도 없는 데서 시작해요', src: { html: '', css: '', js: '' } },
  {
    name: '여행 카드', line: 'HTML 과 CSS 로 꾸민 카드 한 장',
    src: {
      html: `<article class="card">
  <img src="weather.svg" alt="해와 구름" width="120" height="90">
  <h1>제주 여행</h1>
  <p>12월 20일부터 사흘 동안 다녀와요.</p>
  <a href="#plan">일정 보기</a>
</article>`,
      css: `body {
  display: grid;
  place-items: center;
  min-height: 100vh;
  margin: 0;
  background: #f5f6f8;
  font-family: system-ui, sans-serif;
}

.card {
  width: 260px;
  padding: 24px;
  border-radius: 16px;
  background: white;
  box-shadow: 0 8px 24px rgb(0 0 0 / 0.08);
  text-align: center;
}

.card h1 {
  margin: 12px 0 4px;
  font-size: 1.4rem;
}

.card a {
  color: #3451c6;
}`,
      js: '',
    },
  },
  {
    name: '누르면 세기', line: '단추를 누를 때마다 숫자가 올라가요',
    src: {
      html: `<p>누른 횟수: <b id="count">0</b></p>
<button type="button" id="plus">하나 더</button>
<button type="button" id="reset">처음으로</button>`,
      css: `body {
  padding: 24px;
  font-family: system-ui, sans-serif;
}

button {
  padding: 8px 16px;
  border: 1px solid #ccccdd;
  border-radius: 999px;
  background: white;
  font: inherit;
  cursor: pointer;
}

#plus {
  border-color: #3451c6;
  background: #3451c6;
  color: white;
}`,
      js: `const count = document.querySelector('#count');
let n = 0;

document.querySelector('#plus').addEventListener('click', () => {
  n = n + 1;
  count.textContent = n;
  console.log('지금', n);
});

document.querySelector('#reset').addEventListener('click', () => {
  n = 0;
  count.textContent = n;
});`,
    },
  },
  {
    name: '여행 준비물', line: '적고, 더하고, 지우는 작은 앱',
    src: {
      html: `<h1>여행 준비물</h1>
<form id="form">
  <label for="item">챙길 것</label>
  <input id="item" required>
  <button>더하기</button>
</form>
<ul id="list"></ul>`,
      css: `body {
  max-width: 420px;
  margin: 24px auto;
  padding: 0 16px;
  font-family: system-ui, sans-serif;
}

form {
  display: flex;
  align-items: center;
  gap: 8px;
}

input {
  flex: 1;
  min-width: 0;
  padding: 8px;
}

ul {
  padding: 0;
}

li {
  display: flex;
  justify-content: space-between;
  padding: 6px 0;
  border-bottom: 1px solid #eeeeee;
}`,
      js: `const form = document.querySelector('#form');
const input = document.querySelector('#item');
const list = document.querySelector('#list');

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const li = document.createElement('li');
  li.textContent = input.value;

  const remove = document.createElement('button');
  remove.type = 'button';
  remove.textContent = '지우기';
  remove.addEventListener('click', () => li.remove());

  li.append(remove);
  list.append(li);
  input.value = '';
});`,
    },
  },
  {
    name: '도시 날씨 받아 오기', line: 'fetch 로 JSON 을 받아 표를 그려요',
    src: {
      html: `<h1>오늘의 날씨</h1>
<table>
  <thead>
    <tr>
      <th>도시</th>
      <th>날씨</th>
      <th>기온</th>
    </tr>
  </thead>
  <tbody id="rows"></tbody>
</table>`,
      css: `body {
  padding: 24px;
  font-family: system-ui, sans-serif;
}

table {
  border-collapse: collapse;
}

th,
td {
  padding: 6px 14px;
  border: 1px solid #ccccdd;
  text-align: left;
}

.cold {
  color: #3451c6;
  font-weight: 600;
}`,
      js: `// cities.json 은 연습용 파일이에요
async function load() {
  const response = await fetch('cities.json');
  const cities = await response.json();
  console.table(cities);

  const rows = document.querySelector('#rows');
  for (const { city, weather, temp } of cities) {
    const row = rows.insertRow();
    if (temp < 0) row.className = 'cold';
    for (const text of [city, weather, \`\${temp}도\`]) {
      row.insertCell().textContent = text;
    }
  }
}

load();`,
    },
  },
]

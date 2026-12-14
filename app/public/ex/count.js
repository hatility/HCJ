// HTML 사전 'defer' 예시의 연습 파일: 나를 부른 script 태그의 data-who 와, 지금까지 생긴 li 의 수를 적어요.
// 두 번 불려도 이름이 겹치지 않게 { } 블록 안에 써요.
{
  const who = document.currentScript.dataset.who;
  const count = document.querySelectorAll('li').length;
  document.body.append(`${who} script 가 찾은 li: ${count}개. `);
}

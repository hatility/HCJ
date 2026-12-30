// 왜 안 되지?: 적은 CSS 가 뜻대로 안 될 때. bad 는 안 되는 CSS, code 는 고친 CSS 예요. html 은 둘이 같이 써요.
import type { CssEntry } from '../../types'

export default [
  {
    id: 'why-margin-auto', name: '가운데로 안 가요', ko: '너비를 안 정함', cat: 'why', lv: 2, kind: 'why',
    easy: 'margin: 0 auto 를 적어도 상자가 그대로면, 너비가 없어서 이미 한 줄을 꽉 채우고 있는 거예요. 너비를 정해야 양옆에 나눠 가질 자리가 생겨요.',
    pro: '블록 요소의 width: auto 는 부모의 너비를 다 써요. 남는 자리가 0 이니 auto 가 나눌 것도 없어요. width 나 max-width, 또는 width: fit-content 를 주면 남는 자리를 양쪽 margin 이 똑같이 나눠요. 인라인 요소와 float 에는 듣지 않아요.',
    tips: ['글자만 가운데로 보내려면 부모에 text-align: center 를 줘요.', '위아래 가운데는 margin: auto 만으로는 안 돼요. 부모를 display: grid 로 두고 place-items: center 를 써요.'],
    html: `<div class="ticket">제주행 09:40</div>`,
    bad: `.ticket {
  margin: 0 auto;
  padding: 16px;
  border-radius: 12px;
  background: #dbe7ff;
}`,
    code: `.ticket {
  width: 120px;
  margin: 0 auto;
  padding: 16px;
  border-radius: 12px;
  background: #dbe7ff;
}`,
    w: 220,
    see: ['margin-auto', 'idea-center', 'width', 'place-items'],
    kw: '가운데정렬 중앙 margin auto 안먹힘 안됨 가운데로 안감 정렬안됨',
  },
] satisfies CssEntry[]

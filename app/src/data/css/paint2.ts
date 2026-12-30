// 만들기 · 바탕 둘째 묶음: 촘촘한 무늬와 풍경, 사진 위에 얹는 느낌, 우편물 꾸밈
import type { CssEntry } from '../../types'

export default [
  {
    id: 'make-honeycomb', name: '벌집무늬', ko: '여섯모꼴로 채운 벽', cat: 'paint', lv: 3, kind: 'make',
    easy: '여섯모꼴이 빈틈없이 이어진 벌집이에요. 꿀이나 숲을 다루는 쪽의 바탕, 여럿이 함께하는 모임을 소개하는 곳에 써요.',
    pro: '한 변이 26px 인 여섯모꼴은 너비가 45px 이에요. 되풀이되는 칸은 너비 45px 에 높이 78px 이고, 벌집이 두 줄 들어가요. 세로 벽은 --bar 로 그린 4px 막대예요. 비스듬한 벽은 240도짜리 부채꼴로 그려요. 벽 색을 아래에 깔고 칸 색을 4.6px 비켜서 덮으면 그 틈이 벽이 돼요. 30도로 기운 선이라 4.6px 이 두께로는 4px 이에요. 부채꼴은 위로 하나, 아래로 하나씩 있어요.',
    tips: ['칸의 크기는 45px 과 78px 처럼 정수로 맞춰요. 소수점이 있으면 칸 사이에 실금이 보여요.', '칸마다 글이나 사진을 넣으려면 무늬로는 안 돼요. 여섯모꼴로 자른 요소를 늘어놓아요.'],
    html: `<div class="honey"></div>`,
    code: `.honey {
  --bar: conic-gradient(at 4px 26px, transparent 75%, #fff3cf 0);
  --up: from 240deg at 50%;
  --down: from 60deg at 50%;
  --cell: #ffc233 240deg, transparent 0;
  --wall: #fff3cf 240deg, transparent 0;
  width: 240px;
  height: 112px;
  background:
    var(--bar) -2px 26px,
    var(--bar) 20.5px -13px,
    conic-gradient(var(--up) 10.7px, var(--cell)),
    conic-gradient(var(--up) 15.3px, var(--wall)),
    conic-gradient(var(--down) 67.3px, var(--cell)),
    conic-gradient(var(--down) 62.7px, var(--wall)),
    #f5a623;
  background-size: 45px 78px;
}`,
    see: ['fn-conic-gradient', 'background-size', 'background-position', 'make-hexagon', 'make-checkerboard', 'make-scales'],
    kw: '벌집 육각형 무늬 꿀 벌집 배경 honeycomb hexagon pattern 육각 타일',
  },
  {
    id: 'make-argyle', name: '아가일무늬', ko: '마름모와 가는 실', cat: 'paint', lv: 2, kind: 'make',
    easy: '마름모를 엇갈려 놓고 가는 실을 두른 무늬예요. 조끼나 양말에서 보던 무늬라 겨울 안내처럼 포근해야 하는 바탕에 어울려요.',
    pro: '칸 하나에 비스듬한 그라디언트를 두 장 겹쳐요. 한 장이 앞의 25% 와 뒤의 25% 만 칠하면 마주 보는 두 귀퉁이에 세모가 생겨요. 두 장이면 네 귀퉁이가 다 차고, 남은 가운데가 마름모예요. 칸이 이어지면 귀퉁이의 세모 넷이 모여 다른 색 마름모가 돼요. 실은 49.4% 와 50.6% 사이만 칠한 거예요. to top right 처럼 귀퉁이로 적어서 칸의 비율을 바꿔도 선이 어긋나지 않아요.',
    tips: ['칸의 세로를 가로보다 조금 길게 해요. 똑같으면 45도로 선 네모가 되어 체크무늬처럼 보여요.', '실이 지나가는 자리에서는 글이 잘 안 읽혀요. 글을 올릴 곳에는 색 하나로 된 판을 깔아요.'],
    html: `<div class="argyle"></div>`,
    code: `.argyle {
  --half: #1f4e5f 25%, transparent 0 75%, #1f4e5f 0;
  --thread: transparent 49.4%, #ffd65a 0 50.6%, transparent 0;
  width: 240px;
  height: 112px;
  background:
    linear-gradient(to top right, var(--thread)),
    linear-gradient(to top left, var(--thread)),
    linear-gradient(to top right, var(--half)),
    linear-gradient(to top left, var(--half)),
    #c8553d;
  background-size: 60px 70px;
}`,
    see: ['fn-linear-gradient', 'fn-gradient-angle', 'background-size', 'make-diamond', 'make-plaid', 'make-checkerboard'],
    kw: '아가일 마름모무늬 다이아몬드 무늬 니트 양말 조끼 argyle 겨울 무늬',
  },
  {
    id: 'make-scales', name: '비늘무늬', ko: '반원을 겹친 물고기 비늘', cat: 'paint', lv: 3, kind: 'make',
    easy: '둥근 비늘이 줄줄이 겹친 무늬예요. 바다나 수족관 안내, 물고기가 나오는 이야기의 바탕에 써요.',
    pro: '반지름 20px 짜리 동그라미를 40px 칸에 하나씩 찍고, 둘째 줄은 반 칸 비켜 놓았어요. 배경 한 장은 제 칸 밖으로 못 나가서 동그라미를 아래 반쪽과 위 반쪽으로 나눠 적어요. 먼저 적은 것이 위에 오니 아래 반쪽 둘을 앞에 둬요. 그러면 비늘의 둥근 끝이 아랫줄을 덮어요. 끝의 밝은 1.5px 띠가 비늘의 가장자리예요.',
    tips: ['위 반쪽을 앞에 적으면 비늘의 끝이 위를 봐요. 물고기의 방향에 맞춰 차례를 골라요.', '--scale 의 색만 붉은 벽돌색으로 바꾸면 기와지붕이 돼요.'],
    html: `<div class="scales"></div>`,
    code: `.scales {
  --scale: #14606f, #42b3bf 17px, #e3f7ef 18px 19.5px, transparent 20px;
  width: 240px;
  height: 112px;
  border-radius: 14px;
  background:
    radial-gradient(circle at 50% 0, var(--scale)) 0 0,
    radial-gradient(circle at 50% 0, var(--scale)) 20px 20px,
    radial-gradient(circle at 50% 100%, var(--scale)) 0 0,
    radial-gradient(circle at 50% 100%, var(--scale)) 20px 20px;
  background-size: 40px 40px;
}`,
    see: ['fn-radial-gradient', 'background-position', 'background-size', 'fn-gradient-stops', 'make-waves', 'make-scallop'],
    kw: '물고기 비늘 인어 기와 부채꼴 무늬 생선 비늘 scales fish 겹친 반원',
  },
  {
    id: 'make-wood', name: '나뭇결', ko: '어긋난 줄 세 겹', cat: 'paint', lv: 3, kind: 'make',
    easy: '가는 줄을 조금씩 다른 각도로 겹쳐 만든 나무판이에요. 산장 안내판이나 식탁 같은 따뜻한 바탕에 써요.',
    pro: '줄무늬를 세 겹 겹쳤어요. 간격이 7px, 13px, 19px 이라 셋이 같은 자리에서 다시 만나려면 1,729px 이 걸려요. 그래서 되풀이되는 티가 나지 않아요. 각도도 0.6도, -0.8도, 0.3도로 달라서 줄이 살짝 모였다 벌어져요. 진한 선은 47px 마다 하나씩 그은 널빤지의 이음매예요. 옹이는 납작한 타원 고리 두 겹이에요. 배경의 크기를 따로 안 적어서 되풀이되지 않고 하나만 나와요.',
    tips: ['간격을 10px, 20px 처럼 서로 나누어떨어지게 하면 같은 무늬가 금방 되풀이돼서 나무로 안 보여요.', '진한 줄은 0.3 보다 옅게 둬요. 진해지면 나뭇결이 아니라 줄무늬가 돼요.'],
    html: `<div class="wood"></div>`,
    code: `.wood {
  --dark: rgb(84 44 14 / 0.26);
  --light: rgb(255 226 180 / 0.25);
  --knot: rgb(84 44 14 / 0.5);
  width: 240px;
  height: 112px;
  background:
    linear-gradient(#5a3417 2px, transparent 0) 0 0 / 100% 47px,
    radial-gradient(
      26px 8px at 70% 24px,
      transparent 30%, var(--knot) 34% 42%, transparent 46% 60%,
      var(--knot) 64% 70%, transparent 74%
    ),
    repeating-linear-gradient(0.6deg, var(--dark) 0 1px, transparent 0 7px),
    repeating-linear-gradient(-0.8deg, var(--dark) 0 2px, transparent 0 13px),
    repeating-linear-gradient(0.3deg, var(--light) 0 3px, transparent 0 19px),
    #b9783f;
}`,
    see: ['fn-repeating-gradient', 'fn-radial-gradient', 'background-size', 'make-stripes', 'make-brick', 'make-paper-grain'],
    kw: '나무 무늬 널빤지 옹이 원목 마루 나무판 배경 wood grain',
  },
  {
    id: 'make-paper-grain', name: '종이 결', ko: '잡음에 비춘 빛', cat: 'paint', lv: 3, kind: 'make',
    easy: '매끈한 바탕에 오톨도톨한 종이 결을 입혀요. 엽서나 일기장처럼 손으로 쓴 글 같은 쪽의 바탕에 써요.',
    pro: '결은 그림 주소 안에 적은 SVG 필터가 그려요. feTurbulence 가 자잘한 잡음을 만들어요. feDiffuseLighting 은 그 잡음을 높낮이로 여기고 옆에서 빛을 비춰요. baseFrequency 가 클수록 결이 곱고, surfaceScale 이 클수록 거칠어요. stitchTiles 를 적으면 이어 깔아도 이음매가 안 보여요. background-blend-mode: multiply 는 이 흑백 그림을 배경색과 섞어요. 그래서 그늘진 곳만 종이 색에 스며요.',
    tips: ['주소 안에서는 # 을 %23 으로 적어요. 그대로 적으면 그 뒤가 잘려서 아무것도 안 나와요.', '줄 끝의 \\ 는 주소를 다음 줄로 잇는 표시예요. 그 뒤에 빈칸이 하나라도 있으면 배경이 통째로 버려져요.', '필터를 HTML 의 svg 에 두고 filter: url(#id) 로 불러도 돼요. 그 svg 를 display: none 으로 감추면 결이 망가져요.'],
    html: `<p class="paper">나의 여행 기록</p>`,
    code: `.paper {
  display: grid;
  place-items: center;
  width: 240px;
  height: 112px;
  margin: 0;
  background: #fbeccb url("data:image/svg+xml,\\
    <svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'>\\
      <filter id='g' x='0' y='0' width='1' height='1'>\\
        <feTurbulence type='fractalNoise' stitchTiles='stitch'\\
          baseFrequency='0.12' numOctaves='4'/>\\
        <feDiffuseLighting lighting-color='white' surfaceScale='1.5'>\\
          <feDistantLight azimuth='45' elevation='60'/>\\
        </feDiffuseLighting>\\
      </filter>\\
      <rect width='200' height='200' filter='url(%23g)'/>\\
    </svg>");
  background-blend-mode: multiply;
  color: #5b3a1e;
  font-size: 22px;
  font-weight: 700;
}`,
    see: ['html:svg-feturbulence', 'html:svg-fediffuselighting', 'html:svg-filter', 'background-blend-mode', 'fn-url', 'make-torn-paper'],
    kw: '종이 질감 텍스처 노이즈 한지 수채화 paper grain texture 도화지',
  },
  {
    id: 'make-stitches', name: '박음질', ko: '안쪽에 두른 점선', cat: 'paint', lv: 2, kind: 'make',
    easy: '안쪽 가장자리를 따라 점선을 둘러 실로 꿰맨 것처럼 보이게 해요. 가죽 이름표나 헝겊 딱지처럼 손으로 만든 느낌을 낼 때 써요.',
    pro: '점선은 outline 이에요. outline-offset 에 음수를 적으면 선이 상자 안쪽으로 들어와요. outline 은 자리를 차지하지 않아서 점선을 넣고 빼도 글이 밀리지 않고, 둥근 모서리도 따라가요. 청바지 천은 60도로 기운 1px 선을 3px 마다 그은 줄무늬예요. 가죽 밑에 낮은 그림자를 깔아 천 위에 덧댄 것처럼 보이게 했어요.',
    tips: ['단추나 링크처럼 초점을 받는 요소에는 쓰지 않아요. 초점 테두리도 outline 이라 둘 중 하나가 사라져요.', '단추에는 ::before 를 안쪽에 깔고 border: 2px dashed 를 줘요. 모양은 같고 outline 은 비어 있어요.'],
    html: `<div class="denim"><p class="patch">나의 여행 기록</p></div>`,
    code: `.denim {
  --thread: rgb(255 255 255 / 0.12);
  display: grid;
  place-items: center;
  width: 240px;
  height: 112px;
  background:
    repeating-linear-gradient(60deg, var(--thread) 0 1px, transparent 0 3px),
    #2f4a7c;
}
.patch {
  margin: 0;
  padding: 22px 28px;
  border-radius: 12px;
  background: #97572a;
  color: #fff;
  font-weight: 700;
  outline: 2px dashed #ffe3a8;
  outline-offset: -9px;
  box-shadow: 0 2px 4px rgb(0 0 0 / 0.4);
}`,
    see: ['outline', 'outline-offset', 'border-style', 'fn-repeating-gradient', 'make-coupon', 'make-diagonal'],
    kw: '바느질 스티치 점선 테두리 청바지 가죽 헝겊 패치 stitch 실밥',
  },
  {
    id: 'make-contour', name: '등고선', ko: '그림자로 겹친 산 지도', cat: 'paint', lv: 3, kind: 'make',
    easy: '산의 높이를 선으로 그린 지도예요. 등산 안내나 산속 숙소를 소개하는 바탕에 써요.',
    pro: '선은 모두 box-shadow 예요. 흐림 없이 퍼짐만 적은 그림자는 상자의 모양 그대로 커져요. 1px 더 큰 갈색 그림자를 바로 다음에 적으면 그 1px 만 드러나 선이 돼요. 먼저 적은 것이 위에 오기 때문이에요. 봉우리 쪽 선은 inset 으로 안쪽에 그려요. 이쪽은 퍼짐이 클수록 안으로 들어와요. 바깥으로 갈수록 아래로 조금씩 밀어서 선 사이가 넓은 쪽은 완만하고 좁은 쪽은 가파른 산이 돼요.',
    tips: ['지명은 땅과 비슷한 색의 text-shadow 를 몇 겹 둘러요. 선 위에 있어도 글자가 또렷해요.', '그림자가 많은 요소를 움직이면 버벅여요. 멈춰 있는 바탕에만 써요.'],
    html: `<div class="map"><b>한라산</b></div>`,
    code: `.map {
  --line: #a0713c;
  --halo: 0 0 4px #ffe9c4;
  position: relative;
  display: grid;
  place-items: center;
  width: 240px;
  height: 112px;
  overflow: hidden;
}

/* 찌그러진 동그라미 하나와 그 안팎의 그림자 */
.map::before {
  content: '';
  position: absolute;
  top: 10px;
  left: 50px;
  width: 136px;
  height: 88px;
  border-radius: 62% 38% 46% 54% / 48% 66% 34% 52%;
  background: #d99a5b;
  box-shadow:
    inset 0 0 0 11px #f4e2b4, inset 0 0 0 12px var(--line),
    inset 3px 2px 0 23px #efcf97, inset 3px 2px 0 24px var(--line),
    inset 8px 3px 0 34px #e6b677, inset 8px 3px 0 35px var(--line),
    0 0 0 1px var(--line), 2px 3px 0 13px #e2e5b1,
    2px 3px 0 14px var(--line), 5px 6px 0 29px #cbdda6,
    5px 6px 0 30px var(--line), 4px 12px 0 49px #b3d29c,
    4px 12px 0 50px var(--line), 0 0 0 200px #9cc693;
  rotate: -9deg;
}
.map b {
  position: relative;
  text-shadow: var(--halo), var(--halo), var(--halo), var(--halo);
}`,
    see: ['box-shadow', 'border-radius', 'text-shadow', 'make-mountain', 'make-map-pin', 'make-grid-paper'],
    kw: '지형도 산 지도 높이 선 등산 지도 contour topographic 한라산 지도 무늬',
  },
  {
    id: 'make-aurora', name: '오로라', ko: '기울여 번지게 한 띠', cat: 'paint', lv: 3, kind: 'make', since: 2023,
    easy: '밤하늘에 드리운 빛의 커튼이에요. 겨울 여행이나 별 보기를 소개하는 머리 그림, 조용한 첫 화면의 바탕에 써요.',
    pro: '초록과 보라를 되풀이한 줄무늬를 blur() 로 번지게 한 거예요. skewY(-9deg) 로 기울이고, 위아래가 옅어지는 가리개를 걸어 빛이 스르르 사라지게 했어요. filter 는 가리개보다 먼저 걸려서 번진 빛까지 같이 옅어져요. 띠는 양옆으로 30px 씩 넘치게 뒀어요. 번지면 가장자리가 흐려지는데, 그 자리가 밖으로 잘려 나가 보이지 않아요. 산은 clip-path 로 자른 ::after 예요.',
    tips: ['천천히 흔들리게 하려면 띠를 translate 로 옮겨요. blur() 값을 바꾸면 매번 다시 그려서 버벅여요.', '글은 어두운 산 쪽에 올려요. 밝은 빛 위에서는 흰 글이 잘 안 읽혀요.'],
    html: `<div class="aurora"></div>`,
    code: `.aurora {
  position: relative;
  width: 240px;
  height: 112px;
  overflow: hidden;
  border-radius: 14px;
  background: linear-gradient(#070b24, #12305a);
}

/* 빛의 커튼 */
.aurora::before {
  content: '';
  position: absolute;
  inset: -20px -30px 30px;
  background: repeating-linear-gradient(
    98deg, #38f2a4 0 8px, #6ef7d0 18px, transparent 30px 40px,
    #8a6bff 52px, transparent 66px
  );
  mask: linear-gradient(transparent, #000 60% 75%, transparent);
  filter: blur(7px);
  transform: skewY(-9deg);
}

/* 앞산 */
.aurora::after {
  content: '';
  position: absolute;
  inset: auto 0 0;
  height: 40px;
  background: #050816;
  clip-path: polygon(
    0 60%, 14% 30%, 26% 62%, 44% 8%, 60% 58%, 76% 26%, 100% 70%,
    100% 100%, 0 100%
  );
}`,
    see: ['fn-repeating-gradient', 'fn-blur', 'mask-gradient', 'fn-skew', 'make-night-sky', 'make-mesh'],
    kw: '극광 밤하늘 빛 커튼 초록빛 aurora 오로라 배경 겨울 하늘 그라데이션',
  },
  {
    id: 'make-ocean', name: '바닷속', ko: '위에서 든 빛줄기', cat: 'paint', lv: 3, kind: 'make', since: 2023,
    easy: '위에서 햇빛이 비쳐 드는 바닷속이에요. 물놀이나 수족관 안내의 머리 그림으로 써요.',
    pro: '물은 위가 밝고 아래로 갈수록 어두운 그라디언트예요. 빛줄기는 repeating-conic-gradient() 로 그려요. 가운데를 상자의 위쪽 바깥(at 40% -30%)에 둬서, 한 점에서 퍼진 줄기의 아랫부분만 보여요. 12도마다 줄기가 하나씩 와요. 줄기의 양쪽을 투명으로 섞어야 부챗살이 아니라 빛으로 보여요. 가리개로 아래를 지워 깊은 곳에는 빛이 닿지 않게 했어요. 방울은 가운데가 빈 가는 고리예요.',
    tips: ['빛이 흔들리게 하려면 ::before 를 조금씩 돌려요. transform-origin 도 빛이 나오는 점과 같은 40% -30% 로 맞춰요.', '공기 방울은 위로 갈수록 커져요. 큰 방울을 위에 두면 더 그럴듯해요.'],
    html: `<div class="ocean"></div>`,
    code: `.ocean {
  --edge: rgb(255 255 255 / 0.75);
  position: relative;
  width: 240px;
  height: 112px;
  overflow: hidden;
  border-radius: 14px;
  background:
    radial-gradient(
      circle at 72% 34%, transparent 7px, var(--edge) 8px, transparent 9px
    ),
    radial-gradient(
      circle at 77% 56%, transparent 4px, var(--edge) 5px, transparent 6px
    ),
    radial-gradient(
      circle at 71% 72%, transparent 2px, var(--edge) 3px, transparent 4px
    ),
    linear-gradient(#57d3e8, #1b7fc0 30%, #0c3f86 60%, #051433);
}

/* 물 밖의 한 점에서 퍼지는 빛 */
.ocean::before {
  content: '';
  position: absolute;
  inset: 0;
  background: repeating-conic-gradient(
    from 150deg at 40% -30%,
    transparent, rgb(255 255 255 / 0.5) 3deg, transparent 7deg 12deg
  );
  mask: linear-gradient(#000, transparent 85%);
}`,
    see: ['fn-repeating-conic', 'fn-radial-gradient', 'mask-gradient', 'make-bubbles', 'make-sunburst', 'make-waves'],
    kw: '바다 배경 물속 햇살 빛줄기 심해 수족관 ocean underwater',
  },
  {
    id: 'make-fog', name: '안개 낀 산', ko: '멀수록 옅은 산줄기', cat: 'paint', lv: 3, kind: 'make',
    easy: '앞산은 진하고 먼 산은 옅어서 깊이가 느껴지는 풍경이에요. 새벽 산책이나 산속 숙소를 소개하는 바탕에 써요.',
    pro: '먼 산은 사이에 낀 공기 때문에 하늘색에 가까워 보여요. 그래서 뒤에서 앞으로 올수록 진한 색을 줬어요. 산마다 아래로 가면서 안개 색이 되는 그라디언트를 깔아, 골짜기에 안개가 고인 것처럼 보여요. 능선은 clip-path 로 한 번만 그렸어요. 둘째 산은 scale: -1 1 로 좌우를 뒤집어서 같은 능선인 것이 티 나지 않아요. 맨 앞 산만 안개 없이 칠해 눈앞에 있는 느낌을 줬어요.',
    tips: ['먼 산의 색을 파랑 쪽으로 조금 기울이면 더 멀어 보여요. 진짜 먼 산도 푸르스름해요.', '뒤집은 산 안에는 글을 넣지 않아요. 안에 든 것까지 같이 뒤집혀요.'],
    html: `<div class="fog">
  <i></i>
  <i></i>
  <i></i>
</div>`,
    code: `.fog {
  position: relative;
  width: 240px;
  height: 112px;
  overflow: hidden;
  border-radius: 14px;
  background:
    radial-gradient(circle at 74% 22%, #fffdf2 12px, transparent 26px),
    linear-gradient(#d9e4ea, #f4f1ea);
}
.fog i {
  --hill: #a7bcc9;
  position: absolute;
  inset: 0;
  background: linear-gradient(var(--hill) 40%, #eef1f0 92%);
  clip-path: polygon(
    0 52%, 12% 40%, 22% 48%, 38% 26%, 52% 46%, 64% 36%, 80% 54%, 100% 38%,
    100% 100%, 0 100%
  );
}

/* 가운데 산: 좌우를 뒤집어요 */
.fog i:nth-child(2) {
  --hill: #6c8a9b;
  inset: 26% 0 0;
  scale: -1 1;
}

/* 맨 앞 산: 안개 없이 진하게 */
.fog i:nth-child(3) {
  inset: 52% 0 0;
  background: #35535f;
}`,
    see: ['clip-path', 'scale', 'fn-linear-gradient', 'make-mountain', 'make-parallax', 'make-cloud-drift'],
    kw: '안개 산줄기 능선 새벽 풍경 원근 fog mist 겹친 산',
  },
  {
    id: 'make-vignette', name: '어두운 가장자리', ko: '가운데로 눈을 모으는 사진', cat: 'paint', lv: 2, kind: 'make',
    easy: '사진의 네 귀퉁이를 어둡게 해서 눈길을 가운데로 모아요. 옛날 사진 느낌을 내거나 주인공 하나를 돋보이게 할 때 써요.',
    pro: '사진 위에 radial-gradient() 를 한 장 덮어요. 가운데 45% 까지는 투명하고 귀퉁이로 갈수록 검어져요. 크기를 안 적으면 100% 가 가장 먼 귀퉁이에 닿고, 모양도 사진의 비율을 따라 타원이 돼요. 덮개는 사진을 감싼 figure 의 ::after 예요. img 는 안에 아무것도 담지 못해서 ::after 가 생기지 않아요. pointer-events: none 을 주면 덮개 아래의 사진을 그대로 누르고 저장할 수 있어요.',
    tips: ['순수한 검정보다 사진에 있는 어두운 색을 쓰면 자연스러워요.', 'box-shadow: inset 0 0 60px #000 으로도 비슷하게 돼요. 이것도 img 에 바로 주면 그림에 가려서 안 보여요.'],
    html: `<figure class="photo">
  <img src="mountain.svg" alt="산 위로 해가 뜬 그림">
</figure>
<figure class="photo dark">
  <img src="mountain.svg" alt="같은 그림의 가장자리를 어둡게 한 것">
</figure>`,
    code: `.photo {
  position: relative;
  display: inline-block;
  overflow: hidden;
  margin: 0;
  border-radius: 10px;
}
.photo img {
  display: block;
  width: 118px;
  height: 104px;
  object-fit: cover;
}

/* 가장자리로 갈수록 어두워지는 덮개 */
.dark::after {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(transparent 45%, rgb(0 0 0 / 0.75));
  pointer-events: none;
}`,
    see: ['fn-radial-gradient', 'pointer-events', 'before', 'make-duotone', 'make-polaroid', 'html:figure'],
    kw: '비네팅 비네트 사진 테두리 어둡게 옛날 사진 필터 vignette 집중 가장자리 그늘',
  },
  {
    id: 'make-duotone', name: '두 색 사진', ko: '밝고 어두운 곳의 색 바꾸기', cat: 'paint', lv: 3, kind: 'make',
    easy: '사진의 어두운 곳과 밝은 곳을 고른 두 색으로 바꿔요. 저마다 다른 사진을 한 벌처럼 맞출 때 써요.',
    pro: '세 겹을 섞어요. 맨 아래에 밝은 색을 깔고, grayscale(1) 로 색을 뺀 사진을 multiply 로 얹어요. 그러면 하얀 곳에는 밝은 색이 비치고 검은 곳은 검게 남아요. 그 위에 어두운 색을 screen 으로 얹으면 검은 곳이 그 색으로 올라와요. isolation: isolate 가 있어야 이 섞기가 상자 안에서 끝나요. brightness(1.8) 은 밤 그림이 너무 어두워서 밝은 곳을 하얗게 끌어올린 값이에요.',
    tips: ['--dark 는 정말 어둡게, --light 는 정말 밝게 골라요. 둘의 밝기가 비슷하면 사진 속 모양이 사라져요.', '사진마다 brightness() 와 contrast() 를 맞춰 줘요. 검은 곳과 하얀 곳이 다 있어야 두 색이 살아나요.'],
    html: `<img class="origin" src="night.svg" alt="달이 뜬 밤 산">
<div class="duo"><img src="night.svg" alt="보라와 분홍으로 바꾼 것"></div>
<div class="duo green"><img src="night.svg" alt="청록과 연두로 바꾼 것"></div>`,
    code: `.origin,
.duo {
  display: inline-block;
  width: 74px;
  height: 106px;
  border-radius: 10px;
  object-fit: cover;
}
.duo {
  --dark: #2b1a78;
  --light: #ffc2d1;
  position: relative;
  isolation: isolate;
  overflow: hidden;
  background: var(--light);
}
.duo img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: grayscale(1) brightness(1.8);
  mix-blend-mode: multiply;
}
.duo::after {
  content: '';
  position: absolute;
  inset: 0;
  background: var(--dark);
  mix-blend-mode: screen;
}
.green {
  --dark: #0b4a5e;
  --light: #dcf9a8;
}`,
    see: ['mix-blend-mode', 'blend-multiply', 'blend-screen', 'fn-grayscale', 'isolation', 'make-halftone'],
    kw: '듀오톤 투톤 사진 필터 색 입히기 duotone 사진 색감 맞추기 흑백',
  },
  {
    id: 'make-halftone', name: '망점 그림', ko: '점으로 찍은 신문 그림', cat: 'paint', lv: 3, kind: 'make',
    easy: '밝은 곳은 작은 점, 어두운 곳은 큰 점으로 찍은 옛 신문 그림이에요. 오래된 인쇄물이나 만화처럼 꾸밀 때 써요.',
    pro: '가장자리가 흐린 점무늬를 그림에 반쯤 섞은 다음 contrast(14) 로 밝기를 세게 갈라요. 섞은 밝기가 반보다 높으면 하양, 낮으면 검정이 돼요. 그림이 어두운 곳에서는 점의 흐린 둘레까지 검정으로 넘어가서 점이 커져요. filter 는 부모에 걸어요. 그래야 점무늬와 그림을 섞은 결과에 걸려요. 점무늬를 45도 돌리면 점이 늘어선 줄이 눈에 덜 띄어요. 인쇄소에서 쓰는 방법과 같아요.',
    tips: ['점이 작을수록 그림이 또렷하고 클수록 옛 신문 같아요. background-size 자리의 6px 두 개를 함께 바꿔요.', '색이 있는 망점을 원하면 이 상자 위에 색을 lighten 으로 얹어요. 검은 점만 그 색이 돼요.'],
    html: `<img class="origin" src="weather.svg" alt="해와 구름">
<div class="news"><img src="weather.svg" alt="점으로 찍은 해와 구름"></div>`,
    code: `.origin,
.news {
  display: inline-block;
  width: 118px;
  height: 104px;
  object-fit: cover;
}
.news {
  position: relative;
  overflow: hidden;
  background: #fff;
  filter: contrast(14);
}
.news img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: grayscale(1) brightness(0.7) contrast(2.4);
}

/* 가운데가 검고 둘레가 흐린 점 */
.news::after {
  content: '';
  position: absolute;
  inset: -40%;
  background: radial-gradient(#000, #fff) 0 0 / 6px 6px;
  opacity: 0.5;
  rotate: 45deg;
}`,
    see: ['fn-contrast', 'fn-filter', 'opacity', 'fn-radial-gradient', 'make-dots', 'make-duotone'],
    kw: '하프톤 신문 사진 도트 인쇄 점 만화 효과 halftone 흑백 점묘',
  },
  {
    id: 'make-film-strip', name: '필름', ko: '정말로 뚫린 구멍', cat: 'paint', lv: 3, kind: 'make',
    easy: '위아래에 구멍이 줄줄이 난 옛날 사진 필름이에요. 여행 사진 몇 장을 한 줄로 이어 보여 줄 때 써요.',
    pro: '구멍은 하얗게 칠한 점이 아니라 배경을 비워 둔 자리예요. 그래서 뒤에 무엇이 있든 비쳐 보여요. conic-gradient() 로 칸의 4분의 3만 칠하면 왼쪽 위 9px 네모가 비어요. 이 칸을 위에 한 줄, 아래에 한 줄 늘어놓고 나머지는 색 한 장으로 메워요. 메우는 높이를 calc(100% - 34px) 로 적어서 사진의 높이를 바꿔도 구멍이 막히지 않아요.',
    tips: ['구멍을 하얗게 칠하면 어두운 모드에서 하얀 점만 떠 보여요. 비워 두면 어느 바탕에서나 구멍이에요.', '사진이 많으면 필름을 overflow-x: auto 인 상자에 담아 옆으로 넘겨 봐요. 사진에는 flex: none 을 줘요.'],
    html: `<div class="film">
  <img src="mountain.svg" alt="산 위로 해가 뜬 그림">
  <img src="night.svg" alt="달이 뜬 밤 산">
  <img src="weather.svg" alt="해와 구름">
</div>`,
    code: `.film {
  --hole: conic-gradient(at 9px 9px, #1b1d22 75%, transparent 0);
  --fill: linear-gradient(#1b1d22 0 0);
  display: flex;
  gap: 5px;
  width: max-content;
  padding: 21px 6px;
  background:
    var(--fill) 0 0 / 100% 6px no-repeat,
    var(--hole) 8px 6px / 18px 15px repeat-x,
    var(--fill) 0 20px / 100% calc(100% - 34px) no-repeat,
    var(--hole) 8px 100% / 18px 15px repeat-x;
}
.film img {
  width: 73px;
  height: 54px;
  object-fit: cover;
  object-position: top;
}`,
    see: ['fn-conic-gradient', 'background-repeat', 'background-size', 'object-fit', 'make-ticket', 'make-polaroid'],
    kw: '사진 필름 영화 필름 구멍 네거티브 film strip 사진 이어 붙이기 옛날 사진',
  },
  {
    id: 'make-stamp-edge', name: '우표', ko: '톱니처럼 뜯긴 둘레', cat: 'paint', lv: 3, kind: 'make', since: 2023,
    easy: '둘레를 동글동글 뜯어 낸 우표예요. 여행지를 소개하거나 엽서를 꾸밀 때, 다녀온 곳을 모아 보여 줄 때 써요.',
    pro: '흰 종이에 12px 마다 구멍을 뚫는 가리개를 걸어요. 가리개를 -6px 씩 밀어서 구멍의 가운데가 딱 테두리 위에 와요. 그래서 구멍이 반만 남아 톱니가 돼요. 안쪽까지 구멍이 나면 안 되니 둘레 6px 을 뺀 네모를 가리개로 한 장 더 걸어요. 가리개를 여러 장 걸면 하나라도 덮은 곳은 남아요. 너비와 높이가 12 로 나누어떨어져야 네 귀퉁이가 깔끔해요.',
    tips: ['그림자는 우표를 감싼 상자에 filter: drop-shadow() 로 줘요. 가리개를 건 요소에 주면 같이 지워져요.', 'width: round(down, 100%, 12px) 로 적으면 자리에 맞추면서도 12 로 나누어떨어져요.'],
    html: `<div class="desk">
  <figure class="stamp">
    <img src="mountain.svg" alt="산 위로 해가 뜬 그림">
    <figcaption>제주 500</figcaption>
  </figure>
</div>`,
    code: `.desk { filter: drop-shadow(0 2px 3px rgb(16 24 40 / 0.4)); }
.stamp {
  position: relative;
  box-sizing: border-box;
  width: 156px;
  height: 108px;
  margin: 0;
  padding: 12px;
  background: #fff;
  mask:
    radial-gradient(circle, transparent 4px, #000 4.5px) -6px -6px / 12px 12px,
    linear-gradient(#000 0 0) 50% / calc(100% - 12px) calc(100% - 12px)
      no-repeat;
}
.stamp img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.stamp figcaption {
  position: absolute;
  right: 18px;
  bottom: 14px;
  color: #fff;
  font-weight: 700;
}`,
    see: ['mask', 'mask-size', 'vs-mask-clip', 'fn-round', 'make-ticket', 'make-airmail'],
    kw: '우표 모양 톱니 테두리 엽서 우편 stamp 뜯긴 가장자리 여행 우표',
  },
  {
    id: 'make-scallop', name: '가게 차양', ko: '반원으로 끝난 줄무늬', cat: 'paint', lv: 3, kind: 'make', since: 2023,
    easy: '가게 앞에 친 천막처럼 아래가 둥글둥글하게 끝나요. 가게를 소개하는 카드나 쪽의 맨 위를 산뜻하게 꾸밀 때 써요.',
    pro: '줄무늬는 빨강과 크림색을 30px 씩 번갈아 칠한 거예요. 둥근 끝은 가리개 두 장으로 남겨요. 한 장은 아래 15px 만 빼고 모두 남기고, 다른 한 장은 30px 마다 동그라미를 하나씩 남겨요. 동그라미의 가운데가 그 15px 선에 있어서 아래로 반원만 나와요. 반원과 줄무늬의 너비가 똑같이 30px 이라 줄마다 반원이 하나씩 달려요. 너비 210px 은 30px 일곱 번이라 양 끝이 모두 빨강이에요.',
    tips: ['너비를 30px 의 배수로 잡아요. 아니면 끝의 반원이 반쯤 잘려요.', '줄무늬 없이 색 하나로 칠하면 구름처럼 몽글몽글한 구분선이 돼요.'],
    html: `<section class="shop">
  <h3>여행 안내소</h3>
  <p>지도를 나눠 드려요.</p>
</section>`,
    code: `.shop {
  width: 210px;
  padding-bottom: 8px;
  background: linear-gradient(#ece2cd 0 0) 50% 100% / 190px calc(100% - 20px)
    no-repeat;
  text-align: center;
}

/* 차양: 아래 15px 에서 반원만 남겨요 */
.shop::before {
  content: '';
  display: block;
  height: 50px;
  margin-bottom: 4px;
  background:
    linear-gradient(rgb(0 0 0 / 0.2), transparent 40%),
    repeating-linear-gradient(90deg, #d9304f 0 30px, #fff6ea 0 60px);
  mask:
    linear-gradient(#000 0 0) 0 0 / 100% calc(100% - 15px) no-repeat,
    radial-gradient(
      circle at 50% calc(100% - 15px), #000 14.5px, transparent 15px
    ) 0 0 / 30px 100%;
}
.shop h3,
.shop p { margin: 0; }`,
    see: ['mask', 'mask-size', 'fn-repeating-gradient', 'make-wave-edge', 'make-stripes', 'make-scales'],
    kw: '어닝 천막 가게 지붕 둥근 끝 스캘럽 scallop awning 반원 테두리',
  },
  {
    id: 'make-corner-marks', name: '네 귀퉁이 꺾쇠', ko: '귀만 남긴 테두리', cat: 'paint', lv: 3, kind: 'make', since: 2023,
    easy: '테두리에서 네 귀퉁이만 남기고 가운데를 지워요. 사진에서 한 곳을 짚어 주거나 QR 코드를 맞출 자리를 알려 줄 때 써요.',
    pro: '테두리를 다 두른 다음 가리개로 네 귀퉁이만 남겨요. 가리개는 왼쪽 위 26px 네모만 남기는 그림이고, 크기는 상자보다 가로세로로 26px 씩 작아요. 그래서 되풀이된 둘째 칸이 상자의 오른쪽 끝 26px 과 아래쪽 끝 26px 에 나타나요. 칸마다 왼쪽 위 네모만 남으니 네 귀퉁이에 하나씩 놓여요. 비율이 아니라 뺄셈이라 상자의 크기가 바뀌어도 꺾쇠의 길이는 그대로예요.',
    tips: ['가리개로 지운 곳도 누르는 것은 막아요. 덮개 아래의 사진을 눌러야 하면 pointer-events: none 을 줘요.', '밝은 사진에서는 하얀 꺾쇠가 묻혀요. 사진을 조금 어둡게 하거나 꺾쇠의 색을 바꿔요.'],
    html: `<div class="focus"><img src="mountain.svg" alt="산 위로 해가 뜬 그림"></div>`,
    code: `.focus {
  position: relative;
  width: 200px;
}
.focus img {
  display: block;
  width: 100%;
  height: 112px;
  border-radius: 10px;
  object-fit: cover;
}
.focus::after {
  --len: 26px;
  content: '';
  position: absolute;
  inset: 14px 44px;
  border: 4px solid #fff;
  border-radius: 12px;
  mask: conic-gradient(
    at var(--len) var(--len), transparent 75%, #000 0
  ) 0 0 / calc(100% - var(--len)) calc(100% - var(--len));
}`,
    see: ['mask', 'mask-size', 'fn-conic-gradient', 'pointer-events', 'make-camera', 'make-gradient-border'],
    kw: '모서리 표시 카메라 초점 뷰파인더 스캔 QR 맞추기 corner 포커스 꺾쇠',
  },
  {
    id: 'make-airmail', name: '항공 우편 테두리', ko: '비스듬한 세 색 띠', cat: 'paint', lv: 2, kind: 'make',
    easy: '빨강과 파랑이 비스듬히 번갈아 두르는 국제 우편 봉투예요. 엽서나 초대장, 멀리서 온 소식을 보여 줄 때 써요.',
    pro: '테두리 자리에 그라디언트를 그려 넣는 border-image 를 써요. 줄무늬는 135도로 기울였고 빨강, 하양, 파랑, 하양을 12px 씩 되풀이해요. 맨 뒤의 12 는 그림의 네 끝에서 12px 씩 잘라 테두리에 쓰라는 뜻이고, 단위 없이 적어요. 테두리의 두께와 같아서 줄이 늘어나거나 눌리지 않아요. border-image 는 border-radius 를 따르지 않아서 바깥 모서리가 늘 각져요.',
    tips: ['테두리의 두께를 바꾸면 맨 뒤의 12 도 같은 수로 바꿔요. 다르면 줄무늬가 찌그러져요.', '둥근 모서리가 필요하면 배경을 두 겹 깔아요. 안쪽은 padding-box, 줄무늬는 border-box 로 적고 테두리는 투명하게 둬요.'],
    html: `<div class="letter">
  <b>나래에게</b>
  <p>제주는 오늘도 맑아요.</p>
</div>`,
    code: `.letter {
  box-sizing: border-box;
  width: 230px;
  border: 12px solid #d9304f;
  border-image: repeating-linear-gradient(
    135deg, #d9304f 0 12px, #fffdf5 0 24px, #3451c6 0 36px, #fffdf5 0 48px
  ) 12;
  padding: 14px 18px;
  background: #fffdf5;
}
.letter p { margin: 0; }`,
    see: ['border-image', 'fn-repeating-gradient', 'background-clip', 'make-envelope', 'make-stamp-edge', 'make-gradient-border'],
    kw: '국제 우편 편지지 에어메일 airmail 빨강 파랑 줄 엽서 편지 테두리',
  },
] satisfies CssEntry[]

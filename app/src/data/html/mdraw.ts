import type { HtmlEntry } from '../../types'

export default [
  {
    id: 'make-svg-sun', name: '해', ko: '동그라미와 빛살', cat: 'mdraw', lv: 2, kind: 'make',
    easy: '가운데 동그라미 하나에 빛살 여덟 개를 두른 해예요. 날씨 아이콘이나 밝은 화면 단추에 그대로 가져다 써요.',
    pro: '빛살은 길이가 7 인 선이에요. M 으로 펜을 옮기고 v, h, l 로 지금 자리에서 얼마나 갈지만 적으면 여덟 줄을 두 path 로 끝낼 수 있어요. 끝을 둥글게 하는 stroke-linecap 은 선 길이 밖으로 굵기의 절반만큼 더 나가니, 굵기를 키우면 viewBox 끝에 닿지 않는지 봐요.',
    tips: [
      '색을 currentColor 로 바꾸면 글자색을 따라가는 아이콘이 돼요.',
      '뜻이 있는 그림이면 role="img" 와 aria-label 을, 옆에 글이 있는 꾸밈이면 aria-hidden="true" 를 적어요.',
    ],
    code: `<svg viewBox="0 0 64 64" width="120" height="120"
  role="img" aria-label="해">
  <circle cx="32" cy="32" r="13" fill="#ffb01f" />
  <g stroke="#ffb01f" stroke-width="5" stroke-linecap="round">
    <path d="M32 5v7M32 52v7M5 32h7M52 32h7" />
    <path d="M13 13l5 5M46 46l5 5M51 13l-5 5M18 46l-5 5" />
  </g>
</svg>`,
    see: ['make-svg-cloud', 'make-svg-moon', 'svg-circle', 'svg-path-line', 'svg-currentcolor', 'css:make-sun'],
    kw: '태양 날씨아이콘 맑음 svg아이콘 벡터 그림 햇빛 라이트모드',
  },
  {
    id: 'make-svg-cloud', name: '구름', ko: '겹친 동그라미 셋', cat: 'mdraw', lv: 2, kind: 'make',
    easy: '크기가 다른 동그라미 셋과 네모 하나를 같은 색으로 겹친 구름이에요. 이음매가 보이지 않아 한 덩어리로 보여요.',
    pro: '색은 바깥의 g 에 한 번만 적었고, 안의 도형은 그 fill 을 물려받아요. 흐리게 하려면 opacity 도 g 에 적어요. 그러면 네 도형을 다 그린 다음 통째로 흐려져요. fill-opacity 는 물려받는 속성이라 g 에 적어도 도형마다 따로 걸려요. 그래서 겹친 곳만 진해지고 이음매가 드러나요.',
    tips: [
      '양쪽 동그라미는 cy 와 r 의 합이 똑같이 50 이에요. 이 합이 다르면 구름의 바닥이 울퉁불퉁해져요.',
      '네모를 빼먹으면 양쪽 동그라미 사이의 바닥에 틈이 생겨요.',
    ],
    code: `<svg viewBox="0 0 64 64" width="120" height="120"
  role="img" aria-label="구름">
  <g fill="#7d97c0">
    <circle cx="19" cy="40" r="10" />
    <circle cx="31" cy="28" r="15" />
    <circle cx="46" cy="38" r="12" />
    <rect x="19" y="36" width="27" height="14" />
  </g>
</svg>`,
    see: ['make-svg-rain', 'svg-g', 'svg-circle', 'svg-presentation-attr', 'css:make-cloud', 'css:opacity'],
    kw: '흐림 흐린날 날씨아이콘 클라우드 cloud 도형겹치기 합치기 벡터',
  },
  {
    id: 'make-svg-rain', name: '비', ko: '구름 밑 빗줄기 셋', cat: 'mdraw', lv: 2, kind: 'make',
    easy: '구름 아래에 비스듬한 선 셋을 그은 비 그림이에요. 떨어져 있는 선 셋을 path 하나로 그렸어요.',
    pro: 'd 안에서 M 을 다시 적으면 펜을 들어 다른 자리로 옮겨요. 그래서 빗줄기 셋이 path 하나에 들어가고, 색과 굵기도 한 번만 적어요. 뒤따르는 l 은 지금 자리에서 왼쪽으로 4, 아래로 11 만큼 선을 그어요. 셋 다 같은 수라서 빗줄기가 나란해요.',
    tips: [
      '한 path 안의 조각은 따로 움직일 수 없어요. 빗줄기마다 다르게 내리게 하려면 path 를 셋으로 나눠요.',
      '곧은 선뿐이면 fill 을 안 적어도 괜찮아요. 꺾이거나 굽은 선에는 fill="none" 을 적어야 안이 까맣게 차지 않아요.',
    ],
    code: `<svg viewBox="0 0 64 64" width="120" height="120"
  role="img" aria-label="비">
  <path fill="#7d97c0"
    d="M18 37a9.5 9.5 0 0 1 0-19h1a14 14 0 0 1 26 2h1a8.5 8.5 0 0 1 0 17z" />
  <path d="M22 45l-4 11M34 45l-4 11M46 45l-4 11"
    stroke="#4c7dff" stroke-width="5" stroke-linecap="round" />
</svg>`,
    see: ['make-svg-cloud', 'make-svg-umbrella', 'svg-path-m', 'svg-path-relative', 'css:make-rain', 'css:stroke-linecap'],
    kw: '비오는날 빗방울 장마 소나기 날씨아이콘 rain 우천 선여러개',
  },
  {
    id: 'make-svg-snow', name: '눈송이', ko: '가지 하나를 여섯 번', cat: 'mdraw', lv: 2, kind: 'make',
    easy: '가지 하나만 그린 다음 60도씩 돌려 여섯 번 찍은 눈송이예요. 눈 예보에도, 냉방이나 냉동 표시에도 어울려요.',
    pro: 'use 는 id 가 붙은 도형을 한 번 더 그려요. rotate(60 32 32) 의 첫 수는 각도, 뒤의 두 수는 돌리는 축이에요. 축을 안 적으면 그림의 왼쪽 위인 0, 0 을 축으로 돌아서 가지가 엉뚱한 곳으로 가요. 첫 가지를 고치면 나머지 다섯도 함께 바뀌어요.',
    tips: [
      '돌리는 각도는 360 을 가지 수로 나눈 값이에요. 가지를 여덟으로 늘리면 45도씩 돌려요.',
      '한 화면에 눈송이를 여러 번 그리면 id 도 되풀이돼요. symbol 로 한 번만 두고 use 로 불러 써요.',
    ],
    code: `<svg viewBox="0 0 64 64" width="120" height="120"
  role="img" aria-label="눈송이">
  <g fill="none" stroke="#4c7dff" stroke-width="4"
    stroke-linecap="round" stroke-linejoin="round">
    <path id="snow-arm" d="M32 32V5M25 9l7 7 7-7" />
    <use href="#snow-arm" transform="rotate(60 32 32)" />
    <use href="#snow-arm" transform="rotate(120 32 32)" />
    <use href="#snow-arm" transform="rotate(180 32 32)" />
    <use href="#snow-arm" transform="rotate(240 32 32)" />
    <use href="#snow-arm" transform="rotate(300 32 32)" />
  </g>
</svg>`,
    see: ['svg-use', 'svg-transform', 'svg-symbol', 'make-svg-palm', 'css:make-snow', 'css:make-snowman'],
    kw: '눈 결정 눈꽃 겨울 육각형 snowflake 냉방 에어컨 냉동 돌려찍기 회전',
  },
  {
    id: 'make-svg-lightning', name: '번개', ko: '끝이 둥근 번개', cat: 'mdraw', lv: 2, kind: 'make',
    easy: '점 여섯을 이은 다각형에 같은 색 테두리를 둘러 모서리를 둥글린 번개예요. 천둥 번개 예보나 충전 표시에 써요.',
    pro: 'polygon 에는 모서리를 둥글리는 속성이 없어요. 그래서 fill 과 같은 색으로 stroke 를 두르고 stroke-linejoin 을 round 로 적어요. 테두리는 변을 가운데에 두고 안팎으로 절반씩 나가요. 굵기가 6 이면 모서리가 반지름 3 으로 둥글어지고, 그림도 사방으로 3 씩 커져요.',
    tips: [
      '점은 viewBox 의 끝에서 굵기의 절반보다 안쪽에 찍어요. 바짝 붙이면 두른 테두리가 잘려요.',
      'fill 과 stroke 에 투명한 색을 쓰면 둘이 겹친 띠가 드러나요. 흐리게 할 때는 opacity 를 적어요.',
    ],
    code: `<svg viewBox="0 0 64 64" width="120" height="120"
  role="img" aria-label="번개">
  <polygon points="38,7 15,36 30,36 26,57 49,27 34,27"
    fill="#ffb01f" stroke="#ffb01f"
    stroke-width="6" stroke-linejoin="round" />
</svg>`,
    see: ['svg-polygon', 'svg-points', 'svg-miterlimit', 'make-svg-star', 'css:make-lightning', 'css:stroke'],
    kw: '천둥 벼락 충전 플래시 전기 뇌우 bolt thunder 다각형모서리둥글게',
  },
  {
    id: 'make-svg-moon', name: '달', ko: '호 두 개로 그린 달', cat: 'mdraw', lv: 2, kind: 'make',
    easy: '크게 도는 바깥 호와 얕게 파인 안쪽 호, 두 줄로 그린 초승달이에요. 맑은 밤 예보나 어두운 화면 단추에 써요.',
    pro: 'A 뒤에는 가로 반지름, 세로 반지름, 기울기, 큰 호, 방향, 끝점을 적어요. 두 점을 지나는 반지름 24 인 호는 넷이라서, 큰 호와 방향의 0 과 1 로 하나를 골라요. 바깥은 1 0 이라 먼 길을 시계 반대 방향으로 돌아요. 안쪽은 0 1 이라 가까운 길로 돌아와요.',
    tips: [
      '안쪽 호의 반지름을 19 에서 26 으로 키우면 덜 파여서 달이 통통해져요.',
      '0 과 1 이 헷갈리면 네 가지를 다 넣어 봐요. 바라던 모양이 그 안에 있어요.',
      '우리나라에서 보는 초승달은 오른쪽이 밝아요. 좌우를 뒤집어 그리면 그믐달이에요.',
    ],
    code: `<svg viewBox="0 0 64 64" width="120" height="120"
  role="img" aria-label="초승달과 별">
  <path d="M8 34A24 24 0 1 0 34 8a19 19 0 0 1-26 26z" fill="#ffb01f" />
  <path d="M16 8v12M10 14h12" stroke="#ffb01f"
    stroke-width="4" stroke-linecap="round" />
</svg>`,
    see: ['make-svg-sun', 'svg-path-arc', 'svg-path-relative', 'css:make-moon', 'css:mq-prefers-color-scheme'],
    kw: '초승달 그믐달 밤 다크모드 어두운화면 야간 moon 취침 방해금지',
  },
  {
    id: 'make-svg-umbrella', name: '우산', ko: '물결진 끝과 손잡이', cat: 'mdraw', lv: 2, kind: 'make',
    easy: '반원의 아래쪽을 작은 물결 넷으로 파고 굽은 손잡이를 단 우산이에요. 비 예보나 준비물 목록에 잘 어울려요.',
    pro: 'q 는 조절점 하나로 굽은 선을 그어요. 뒤의 네 수는 조절점과 끝점이고, 지금 자리에서 얼마나 떨어졌는지로 적어요. 같은 명령이 이어지면 글자는 한 번만 적고 수만 이어 적어도 돼요. 그래서 q 하나 뒤에 네 수를 네 번 적으면 물결 넷이 돼요.',
    tips: [
      '물결 너비를 모두 더한 값이 우산의 너비와 같아야 끝이 맞아요. 여기서는 13 이 네 번이라 52 예요.',
      '물결의 깊이는 조절점 높이의 절반이에요. 8 을 적었으니 4 만큼 파여요.',
    ],
    code: `<svg viewBox="0 0 64 64" width="120" height="120"
  role="img" aria-label="우산">
  <path d="M32 5v47a5 5 0 0 1-10 0" fill="none" stroke="#5d6b86"
    stroke-width="5" stroke-linecap="round" />
  <path fill="#f2604b" d="M6 35a26 26 0 0 1 52 0
    q-6.5-8-13 0-6.5-8-13 0-6.5-8-13 0-6.5-8-13 0z" />
</svg>`,
    see: ['make-svg-rain', 'svg-path-q', 'svg-path-relative', 'svg-path-arc', 'css:make-umbrella'],
    kw: '비올때 장마 준비물 파라솔 양산 umbrella 물결끝 되풀이',
  },
  {
    id: 'make-svg-thermometer', name: '온도계', ko: '굵은 선을 겹친 대롱', cat: 'mdraw', lv: 2, kind: 'make',
    easy: '굵기가 다른 선 셋을 같은 자리에 겹쳐 유리 대롱과 빨간 기둥을 만든 온도계예요. 빨간 선의 길이가 온도예요.',
    pro: '선도 굵으면 도형이 돼요. 굵기 18, 10, 5 인 선을 차례로 겹치면 테두리, 유리, 기둥이 돼요. stroke-linecap 이 round 라 끝도 저절로 둥글어요. 둥근 끝은 적은 길이보다 굵기의 절반만큼 더 나가요. 그래서 18도 자리(23.6)에 맞추려고 기둥은 그보다 아래인 26 에서 시작해요.',
    tips: [
      '눈금 한 칸이 10도이고 높이는 8 이에요. 1도를 올리려면 기둥의 시작을 0.8 만큼 줄여요.',
      '온도를 바꿀 때는 aria-label 의 숫자도 같이 고쳐요. 그림만 바꾸면 낭독기는 옛 온도를 읽어요.',
    ],
    code: `<svg viewBox="0 0 64 64" width="120" height="120"
  role="img" aria-label="온도계, 18도">
  <g stroke-linecap="round">
    <path d="M24 12v34" stroke="#7d97c0" stroke-width="18" />
    <circle cx="24" cy="46" r="14" fill="#7d97c0" />
    <path d="M24 12v34" stroke="#fff" stroke-width="10" />
    <circle cx="24" cy="46" r="10" fill="#fff" />
    <path d="M24 26V46" stroke="#f2604b" stroke-width="5" />
    <circle cx="24" cy="46" r="7" fill="#f2604b" />
    <path d="M42 14h12M42 22h7M42 30h12M42 38h7"
      stroke="#7d97c0" stroke-width="4" />
  </g>
</svg>`,
    see: ['make-svg-line-chart', 'make-svg-gauge', 'svg-line', 'meter', 'css:stroke-linecap', 'css:stroke-width'],
    kw: '온도 기온 체온계 더위 추위 섭씨 thermometer 실내온도 날씨',
  },
  {
    id: 'make-svg-mountain', name: '산', ko: '눈 덮인 봉우리', cat: 'mdraw', lv: 2, kind: 'make',
    easy: '뒷산, 앞산, 눈을 차례로 겹쳐 그린 산이에요. SVG 에서는 적은 차례가 곧 쌓이는 차례예요.',
    pro: '먼저 적은 도형부터 그리고, 뒤에 적은 도형을 그 위에 덮어요. 브라우저는 SVG 안의 도형에 적은 z-index 를 따르지 않아요. 그래서 앞뒤를 바꾸려면 태그의 차례를 바꿔야 해요. 겹친 것이 많으면 앞, 가운데, 뒤를 g 로 묶어 묶음째 옮겨요.',
    tips: [
      'JS 로 맨 앞에 꺼내려면 그 도형을 부모에 다시 append 해요. 맨 뒤로 옮겨져서 마지막에 그려져요.',
      '먼 산은 흐린 색으로, 가까운 산은 또렷한 색으로 칠하면 앞뒤가 더 잘 느껴져요.',
    ],
    code: `<svg viewBox="0 0 64 64" width="120" height="120"
  role="img" aria-label="눈 덮인 산">
  <path d="M26 54l18-32 18 32z" fill="#7d97c0" />
  <path d="M3 54l22-44 22 44z" fill="#2fa56f" />
  <path d="M25 10l-8 16 5-3 3 5 3-5 5 3z" fill="#bcd4ff" />
</svg>`,
    see: ['make-svg-wave', 'svg-path-line', 'svg-g', 'css:z-index', 'css:make-mountain', 'js:append'],
    kw: '등산 산봉우리 설산 풍경 겹치는순서 앞뒤순서 z-index안됨 mountain',
  },
  {
    id: 'make-svg-wave', name: '파도', ko: '말려 넘어가는 물결', cat: 'mdraw', lv: 3, kind: 'make',
    easy: '굽은 선 넷을 이어 물마루가 말려 넘어가는 모습을 그린 파도예요. 바다 날씨나 해수욕장 안내에 알맞아요.',
    pro: 'C 뒤에는 조절점 둘과 끝점을 적어요. 첫 조절점은 선이 떠나는 방향을, 둘째 조절점은 닿는 방향을 정해요. 조절점이 멀수록 그쪽으로 오래 끌려가서 곡선이 부풀어요. 이음매와 앞뒤 조절점이 한 줄에 놓이면 매끄럽고, 방향이 어긋나면 그 자리가 뾰족해져요.',
    tips: [
      '꼭대기는 앞뒤 조절점의 높이가 모두 10 이라 매끄러워요. 물마루의 끝은 일부러 방향을 꺾어 뾰족해요.',
      '처음부터 C 로 적기는 어려워요. 점만 L 로 이어 놓고 한 줄씩 C 로 바꾸며 부풀려요.',
    ],
    code: `<svg viewBox="0 0 64 64" width="120" height="120"
  role="img" aria-label="파도">
  <path fill="#4c7dff" d="M4 56C4 28 18 10 38 10c12 0 19 8 19 18
    -5-6-14-6-17 0-4 8 3 17 20 17v11z" />
  <path d="M13 49c1-14 8-25 20-29" fill="none" stroke="#fff"
    stroke-width="4" stroke-linecap="round" />
</svg>`,
    see: ['make-svg-sailboat', 'make-svg-island', 'svg-path-curve', 'svg-path-s', 'css:make-waves', 'css:make-waves-move'],
    kw: '바다 물결 서핑 해변 풍랑 해일 wave 베지에 곡선그리기 조절점',
  },
  {
    id: 'make-svg-island', name: '섬', ko: '동그란 창에 담은 섬', cat: 'mdraw', lv: 3, kind: 'make',
    easy: '하늘과 바다를 네모나게 그린 뒤 동그라미로 잘라 낸 섬이에요. 여행지마다 하나씩 만들면 배지처럼 모을 수 있어요.',
    pro: 'clipPath 안의 도형은 화면에 나오지 않고 가위 노릇만 해요. clip-path 를 적은 g 는 그 동그라미 안쪽만 보여요. g 에 적었으니 하늘, 섬, 바다가 한꺼번에 잘려요. 잘려 나간 자리는 투명해서 어떤 바탕에 놓아도 잘 어울려요.',
    tips: [
      'clipPath 안에서는 도형이 차지한 자리만 봐요. 색이나 선 굵기는 적어도 쓰이지 않아요.',
      '둘레에 테두리를 두르려면 자른 g 밖에 같은 동그라미를 fill="none" 으로 한 번 더 그려요.',
    ],
    code: `<svg viewBox="0 0 64 64" width="120" height="120"
  role="img" aria-label="바다 위의 섬">
  <clipPath id="isle-round"><circle cx="32" cy="32" r="28" /></clipPath>
  <g clip-path="url(#isle-round)">
    <rect width="64" height="64" fill="#a9ceff" />
    <circle cx="47" cy="19" r="6" fill="#ffb01f" />
    <ellipse cx="30" cy="46" rx="20" ry="9" fill="#ffd98a" />
    <path d="M31 40Q33 28 28 18" fill="none"
      stroke="#a9713d" stroke-width="3" />
    <path d="M28 18q-9-5-14 4M28 18q9-5 14 4M28 18q-3-8-11-8M28 18q3-8 11-8"
      fill="none" stroke="#2fa56f" stroke-width="4" stroke-linecap="round" />
    <rect y="45" width="64" height="19" fill="#4c7dff" />
  </g>
</svg>`,
    see: ['make-svg-palm', 'make-svg-wave', 'svg-clippath', 'svg-mask', 'css:clip-path', 'css:vs-mask-clip'],
    kw: '무인도 휴양지 제주 바다 여행지 island 동그랗게자르기 잘라내기 배지',
  },
  {
    id: 'make-svg-palm', name: '야자수', ko: '반쪽을 뒤집은 잎', cat: 'mdraw', lv: 3, kind: 'make',
    easy: '왼쪽 잎 셋만 그리고 거울처럼 뒤집어 오른쪽을 채운 야자수예요. 좌우가 같은 그림은 반만 그려도 돼요.',
    pro: 'scale(-1 1) 은 가로 방향만 뒤집어요. 0, 0 을 축으로 뒤집혀서 그림이 왼쪽 밖으로 나가요. 그래서 translate(64 0) 을 앞에 적어 그림 너비만큼 도로 옮겨요. 도형에는 오른쪽에 적은 것부터 걸려요. 이러면 x 가 10 인 점은 54 로 가요.',
    tips: [
      '둘의 차례를 바꾸면 옮기는 방향까지 뒤집혀요. scale 을 앞에 적으려면 translate(-64 0) 으로 적어요.',
      '글자가 든 그림을 이렇게 뒤집으면 글자도 거울에 비친 것처럼 뒤집혀요. 글자는 묶음 밖에 둬요.',
    ],
    code: `<svg viewBox="0 0 64 64" width="120" height="120"
  role="img" aria-label="야자수">
  <path d="M27 60Q37 42 32 22" fill="none" stroke="#a9713d"
    stroke-width="6" stroke-linecap="round" />
  <g id="palm-half" fill="#2fa56f">
    <path d="M33 23Q26 2 7 9q15 2 26 14z" />
    <path d="M33 23Q14 10 3 28q13-7 30-5z" />
    <path d="M33 23Q12 22 11 43q7-14 22-20z" />
  </g>
  <use href="#palm-half" transform="translate(64 0) scale(-1 1)" />
</svg>`,
    see: ['make-svg-island', 'make-svg-snow', 'svg-transform', 'svg-use', 'svg-g', 'css:scale'],
    kw: '나무 코코넛 열대 해변 여름 휴가 palm 좌우반전 뒤집기 대칭 미러',
  },
  {
    id: 'make-svg-plane', name: '비행기', ko: '위에서 본 비행기', cat: 'mdraw', lv: 2, kind: 'make',
    easy: '똑바로 선 비행기를 그린 다음 통째로 45도 돌린 그림이에요. 항공권이나 공항 안내에서 자주 보는 모양이에요.',
    pro: 'rotate(45 32 32) 는 그림 한가운데를 축으로 시계 방향으로 45도 돌려요. 기울어진 점을 하나하나 셈하지 않아도 돼요. 좌우가 맞는 쉬운 좌표로 그려 두고 마지막에 돌려요. 방향은 45 만 고치면 바뀌어요. 90 이면 오른쪽을 보고 날아요.',
    tips: [
      '돌린 뒤에 끝이 잘리지 않으려면, 가운데에서 가장 먼 점까지의 길이가 32 를 넘지 않게 그려요.',
      'animateMotion 의 rotate="auto" 는 오른쪽을 앞으로 봐요. 길을 따라 날릴 그림은 오른쪽을 보게 그려 둬요.',
    ],
    code: `<svg viewBox="0 0 64 64" width="120" height="120"
  role="img" aria-label="비행기">
  <path transform="rotate(45 32 32)" fill="#4c7dff"
    d="M32 4c4 0 5 5 5 10v8l23 14v6l-23-7v13l7 6v5l-12-4
      -12 4v-5l7-6V35L4 42v-6l23-14v-8c0-5 1-10 5-10z" />
</svg>`,
    see: ['make-svg-map-pin', 'make-flight-table', 'svg-transform', 'svg-path-relative', 'svg-animatemotion', 'css:make-airplane'],
    kw: '항공권 공항 출국 비행 airplane 기울이기 회전 떠나는날 여행',
  },
  {
    id: 'make-svg-train', name: '기차', ko: '앞에서 본 기차', cat: 'mdraw', lv: 2, kind: 'make',
    easy: '위쪽 두 모서리만 크게 둥글린 네모로 앞모습을 그린 기차예요. 기차역이나 지하철 타는 곳 안내에 써요.',
    pro: 'rect 의 rx 는 네 모서리를 한꺼번에 둥글려요. 위만 둥글리려면 path 로 곧은 선과 호를 번갈아 이어요. 왼쪽 위 모서리는 반지름 12 인 호로 오른쪽 12, 위로 12 를 가요. 가로와 세로로 딱 반지름만큼 가면 4분의 1 바퀴가 돼요. 아래 모서리는 반지름 4 로 작게 둥글렸어요.',
    tips: [
      'CSS 상자라면 border-radius: 12px 12px 4px 4px 한 줄이면 돼요. rect 에는 모서리마다 따로 적는 법이 없어요.',
      '창문처럼 네 모서리가 똑같은 것은 rect 에 rx 를 적는 편이 짧고 고치기도 쉬워요.',
    ],
    code: `<svg viewBox="0 0 64 64" width="120" height="120"
  role="img" aria-label="기차">
  <path d="M20 48l-8 12M44 48l8 12M15 56h34" stroke="#5d6b86"
    stroke-width="4" stroke-linecap="round" />
  <path fill="#4c7dff" d="M13 17a12 12 0 0 1 12-12h14a12 12 0 0 1 12 12
    v29a4 4 0 0 1-4 4H17a4 4 0 0 1-4-4z" />
  <rect x="19" y="14" width="26" height="16" rx="4" fill="#dbe7ff" />
  <circle cx="21.5" cy="41" r="3.5" fill="#ffb01f" />
  <circle cx="42.5" cy="41" r="3.5" fill="#ffb01f" />
</svg>`,
    see: ['make-svg-bus', 'make-svg-route', 'svg-path-arc', 'svg-rx-ry', 'css:border-radius', 'css:make-train-pass'],
    kw: '지하철 전철 기차역 열차 고속열차 철도 train 타는곳 위만둥글게',
  },
  {
    id: 'make-svg-bus', name: '버스', ko: '점선으로 낸 창문', cat: 'mdraw', lv: 2, kind: 'make',
    easy: '창문 셋을 네모 셋으로 그리지 않고 굵은 점선 하나로 낸 버스예요. 정류장 안내나 버스 시간표 앞에 붙여요.',
    pro: 'stroke-dasharray 에는 그릴 길이와 띄울 길이를 번갈아 적어요. 굵기 10 인 선에 8 4 를 적으면 너비 8, 높이 10 인 창문이 4 칸씩 떨어져 놓여요. 창문 셋은 24, 틈 둘은 8 이에요. 선의 길이를 딱 32 로 그어서 마지막 창문이 잘리지 않아요.',
    tips: [
      '창문을 하나 더 내려면 문을 빼고 선을 12 만큼 늘려요. 틈 4 와 창문 8 을 더한 길이예요.',
      'stroke-linecap 을 round 로 바꾸면 조각마다 양 끝이 5 씩 길어져서 창문이 다 붙어 버려요.',
    ],
    code: `<svg viewBox="0 0 64 64" width="120" height="120"
  role="img" aria-label="버스">
  <rect x="4" y="13" width="56" height="36" rx="6" fill="#2fa56f" />
  <path d="M10 26h32" stroke="#fff" stroke-width="10"
    stroke-dasharray="8 4" />
  <rect x="47" y="21" width="8" height="22" fill="#fff" />
  <path d="M4 38h39" stroke="#ffb01f" stroke-width="3" />
  <g fill="#fff" stroke="#5d6b86" stroke-width="5">
    <circle cx="16" cy="49" r="5" />
    <circle cx="38" cy="49" r="5" />
  </g>
</svg>`,
    see: ['make-svg-train', 'make-svg-bicycle', 'make-bus-timetable', 'svg-line', 'css:stroke-dasharray', 'css:stroke-linecap'],
    kw: '시내버스 정류장 고속버스 대중교통 셔틀 bus 점선활용 창문여러개',
  },
  {
    id: 'make-svg-bicycle', name: '자전거', ko: '선으로만 그린 자전거', cat: 'mdraw', lv: 2, kind: 'make',
    easy: '칠한 곳 없이 선으로만 그린 자전거예요. 색과 굵기는 묶음에 한 번만 적고 몸체의 색만 바꿨어요.',
    pro: 'g 에 적은 fill, stroke, stroke-width, stroke-linecap 은 안의 도형이 모두 물려받아요. 도형에 같은 속성을 따로 적으면 그쪽이 이겨요. 그래서 몸체의 path 에만 빨강을 적었어요. fill="none" 을 빼면 초깃값인 검정이 들어가서 바퀴가 까만 원이 돼요.',
    tips: [
      '물려받는 것은 색과 선의 생김새예요. x, r, d 처럼 자리와 크기를 정하는 것은 도형마다 적어요.',
      '선으로 그린 아이콘은 굵기를 모두 맞춰요. 4 와 5 가 섞이면 한 벌로 보이지 않아요.',
    ],
    code: `<svg viewBox="0 0 64 64" width="120" height="120"
  role="img" aria-label="자전거">
  <g fill="none" stroke="#5d6b86" stroke-width="4"
    stroke-linecap="round" stroke-linejoin="round">
    <circle cx="15" cy="43" r="11" />
    <circle cx="49" cy="43" r="11" />
    <path stroke="#f2604b" d="M15 43l9-16h20L29 43z" />
    <path stroke="#f2604b" d="M29 43l-7-23M49 43l-9-26h7" />
    <path d="M17 20h10" />
  </g>
</svg>`,
    see: ['make-svg-bus', 'svg-presentation-attr', 'svg-g', 'svg-path-line', 'css:fill', 'css:stroke-width'],
    kw: '자전거도로 라이딩 대여 운동 bicycle bike 선아이콘 라인아이콘 두발자전거',
  },
  {
    id: 'make-svg-sailboat', name: '돛단배', ko: '세모 돛 두 장', cat: 'mdraw', lv: 2, kind: 'make',
    easy: '세모 돛 두 장과 바닥이 둥근 배로 그린 돛단배예요. 섬 여행이나 배 타는 곳 안내에 어울려요.',
    pro: '돛은 세로로 한 번, 가로로 한 번만 긋고 z 로 닫았어요. 비스듬한 변은 z 가 처음 자리까지 곧게 이어 줘요. 소문자 v 는 지금 자리에서 잰 길이이고, 대문자 H 는 그림 전체에서 잰 x 자리예요. 한 d 안에서 둘을 섞어 써도 돼요.',
    tips: [
      '돛대는 그리지 않았어요. 두 돛 사이를 5 만큼 띄우니 빈틈이 돛대처럼 보여요.',
      'z 를 적으면 펜이 그 조각의 처음 자리로 돌아와요. 바로 뒤에 오는 소문자 m 은 거기서부터 재요.',
    ],
    code: `<svg viewBox="0 0 64 64" width="120" height="120"
  role="img" aria-label="돛단배">
  <path d="M31 5v36H10z" fill="#4c7dff" />
  <path d="M36 13v28h18z" fill="#ffb01f" />
  <path d="M5 46h54q-4 13-15 13H20q-11 0-15-13z" fill="#a9713d" />
</svg>`,
    see: ['make-svg-wave', 'make-svg-island', 'svg-path-hv', 'svg-path-z', 'svg-polygon'],
    kw: '요트 배 항해 바다 섬여행 유람선 선착장 sailboat boat 삼각형그리기',
  },
  {
    id: 'make-svg-balloon', name: '열기구', ko: '너비만 다른 타원 셋', cat: 'mdraw', lv: 2, kind: 'make',
    easy: '높이는 같고 너비만 다른 타원 셋을 겹쳐 세로 줄무늬를 낸 열기구예요. 축제 소식처럼 들뜬 분위기에 어울려요.',
    pro: 'ellipse 에는 가로 반지름 rx 와 세로 반지름 ry 를 따로 적어요. 한가운데와 ry 는 똑같이 두고 rx 만 22, 14, 5 로 줄이면 줄무늬가 위와 아래에서 한 점으로 모여요. 그래서 평평한 그림인데도 공을 감싼 띠처럼 둥글게 보여요. 지구본의 세로줄도 이렇게 그려요.',
    tips: [
      '가운데 줄은 넓게, 가장자리로 갈수록 좁게 하면 더 둥글어 보여요. 여기서는 10, 9, 8 이에요.',
      '줄을 먼저 그리고 풍선을 나중에 그려요. 그래야 줄의 위쪽 끝이 풍선 뒤로 숨어요.',
    ],
    code: `<svg viewBox="0 0 64 64" width="120" height="120"
  role="img" aria-label="열기구">
  <path d="M17 40l10 13M47 40L37 53" stroke="#5d6b86" stroke-width="3" />
  <ellipse cx="32" cy="26" rx="22" ry="22" fill="#f2604b" />
  <ellipse cx="32" cy="26" rx="14" ry="22" fill="#ffb01f" />
  <ellipse cx="32" cy="26" rx="5" ry="22" fill="#f2604b" />
  <rect x="25" y="51" width="14" height="10" rx="2" fill="#a9713d" />
</svg>`,
    see: ['make-svg-plane', 'make-svg-mountain', 'svg-ellipse', 'svg-rx-ry', 'css:make-hot-air-balloon'],
    kw: '벌룬 풍선 축제 하늘여행 balloon 지구본 세로줄무늬 입체감 공그리기',
  },
  {
    id: 'make-svg-suitcase', name: '여행 가방', ko: '손잡이와 가죽 띠', cat: 'mdraw', lv: 2, kind: 'make',
    easy: '손잡이와 몸통, 세로 띠 둘로 그린 여행 가방이에요. 짐 싸기 목록이나 내 여행 단추에 써요.',
    pro: 'rect 에는 한가운데를 적는 속성이 없어서 왼쪽 위의 x 를 셈해요. 그림의 너비 64 에서 네모의 너비를 빼고 반으로 나누면 가운데에 놓여요. 몸통은 너비가 52 라 x 가 6 이고, 손잡이는 20 이라 22 예요. 두 띠의 자리는 더해서 64 가 되는 19 와 45 예요.',
    tips: [
      '셈이 번거로우면 viewBox 를 -32 0 64 64 로 적어요. x 가 0 인 곳이 한가운데라 띠는 -13 과 13 에 그으면 돼요.',
      '손잡이를 몸통보다 먼저 그리면 고리의 아래쪽이 몸통 뒤로 숨어요.',
    ],
    code: `<svg viewBox="0 0 64 64" width="120" height="120"
  role="img" aria-label="여행 가방">
  <rect x="22" y="8" width="20" height="16" rx="5"
    fill="none" stroke="#5d6b86" stroke-width="5" />
  <rect x="6" y="18" width="52" height="39" rx="7" fill="#a9713d" />
  <path d="M19 18v39M45 18v39" stroke="#ffd98a" stroke-width="5" />
</svg>`,
    see: ['make-checklist', 'make-svg-camera', 'svg-rect', 'svg-x-y', 'svg-viewbox', 'css:make-suitcase'],
    kw: '캐리어 짐싸기 짐 여행준비 트렁크 suitcase luggage 가운데맞추기 좌우대칭',
  },
  {
    id: 'make-svg-camera', name: '카메라', ko: '한 점에 겹친 렌즈', cat: 'mdraw', lv: 2, kind: 'make',
    easy: '크기가 다른 동그라미를 한 자리에 겹쳐 렌즈를 만든 카메라예요. 사진 올리기 단추나 사진 명소 표시에 써요.',
    pro: 'circle 의 cx 와 cy 는 안 적으면 0 이에요. g 를 translate(32 37) 로 옮기면 그 묶음 안에서는 렌즈의 한가운데가 0, 0 이 돼요. 그래서 동그라미마다 반지름만 적으면 되고, 반짝이는 점도 한가운데에서 떨어진 만큼만 적어요. 렌즈를 옮길 때는 g 의 수 둘만 고쳐요.',
    tips: [
      '같은 자리를 세 번 적어 두면 하나만 고치고 나머지를 잊기 쉬워요. 함께 움직일 것은 묶어요.',
      '렌즈의 흰 테는 선이 아니라 뒤에 깐 더 큰 동그라미예요. 두께는 두 반지름의 차이예요.',
    ],
    code: `<svg viewBox="0 0 64 64" width="120" height="120"
  role="img" aria-label="카메라">
  <path d="M19 20l5-10h16l5 10z" fill="#5d6b86" />
  <rect x="4" y="18" width="56" height="37" rx="7" fill="#5d6b86" />
  <circle cx="53" cy="25" r="2.5" fill="#ffb01f" />
  <g transform="translate(32 37)">
    <circle r="14" fill="#fff" />
    <circle r="10" fill="#4c7dff" />
    <circle r="5" fill="#26365f" />
    <circle cx="-4" cy="-4" r="2" fill="#fff" />
  </g>
</svg>`,
    see: ['make-svg-suitcase', 'svg-cx-cy-r', 'svg-transform', 'svg-g', 'attr-capture', 'css:make-camera'],
    kw: '사진찍기 촬영 사진명소 포토존 갤러리 camera 렌즈 동심원',
  },
  {
    id: 'make-svg-map-pin', name: '지도 핀', ko: '구멍 뚫린 물방울', cat: 'mdraw', lv: 2, kind: 'make',
    easy: '물방울 모양 한가운데를 동그랗게 뚫은 핀이에요. 흰 동그라미를 얹은 것과 달리 구멍으로 뒤의 지도가 비쳐요.',
    pro: '한 path 에 바깥 모양과 안쪽 동그라미를 이어 적고 fill-rule 을 evenodd 로 적었어요. 어떤 점에서 밖으로 선을 그어 만나는 테두리가 홀수면 칠하고 짝수면 비워요. 동그라미 안에서는 둘을 만나서 비어요. 초깃값 nonzero 는 그린 방향까지 따져서, 둘을 같은 방향으로 그리면 구멍이 안 나요.',
    tips: [
      '뾰족한 끝을 그림의 아래쪽 한가운데에 두면 지도의 자리에 맞추기 쉬워요.',
      '구멍은 눌리지 않아요. 누르는 핀은 button 안에 넣어서 둘레까지 눌리게 해요.',
    ],
    code: `<svg viewBox="0 0 64 64" width="120" height="120"
  role="img" aria-label="지도 핀">
  <ellipse cx="32" cy="58" rx="13" ry="4" fill="#7d97c0" />
  <path fill="#f2604b" fill-rule="evenodd" d="M32 59C20 44 12 35 12 23
    a20 20 0 0 1 40 0c0 12-8 21-20 36z
    M32 15a8 8 0 1 1 0 16 8 8 0 1 1 0-16z" />
</svg>`,
    see: ['make-svg-compass', 'make-map-embed', 'svg-path-arc', 'svg-mask', 'css:fill-rule', 'css:make-map-pin'],
    kw: '위치 장소 찾아오는길 현재위치 마커 location pin 구멍뚫기 지도표시',
  },
  {
    id: 'make-svg-compass', name: '나침반', ko: '눈금 넷과 두 색 바늘', cat: 'mdraw', lv: 3, kind: 'make',
    easy: '동그란 선을 점선으로 끊어 눈금 넷을 찍은 나침반이에요. 길 찾기나 둘러보기 단추에 써요.',
    pro: 'pathLength 는 이 선의 길이를 얼마로 칠지 정해요. 360 으로 적으면 점선의 수를 각도로 적을 수 있어요. 8 과 82 는 8도를 긋고 82도를 띄우라는 뜻이라, 90도마다 눈금이 하나씩 생겨요. stroke-dashoffset 을 4 로 적어 눈금의 절반만큼 당기면 위, 아래, 양옆에 똑바로 놓여요.',
    tips: [
      '눈금을 열둘로 늘리려면 둘의 합을 30 으로 맞춰요. 4 와 26 이면 시계의 눈금이 돼요.',
      '바늘은 위를 보게 그려 두고 g 를 돌려요. 북쪽이 오른쪽으로 40도 기울었으면 rotate(40 32 32) 예요.',
    ],
    code: `<svg viewBox="0 0 64 64" width="120" height="120"
  role="img" aria-label="나침반">
  <circle cx="32" cy="32" r="26" fill="#fff"
    stroke="#5d6b86" stroke-width="5" />
  <circle cx="32" cy="32" r="20" fill="none"
    stroke="#5d6b86" stroke-width="4" pathLength="360"
    stroke-dasharray="8 82" stroke-dashoffset="4" />
  <g transform="rotate(40 32 32)">
    <path d="M32 13l6 19H26z" fill="#f2604b" />
    <path d="M32 51l-6-19h12z" fill="#7d97c0" />
  </g>
</svg>`,
    see: ['make-svg-clock', 'make-svg-map-pin', 'svg-pathlength', 'svg-transform', 'css:stroke-dasharray'],
    kw: '방향 동서남북 방위 길찾기 탐험 둘러보기 compass 눈금그리기',
  },
  {
    id: 'make-svg-tent', name: '텐트', ko: '양쪽으로 젖힌 문', cat: 'mdraw', lv: 2, kind: 'make',
    easy: '세모 안에 어두운 문을 내고 양쪽으로 젖힌 천을 굽은 선으로 그린 텐트예요. 캠핑장 안내에 하나 두면 글보다 먼저 눈에 들어와요.',
    pro: 'q 의 조절점은 선이 지나는 점이 아니라 선을 끌어당기는 점이에요. 왼쪽 천은 꼭대기에서 왼쪽 아래로 가는 선을 가운데 쪽으로 당겼어요. 그래서 위는 모이고 아래만 벌어져요. 오른쪽 천은 가로 수의 빼기 기호만 뒤집었어요. 조절점을 두 끝 사이에 똑바로 두면 곧은 선이 돼요.',
    tips: [
      '얼마나 휠지 고칠 때는 조절점 자리에 작은 circle 을 잠깐 그려 둬요. 어디로 당기는지 보여요.',
      '문 안쪽은 검정 대신 짙은 남색으로 칠했어요. 옆의 노랑과 덜 부딪혀요.',
    ],
    code: `<svg viewBox="0 0 64 64" width="120" height="120"
  role="img" aria-label="텐트">
  <path d="M5 57h54" stroke="#2fa56f"
    stroke-width="5" stroke-linecap="round" />
  <path d="M27 5l5 8 5-8" fill="none" stroke="#a9713d"
    stroke-width="4" stroke-linecap="round" />
  <path d="M32 10l25 45H7z" fill="#ffb01f" />
  <path d="M32 26l14 29H18z" fill="#26365f" />
  <path fill="#ffd98a"
    d="M32 26q0 20-7 29h-7zM32 26q0 20 7 29h7z" />
</svg>`,
    see: ['make-svg-house', 'make-svg-mountain', 'svg-path-q', 'svg-path-curve', 'css:make-tent'],
    kw: '캠핑 야영 캠핑장 글램핑 숙소 tent 천막 곡선 커튼',
  },
  {
    id: 'make-svg-house', name: '집', ko: '굵은 선 하나로 지붕', cat: 'mdraw', lv: 2, kind: 'make',
    easy: '꺾은선 하나를 굵게 그어 지붕을 얹은 집이에요. 처음 화면으로 가는 단추나 숙소 표시에 써요.',
    pro: 'polyline 은 점을 차례로 잇고 끝을 닫지 않아요. polygon 은 마지막 점에서 첫 점까지 저절로 이어요. 지붕은 아래가 열려 있어야 해서 polyline 을 썼어요. 닫지 않은 선도 안쪽은 칠해져서, fill="none" 을 빼면 지붕 안이 까만 세모로 차요.',
    tips: [
      '벽을 먼저, 지붕을 나중에 그려야 처마가 벽을 덮어요.',
      '처음 화면으로 가는 링크에 이 그림만 두면 이름이 ‘집’ 이 돼요. a 에 aria-label="처음 화면" 을 적어요.',
    ],
    code: `<svg viewBox="0 0 64 64" width="120" height="120"
  role="img" aria-label="집">
  <path d="M12 30l20-17 20 17v28H12z" fill="#ffd98a" />
  <path d="M19 58V41h11v17z" fill="#a9713d" />
  <rect x="36" y="38" width="10" height="10" fill="#4c7dff" />
  <polyline points="6,32 32,10 58,32" fill="none" stroke="#f2604b"
    stroke-width="7" stroke-linecap="round" stroke-linejoin="round" />
</svg>`,
    see: ['make-svg-tent', 'make-svg-arrow', 'svg-polyline', 'svg-polygon', 'aria-label', 'css:make-house'],
    kw: '홈 처음화면 메인으로 숙소 민박 펜션 home house 지붕',
  },
  {
    id: 'make-svg-search', name: '돋보기', ko: '찾기 아이콘', cat: 'mdraw', lv: 2, kind: 'make',
    easy: '동그라미에 45도로 뻗은 손잡이를 단 돋보기예요. 찾기 칸이나 찾기 단추에 그대로 가져다 써요.',
    pro: '동그라미의 오른쪽 아래 45도 자리는 한가운데에서 가로와 세로로 반지름의 0.7 배쯤 간 곳이에요. 반지름 17 에 선 굵기의 절반 3 을 더하면 테두리의 바깥은 20 이에요. 20 의 0.7 배는 14 라서 26 에 더하면 40 이에요. 손잡이는 거기에 맞닿게 41 에서 시작해요.',
    tips: [
      '글 없이 그림만 넣은 단추는 svg 에 aria-hidden="true" 를, button 에 aria-label="찾기" 를 적어요.',
      '손잡이를 테두리보다 굵게 하면 작은 크기에서도 잘 보여요. 여기서는 6 과 8 이에요.',
    ],
    code: `<svg viewBox="0 0 64 64" width="120" height="120"
  role="img" aria-label="돋보기">
  <circle cx="26" cy="26" r="17" fill="#dbe7ff"
    stroke="#4c7dff" stroke-width="6" />
  <path d="M41 41l15 15" stroke="#4c7dff"
    stroke-width="8" stroke-linecap="round" />
</svg>`,
    see: ['make-search-form', 'svg-circle', 'svg-line', 'svg-a11y', 'css:make-search-box', 'css:make-magnifier'],
    kw: '검색 찾기 서치 search magnifier 확대 검색창 조회 찾아보기',
  },
  {
    id: 'make-svg-bell', name: '종', ko: '알림이 온 종', cat: 'mdraw', lv: 3, kind: 'make',
    easy: '종의 어깨를 동그랗게 도려내고 그 자리에 빨간 점을 놓은 알림 아이콘이에요. 빨간 점은 새 알림이 있다는 뜻이에요.',
    pro: 'mask 는 안에 그린 그림의 밝기로 어디를 보일지 정해요. 흰 곳은 보이고, 까만 곳은 안 보이고, 회색은 그만큼 비쳐요. 흰 네모를 넓게 깔고 도려낼 자리만 까만 동그라미로 덮었어요. 도려낸 띠는 투명해서 바탕이 희든 어둡든 점이 종에서 떨어져 보여요.',
    tips: [
      '점에 흰 테두리를 두르는 방법은 바탕이 희지 않으면 테가 그대로 드러나요.',
      '흰 네모를 빼먹으면 종이 통째로 사라져요. mask 의 빈 곳은 까만 곳과 같아요.',
      '색이 있는 점만으로는 낭독기가 몰라요. aria-label 에 새 알림이 있다고 적어요.',
    ],
    code: `<svg viewBox="0 0 64 64" width="120" height="120"
  role="img" aria-label="새 알림이 있어요">
  <mask id="bell-cut">
    <rect width="64" height="64" fill="#fff" />
    <circle cx="48" cy="15" r="13" />
  </mask>
  <path mask="url(#bell-cut)" fill="#ffb01f"
    d="M32 5c-12 0-18 9-18 20 0 10-3 16-8 20h52c-5-4-8-10-8-20
      0-11-6-20-18-20z" />
  <path d="M25 50a7 7 0 0 0 14 0z" fill="#ffb01f" />
  <circle cx="48" cy="15" r="9" fill="#f2604b" />
</svg>`,
    see: ['make-svg-mail', 'svg-mask', 'svg-clippath', 'css:vs-mask-clip', 'css:make-badge'],
    kw: '알림 새소식 통보 알람 배지 bell notification 도려내기 빨간점',
  },
  {
    id: 'make-svg-heart', name: '하트', ko: '반원 둘과 뾰족한 끝', cat: 'mdraw', lv: 2, kind: 'make',
    easy: '반원 둘을 나란히 얹고 아래를 뾰족하게 모은 하트예요. 찜한 여행지나 좋아요 단추에 써요.',
    pro: '호의 반지름이 두 점을 잇기에 모자라면, 브라우저가 딱 닿을 때까지 키워서 반원으로 그려요. 그래서 반지름에는 1 만 적고 끝점만 정했어요. 셈해서 적으면 14.85 쯤이에요. 45도 돌린 네모의 위쪽 두 변에 반원을 하나씩 붙인 모양이에요.',
    tips: [
      '크기를 바꿀 때는 21 을 모두 같은 수로 고쳐요. 하나만 고치면 한쪽이 찌그러져요.',
      '빈 하트는 같은 d 에 fill="none" 과 stroke 를 적어요. 누를 때 둘을 바꿔 보여 주면 찜 단추가 돼요.',
    ],
    code: `<svg viewBox="0 0 64 64" width="120" height="120"
  role="img" aria-label="하트">
  <path fill="#f2604b"
    d="M32 57l-21-21a1 1 0 0 1 21-21 1 1 0 0 1 21 21z" />
</svg>`,
    see: ['make-svg-star', 'svg-path-arc', 'char-heart', 'css:make-heart', 'css:make-btn-like', 'js:make-like'],
    kw: '좋아요 찜 즐겨찾기 사랑 관심 heart like 위시리스트 반원그리기',
  },
  {
    id: 'make-svg-star', name: '별', ko: '한 붓으로 그린 별', cat: 'mdraw', lv: 2, kind: 'make',
    easy: '점 다섯을 하나씩 건너뛰며 이어 한 붓으로 그린 별이에요. 별점이나 추천, 즐겨찾기 표시에 써요.',
    pro: 'points 에 적은 점은 위, 오른쪽 아래, 왼쪽, 오른쪽, 왼쪽 아래 차례예요. 선이 서로 엇갈리며 별이 되고, 마지막 점에서 첫 점까지는 polygon 이 이어 줘요. 가운데 오각형도 칠해지는 것은 fill-rule 의 초깃값이 nonzero 라서예요. evenodd 로 바꾸면 그 오각형만 비어요.',
    tips: [
      '다섯 점은 한가운데에서 28 떨어진 자리를 72도마다 찍은 거예요. 크기는 width 로 바꾸고 점은 그대로 둬요.',
      '반만 찬 별은 회색 별 위에 노란 별을 겹치고, 노란 별만 clipPath 로 반을 잘라서 만들어요.',
    ],
    code: `<svg viewBox="0 0 64 64" width="120" height="120"
  role="img" aria-label="별">
  <polygon points="32,6 48.5,56.7 5.4,25.3 58.6,25.3 15.5,56.7"
    fill="#ffb01f" stroke="#ffb01f"
    stroke-width="4" stroke-linejoin="round" />
</svg>`,
    see: ['make-svg-heart', 'make-svg-lightning', 'make-star-rating', 'svg-points', 'css:fill-rule', 'css:make-star'],
    kw: '별점 평점 즐겨찾기 추천 리뷰 star 별그리기 오각별 반별',
  },
  {
    id: 'make-svg-arrow', name: '화살표', ko: '곧은 선과 꺾은선', cat: 'mdraw', lv: 2, kind: 'make',
    easy: '곧은 선 끝에 꺾은선을 얹은 화살표예요. 다음으로 넘기는 단추나 더 보기 링크에 써요.',
    pro: 'stroke-linejoin 은 선이 꺾이는 자리의 모양을 정해요. 초깃값 miter 는 바깥 모서리를 뾰족하게 늘여서, 90도로 꺾이면 점에서 굵기의 0.7 배만큼 튀어나와요. round 는 어느 각도로 꺾여도 굵기의 절반만 나가요. 그래서 선 끝의 round 와 짝을 맞추면 끝이 모두 똑같이 둥글어요.',
    tips: [
      '방향마다 새로 그리지 않아요. path 에 transform="rotate(90 32 32)" 를 적으면 아래를 봐요.',
      '아랍어처럼 오른쪽에서 왼쪽으로 읽는 화면에서는 다음 화살표가 왼쪽을 봐야 해요.',
    ],
    code: `<svg viewBox="0 0 64 64" width="120" height="120"
  role="img" aria-label="오른쪽 화살표">
  <path d="M10 32h43M34 13l19 19-19 19" fill="none" stroke="#4c7dff"
    stroke-width="7" stroke-linecap="round" stroke-linejoin="round" />
</svg>`,
    see: ['make-svg-check', 'svg-miterlimit', 'svg-marker', 'char-arrow', 'css:make-arrow', 'css:make-btn-arrow'],
    kw: '다음 이전 더보기 방향 arrow 오른쪽 넘기기 꺾쇠 링크화살표',
  },
  {
    id: 'make-svg-check', name: '체크 표시', ko: '한 번 꺾은 45도 선', cat: 'mdraw', lv: 2, kind: 'make',
    easy: '초록 동그라미 위에 흰 선을 한 번 꺾어 그은 체크 표시예요. 예약이 끝났다는 알림이나 챙긴 준비물에 써요.',
    pro: '소문자 l 뒤에 가로와 세로를 같은 크기로 적으면 언제나 45도예요. 오른쪽 아래로 9 만큼 간 다음 오른쪽 위로 18 만큼 가요. 긴 쪽을 짧은 쪽의 두 배로 두면 눈에 익은 체크 모양이 돼요. 꺾이는 점은 한가운데보다 왼쪽에 둬야 전체가 가운데로 보여요.',
    tips: [
      '18-18 은 18 과 -18 을 붙여 쓴 거예요. d 에서는 빼기 기호가 띄어쓰기를 대신해요.',
      '초록과 빨강만으로 뜻을 나누지 않아요. 체크와 가위표처럼 모양도 다르게 해요.',
    ],
    code: `<svg viewBox="0 0 64 64" width="120" height="120"
  role="img" aria-label="완료">
  <circle cx="32" cy="32" r="27" fill="#2fa56f" />
  <path d="M19 33l9 9 18-18" fill="none" stroke="#fff"
    stroke-width="6" stroke-linecap="round" stroke-linejoin="round" />
</svg>`,
    see: ['make-svg-menu', 'make-svg-arrow', 'svg-path-relative', 'char-check', 'css:make-check', 'css:make-check-draw'],
    kw: '완료 확인 성공 예약완료 체크마크 check done 통과 브이표시',
  },
  {
    id: 'make-svg-menu', name: '메뉴와 닫기', ko: '세 줄과 가위표', cat: 'mdraw', lv: 2, kind: 'make',
    easy: '메뉴를 여는 세 줄과 닫는 가위표 한 벌이에요. 단추 하나에서 번갈아 보여 줄 때 써요.',
    pro: '둘을 같은 viewBox 와 같은 굵기로 그려 두면 바꿔 끼워도 자리가 튀지 않아요. 45도로 기운 선은 가로로 간 길이보다 1.4 배 길어요. 그래서 가위표는 40 이 아니라 28 만 갔어요. 실제 길이는 세 줄과 같은 40 쯤이에요. 가위표도 40 을 가면 훨씬 커 보여요.',
    tips: [
      '단추에 넣을 때는 button 에 이름과 aria-expanded 를 적고, 안의 svg 에는 aria-hidden="true" 를 적어요.',
      '선 세 개의 틈이 선 굵기보다 좁으면 작은 화면에서 한 덩어리로 뭉개져요.',
    ],
    code: `<svg viewBox="0 0 64 64" width="96" height="96"
  role="img" aria-label="메뉴">
  <path d="M12 17h40M12 32h40M12 47h40" stroke="#4c7dff"
    stroke-width="6" stroke-linecap="round" />
</svg>
<svg viewBox="0 0 64 64" width="96" height="96"
  role="img" aria-label="닫기">
  <path d="M18 18l28 28M46 18L18 46" stroke="#4c7dff"
    stroke-width="6" stroke-linecap="round" />
</svg>`,
    see: ['make-side-menu', 'aria-expanded', 'svg-viewbox', 'make-svg-check', 'css:make-menu-icon', 'css:make-hamburger'],
    kw: '햄버거메뉴 삼선 엑스 닫기단추 전체메뉴 close 여닫기 x표시',
  },
  {
    id: 'make-svg-lock', name: '자물쇠', ko: '몸통 뒤에 숨긴 고리', cat: 'mdraw', lv: 2, kind: 'make',
    easy: '고리를 먼저 그리고 그 위에 몸통을 얹은 자물쇠예요. 비밀번호 칸이나 회원만 보는 글에 써요.',
    pro: '고리는 위로 곧게 올라가 반원을 돌고 다시 곧게 내려오는 선 하나예요. 두 기둥 사이가 24 이고 반지름이 12 라 딱 반원이 돼요. 반원의 끝은 곧은 선과 방향이 같아서 꺾인 자리가 안 보여요. 고리의 두 끝은 몸통 안으로 4 만큼 더 내려가 있어서, 몸통이 덮으면 이음매가 사라져요.',
    tips: [
      '열린 자물쇠는 마지막의 v12 만 지우면 돼요. 고리의 한쪽이 몸통에서 떨어져요.',
      '자물쇠는 안전하다는 약속으로도 읽혀요. 정말로 잠긴 것에만 붙여요.',
    ],
    code: `<svg viewBox="0 0 64 64" width="120" height="120"
  role="img" aria-label="자물쇠">
  <path d="M20 32V20a12 12 0 0 1 24 0v12" fill="none"
    stroke="#5d6b86" stroke-width="6" />
  <rect x="11" y="28" width="42" height="31" rx="7" fill="#ffb01f" />
  <circle cx="32" cy="40" r="4.5" fill="#26365f" />
  <path d="M32 40v9" stroke="#26365f"
    stroke-width="4" stroke-linecap="round" />
</svg>`,
    see: ['make-svg-user', 'make-password-change', 'svg-path-arc', 'svg-path-hv', 'css:make-lock'],
    kw: '비밀번호 잠금 로그인 보안 비공개 lock 잠긴글 열쇠구멍 회원전용',
  },
  {
    id: 'make-svg-user', name: '사람', ko: '머리와 어깨', cat: 'mdraw', lv: 2, kind: 'make',
    easy: '동그란 머리 아래에 반쯤 잘린 타원을 둔 사람이에요. 로그인 단추나 내 정보, 사진이 없는 얼굴 자리에 써요.',
    pro: '어깨 타원은 한가운데의 y 가 66 이라 아래 절반이 viewBox 밖에 있어요. 문서에 넣은 svg 는 overflow 가 hidden 이라 밖으로 나간 곳을 잘라 줘요. 그래서 반쪽짜리 모양을 따로 그리지 않아도 돼요. overflow 를 visible 로 바꾸면 잘렸던 아래쪽이 그림 밖으로 나와요.',
    tips: [
      '굵은 테두리나 그림자가 끝에서 잘려 보이는 것도 같은 까닭이에요. 안쪽으로 옮기거나 viewBox 를 넓혀요.',
      '동그란 얼굴 자리로 쓰려면 svg 에 바탕색과 border-radius: 50% 를 줘요. 안의 그림도 동그랗게 잘려요.',
    ],
    code: `<svg viewBox="0 0 64 64" width="120" height="120"
  role="img" aria-label="사람">
  <circle cx="32" cy="21" r="14" fill="#4c7dff" />
  <ellipse cx="32" cy="66" rx="27" ry="26" fill="#4c7dff" />
</svg>`,
    see: ['make-svg-lock', 'svg-ellipse', 'svg-viewbox', 'css:make-avatar', 'css:overflow-hidden'],
    kw: '사용자 회원 프로필 로그인 내정보 계정 user avatar 기본얼굴 마이페이지',
  },
  {
    id: 'make-svg-mail', name: '편지 봉투', ko: '접은 자리가 보이는 봉투', cat: 'mdraw', lv: 2, kind: 'make',
    easy: '파란 네모 위에 흰 꺾은선을 그어 접은 자리를 낸 봉투예요. 이메일 링크나 문의하기 단추에 붙이면 뜻이 바로 통해요.',
    pro: '꺾은선은 네모의 모서리가 아니라 안쪽으로 8 만큼 들어온 곳에서 시작해요. 네모의 모서리는 7 만큼 둥글게 깎여 있고, 선의 둥근 끝은 굵기의 절반만큼 더 나가요. 모서리부터 그으면 흰 선이 봉투 밖으로 비어져 나와요. 둘레에 틈을 남기면 작게 줄여도 접은 자리가 또렷해요.',
    tips: [
      '흰 선은 파란 네모 위에만 있어서, 뒤의 바탕이 희든 어둡든 봉투가 똑같이 보여요.',
      '이메일 링크에 그림만 넣을 때는 a 에 aria-label="이메일 보내기" 처럼 할 일을 적어요.',
    ],
    code: `<svg viewBox="0 0 64 64" width="120" height="120"
  role="img" aria-label="편지 봉투">
  <rect x="5" y="12" width="54" height="40" rx="7" fill="#4c7dff" />
  <path d="M13 22l19 15 19-15" fill="none" stroke="#fff"
    stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />
</svg>`,
    see: ['make-svg-bell', 'make-contact-form', 'svg-rect', 'svg-rx-ry', 'css:make-airmail', 'css:stroke-linecap'],
    kw: '이메일 메일 문의하기 연락처 쪽지 받은편지함 mail envelope 뉴스레터',
  },
  {
    id: 'make-svg-calendar', name: '달력', ko: '날짜가 적힌 한 장', cat: 'mdraw', lv: 2, kind: 'make',
    easy: '빨간 머리와 고리 둘, 큰 날짜를 넣은 달력 한 장이에요. 떠나는 날이나 일정 단추에 써요.',
    pro: 'text 의 x 와 y 는 네모처럼 왼쪽 위 모서리가 아니라 글자가 앉는 밑줄의 시작점이에요. text-anchor 를 middle 로 적으면 x 가 글자의 한가운데가 돼요. 그래서 날짜가 한 자리든 두 자리든 늘 가운데에 놓여요. 세로는 밑줄이 기준이라 숫자의 키를 보고 y 를 정해요.',
    tips: [
      '글자 모양은 보는 기기의 글꼴을 따라가요. 글꼴마다 너비가 달라서 x 를 눈대중으로 맞추면 어긋나요.',
      '날짜를 JS 로 바꿀 때는 aria-label 도 같이 고쳐요. role="img" 안의 글자는 낭독기가 따로 읽지 않아요.',
    ],
    code: `<svg viewBox="0 0 64 64" width="120" height="120"
  role="img" aria-label="12월 24일">
  <rect x="7" y="11" width="50" height="47" rx="7" fill="#dbe7ff" />
  <path fill="#f2604b"
    d="M7 27v-9a7 7 0 0 1 7-7h36a7 7 0 0 1 7 7v9z" />
  <path d="M20 6v9M44 6v9" stroke="#5d6b86"
    stroke-width="5" stroke-linecap="round" />
  <text x="32" y="51" text-anchor="middle" fill="#26365f"
    font-family="sans-serif" font-size="22" font-weight="700">24</text>
</svg>`,
    see: ['make-calendar', 'time', 'svg-text', 'svg-dominant-baseline', 'css:text-anchor', 'js:make-calendar'],
    kw: '날짜 일정 스케줄 예약일 출발일 캘린더 calendar 디데이 글자가운데',
  },
  {
    id: 'make-svg-clock', name: '시계', ko: '10시 10분의 두 바늘', cat: 'mdraw', lv: 2, kind: 'make',
    easy: '두 바늘을 모두 12시 쪽으로 그린 다음 시각만큼 돌린 시계예요. 여는 시간이나 걸리는 시간 옆에 두면 좋아요.',
    pro: '긴바늘은 1분에 6도, 짧은바늘은 1시간에 30도를 돌아요. 10분이면 긴바늘은 60도예요. 짧은바늘은 10시의 300도에서 10분만큼 더 가요. 1시간에 30도니까 1분에는 0.5도이고, 10분이면 5도예요. 그래서 305도예요. 바늘 끝의 좌표를 셈하지 않고 rotate 의 첫 수만 바꾸면 돼요.',
    tips: [
      '짧은바늘을 정각 자리에 두고 긴바늘만 돌리면 있을 수 없는 시각이 돼요. 둘을 같이 돌려요.',
      '움직이는 시계는 JS 로 이 각도만 고치면 돼요. 바늘을 새로 그리지 않아요.',
    ],
    code: `<svg viewBox="0 0 64 64" width="120" height="120"
  role="img" aria-label="10시 10분">
  <circle cx="32" cy="32" r="26" fill="#fff"
    stroke="#4c7dff" stroke-width="5" />
  <path d="M32 11v4M53 32h-4M32 53v-4M11 32h4"
    stroke="#7d97c0" stroke-width="3" />
  <g stroke="#26365f" stroke-linecap="round">
    <path d="M32 32V21" stroke-width="5" transform="rotate(305 32 32)" />
    <path d="M32 32V16" stroke-width="4" transform="rotate(60 32 32)" />
  </g>
  <circle cx="32" cy="32" r="3.5" fill="#f2604b" />
</svg>`,
    see: ['make-svg-compass', 'svg-transform', 'svg-line', 'time', 'css:make-clock', 'js:make-clock'],
    kw: '시간 영업시간 소요시간 운영시간 대기시간 clock 시침 분침 각도계산',
  },
  {
    id: 'make-svg-battery', name: '배터리', ko: '너비가 곧 남은 양', cat: 'mdraw', lv: 2, kind: 'make',
    easy: '초록 네모의 너비로 남은 양을 보여 주는 배터리예요. 꽉 찬 너비가 40 이고 지금은 30 이라 75% 예요.',
    pro: '다 찼을 때의 너비를 40 으로 잡으면 1% 는 0.4 예요. 남은 양에 0.4 를 곱해 width 에 적으면 돼요. x 는 그대로 두고 width 만 바꾸면 왼쪽에서부터 차올라요. rect 의 width 는 CSS 속성이기도 해서, transition 을 걸고 CSS 에서 바꾸면 부드럽게 차요.',
    tips: [
      'width 가 0 이면 네모가 아예 안 그려져요. 1% 도 너무 가늘어서 가장 작은 너비를 정해 두면 좋아요.',
      '얼마 안 남으면 빨강으로 바꾸되 숫자도 같이 보여 줘요. 색만으로는 놓치는 사람이 있어요.',
    ],
    code: `<svg viewBox="0 0 64 64" width="120" height="120"
  role="img" aria-label="배터리 75%">
  <rect x="4" y="18" width="50" height="28" rx="7"
    fill="none" stroke="#5d6b86" stroke-width="4" />
  <path d="M60 28v8" stroke="#5d6b86"
    stroke-width="5" stroke-linecap="round" />
  <rect x="9" y="23" width="30" height="18" rx="3" fill="#2fa56f" />
</svg>`,
    see: ['make-svg-gauge', 'svg-rect', 'meter', 'css:make-battery', 'css:transition', 'js:battery'],
    kw: '충전 잔량 남은양 퍼센트 보조배터리 battery 전원 채우기 진행률',
  },
  {
    id: 'make-svg-wifi', name: '와이파이', ko: '점 하나와 호 셋', cat: 'mdraw', lv: 2, kind: 'make',
    easy: '맨 아래 점에서 반지름을 12 씩 키운 호 셋을 그린 신호 표시예요. 숙소나 카페에서 인터넷이 된다는 것을 글 없이 알려 줘요.',
    pro: '맨 아래 점은 circle 이 아니라 길이가 0 인 선이에요. stroke-linecap 이 round 면 길이가 0 이어도 양 끝의 둥근 모양이 남아 점이 돼요. 그래서 호와 같은 묶음에 두고 색을 물려받게 했고, 굵기만 9 로 키웠어요. 초깃값 butt 로 두면 아무것도 안 그려져요.',
    tips: [
      '신호가 약할 때는 바깥 호를 지우지 말고 opacity 로 흐리게 해요. 그래야 셋 가운데 몇 칸인지 보여요.',
      '호의 두 끝은 점에서 왼쪽 위와 오른쪽 위로 45도 자리예요. 반지름의 0.7 배씩 옆으로, 위로 간 곳이에요.',
    ],
    code: `<svg viewBox="0 0 64 64" width="120" height="120"
  role="img" aria-label="와이파이">
  <g fill="none" stroke="#4c7dff"
    stroke-width="6" stroke-linecap="round">
    <path d="M6.5 25a36 36 0 0 1 51 0" />
    <path d="M15 33.5a24 24 0 0 1 34 0" />
    <path d="M23.5 42a12 12 0 0 1 17 0" />
    <path d="M32 51h0" stroke-width="9" />
  </g>
</svg>`,
    see: ['make-svg-search', 'svg-path-arc', 'svg-g', 'css:stroke-linecap', 'css:make-wifi', 'js:event-online'],
    kw: '무선인터넷 신호세기 와이파이존 wifi 연결상태 네트워크 점찍기',
  },
  {
    id: 'make-svg-line-chart', name: '꺾은선그래프', ko: '닷새 동안의 기온', cat: 'mdraw', lv: 3, kind: 'make',
    easy: '닷새 동안의 기온을 점으로 찍고 이은 그래프예요. 오르고 내리는 흐름을 보여 줄 때 써요.',
    pro: 'marker 는 선의 점마다 놓을 작은 그림이에요. marker-start 는 첫 점, marker-mid 는 사이의 점, marker-end 는 끝 점에 놓아요. 그래서 points 만 고쳐도 동그라미가 따라와요. marker 의 크기는 선 굵기의 몇 배인지로 적어요. 굵기가 2.5 이고 2.4 배라서 너비는 6 이에요.',
    tips: [
      'SVG 의 y 는 아래로 갈수록 커져요. 여기서는 84 에서 기온의 세 배를 빼서 더운 날이 위로 가게 했어요.',
      'marker 는 제 viewBox 밖으로 넘친 곳을 잘라요. 동그라미가 그 안에 다 들어가게 그려요.',
    ],
    code: `<svg viewBox="0 0 120 80" width="240" height="160"
  role="img"
  aria-label="제주 기온: 월 14도, 화 18도, 수 16도, 목 22도, 금 19도">
  <marker id="temp-dot" viewBox="0 0 8 8" refX="4" refY="4"
    markerWidth="2.4" markerHeight="2.4">
    <circle cx="4" cy="4" r="4" fill="#f2604b" />
  </marker>
  <path d="M16 42v24M38 30v36M60 50v16M82 18v48M104 27v39"
    stroke="#7d97c0" stroke-dasharray="2 2" />
  <polyline points="16,42 38,30 60,36 82,18 104,27"
    fill="none" stroke="#f2604b" stroke-width="2.5"
    marker-start="url(#temp-dot)" marker-mid="url(#temp-dot)"
    marker-end="url(#temp-dot)" />
  <g fill="currentColor" font-size="7" text-anchor="middle">
    <text x="16" y="35">14도</text>
    <text x="38" y="23">18도</text>
    <text x="60" y="47">16도</text>
    <text x="82" y="11">22도</text>
    <text x="104" y="20">19도</text>
    <text x="16 38 60 82 104" y="76">월화수목금</text>
  </g>
</svg>`,
    see: ['make-svg-area-chart', 'make-svg-bar-chart', 'make-svg-thermometer', 'svg-marker', 'svg-polyline', 'js:make-line-chart'],
    kw: '선그래프 추이 변화 그래프그리기 라인차트 linechart 날씨그래프 점마다표시',
  },
  {
    id: 'make-svg-bar-chart', name: '막대그래프', ko: '굵은 선으로 세운 막대', cat: 'mdraw', lv: 3, kind: 'make',
    easy: '도시마다 내린 비를 굵은 선의 길이로 보여 주는 그래프예요. 여러 곳의 많고 적음을 나란히 견줄 때 써요.',
    pro: 'rect 는 왼쪽 위에서 시작해서, 높이를 바꿀 때마다 y 도 같이 셈해야 해요. 굵은 선은 바닥에서 시작해 위로 그으니 v 뒤의 수 하나가 곧 값이에요. 비가 48mm 면 위로 48 을 가요. SVG 에서는 위가 빼기 쪽이라 앞에 빼기 기호를 붙여요.',
    tips: [
      '선의 끝을 둥글게 하면 굵기의 절반만큼 더 길어져요. 길이가 값과 어긋나니 끝은 그대로 둬요.',
      '막대의 바닥은 꼭 0 이어야 해요. 20 에서 시작하면 작은 차이가 몇 배로 커 보여요.',
    ],
    code: `<svg viewBox="0 0 120 80" width="240" height="160"
  role="img"
  aria-label="비 온 양: 서울 24mm, 부산 40mm, 제주 48mm, 강릉 32mm">
  <g stroke="#4c7dff" stroke-width="16">
    <path d="M20 66v-24" />
    <path d="M47 66v-40" />
    <path d="M74 66v-48" stroke="#ffb01f" />
    <path d="M101 66v-32" />
  </g>
  <path d="M6 66h108" stroke="#7d97c0" />
  <g fill="currentColor" font-size="7" text-anchor="middle">
    <text x="20" y="39">24</text>
    <text x="47" y="23">40</text>
    <text x="74" y="15" font-weight="700">48mm</text>
    <text x="101" y="31">32</text>
    <text x="20" y="76">서울</text>
    <text x="47" y="76">부산</text>
    <text x="74" y="76">제주</text>
    <text x="101" y="76">강릉</text>
  </g>
</svg>`,
    see: ['make-svg-line-chart', 'make-svg-donut-chart', 'svg-path-hv', 'svg-text', 'css:make-bar-chart', 'js:make-bar-chart'],
    kw: '바차트 세로막대 비교 통계 강수량 그래프그리기 barchart 순위',
  },
  {
    id: 'make-svg-donut-chart', name: '도넛 그래프', ko: '세 색으로 나눈 고리', cat: 'mdraw', lv: 3, kind: 'make',
    easy: '여행 경비를 세 색으로 나눠 칠한 고리예요. 전체에서 무엇이 얼마나 차지하는지 보여 줄 때 써요.',
    pro: 'pathLength 를 100 으로 적으면 반지름이 얼마든 둘레를 100 으로 쳐요. 그래서 45% 는 45 를 긋고 55 를 띄우면 돼요. 둘째 조각은 앞의 45 를 건너뛴 자리에서 시작해요. stroke-dashoffset 에 100 에서 45 를 뺀 55 를 적으면 거기로 밀려요. 셋째는 앞의 둘을 더한 75 를 빼서 25 예요.',
    tips: [
      'circle 의 선은 3시 자리에서 시작해요. 12시부터 채우려고 묶음째 -90도 돌렸어요.',
      '조각이 여섯을 넘으면 견주기 어려워요. 작은 것을 하나로 묶거나 막대그래프로 바꿔요.',
    ],
    code: `<svg viewBox="0 0 120 64" width="240" height="128"
  role="img" aria-label="여행 경비: 숙소 45%, 밥 30%, 교통 25%">
  <g fill="none" stroke-width="12" transform="rotate(-90 32 32)">
    <circle cx="32" cy="32" r="23" stroke="#4c7dff"
      pathLength="100" stroke-dasharray="45 55" />
    <circle cx="32" cy="32" r="23" stroke="#ffb01f"
      pathLength="100" stroke-dasharray="30 70" stroke-dashoffset="55" />
    <circle cx="32" cy="32" r="23" stroke="#2fa56f"
      pathLength="100" stroke-dasharray="25 75" stroke-dashoffset="25" />
  </g>
  <circle cx="72" cy="18" r="3" fill="#4c7dff" />
  <circle cx="72" cy="32" r="3" fill="#ffb01f" />
  <circle cx="72" cy="46" r="3" fill="#2fa56f" />
  <g fill="currentColor" font-size="8">
    <text x="78" y="21">숙소 45%</text>
    <text x="78" y="35">밥 30%</text>
    <text x="78" y="49">교통 25%</text>
  </g>
</svg>`,
    see: ['make-svg-bar-chart', 'make-svg-gauge', 'svg-pathlength', 'css:stroke-dasharray', 'css:make-donut', 'js:make-pie-chart', 'make-svg-radar-chart'],
    kw: '원그래프 파이차트 비율 퍼센트 구성비 donut piechart 몫 경비나누기',
  },
  {
    id: 'make-svg-area-chart', name: '영역 그래프', ko: '아래를 채운 꺾은선', cat: 'mdraw', lv: 3, kind: 'make',
    easy: '꺾은선 아래를 점점 옅어지는 색으로 채운 그래프예요. 하루 기온처럼 늘었다 줄었다 하는 양을 보여 줄 때 써요.',
    pro: '꺾은선의 점을 다 지난 다음 V 로 바닥까지 내려가고, H 로 첫 점 아래까지 돌아와 닫으면 채울 모양이 돼요. 그라디언트는 x1, y1 에서 x2, y2 쪽으로 색이 바뀌어요. x2 를 0, y2 를 1 로 적으면 위에서 아래로 가요. 아래쪽 stop 의 stop-opacity 를 0 으로 두면 바탕에 스며들어요.',
    tips: [
      '채운 모양에 stroke 를 두르면 바닥과 양옆에도 선이 생겨요. 그래서 윗선은 polyline 으로 따로 그었어요.',
      '바닥은 0도 자리예요. 바닥이 0 이 아니면 채운 넓이가 양을 부풀려 보여요.',
    ],
    code: `<svg viewBox="0 0 120 80" width="240" height="160"
  role="img"
  aria-label="하루 기온: 6시 12도, 10시 18도, 14시 23도, 18시 19도, 22시 14도">
  <linearGradient id="day-fade" x2="0" y2="1">
    <stop offset="0" stop-color="#4c7dff" stop-opacity=".7" />
    <stop offset="1" stop-color="#4c7dff" stop-opacity="0" />
  </linearGradient>
  <path d="M12 42L36 30 60 20 84 28 108 38V66H12z" fill="url(#day-fade)" />
  <polyline points="12,42 36,30 60,20 84,28 108,38" fill="none"
    stroke="#4c7dff" stroke-width="3" stroke-linejoin="round" />
  <path d="M6 66h108" stroke="#7d97c0" />
  <g fill="currentColor" font-size="7" text-anchor="middle">
    <text x="60" y="13" font-weight="700">23도</text>
    <text x="12" y="76">6시</text>
    <text x="36" y="76">10시</text>
    <text x="60" y="76">14시</text>
    <text x="84" y="76">18시</text>
    <text x="108" y="76">22시</text>
  </g>
</svg>`,
    see: ['make-svg-line-chart', 'make-svg-bar-chart', 'svg-lineargradient', 'svg-stop', 'svg-path-hv', 'svg-path-z'],
    kw: '면그래프 에어리어 areachart 추이 그라데이션채우기 하루기온 누적',
  },
  {
    id: 'make-svg-radar-chart', name: '방사형 그래프', ko: '다섯 점수를 한눈에', cat: 'mdraw', lv: 3, kind: 'make',
    easy: '다섯 가지 점수를 다섯 방향으로 뻗어 이은 그래프예요. 여행지마다 무엇이 좋고 아쉬운지 한눈에 보여 줘요.',
    pro: 'viewBox 의 앞 두 수를 너비와 높이의 절반쯤 되는 음수로 적으면 0, 0 이 그림의 한가운데로 와요. 그러면 점의 자리를 가운데에서의 거리와 각도로만 셈하면 돼요. 1점이 8 이라 5점은 40 이에요. 격자는 오각형 하나를 use 로 불러 scale 로 줄인 거예요. 0, 0 을 축으로 줄어서 한가운데가 늘 맞아요.',
    tips: [
      'scale 로 줄이면 선도 같이 가늘어져요. vector-effect="non-scaling-stroke" 가 굵기를 그대로 지켜 줘요.',
      '점수를 놓는 차례만 바꿔도 넓이가 달라져요. 넓이로 순위를 매기지 말고 방향마다 견줘요.',
    ],
    code: `<svg viewBox="-54 -51 108 96" width="180" height="160"
  role="img"
  aria-label="제주 점수: 바다 5점, 맛집 4점, 산책 4점, 교통 2점, 날씨 3점">
  <g fill="none" stroke="#7d97c0">
    <polygon id="five" vector-effect="non-scaling-stroke"
      points="0,-40 38,-12.4 23.5,32.4 -23.5,32.4 -38,-12.4" />
    <use href="#five" transform="scale(.8)" />
    <use href="#five" transform="scale(.6)" />
    <use href="#five" transform="scale(.4)" />
    <use href="#five" transform="scale(.2)" />
  </g>
  <polygon points="0,-40 30.4,-9.9 18.8,25.9 -9.4,12.9 -22.8,-7.4"
    fill="#4c7dff" fill-opacity=".5" stroke="#4c7dff"
    stroke-width="2.5" stroke-linejoin="round" />
  <g fill="currentColor" font-size="7" text-anchor="middle">
    <text y="-43">바다</text>
    <text x="45" y="-11">맛집</text>
    <text x="27" y="41">산책</text>
    <text x="-27" y="41">교통</text>
    <text x="-45" y="-11">날씨</text>
  </g>
</svg>`,
    see: ['make-svg-donut-chart', 'svg-viewbox', 'svg-use', 'svg-polygon', 'css:vector-effect', 'js:math-trig'],
    kw: '레이더차트 거미줄그래프 능력치 스탯 평가 radarchart 오각형 강점약점 비교',
  },
  {
    id: 'make-svg-gauge', name: '계기판', ko: '반원과 바늘', cat: 'mdraw', lv: 3, kind: 'make',
    easy: '반원을 값만큼 칠하고 바늘로 가리키는 계기판이에요. 습도처럼 0 에서 100 까지 끝이 정해진 값에 써요.',
    pro: '바늘은 똑바로 위를 보게 그렸어요. 위는 반원의 딱 가운데라 50% 자리예요. 반원은 180도니까 1% 에 1.8도를 돌고, 0% 인 왼쪽 끝은 -90도예요. 그래서 68 에 1.8 을 곱하고 90 을 빼면 32.4도예요. 파란 호는 pathLength 를 100 으로 적고 68 만 그었어요.',
    tips: [
      '값을 바꿀 때는 바늘의 각도, 호의 길이, 글자, aria-label 넷을 같이 고쳐요.',
      '바늘을 CSS 로 움직이려면 transform-origin 을 60px 62px 로 적어요. 그래야 반원의 한가운데를 축으로 돌아요.',
    ],
    code: `<svg viewBox="0 0 120 84" width="200" height="140"
  role="img" aria-label="습도 68%">
  <g fill="none" stroke-width="12">
    <path d="M14 62a46 46 0 0 1 92 0" stroke="#c3d2ee" />
    <path d="M14 62a46 46 0 0 1 92 0" stroke="#4c7dff"
      pathLength="100" stroke-dasharray="68 100" />
  </g>
  <path d="M60 62V27" stroke="#5d6b86" stroke-width="5"
    stroke-linecap="round" transform="rotate(32.4 60 62)" />
  <circle cx="60" cy="62" r="6" fill="#5d6b86" />
  <text x="60" y="81" fill="currentColor" font-size="12"
    font-weight="700" text-anchor="middle">68%</text>
</svg>`,
    see: ['meter', 'role-meter', 'make-svg-donut-chart', 'make-svg-thermometer', 'svg-pathlength', 'css:transform-origin', 'make-svg-battery'],
    kw: '게이지 미터 속도계 습도 풍속 gauge 반원그래프 목표달성 바늘각도',
  },
  {
    id: 'make-svg-spinner', name: '도는 고리', ko: '불러오는 중 표시', cat: 'mdraw', lv: 2, kind: 'make',
    easy: '옅은 고리 위에서 파란 호가 빙글빙글 도는 표시예요. 얼마나 걸릴지 모르는 일을 기다릴 때 써요.',
    pro: 'SVG 안의 도형은 CSS 로 돌리면 그림의 왼쪽 위를 축으로 크게 돌아요. HTML 요소와 달리 transform-origin 의 초깃값이 0 0 이라서예요. transform-box: fill-box 를 적으면 도형 자신의 네모가 기준이 돼요. 거기에 transform-origin: center 를 더하면 제자리에서 돌아요.',
    tips: [
      'svg 태그를 통째로 돌리면 두 줄이 없어도 돼요. 문서에 놓인 svg 는 저절로 한가운데를 축으로 돌아요.',
      '움직임을 줄인 기기에서는 멈추지 않고 느리게 돌려요. 아예 멈추면 먹통이 된 것처럼 보여요.',
    ],
    code: `<svg viewBox="0 0 64 64" width="120" height="120"
  role="img" aria-label="불러오는 중">
  <g fill="none" stroke-width="8">
    <circle cx="32" cy="32" r="24" stroke="#c3d2ee" />
    <circle class="run" cx="32" cy="32" r="24" stroke="#4c7dff"
      stroke-linecap="round" pathLength="100" stroke-dasharray="28 72" />
  </g>
</svg>`,
    css: `.run {
  transform-box: fill-box;
  transform-origin: center;
  animation: run-round 1s linear infinite;
}

@keyframes run-round {
  to { transform: rotate(360deg); }
}

@media (prefers-reduced-motion: reduce) {
  .run { animation-duration: 4s; }
}`,
    see: ['svg-animatetransform', 'aria-busy', 'css:transform-box', 'css:transform-origin', 'css:make-spinner', 'css:mq-prefers-reduced-motion'],
    kw: '스피너 로딩 로더 로딩중 대기 기다림 loading spinner 빙글빙글 회전축 제자리회전',
  },
  {
    id: 'make-svg-route', name: '지하철 노선도', ko: '갈아타는 역이 하나', cat: 'mdraw', lv: 3, kind: 'make',
    easy: '두 노선이 가운데 역에서 만나는 노선도예요. 지하철 안내나 하루 일정의 차례를 보여 줄 때 써요.',
    pro: '꺾이는 자리를 둥글리려면 모서리 점을 q 의 조절점으로 써요. 모서리에 닿기 조금 전에 멈추고, 모서리를 조절점으로 삼아 굽은 다음, 비스듬한 길 위로 다시 나가요. 조절점이 두 길이 만나는 점이라 들어가고 나가는 방향이 길과 딱 맞아요. 그래서 이음매가 매끄러워요.',
    tips: [
      '역은 노선보다 나중에 그려요. 흰 동그라미가 선을 덮어서 길 위에 역이 놓인 것처럼 보여요.',
      '길은 가로, 세로, 45도로만 그어요. 실제 땅 모양을 따르는 것보다 갈아타는 곳이 잘 보여요.',
    ],
    code: `<svg viewBox="0 0 120 80" width="240" height="160"
  role="img" aria-label="시장에서 두 노선이 만나는 노선도">
  <g fill="none" stroke-width="6">
    <path stroke="#4c7dff" d="M14 22h20q8 0 14 6l24 24q6 6 14 6h20" />
    <path stroke="#ffb01f" d="M14 58h20q8 0 14-6l24-24q6-6 14-6h20" />
  </g>
  <g fill="#fff" stroke="#4c7dff" stroke-width="3">
    <circle cx="14" cy="22" r="5" />
    <circle cx="106" cy="58" r="5" />
    <circle cx="14" cy="58" r="5" stroke="#ffb01f" />
    <circle cx="106" cy="22" r="5" stroke="#ffb01f" />
    <circle cx="60" cy="40" r="8" stroke="#5d6b86" />
  </g>
  <g fill="currentColor" font-size="8" text-anchor="middle">
    <text x="14" y="12">공항</text>
    <text x="106" y="12">호수</text>
    <text x="60" y="26" font-weight="700">시장</text>
    <text x="14" y="74">바다</text>
    <text x="106" y="74">산</text>
  </g>
</svg>`,
    see: ['make-route-steps', 'make-svg-train', 'make-svg-map-pin', 'svg-path-q', 'svg-text', 'css:make-subway-line'],
    kw: '환승 노선 지하철역 길안내 경로 subway 교통 모서리둥글게 일정순서',
  },
  {
    id: 'make-svg-logo', name: '로고', ko: '해와 물결 그림과 이름', cat: 'mdraw', lv: 2, kind: 'make',
    easy: '해와 물결을 담은 네모 옆에 이름을 적은 로고예요. 글자와 색만 바꿔 사이트의 맨 위나 모임 카드에 써요.',
    pro: 'text 는 보는 기기에 있는 글꼴로 그려져서 너비가 저마다 달라요. textLength 를 적으면 어떤 글꼴이든 그 너비에 맞춰 늘이거나 줄여요. lengthAdjust 를 spacingAndGlyphs 로 적으면 글자 모양까지 함께 늘어나요. 안 적으면 글자 사이만 벌어지거나 좁아져요.',
    tips: [
      '글자 모양까지 똑같아야 하면 그림 프로그램에서 글자를 path 로 바꿔 넣어요. 그러면 글꼴이 없어도 돼요.',
      '이름의 색을 currentColor 로 두면 둘레의 글자색을 따라가요. 어두운 화면에서도 따로 고치지 않아요.',
    ],
    code: `<svg viewBox="0 0 150 60" width="240" height="96"
  role="img" aria-label="여행 기록">
  <rect x="4" y="6" width="48" height="48" rx="14" fill="#4c7dff" />
  <circle cx="28" cy="23" r="9" fill="#ffd65a" />
  <path d="M13 36q5-5 10 0t10 0 10 0M13 45q5-5 10 0t10 0 10 0" fill="none"
    stroke="#fff" stroke-width="4" stroke-linecap="round" />
  <text x="62" y="39" fill="currentColor" font-size="24"
    font-weight="800" textLength="84"
    lengthAdjust="spacingAndGlyphs">여행 기록</text>
</svg>`,
    see: ['make-logo-list', 'svg-textlength', 'svg-text', 'svg-currentcolor', 'link-icon-svg', 'idea-favicon-set'],
    kw: '심볼 브랜드 워드마크 logo 간판 사이트이름 글자로고 엠블럼',
  },
  {
    id: 'make-svg-signature', name: '손글씨 서명', ko: '저절로 써지는 선', cat: 'mdraw', lv: 3, kind: 'make',
    easy: '펜으로 쓰듯 처음부터 끝까지 저절로 써지는 서명이에요. 편지의 끝이나 소개 글의 이름 자리에 써요.',
    pro: 'stroke-dasharray 에 선 전체의 길이를 적으면 조각 하나가 선을 다 덮어요. stroke-dashoffset 을 그 길이만큼 밀면 조각이 통째로 밀려나 아무것도 안 보여요. 이 값을 0 으로 되돌리면 선이 앞에서부터 나타나요. pathLength 를 1 로 적어 두면 진짜 길이를 재지 않아도 돼요.',
    tips: [
      'M 으로 끊긴 획은 차례로 써지지 않고 한꺼번에 나타나요. 획마다 path 를 나누고 animation-delay 로 차례를 줘요.',
      '움직임을 줄인 기기에서는 다 써진 모습을 바로 보여 줘요.',
    ],
    code: `<svg viewBox="0 0 120 64" width="240" height="128"
  role="img" aria-label="봄의 서명">
  <path class="ink" pathLength="1" fill="none" stroke="#4c7dff"
    stroke-width="3" stroke-linecap="round" stroke-linejoin="round"
    d="M8 40C18 34 29 20 28 10c-1-7-9-3-10 9-1 13-2 28 6 28
      9 0 13-10 7-15 3 6 10 5 14 1-8 1-10 15 0 15 10 0 10-15 0-15
      4 4 10 3 15 0l-3 15c3-12 12-19 11-9l-2 9c3-12 12-19 11-9
      -2 12 6 11 12 3 7-9 15-3 8 6-14 16-52 12-68 9" />
</svg>`,
    css: `.ink {
  stroke-dasharray: 1 2;
  animation: sign 2.5s ease-in-out both;
}

@keyframes sign {
  from { stroke-dashoffset: 1; }
}

@media (prefers-reduced-motion: reduce) {
  .ink { animation: none; }
}`,
    see: ['svg-pathlength', 'css:idea-line-draw', 'css:stroke-dasharray', 'css:animation-delay', 'css:make-check-draw', 'js:make-signature'],
    kw: '서명 사인 싸인 필기 signature 펜글씨 선그리기애니메이션 캘리그라피',
    still: 1,
  },
] satisfies HtmlEntry[]

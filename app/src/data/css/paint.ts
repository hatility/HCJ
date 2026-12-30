// 만들기 · 배경 무늬: 그림 파일 없이 그라디언트만으로 그리는 무늬들
import type { CssEntry } from '../../types'

export default [
  {
    id: 'make-stripes', name: '세로 줄무늬', ko: '바닷가 천막 같은 줄', cat: 'paint', lv: 2, kind: 'make',
    easy: '두 색이 번갈아 서는 줄무늬예요. 그림 파일 없이 배경 한 줄로 그려요. 천막이나 포장지처럼 시원한 느낌을 낼 때 써요.',
    pro: 'repeating-linear-gradient() 에 되풀이할 한 마디만 적어요. 파랑 16px 과 하양 16px 을 더한 32px 이 한 마디예요. 하양의 시작을 0 으로 적으면 앞 색이 끝난 16px 로 맞춰져요. 두 색이 같은 자리에서 바뀌니 번지지 않고 경계가 또렷해요. 90deg 는 색이 오른쪽으로 나아간다는 뜻이고 줄은 그 방향과 직각으로 서요. 빼면 가로줄이 돼요. 240px 에는 일곱 마디 반이 들어가서 양 끝이 모두 파랑이에요.',
    tips: ['굵기를 퍼센트로 적으면 상자의 너비에 따라 소수점이 생겨 줄 사이가 1px 씩 달라져요. px 로 적어요.', '글을 얹을 때는 글 뒤에 한 가지 색 상자를 깔아요. 줄 위에 바로 쓰면 획과 줄이 섞여 읽기 어려워요.'],
    html: `<div class="stripes"></div>`,
    code: `.stripes {
  width: 240px;
  height: 140px;
  border-radius: 14px;
  background: repeating-linear-gradient(90deg, #3f9ae0 0 16px, #fff 0 32px);
}`,
    see: ['fn-repeating-gradient', 'fn-linear-gradient', 'make-diagonal', 'make-plaid', 'make-ruler', 'html:svg-pattern'],
    kw: '스트라이프 줄무늬 배경 세로선 파라솔 어닝 반복무늬 stripes',
  },
  {
    id: 'make-diagonal', name: '빗금', ko: '조심하라는 비스듬한 줄', cat: 'paint', lv: 2, kind: 'make',
    easy: '노랑과 검정이 비스듬히 이어지는 줄이에요. 공사장의 띠처럼 조심하라는 표시나 아직 준비 중인 자리에 써요.',
    pro: 'linear-gradient() 로 정사각형 한 칸을 그려 이어 붙여요. -45deg 는 색이 왼쪽 위로 나아간다는 뜻이라 줄은 오른쪽 위로 기울어요. 색을 25%, 50%, 75% 에서 바꾸면 두 색이 두 번씩 들어가고 이웃한 칸의 줄과 끝이 꼭 맞아요. 경계마다 1% 를 띄워 두 색을 섞으면 비스듬한 끝이 톱니처럼 거칠지 않아요. 줄 하나의 두께는 칸 너비의 0.35배예요. 칸이 48px 이면 17px 쯤이에요.',
    tips: ['45deg 로 바꾸면 반대쪽으로 누워요.', '30도 같은 다른 각도는 칸마다 줄이 어긋나요. 그때는 칸이 필요 없는 repeating-linear-gradient() 로 그려요.', '빗금만으로 뜻을 전하지 않아요. 무엇을 조심해야 하는지 글로도 적어요.'],
    html: `<div class="tape"></div>`,
    code: `.tape {
  width: 240px;
  height: 140px;
  background:
    linear-gradient(
      -45deg, #1b1d22 24.5%, #ffd65a 25.5% 49.5%, #1b1d22 50.5% 74.5%,
      #ffd65a 75.5%
    )
    0 0 / 48px 48px;
}`,
    see: ['fn-linear-gradient', 'fn-repeating-gradient', 'background-size', 'unit-deg', 'make-stripes', 'make-zigzag'],
    kw: '사선 대각선 줄무늬 공사중 경고 띠 해저드 diagonal stripes',
  },
  {
    id: 'make-checkerboard', name: '바둑판무늬', ko: '돗자리 같은 네모 무늬', cat: 'paint', lv: 2, kind: 'make',
    easy: '두 색의 네모가 엇갈려 놓인 무늬예요. 돗자리나 놀이판 같은 배경에 써요. 그림 편집 화면에서 투명한 자리를 나타낼 때도 이 무늬를 깔아요.',
    pro: '48px 칸 하나에 네모 네 개가 들어 있어요. repeating-conic-gradient() 는 칸의 가운데를 돌며 색을 칠해요. 짙은 초록 4분의 1 바퀴, 연한 초록 4분의 1 바퀴를 되풀이하니 마주 보는 두 네모의 색이 같아요. 이 칸을 background-size 로 이어 붙이면 네모 하나는 칸의 절반인 24px 이에요. 색이 바뀌는 자리마다 0.2% 를 섞었어요. 그래야 상자를 조금 키워 그려도 네모의 변이 톱니처럼 어긋나지 않아요.',
    tips: ['칸은 짝수 px 로 적어요. 49px 처럼 홀수면 네모의 크기가 1px 씩 달라져요.', '더 짧게는 #4f7a5a 0 25%, #e4eed9 0 50% 로 적어요. 크기 그대로 그릴 때는 차이가 보이지 않아요.', '한 칸씩 누르거나 말을 놓는 판이면 그리드로 만들어요. 배경은 누른 자리가 몇 번째 칸인지 알려 주지 않아요.'],
    html: `<div class="mat"></div>`,
    code: `.mat {
  width: 240px;
  height: 144px;
  background:
    repeating-conic-gradient(
      #4f7a5a 0 24.8%, #e4eed9 25% 49.8%, #4f7a5a 50%
    )
    0 0 / 48px 48px;
}`,
    see: ['fn-conic-gradient', 'fn-repeating-gradient', 'background-size', 'make-chessboard', 'make-plaid', 'make-brick'],
    kw: '체커보드 체스판 격자 네모 투명 배경 checkerboard',
  },
  {
    id: 'make-dots', name: '물방울무늬', ko: '엇갈려 찍은 동그라미', cat: 'paint', lv: 2, kind: 'make',
    easy: '하얀 점이 엇갈려 찍힌 무늬예요. 우산이나 손수건처럼 귀여운 느낌을 낼 때 써요.',
    pro: 'radial-gradient() 로 40px 칸의 가운데에 점 하나를 찍어요. 반지름 7px 까지 하양이고 8px 부터 투명이에요. 사이의 1px 에서 섞여 동그라미의 끝이 부드러워요. 한 겹만 깔면 점이 바둑돌처럼 줄을 맞춰 서요. 같은 그림을 가로세로로 반 칸인 20px 씩 민 겹을 하나 더 얹으면 네 점의 한가운데에 점이 들어가 엇갈려요.',
    tips: ['circle 을 빼면 점이 칸의 비율대로 찌그러져요. 칸이 정사각형이 아닐 때는 꼭 적어요.', '회색 1px 점을 16px 마다 한 겹만 찍으면 점 찍힌 공책 종이가 돼요.'],
    html: `<div class="dots"></div>`,
    code: `.dots {
  --dot: radial-gradient(circle, #fff 7px, transparent 8px);
  width: 240px;
  height: 140px;
  border-radius: 14px;
  background:
    var(--dot) 0 0 / 40px 40px,
    var(--dot) 20px 20px / 40px 40px,
    #e0607e;
}`,
    see: ['fn-radial-gradient', 'background-position', 'background-size', 'fn-var', 'make-night-sky', 'html:svg-pattern'],
    kw: '도트 땡땡이 점무늬 동그라미 배경 폴카 도트 dots',
  },
  {
    id: 'make-grid-paper', name: '모눈종이', ko: '다섯 칸마다 진한 선', cat: 'paint', lv: 2, kind: 'make',
    easy: '연한 선과 진한 선으로 칸을 나눈 종이예요. 지도나 설계도, 그래프의 밑바탕에 깔아요.',
    pro: '1px 만 칠하고 나머지를 비운 그라디언트가 선 하나예요. background-size 로 12px 마다 되풀이하면 작은 칸이 돼요. 가로선과 세로선에 한 겹씩 써요. 같은 두 겹을 60px 마다 한 번 더 얹으면 다섯 칸마다 진한 선이 서요. 겹은 먼저 적은 것이 위에 놓이니 진한 선을 앞에 적어요. 색과 굵기를 --thin 과 --bold 에 담아 두면 가로선과 세로선을 한 번에 고칠 수 있어요.',
    tips: ['선은 칸의 왼쪽과 위에만 그어져요. 오른쪽과 아래 끝까지 닫으려면 border 를 더해요.', '인쇄할 때 선까지 찍으려면 print-color-adjust: exact 를 적어요. 브라우저는 잉크를 아끼려고 배경을 빼요.'],
    html: `<div class="paper"></div>`,
    code: `.paper {
  --thin: #c3e2f6 1px, transparent 0;
  --bold: #62a8dc 1px, transparent 0;
  width: 240px;
  height: 140px;
  background:
    linear-gradient(var(--bold)) 0 0 / 60px 60px,
    linear-gradient(90deg, var(--bold)) 0 0 / 60px 60px,
    linear-gradient(var(--thin)) 0 0 / 12px 12px,
    linear-gradient(90deg, var(--thin)) 0 0 / 12px 12px,
    #fbfdff;
}`,
    see: ['fn-linear-gradient', 'background-size', 'background', 'print-color-adjust', 'make-ruled-paper', 'make-ruler'],
    kw: '격자 그리드 방안지 설계도 눈금 종이 배경 graph paper',
  },
  {
    id: 'make-ruled-paper', name: '줄 공책', ko: '글줄에 맞춰 그은 선', cat: 'paint', lv: 2, kind: 'make',
    easy: '글이 선 위에 앉는 공책 종이예요. 일기나 쪽지처럼 손으로 쓴 느낌을 낼 때 써요.',
    pro: '줄 높이를 --row 에 담아 line-height 와 background-size 에 같이 적어요. 글도 선도 30px 마다 한 줄이라 글이 길어져도 어긋나지 않아요. 선은 칸 맨 아래의 1px 이고 -3px 로 글자 밑에 바싹 올렸어요. content-box 는 선을 세기 시작하는 자리라 첫 글줄부터 맞아요. 뒤의 border-box 는 칠하는 자리라 선이 종이 끝까지 가요. 붉은 세로선은 너비가 1px 인 겹 하나예요.',
    tips: ['글자 크기를 섞은 줄은 높이가 늘어나 그 뒤의 선과 모두 어긋나요. 한 가지 크기로 써요.', 'textarea 에 깔 때는 background-attachment: local 을 더해요. 글을 올리면 선도 같이 올라가는데, 파이어폭스의 textarea 에서는 아직 안 돼요.', '파이어폭스 120(2023년 11월)부터는 세 브라우저에서 선의 간격을 1lh 로 적어도 돼요. 변수 없이 line-height 를 따라가요.'],
    html: `<p class="note">
  12월 24일 목요일, 맑음<br>
  제주 바다를 걸었어요.<br>
  바람이 세서 모자를<br>
  챙기길 잘했어요.
</p>`,
    code: `.note {
  --row: 30px;
  box-sizing: border-box;
  width: 240px;
  margin: 0;
  padding: 12px 12px 10px 44px;
  background:
    linear-gradient(#ee9a9a 0 0) 32px 0 / 1px 100% no-repeat,
    linear-gradient(transparent calc(100% - 1px), #9cc8ea 0)
      0 -3px / 100% var(--row) content-box border-box,
    #fffdf0;
  line-height: var(--row);
}`,
    see: ['line-height', 'unit-lh', 'background-origin', 'background-attachment', 'make-grid-paper', 'make-corner-fold'],
    kw: '노트 편지지 일기장 밑줄 종이 배경 유선 노트 ruled paper',
  },
  {
    id: 'make-plaid', name: '체크무늬 천', ko: '비치는 줄을 겹친 천', cat: 'paint', lv: 3, kind: 'make',
    easy: '가로줄과 세로줄이 서로 비쳐 보이는 옷감 무늬예요. 목도리나 담요처럼 포근한 느낌을 낼 때 써요.',
    pro: '같은 줄무늬를 한 겹은 세우고 한 겹은 눕혀요. 한 마디는 60px 이에요. 남색 22px, 빈 자리 8px, 노랑 2px, 다시 빈 자리 28px 차례예요. 남색은 55% 만 진해서 바탕의 빨강이 비쳐요. 가로줄과 세로줄이 만나는 네모에서는 남색이 두 번 겹쳐 더 어두워요. 색은 셋만 적었는데 천에는 그보다 많은 색이 보여요.',
    tips: ['흰 바탕에 50% 만 진한 빨강 줄을 같은 간격으로 겹치면 나들이 식탁보 무늬가 돼요.', '두 겹의 각도를 45deg 와 -45deg 로 바꾸면 비스듬히 놓은 천이 돼요.'],
    html: `<div class="plaid"></div>`,
    code: `.plaid {
  --bands: rgb(20 30 80 / 0.55) 0 22px, transparent 0 30px,
    #ffd65a 0 32px, transparent 0 60px;
  width: 240px;
  height: 140px;
  background:
    repeating-linear-gradient(90deg, var(--bands)),
    repeating-linear-gradient(var(--bands)),
    #c8344c;
}`,
    see: ['fn-repeating-gradient', 'vs-opacity-alpha', 'fn-rgb', 'background-blend-mode', 'make-stripes', 'make-checkerboard'],
    kw: '타탄 깅엄 플레이드 담요 목도리 격자 식탁보 plaid',
  },
  {
    id: 'make-brick', name: '벽돌', ko: '한 줄씩 어긋난 벽', cat: 'paint', lv: 3, kind: 'make',
    easy: '줄마다 반 칸씩 밀어 쌓은 벽이에요. 오래된 골목이나 담장 같은 배경에 써요.',
    pro: '벽돌이 아니라 사이의 줄눈을 그려요. conic-gradient() 의 가운데를 3px 30px 에 두고 마지막 4분의 1 바퀴만 칠해요. 칸의 왼쪽 위에 생기는 좁고 긴 네모가 세로 줄눈이에요. 칸의 높이는 벽돌 두 줄인 56px 이에요. 같은 겹을 옆으로 반 칸, 아래로 한 줄 밀어 더하면 벽돌이 어긋나요. 가로 줄눈은 28px 마다 그은 3px 선이에요. 세로 줄눈이 가로 줄눈을 2px 넘어가게 해서 이음매가 벌어지지 않아요.',
    tips: ['크기를 바꿀 때는 세 가지를 지켜요. 칸의 높이는 벽돌 두 줄, 둘째 겹은 반 칸 옆, 한 줄 아래예요.', '글을 얹으려면 벽 위에 어두운 색을 한 겹 깔아요. 줄눈이 글자의 획과 섞이지 않아요.'],
    html: `<div class="brick"></div>`,
    code: `.brick {
  --joint: conic-gradient(at 3px 30px, transparent 75%, #eadfd6 0);
  width: 240px;
  height: 140px;
  background:
    var(--joint) 0 0 / 60px 56px,
    var(--joint) 30px 28px / 60px 56px,
    linear-gradient(#eadfd6 3px, transparent 0) 0 0 / 100% 28px,
    #b5573a;
}`,
    see: ['fn-conic-gradient', 'background-position', 'background-size', 'make-checkerboard', 'make-masonry', 'html:svg-pattern'],
    kw: '벽돌담 담벼락 벽 배경 브릭 줄눈 골목 brick wall',
  },
  {
    id: 'make-waves', name: '물결무늬', ko: '고리를 이어 만든 파도', cat: 'paint', lv: 3, kind: 'make',
    easy: '하얀 물결선이 층층이 이어지는 무늬예요. 바다나 여름 이야기의 배경에 써요.',
    pro: '겹마다 너비 48px, 높이 28px 인 칸에 고리를 하나씩 그려요. 고리의 가운데를 칸 밖에 두어서 고리의 일부인 활만 보여요. 첫 겹은 가운데가 바닥보다 9px 아래라 위로 볼록해요. 둘째 겹은 천장보다 9px 위라 아래로 볼록해요. 고리의 반지름이 15px 이니 칸의 끝에서 잘린 활은 너비가 24px, 꼭 반 칸이에요. 둘째 겹을 반 칸 밀면 두 활의 끝이 만나 한 줄로 이어져요.',
    tips: ['가운데를 더 멀리 두고 고리를 키우면 잔잔해져요. 9px 을 16px 로, 반지름 15px 을 20px 로 바꿔요.', '두 겹의 가로 자리를 48px 씩 옮기는 움직임을 걸면 끊기지 않고 흘러요. 한 칸만큼이라 처음과 끝이 같아요.'],
    html: `<div class="waves"></div>`,
    code: `.waves {
  --ring: transparent 13px, #fff 14px 16px, transparent 17px;
  width: 240px;
  height: 140px;
  border-radius: 14px;
  background:
    radial-gradient(circle at 50% calc(100% + 9px), var(--ring))
      0 14px / 48px 28px,
    radial-gradient(circle at 50% -9px, var(--ring))
      24px 14px / 48px 28px,
    linear-gradient(#57c1e8, #2467ad);
}`,
    see: ['fn-radial-gradient', 'background-position', 'fn-var', 'make-wave-edge', 'make-waves-move', 'html:svg-path-curve'],
    kw: '파도 바다 물결선 웨이브 곡선 배경 여름 wave pattern',
  },
  {
    id: 'make-zigzag', name: '지그재그', ko: '세모 위에 세모', cat: 'paint', lv: 3, kind: 'make',
    easy: '번개처럼 꺾이며 이어지는 줄이에요. 잔치 포장지나 여름옷처럼 신나는 배경에 써요.',
    pro: 'conic-gradient() 의 가운데에서 아래쪽 90도만 칠하면 세모가 돼요. 주황 세모의 꼭대기는 40px 칸의 맨 위에, 바탕과 같은 크림색 세모의 꼭대기는 칸의 절반에 둬요. 크림색이 주황의 아래를 덮으니 꺾인 띠만 남아요. 먼저 적은 겹이 위에 놓이니 크림색을 앞에 적어요. 양 끝의 2도는 색을 섞어 비스듬한 끝을 부드럽게 하는 자리예요. 주황 겹은 1px 올려요. 그러지 않으면 scale 로 조금만 키워도 칸과 칸 사이로 주황이 실처럼 비쳐요.',
    tips: ['크림색 세모의 50% 를 30% 로 올리면 띠가 얇아져요.', 'background-repeat: repeat-x 를 주면 한 줄만 남아요. 제목 밑에 긋는 장식 선으로 써요.'],
    html: `<div class="zigzag"></div>`,
    code: `.zigzag {
  --cream: transparent, #fff1dc 2deg 90deg, transparent 92deg;
  --orange: transparent, #e8743b 2deg 90deg, transparent 92deg;
  width: 240px;
  height: 140px;
  background:
    conic-gradient(from 134deg at 50% 50%, var(--cream)) 0 0 / 40px 40px,
    conic-gradient(from 134deg at 50% 0, var(--orange)) 0 -1px / 40px 40px,
    #fff1dc;
}`,
    see: ['fn-conic-gradient', 'background-size', 'make-triangle', 'make-torn-paper', 'make-diagonal', 'html:svg-polyline'],
    kw: '번개 무늬 톱니 꺾인 선 셰브런 갈지자 zigzag chevron',
  },
  {
    id: 'make-sunburst', name: '햇살 무늬', ko: '가운데서 뻗는 빛살', cat: 'paint', lv: 3, kind: 'make',
    easy: '한 점에서 빛살이 사방으로 뻗는 무늬예요. 해가 뜨는 그림이나 축하하는 자리의 뒤에 깔아요.',
    pro: 'repeating-conic-gradient() 의 한 마디는 진한 노랑 10도와 연한 노랑 10도예요. 한 바퀴가 마디로 꼭 나누어떨어져야 해요. 20도면 열여덟 번이에요. 남는 각도가 있으면 마지막 빛살만 폭이 달라요. from -5deg 로 빛살의 반만큼 돌려서 하나가 똑바로 위를 봐요. at bottom 은 가운데를 상자의 바닥에 둬요. 경계마다 0.4도씩 섞어 비스듬한 끝이 거칠지 않아요. 먼저 적은 radial-gradient() 는 빛살이 모이는 자리를 덮는 해예요.',
    tips: ['두 노랑의 밝기를 가깝게 두면 위에 얹은 글이 잘 읽혀요.', '빛살을 돌리려면 ::before 에 깔고 그것만 rotate 로 돌려요. 움직임을 줄이는 설정을 켠 사람에게는 멈춰 둬요.'],
    html: `<div class="burst"></div>`,
    code: `.burst {
  width: 240px;
  height: 140px;
  border-radius: 14px;
  background:
    radial-gradient(circle at bottom, #fff3c4 34px, transparent 35px),
    repeating-conic-gradient(
      from -5deg at bottom,
      #ffb52e 0 9.6deg, #ffd65a 10deg 19.6deg, #ffb52e 20deg
    );
}`,
    see: ['fn-repeating-gradient', 'fn-conic-gradient', 'unit-deg', 'make-sun', 'make-sun-rise', 'make-sunset'],
    kw: '빛살 방사형 광선 해돋이 선버스트 축하 배경 sunburst rays',
  },
  {
    id: 'make-color-wheel', name: '색상환', ko: '한 바퀴 도는 무지개', cat: 'paint', lv: 2, kind: 'make',
    easy: '색이 한 바퀴를 돌며 바뀌는 동그라미예요. 색을 고르는 화면이나 색을 배우는 자료에 써요.',
    pro: 'conic-gradient() 에 빨강, 노랑, 초록, 하늘, 파랑, 자주를 적고 다시 빨강으로 끝내요. 색과 색 사이가 60도씩이고 처음과 끝이 같은 색이라 이음매가 없어요. 12시에서 시계 방향으로 잰 각도가 hsl() 의 첫 값과 같아요. 3시 자리는 90도니 hsl(90 100% 50%) 이에요. 위에 얹은 radial-gradient() 는 가운데가 하양이고 끝에서 투명해져요. 그래서 안쪽으로 갈수록 색이 옅어요.',
    tips: ['누른 자리의 색을 알아내려면 가운데에서 잰 각도를 자바스크립트의 Math.atan2() 로 구해요.', '이 바퀴의 노랑은 파랑보다 훨씬 밝아 보여요. 밝기까지 고르게 맞추려면 oklch() 로 색을 적어요.'],
    html: `<div class="wheel"></div>`,
    code: `.wheel {
  width: 140px;
  aspect-ratio: 1;
  border-radius: 50%;
  background:
    radial-gradient(closest-side, #fff, transparent),
    conic-gradient(red, yellow, lime, aqua, blue, magenta, red);
}`,
    see: ['fn-conic-gradient', 'fn-hsl', 'fn-oklch', 'js:math-trig', 'html:input-color', 'make-donut'],
    kw: '컬러휠 색 고르기 무지개 원 팔레트 색조 동그라미 color wheel',
  },
  {
    id: 'make-mesh', name: '번지는 색', ko: '물감처럼 섞인 배경', cat: 'paint', lv: 3, kind: 'make',
    easy: '여러 색이 경계 없이 번져 섞인 배경이에요. 첫 화면이나 음악 앨범처럼 분위기를 낼 자리에 써요.',
    pro: '귀퉁이마다 radial-gradient() 를 하나씩 놓고 끝을 투명하게 해요. at 10% 15% 가 분홍이 가장 진한 자리예요. 크기를 적지 않으면 가장 먼 모서리에 닿는 타원이라 상자 전체로 퍼져요. 60% 에서 투명해지니 가운데에서는 색이 조금씩만 겹쳐요. 먼저 적은 겹이 위에 놓이고, 어느 색도 닿지 않는 자리에는 맨 끝에 적은 연보라가 보여요.',
    tips: ['색상환에서 가까운 색끼리 고르면 겹친 자리가 맑아요. 마주 보는 색은 섞이면 탁해져요.', '글을 얹을 때는 가장 밝은 자리와 가장 진한 자리에서 모두 읽히는지 봐요.'],
    html: `<div class="mesh"></div>`,
    code: `.mesh {
  width: 240px;
  height: 140px;
  border-radius: 14px;
  background:
    radial-gradient(at 10% 15%, #ff9ebb, transparent 60%),
    radial-gradient(at 90% 5%, #9d8bff, transparent 60%),
    radial-gradient(at 85% 95%, #4fcbe0, transparent 60%),
    radial-gradient(at 20% 100%, #ffd98a, transparent 60%),
    #f0dcff;
}`,
    see: ['fn-radial-gradient', 'background-image', 'val-transparent', 'make-sunset', 'make-gradient-move', 'make-glass'],
    kw: '메시 그라데이션 오로라 파스텔 수채화 물감 블러 배경 mesh gradient',
  },
  {
    id: 'make-sunset', name: '노을 하늘', ko: '해가 지는 바다', cat: 'paint', lv: 2, kind: 'make',
    easy: '남색에서 분홍, 노랑으로 번지는 저녁 하늘이에요. 여행 이야기의 첫 화면이나 하루를 마치는 화면에 써요.',
    pro: '겹은 셋이에요. 맨 위는 76% 까지 비우고 그 밑을 칠한 바다예요. 다음은 해예요. 가운데를 76% 높이에 두어서 아래 반이 바다에 잠겨요. 맨 뒤가 하늘이에요. 남색에서 노랑으로 바로 가면 중간이 탁한 회색이 돼요. 그 사이에 보라, 분홍, 주황을 적어 색이 지나갈 길을 만들어요. 색의 간격을 28%, 24%, 16%, 8% 로 좁혀서 수평선에 가까울수록 빨리 바뀌어요.',
    tips: ['색을 둘만 적고 싶으면 linear-gradient(in oklch, 남색, 노랑) 처럼 섞는 길을 바꿔요. 파이어폭스 127(2024년 6월)부터 세 브라우저가 알아들어요.', '낮과 저녁을 오가려면 하늘의 색을 변수로 빼 두고 값만 바꿔요.'],
    html: `<div class="sunset"></div>`,
    code: `.sunset {
  width: 240px;
  height: 140px;
  border-radius: 14px;
  background:
    linear-gradient(transparent 76%, #33306b 0),
    radial-gradient(circle at 50% 76%, #fff1b8 22px, transparent 23px),
    linear-gradient(
      #2f3180, #7d4a98 28%, #e56b87 52%, #ffab6b 68%, #ffd98a 76%
    );
}`,
    see: ['fn-linear-gradient', 'fn-radial-gradient', 'background', 'idea-color-space', 'make-night-sky', 'make-mountain'],
    kw: '석양 해넘이 저녁 하늘 바다 그라데이션 일몰 sunset',
  },
  {
    id: 'make-night-sky', name: '밤하늘', ko: '별을 흩뿌린 하늘', cat: 'paint', lv: 3, kind: 'make',
    easy: '별이 흩어진 밤하늘이에요. 점 여덟 개만 적으면 넓은 하늘을 채워요. 밤 날씨 화면이나 별 보러 가는 이야기의 배경에 써요.',
    pro: '한 줄이 별 하나예요. circle at 42px 70px 은 칸 안에서 별이 놓이는 자리예요. 뒤의 149px 113px 은 같은 별이 다시 나오는 간격이에요. 간격이 모두 같으면 별이 바둑판처럼 줄을 서요. 겹마다 간격을 다르게 하고 서로 나누어떨어지지 않는 수를 골랐어요. 되풀이되는 자리가 겹치지 않아서 여덟 줄이 흩어진 별 서른 개쯤으로 보여요. 별의 크기는 셋이라 --s, --m, --l 에 담았어요.',
    tips: ['반짝이게 하려면 몇 겹만 ::after 에 따로 깔고 opacity 를 2초보다 느리게 바꿔요. 빨리 깜빡이면 눈이 아파요.', '큰 별은 끝을 1px 남짓 흐려요. 딱 자르면 빛이 아니라 종이에 뚫은 구멍 같아요.'],
    html: `<div class="night"></div>`,
    code: `.night {
  --s: #fff 0.6px, transparent 1.4px;
  --m: #fff 1px, transparent 1.9px;
  --l: #ffe9a8 1.6px, transparent 2.8px;
  width: 240px;
  height: 140px;
  border-radius: 14px;
  background:
    radial-gradient(circle at 42px 70px, var(--l)) 0 0 / 149px 113px,
    radial-gradient(circle at 86px 24px, var(--m)) 0 0 / 127px 97px,
    radial-gradient(circle at 73px 49px, var(--m)) 0 0 / 109px 83px,
    radial-gradient(circle at 60px 39px, var(--s)) 0 0 / 97px 131px,
    radial-gradient(circle at 55px 20px, var(--s)) 0 0 / 71px 89px,
    radial-gradient(circle at 16px 31px, var(--s)) 0 0 / 83px 67px,
    radial-gradient(circle at 24px 79px, var(--s)) 0 0 / 61px 103px,
    radial-gradient(circle at 31px 34px, var(--s)) 0 0 / 101px 59px,
    linear-gradient(#0b102b, #2d3f87);
}`,
    see: ['fn-radial-gradient', 'background-size', 'make-moon', 'make-dots', 'make-sunset', 'make-snow'],
    kw: '별 별빛 우주 은하수 밤 배경 캠핑 starry night',
  },
  {
    id: 'make-glass', name: '비치는 유리', ko: '뒤가 흐린 유리판', cat: 'paint', lv: 3, kind: 'make', since: 2024,
    easy: '뒤의 그림이 흐리게 비치는 판이에요. 사진 위에 날씨나 제목을 얹을 때 써요. 사진을 가리지 않으면서 글도 읽혀요.',
    pro: 'backdrop-filter 는 요소가 아니라 요소의 뒤에 그려진 것을 흐려요. 바탕이 불투명하면 뒤가 안 보이니 하양을 45% 만 칠해요. 반투명한 하양 테두리는 어디까지가 판인지 알려 줘요. 이 속성을 모르는 브라우저에서는 흐려지지 않은 그림 위에 글이 놓여요. @supports not 으로 그런 브라우저에서만 하양을 85% 로 올려요.',
    tips: ['흐려도 밝기는 그대로예요. 뒤가 어두운 사진이면 판 위에서 글자색의 대비를 다시 재요.', '흐린 판이 크거나 여럿이면 스크롤이 버벅일 수 있어요. 작은 판 한두 장에만 써요.', '부모에도 backdrop-filter 가 있으면 안쪽 판은 부모 뒤의 그림을 흐리지 못해요. 두 판을 나란히 둬요.'],
    html: `<div class="view">
  <p class="glass"><b>제주</b>맑음, 18도</p>
</div>`,
    code: `.view {
  display: grid;
  place-items: center;
  width: 240px;
  height: 140px;
  border-radius: 14px;
  background: url(mountain.svg) center / cover;
}
.glass {
  margin: 0;
  padding: 12px 26px;
  border: 1px solid rgb(255 255 255 / 0.7);
  border-radius: 14px;
  background: rgb(255 255 255 / 0.45);
  backdrop-filter: blur(6px);
  text-align: center;
}
.glass b {
  display: block;
  font-size: 20px;
}
@supports not (backdrop-filter: blur(1px)) {
  .glass { background: rgb(255 255 255 / 0.85); }
}`,
    see: ['backdrop-filter', 'fn-blur', 'at-supports-not', 'mq-reduced-transparency', 'make-mesh', 'idea-overlay'],
    kw: '글래스모피즘 유리 효과 반투명 흐린 배경 블러 카드 프로스트 glassmorphism 유리처럼 유리효과',
  },
  {
    id: 'make-gradient-border', name: '색이 흐르는 테두리', ko: '배경으로 그린 테두리', cat: 'paint', lv: 3, kind: 'make',
    easy: '무지개처럼 색이 바뀌는 테두리예요. 추천하는 여행지나 새 소식처럼 돋보여야 하는 카드에 써요.',
    pro: 'border-color 에는 그라디언트를 적을 수 없어요. 테두리를 투명하게 두고 배경 두 겹을 서로 다른 데까지 칠해요. 위의 하양은 padding-box 라 테두리 안쪽에서 멈춰요. 밑의 무지개는 border-box 라 테두리 밑까지 가요. 그래서 테두리 자리에만 무지개가 보여요. 색 하나는 맨 밑 겹에만 적을 수 있어서 위의 하양은 하양뿐인 그라디언트로 적었어요. border-image 로도 그릴 수 있지만 둥근 모서리를 따라가지 않아요.',
    tips: ['안쪽까지 비쳐야 하면 ::before 에 무지개를 깔아요. 그리고 mask-composite: exclude 로 가운데를 파내요.', '빙빙 돌리려면 @property 로 각도 변수를 만들고 from 에 적어 그 값을 움직여요.', '고대비 테마에서는 배경이 사라지고 투명한 테두리가 또렷한 선으로 바뀌어요. 틀은 그대로 남아요.'],
    html: `<p class="frame">제주에 무지개가 떴어요.</p>`,
    code: `.frame {
  width: max-content;
  margin: 0;
  padding: 26px 30px;
  border: 6px solid transparent;
  border-radius: 20px;
  background:
    linear-gradient(#fff 0 0) padding-box,
    conic-gradient(#e5484d, #ffd65a, #3fae6a, #3f9ae0, #8457d1, #e5484d)
    border-box;
  font-size: 17px;
  font-weight: 700;
}`,
    see: ['background-clip', 'border-image', 'mask-composite', 'at-property', 'fn-conic-gradient', 'make-glass'],
    kw: '그라데이션 테두리 무지개 테두리 보더 컬러 카드 강조 gradient border',
  },
  {
    id: 'make-wave-edge', name: '물결치는 끝', ko: '아래가 물결인 상자', cat: 'paint', lv: 3, kind: 'make', since: 2023,
    easy: '상자의 아래 끝을 물결 모양으로 잘라요. 첫 화면의 큰 그림과 그다음 글을 부드럽게 이어 줘요.',
    pro: 'mask 는 검은 자리만 남기고 투명한 자리를 지워요. 첫 겹은 물결 위의 몸통이에요. 둘째 겹은 60px 마다 바닥에 붙인 반지름 17px 동그라미라 볼록한 곳이 돼요. 셋째 겹은 그 사이에 놓인 고리예요. 같은 크기의 구멍을 감싸서 오목한 곳이 돼요. 동그라미와 구멍의 가운데는 바닥에서 9px 위를 사이에 두고 위아래로 8px 씩 떨어져 있어요. 그 높이에서 잰 너비가 똑같이 30px 이라 한 줄로 이어져요.',
    tips: ['물결이 글을 자르지 않게 아래 padding 을 물결의 높이 18px 보다 넉넉히 둬요.', '물결을 키우려면 mask 에 적은 길이를 모두 같은 배로 키워요. 하나만 바꾸면 이음매가 어긋나요.'],
    html: `<h2 class="sea">제주 바다</h2>`,
    code: `.sea {
  width: 240px;
  margin: 0;
  padding: 34px 0 52px;
  background: linear-gradient(#2f8fc9, #1d5a9c);
  color: #fff;
  font-size: 30px;
  line-height: 1.2;
  text-align: center;
  mask:
    linear-gradient(#000 0 0) top / 100% calc(100% - 18px) no-repeat,
    radial-gradient(
      circle at 50% calc(100% - 17px), #000 16.5px, transparent 17.5px
    )
    0 0 / 60px 100%,
    radial-gradient(
      circle at 50% calc(100% + 8px),
      transparent 16.5px, #000 17.5px 22px, transparent 23px
    )
    30px -9px / 60px 100% repeat-x;
}`,
    see: ['mask', 'fn-radial-gradient', 'make-waves', 'make-torn-paper', 'make-hero', 'html:svg-path-curve'],
    kw: '물결 경계 구역 나누기 파도 모양 자르기 웨이브 wave divider',
  },
  {
    id: 'make-torn-paper', name: '찢어진 종이', ko: '끝이 뜯긴 쪽지', cat: 'paint', lv: 3, kind: 'make', since: 2023,
    easy: '공책에서 북 뜯어낸 것처럼 아래가 들쭉날쭉한 종이예요. 쪽지나 오려 붙인 기사 같은 느낌을 낼 때 써요.',
    pro: 'mask 에 검은 겹을 넷 깔아요. 첫 겹은 바닥에서 13px 위까지 통째로 남기는 종이예요. 나머지 셋은 아래를 보는 세모 톱니예요. 너비를 29px, 17px, 41px 로 다르게 하고 끝의 높이도 조금씩 어긋나게 했어요. 되풀이되는 자리가 달라서 손으로 뜯은 것처럼 고르지 않아요. 톱니의 위쪽은 종이와 1px 겹쳐서 틈이 없어요. 그림자는 부모에 drop-shadow() 로 걸어요. 같은 요소에 걸면 마스크가 그림자까지 지워요.',
    tips: ['영수증처럼 고른 톱니는 --tooth 한 겹이면 돼요. 칸을 16px 100% 로 잡으면 종이까지 한 번에 그려져요.', '글이 톱니에 걸리지 않게 아래 padding 을 옆보다 넓게 둬요.'],
    html: `<div class="desk">
  <p class="torn">우산은 현관에 있어요.<br>비가 오면 꼭 챙겨요.</p>
</div>`,
    code: `.desk { filter: drop-shadow(0 3px 5px rgb(16 24 40 / 0.3)); }

.torn {
  --tooth: from -46deg at bottom, transparent, #000 2deg 90deg,
    transparent 92deg;
  width: 200px;
  margin: 0;
  padding: 20px 20px 38px;
  background: #fff3c4;
  mask:
    linear-gradient(#000 0 0) top / 100% calc(100% - 13px) no-repeat,
    conic-gradient(var(--tooth)) 0 100% / 29px 14px repeat-x,
    conic-gradient(var(--tooth)) 9px calc(100% - 5px) / 17px 9px repeat-x,
    conic-gradient(var(--tooth)) 4px calc(100% - 3px) / 41px 11px repeat-x;
}`,
    see: ['mask', 'fn-conic-gradient', 'fn-drop-shadow', 'make-corner-fold', 'make-zigzag', 'html:make-receipt'],
    kw: '뜯은 종이 톱니 메모지 쪽지 스크랩 절취선 torn paper',
  },
  {
    id: 'make-ruler', name: '눈금자', ko: '긴 줄과 짧은 줄', cat: 'paint', lv: 3, kind: 'make',
    easy: '눈금이 촘촘한 자예요. 크기를 견주는 그림이나 값을 고르는 막대의 배경에 써요.',
    pro: '1px 만 칠한 세로선 하나를 세 겹에 돌려써요. 짧은 줄은 4px 마다, 긴 줄은 40px 마다 서요. 중간 줄도 40px 마다 서지만 20px 을 밀어서 긴 줄의 한가운데에 와요. 줄의 길이는 칸의 높이로 정해서 12px, 20px, 28px 이에요. content-box 를 적으면 눈금이 padding 안쪽에서 시작하고 끝나요. 너비가 200px 이 아니라 201px 인 까닭은 마지막 줄에도 1px 이 들기 때문이에요.',
    tips: ['숫자는 너비를 1ch, 양쪽 margin 을 -0.5ch 로 둬요. 차지하는 너비가 0 이라 줄 바로 밑에 와요.', '화면에서 1mm 는 3.78px 이라 눈금의 간격이 고르지 않아요. 종이에 찍을 자만 mm 로 적어요.'],
    html: `<div class="ruler">
  <b>0</b><b>1</b><b>2</b><b>3</b><b>4</b><b>5</b>
</div>`,
    code: `.ruler {
  --tick: linear-gradient(90deg, #5b3a1e 1px, transparent 0);
  display: flex;
  justify-content: space-between;
  align-items: end;
  width: 201px;
  height: 66px;
  padding: 0 20px;
  border-radius: 6px;
  background:
    var(--tick) 0 0 / 40px 28px repeat-x content-box,
    var(--tick) 20px 0 / 40px 20px repeat-x content-box,
    var(--tick) 0 0 / 4px 12px repeat-x content-box,
    #ffd65a;
  box-shadow: inset 0 -3px 0 #e0b23a;
  font-variant-numeric: tabular-nums;
}
.ruler b {
  width: 1ch;
  margin: 0 -0.5ch;
  padding-bottom: 8px;
  text-align: center;
}`,
    see: ['background-size', 'background-origin', 'fn-linear-gradient', 'font-variant-numeric', 'html:input-range', 'make-grid-paper'],
    kw: '자 줄자 눈금 센티미터 길이 재기 스케일 ruler',
  },
] satisfies CssEntry[]

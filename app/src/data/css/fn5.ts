// 함수 다섯째 묶음: 비침 색, 셈 상수, 새 섞기 함수, 그라디언트의 자리와 방향, 기기 환경 값, 도형 함수 하나하나. 뒤쪽은 단위 셋째 묶음
import type { CssEntry } from '../../types'
import { PIC } from '../stage'

// 사진을 오려 내는 무대: 뒤의 흐린 사진(.ghost) 위에 오려 낸 .box 를 겹쳐요. 눈금(.guide)은 한 칸이 10% 예요
const CUT = '<div class="wrap"><div class="ghost"></div><div class="box"></div><div class="guide"></div></div>'
const CUT_CSS = `.wrap { position: relative; width: 200px; height: 130px; margin: 0 auto; outline: 1px dashed #7b88d9; }\n.wrap > div { position: absolute; inset: 0; }\n.ghost, .box { background: url("${PIC}") center / cover; }\n.ghost { opacity: 0.25; }`
// 휴대폰의 아래쪽. 검은 막대(.home)가 화면을 끌어 올리는 홈 막대예요
const PHONE = '<div class="phone"><p>오늘의 날씨</p><div class="box">홈 · 지도 · 준비물</div><i class="home"></i></div>'
const PHONE_CSS = '.phone { position: relative; display: flex; flex-direction: column; justify-content: space-between; width: 190px; height: 140px; margin: 0 auto; border: 5px solid #16205e; border-top: 0; border-radius: 0 0 30px 30px; overflow: hidden; background: #eef0ff; }\n.phone p { margin: 12px 0 0; }\n.box { padding-top: 10px; background: #3451c6; color: #fff; font-weight: 600; }\n.home { position: absolute; left: 50%; bottom: 7px; width: 80px; height: 5px; margin-left: -40px; border-radius: 9px; background: #ffd65a; }'

export default [
  {
    id: 'val-hex-alpha', name: '#rrggbbaa', ko: '비침까지 적는 색 코드', cat: 'fn', lv: 2, kind: 'fn',
    easy: '16진수 색 코드 끝에 두 자리를 더 적어 얼마나 비칠지 정해요. 00 은 투명, ff 는 꽉 찬 색이에요. 사진 위의 글자 띠에 좋아요.',
    pro: '마지막 두 자리는 0~255 를 16진수로 적은 불투명도예요. 퍼센트에 2.55 를 곱해 16진수로 바꿔요. 80% 는 cc, 60% 는 99, 40% 는 66, 20% 는 33 으로 딱 떨어져요. 50% 는 127.5 라서 80 이 약 50.2% 예요. 네 자리 #rgba 는 한 자리씩 겹쳐 읽어서 #135c 는 #113355cc 와 같아요.',
    tips: ['80 은 80% 가 아니라 약 50% 예요. 80% 를 원하면 cc 를 적어요.', '안드로이드 앱의 색 코드는 불투명도가 맨 앞(#aarrggbb)이에요. 그대로 옮기면 다른 색이 돼요.', 'opacity 와 달리 글자는 흐려지지 않고 이 색을 칠한 바탕만 비쳐요.'],
    demo: {
      html: '<div class="photo"><div class="box">제주 바다, 18도</div></div>',
      css: `.photo { display: flex; align-items: flex-end; width: 230px; height: 140px; background: url("${PIC}") center / cover; }\n.box { width: 100%; padding: 14px 0; color: #fff; font-weight: 700; }`,
      prop: 'background-color', vals: [['#16205ecc', 'cc 는 80%. 사진이 살짝 비쳐요'], ['#16205e80', '80 은 약 50%'], ['#16205e33', '33 은 20%. 글자가 잘 안 읽혀요'], ['#16205eff', 'ff 는 100%. 여섯 자리로 적은 것과 같아요'], ['#135c', '네 자리로 줄여 쓴 #113355cc']],
    },
    see: ['val-hex', 'fn-rgb', 'val-transparent', 'opacity', 'fn-color-mix', 'fn-relative-color'],
    kw: '반투명색 투명도 알파 alpha hex 8자리 색상 코드 투명 50% 배경만 투명 rgba',
    mdn: 'Web/CSS/hex-color',
  },
  {
    id: 'fn-calc-constants', name: 'pi · e · infinity', ko: '셈 안에서 쓰는 상수', cat: 'fn', lv: 3, kind: 'fn', since: 2023,
    easy: 'calc() 안에 원주율 pi 를 이름으로 적어요. 지름에 pi 를 곱하면 바퀴가 한 번 굴러간 거리가 나와요. 끝없이 큰 수 infinity 도 있어요.',
    pro: 'pi 는 약 3.14159, e 는 약 2.71828 이고 단위가 없어요. 그래서 길이로 쓰려면 px 같은 단위를 곱해요. infinity, -infinity, NaN 도 있어요. 끝없는 값은 브라우저가 다룰 수 있는 가장 큰 길이로 바뀌고, NaN 은 0 으로 쳐요. 모두 calc() 나 round() 같은 셈 함수 안에서만 통해서 width: pi 는 틀린 값이에요. 이름은 대소문자를 가리지 않아요.',
    tips: ['알약 모양은 border-radius: calc(infinity * 1px) 로 적어요. 999px 처럼 어림한 큰 수가 없어도 돼요.', 'z-index: calc(infinity) 는 가장 큰 정수가 돼요. 다만 쌓임 맥락 밖으로는 못 나가요.', '각도는 calc(pi * 1rad) 가 180deg 예요. sin() 안에서는 단위 없이 pi 만 적어도 라디안으로 읽어요.'],
    demo: {
      html: '<div class="wrap"><i class="wheel"></i><i class="wheel end"></i><div class="box">바퀴가 구른 거리</div></div>',
      css: '.wrap { position: relative; width: 250px; padding-top: 64px; overflow: hidden; text-align: left; }\n.wheel { position: absolute; top: 0; left: 0; box-sizing: border-box; width: 60px; height: 60px; border: 6px solid #3451c6; border-radius: 50%; background: linear-gradient(#ffd65a, #ffd65a) center / 4px 100% no-repeat; }\n.end { left: 188px; opacity: 0.4; }\n.box { box-sizing: border-box; padding: 8px 0; background: #ffd65a; color: #16205e; font-weight: 600; text-align: center; white-space: nowrap; }',
      prop: 'width', vals: [['calc(pi * 60px)', '지름 60픽셀 바퀴가 한 번 굴러간 거리. 약 188픽셀'], ['calc(pi * 30px)', '반 바퀴만큼'], ['calc(e * 60px)', 'e 는 약 2.718. 약 163픽셀'], ['calc(infinity * 1px)', '끝없이 커서 무대를 넘겨요. 넘친 것은 잘려요']],
    },
    see: ['fn-calc', 'fn-trig', 'fn-asin', 'unit-rad', 'radius-pill', 'fn-pow'],
    kw: '파이 원주율 3.14 무한대 원 둘레 계산 자연상수 NaN 알약 border-radius 999px',
    mdn: 'Web/CSS/calc-keyword',
  },
  {
    id: 'fn-calc-mix', name: 'calc-mix()', ko: '길이를 비율로 섞기', cat: 'fn', lv: 3, kind: 'val',
    easy: '두 값을 정한 비율로 섞어 그 사이 값을 만들어요. 60px 을 30%, 200px 을 70% 섞으면 158px 이에요. 색을 섞는 color-mix() 의 숫자판이에요.',
    pro: '값마다 뒤에 퍼센트를 적고, 셋 이상도 섞을 수 있어요. 퍼센트를 모두 빼면 똑같이 나눠서 평균이 돼요. 더해서 100% 를 넘으면 비율대로 줄이지만, 모자라면 남은 몫을 0 으로 쳐서 결과가 작아져요. 단위의 종류는 서로 같아야 해요. 사파리 27.3(2026년 12월)에서 처음 들어왔고, 크롬과 파이어폭스는 아직 몰라요.',
    tips: ['지금은 calc(60px * 0.3 + 200px * 0.7) 이 어디서나 통해요. 예시처럼 먼저 적어 두면 돼요.', '새로 나온 문법이라 바뀔 수 있어요. 꼭 필요한 배치에는 쓰지 않아요.'],
    code: `.bar {
  margin-bottom: 6px;
  padding: 8px 0;
  background: #dbe1ff;
  text-align: center;
}
.short { width: 60px; }
.long { width: 200px; }

.mix {
  /* 모르는 브라우저를 위한 같은 셈 */
  width: calc(60px * 0.3 + 200px * 0.7);
  width: calc-mix(60px 30%, 200px 70%);
  background: #ffd65a;
}`,
    html: `<div class="bar short">60px</div>
<div class="bar mix">30% + 70%</div>
<div class="bar long">200px</div>`,
    see: ['fn-calc', 'fn-color-mix', 'fn-progress', 'fn-clamp', 'at-supports', 'fn-min'],
    kw: '값 섞기 중간값 보간 평균 lerp 비율 사이 값 mix 칼크믹스 유동 크기',
    mdn: '',
  },
  {
    id: 'fn-random-item', name: 'random-item()', ko: '목록에서 하나 뽑기', cat: 'fn', lv: 3, kind: 'val',
    easy: '적어 둔 값 가운데 하나를 아무거나 골라요. 메모지마다 색을 다르게 하거나, 정해 둔 글꼴 셋 가운데 하나를 쓸 때 좋아요.',
    pro: 'random-item(기준, 값, 값, …) 꼴이에요. 맨 앞의 기준은 꼭 적어요. auto 면 요소와 속성마다 따로 뽑고, --note 처럼 이름을 적으면 그 이름을 쓴 곳이 같은 차례의 값을 써요. random() 은 두 수 사이에서 고르고, 이 함수는 색, 글꼴, 낱말처럼 셀 수 있는 것에서 골라요. 사파리 27.3(2026년 12월)에서 처음 들어왔고, 크롬과 파이어폭스는 아직 몰라요.',
    tips: ['var() 처럼 나중에 바꿔 넣는 함수라, 고른 값이 그 속성에 안 맞으면 앞 줄이 아니라 물려받은 값이나 초깃값으로 가요.', '모르는 브라우저에는 예시처럼 :nth-child() 로 번갈아 칠해 두면 비슷해 보여요.'],
    code: `.note {
  float: left;
  width: 92px;
  margin: 0 8px 8px 0;
  padding: 16px 0;
  background: #ffd65a;
  text-align: center;
}
.note:nth-child(3n) { background: #a9b9ff; }
.note:nth-child(4n) { background: #b9dcc0; }

/* 아는 브라우저는 새로 열 때마다 달라져요 */
@supports (color: random-item(auto, red, blue)) {
  .note {
    background: random-item(auto, #ffd65a, #a9b9ff, #b9dcc0);
  }
}`,
    html: `<div class="note">우산</div>
<div class="note">지도</div>
<div class="note">물병</div>
<div class="note">모자</div>
<div class="note">충전기</div>
<div class="note">여권</div>`,
    see: ['fn-random', 'nth-child', 'fn-sibling-index', 'fn-if', 'at-supports', 'js:math-random'],
    kw: '랜덤 색 무작위 색상 뽑기 제비뽑기 아무거나 색 목록 배열 랜덤 배경 random item',
    mdn: 'Web/CSS/Reference/Values/random-item',
  },
  {
    id: 'fn-radial-at', name: 'circle at top left', ko: '번지는 자리와 크기', cat: 'fn', lv: 2, kind: 'fn',
    easy: 'radial-gradient() 의 at 뒤에 색이 번지기 시작할 자리를 적어요. 구석에서 비치는 햇빛이나 한쪽에 켠 등불을 그릴 때 써요.',
    pro: '자리는 background-position 처럼 낱말, 길이, % 로 적고, 상자 밖(-20%)도 돼요. at 앞에는 어디까지 번질지를 적어요. closest-side 는 가까운 변, farthest-side 는 먼 변, closest-corner 는 가까운 모서리까지예요. 안 적으면 가장 먼 모서리(farthest-corner)까지라 마지막 색이 늘 구석에 닿아요. circle 60px 처럼 반지름을 바로 적어도 돼요.',
    tips: ['구석(at top left)에 closest-side 를 쓰면 가장 가까운 변까지가 0 이라 번짐 없이 끝 색만 보여요.', 'at 과 크기는 첫 쉼표 앞에 함께 적어요. circle closest-side at 30% 40% 차례예요.', '마우스를 따라 움직이는 빛은 at 뒤에 변수를 두고 JS 로 바꿔요.'],
    demo: {
      html: '<div class="box"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>',
      css: '.box { display: grid; grid-template-columns: repeat(3, 4px); justify-content: space-between; align-content: space-between; box-sizing: border-box; width: 220px; height: 130px; padding: 8px; border-radius: 8px; background-color: #16205e; }\n.box i { width: 4px; height: 4px; border-radius: 50%; background: #fff; }',
      prop: 'background-image', vals: [['radial-gradient(circle at top left, #ffd65a, #16205e 60%)', '왼쪽 위에서 비치는 햇빛'], ['radial-gradient(circle at 75% 50%, #ffd65a, #16205e 60%)', '너비의 75%, 높이의 50% 자리'], ['radial-gradient(circle closest-side at 75% 50%, #ffd65a, #16205e)', '가장 가까운 변에 닿으면 끝나요'], ['radial-gradient(circle 40px at center, #ffd65a 95%, #16205e)', '반지름 40픽셀의 또렷한 해']],
    },
    see: ['fn-radial-gradient', 'fn-conic-from', 'fn-repeating-radial', 'background-position', 'fn-gradient-stops', 'fn-circle'],
    kw: '원형 그라데이션 위치 구석 햇빛 스포트라이트 조명 마우스 따라 빛 closest-side farthest-corner',
    mdn: 'Web/CSS/gradient/radial-gradient',
  },
  {
    id: 'fn-conic-from', name: 'from 90deg at …', ko: '도는 색의 시작 각도', cat: 'fn', lv: 3, kind: 'fn', since: 2020,
    easy: 'conic-gradient() 가 어느 각도에서 돌기 시작할지 정해요. 왼쪽에서 시작하는 속도계 모양이나, 12시가 아닌 곳에서 시작하는 원그래프를 그려요.',
    pro: 'from 뒤의 각도만큼 그림 전체를 시계 방향으로 돌린 것과 같아요. 안 적으면 0deg, 곧 12시예요. 뒤의 색 자리는 시작 각도에서 다시 0 으로 세요. 그래서 from 270deg 에서 색 자리 90deg 는 12시예요. at 뒤에는 도는 가운데를 적고, 둘 다 적을 때는 from 이 먼저예요. 색을 섞을 색 공간(in oklch)도 같은 자리에 적어요.',
    tips: ['반원 계기판은 from 270deg 로 시작하고 색 자리를 0 부터 50% 까지만 써요.', 'from 의 각도를 변수에 담아 움직이려면 @property 로 각도라고 등록해요. 안 하면 뚝뚝 끊겨요.'],
    demo: {
      html: '<div class="wrap"><b>0</b><b>90</b><b>180</b><b>270</b><div class="box"></div></div>',
      css: '.wrap { position: relative; width: 170px; height: 150px; margin: 0 auto; font-size: 12px; }\n.wrap b { position: absolute; color: #3451c6; }\nb:nth-child(1) { top: 0; left: 82px; }\nb:nth-child(2) { top: 66px; right: 8px; }\nb:nth-child(3) { bottom: 0; left: 75px; }\nb:nth-child(4) { top: 66px; left: 4px; }\n.box { position: absolute; top: 20px; left: 30px; width: 110px; height: 110px; border-radius: 50%; mask: radial-gradient(circle, transparent 32px, #000 33px); }',
      prop: 'background-image', vals: [['conic-gradient(from 270deg, #4f7a5a 0 20%, #ffd65a 0 35%, #b3400a 0 50%, #dbe1ff 0)', '9시에서 시작한 반원 계기판'], ['conic-gradient(#4f7a5a 0 20%, #ffd65a 0 35%, #b3400a 0 50%, #dbe1ff 0)', '견주기: from 이 없으면 12시에서 시작'], ['conic-gradient(from 90deg, #3451c6, #ffd65a)', '3시에서 시작해 한 바퀴'], ['conic-gradient(from 90deg at 30% 50%, #3451c6, #ffd65a)', '도는 가운데도 왼쪽으로']],
    },
    see: ['fn-conic-gradient', 'fn-repeating-conic', 'fn-radial-at', 'unit-deg', 'at-property', 'fn-gradient-stops'],
    kw: '원그래프 시작점 게이지 반원 속도계 계기판 파이차트 회전 12시 conic 시작 각도',
    mdn: 'Web/CSS/gradient/conic-gradient',
  },
  {
    id: 'fn-repeating-radial', name: 'repeating-radial-gradient()', ko: '되풀이 동심원', cat: 'fn', lv: 3, kind: 'fn',
    easy: '한 점에서 번지는 동그란 띠를 끝까지 되풀이해요. 빗방울이 떨어진 물결이나 나이테, 레이더 같은 무늬를 그려요.',
    pro: '첫 색 자리부터 마지막 색 자리까지가 고리 하나의 두께예요. 마지막 자리를 길이로 적으면 상자가 커져도 고리의 두께가 그대로이고, % 로 적으면 같이 굵어져요. 모양과 크기, at 자리는 radial-gradient() 와 똑같이 적어요. 색 사이에 transparent 를 섞으면 뒤의 색이나 다른 무늬가 비쳐 보여요.',
    tips: ['circle 을 빼면 상자의 비율을 따라 찌그러진 타원 고리가 돼요.', '고리의 가장자리가 까칠하면 색이 바뀌는 자리를 1px 벌려 적어요.', '고리가 1~2px 로 아주 가늘면 화면에 따라 얼룩진 무늬가 생겨요.'],
    demo: {
      html: '<div class="box"></div>', css: '.box { width: 220px; height: 130px; border-radius: 8px; background-color: #3451c6; }',
      prop: 'background-image', vals: [['repeating-radial-gradient(circle at 35% 55%, transparent 0 12px, #ffffff99 14px, transparent 16px)', '빗방울이 떨어진 물결'], ['repeating-radial-gradient(circle at 0 100%, #ffd65a 0 10px, #b3400a 11px 20px, #ffd65a 21px)', '왼쪽 아래에서 퍼지는 띠'], ['repeating-radial-gradient(#dbe1ff 0 10%, #3451c6 11% 20%)', '모양을 빼고 % 로 적으면 타원 고리'], ['radial-gradient(circle at 35% 55%, transparent 0 12px, #ffffff99 14px, transparent 16px)', '견주기: 되풀이하지 않으면 고리 하나']],
    },
    see: ['fn-radial-gradient', 'fn-repeating-gradient', 'fn-repeating-conic', 'fn-radial-at', 'make-stripes', 'fn-gradient-stops'],
    kw: '동심원 물결 과녁 나이테 레이더 원 반복 무늬 패턴 파문 고리 그라데이션',
    mdn: 'Web/CSS/gradient/repeating-radial-gradient',
  },
  {
    id: 'fn-repeating-conic', name: 'repeating-conic-gradient()', ko: '되풀이 부채꼴', cat: 'fn', lv: 3, kind: 'fn', since: 2020,
    easy: '부채꼴 하나를 한 바퀴 내내 되풀이해요. 햇살이 퍼지는 무늬와 바둑판 무늬를 짧은 한 줄로 만들어요.',
    pro: '마지막 색 자리가 부채꼴 한 묶음의 크기예요. 묶음이 360deg 를 딱 나누어야 시작한 곳과 끝난 곳이 어긋나지 않아요. 20deg 면 열여덟 묶음이에요. 반 바퀴(50%)를 한 묶음으로 두고 반씩 칠하면 네 칸짜리 격자가 되고, 거기에 작은 background-size 를 주면 바둑판이 깔려요. 자리와 시작 각도는 conic-gradient() 처럼 from 과 at 으로 적어요.',
    tips: ['바둑판 한 칸은 background-size 의 절반이에요. 40px 로 깔면 칸 하나가 20px 이에요.', '부채꼴의 경계가 계단처럼 보이면 색 자리를 0.5deg 쯤 벌려요.', '투명한 그림의 바탕에 까는 회색 바둑판도 이 함수로 그려요.'],
    demo: {
      html: '<div class="box"></div>', css: '.box { width: 220px; height: 130px; border-radius: 8px; }',
      prop: 'background', vals: [['repeating-conic-gradient(from -10deg at 50% 100%, #ffd65a 0 10deg, #f08c3a 0 20deg)', '아래에서 퍼지는 해돋이 햇살'], ['repeating-conic-gradient(#3451c6 0 25%, #dbe1ff 0 50%) 0 0 / 40px 40px', '40픽셀로 깔아 바둑판'], ['repeating-conic-gradient(#3451c6 0 2deg, #eef0ff 0 30deg)', '30도마다 선 하나. 시계 눈금'], ['repeating-conic-gradient(#ffd65a 0 40deg, #f08c3a 0 100deg)', '360 을 못 나누면 한 곳이 어긋나요']],
    },
    see: ['fn-conic-gradient', 'fn-conic-from', 'fn-repeating-gradient', 'fn-repeating-radial', 'background-size', 'unit-deg'],
    kw: '바둑판 체크무늬 체커보드 햇살 선버스트 방사형 줄무늬 투명 배경 격자 시계 눈금',
    mdn: 'Web/CSS/gradient/repeating-conic-gradient',
  },
  {
    id: 'fn-url-modifiers', name: 'url(… integrity(…))', ko: '파일을 받을 때의 조건', cat: 'fn', lv: 3, kind: 'val',
    easy: 'url() 안의 주소 뒤에 파일을 어떻게 받을지 덧붙여요. integrity() 는 파일의 지문이 다르면 쓰지 않게 해서, 남이 바꿔치기한 파일을 막아요.',
    pro: 'integrity() 는 HTML 의 integrity, cross-origin() 은 crossorigin, referrer-policy() 는 referrerpolicy 속성과 같은 일을 해요. 주소는 꼭 따옴표로 감싸요. 다른 서버의 파일이면 integrity() 와 함께 cross-origin(anonymous) 를 적고, 그 서버도 CORS 로 허락해야 해요. 크롬은 150부터 셋 다 돼요. 사파리는 26.2부터 integrity() 를 뺀 둘만 되고, 파이어폭스는 아직 몰라요.',
    tips: ['모르는 브라우저는 그 선언을 통째로 버려요. 앞 줄에 보통 url() 을 적어 두면 그것을 써요.', '파일을 한 글자만 고쳐도 지문이 달라져요. 자주 바뀌는 파일에는 쓰지 않아요.', '지문이 틀린 그림은 자리만 남고 안 보여요. 콘솔에는 까닭이 안 나오니, 개발자 도구의 네트워크 칸에서 실패한 파일을 찾아봐요.'],
    code: `div {
  width: 110px;
  height: 70px;
  border: 2px dashed #7b88d9;
  background-size: cover;
}

.same {
  background-image: url("mountain.svg"
    cross-origin(anonymous)
    integrity("sha256-blCEaKCLBxf/UvDcdOopltfsNWDaPGhmJHn+hWgOGa4="));
}

/* 지문이 달라서 그림을 쓰지 않아요 */
.changed {
  background-image: url("mountain.svg"
    cross-origin(anonymous)
    integrity("sha256-AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA="));
}`,
    html: `지문이 같은 그림
<div class="same"></div>
지문이 다른 그림
<div class="changed"></div>`,
    see: ['fn-url', 'html:attr-integrity', 'html:attr-crossorigin', 'html:attr-referrerpolicy', 'at-font-face', 'at-supports'],
    kw: 'SRI 무결성 지문 해시 crossorigin CORS 외부 CDN 그림 보안 url 옵션 referrer',
    mdn: 'Web/CSS/url_function',
  },
  {
    id: 'fn-env-safe-area', name: 'env(safe-area-inset-bottom)', ko: '홈 막대를 피하는 여백', cat: 'fn', lv: 2, kind: 'fn',
    easy: '휴대폰 맨 아래의 홈 막대가 가리는 높이예요. 아래에 붙인 메뉴의 안쪽 여백에 더하면 글자와 단추가 막대와 겹치지 않아요.',
    pro: '홈 막대가 있는 아이폰을 세로로 들면 아래가 34px 인데 브라우저의 도구 막대가 이미 가린 만큼은 빠지고, 눕히면 카메라 쪽 때문에 left 와 right 에도 값이 생겨요. 네 방향의 이름은 끝만 top, right, bottom, left 로 달라요. viewport 메타 태그에 viewport-fit=cover 를 적어 화면 끝까지 넓힌 페이지에서 꼭 필요해요. 그 전에는 아이폰이 알아서 안전한 곳에만 그려요.',
    tips: ['여백을 갈아 끼우지 말고 더해요. calc(10px + env(…)) 이면 막대가 없는 기기에서도 10px 이 남아요.', '바탕색은 화면 끝까지 칠하고 글자만 올려요. 그래서 bottom 이 아니라 padding-bottom 에 줘요.', '컴퓨터에서는 늘 0 이에요. 무대의 첫 값은 아이폰의 34px 을 흉내 낸 것이에요.'],
    demo: { html: PHONE, css: PHONE_CSS, prop: 'padding-bottom', vals: [['calc(10px + 34px)', '아이폰 흉내. env() 가 34픽셀을 주면 메뉴가 막대 위로 올라가요'], ['calc(10px + env(safe-area-inset-bottom))', '지금 이 기기가 주는 값으로. 컴퓨터는 0'], ['10px', '견주기: 더하지 않으면 막대가 글자에 닿아요']] },
    see: ['fn-env', 'html:meta-viewport', 'position-fixed', 'fn-env-keyboard', 'padding', 'unit-dvh'],
    kw: '아이폰 하단 여백 홈 바 홈 인디케이터 하단 탭바 가림 노치 세이프에어리어 viewport-fit cover 34px',
    mdn: 'Web/CSS/env',
  },
  {
    id: 'fn-env-keyboard', name: 'env(keyboard-inset-height)', ko: '화면 자판의 높이', cat: 'fn', lv: 3, kind: 'fn',
    easy: '휴대폰에서 글을 적을 때 올라오는 화면 자판의 높이예요. 채팅의 입력 칸을 자판 바로 위에 붙여 둘 때 써요.',
    pro: 'JS 로 navigator.virtualKeyboard.overlaysContent = true 를 적거나, viewport 메타 태그에 interactive-widget=overlays-content 를 적어야 값이 생겨요. 그러면 자판이 올라와도 화면이 줄지 않고 페이지 위를 덮고, 덮인 높이를 이 값이 알려 줘요. 자판이 내려가면 0 이에요. 자판의 자리를 알려 주는 top, right, bottom, left 와 너비 width 도 있어요. 크롬과 엣지 94부터 되고, 사파리와 파이어폭스는 아직 몰라요.',
    tips: ['둘째 값 0px 을 꼭 적어요. 안 적으면 모르는 브라우저에서 그 선언이 힘을 잃어요.', '입력 칸만 안 가려지면 되는 페이지라면, viewport 메타 태그의 interactive-widget=resizes-content 가 더 간단해요.', '아이폰은 iOS 27.3부터 interactive-widget 을 알고, 그 전에는 JS 의 visualViewport 로 보이는 높이를 재서 맞춰요.'],
    demo: {
      html: '<div class="phone"><p>몇 시에 만날까요?</p><div class="box">글을 적어요</div><i class="keys"></i></div>',
      css: '.phone { position: relative; display: flex; flex-direction: column; justify-content: space-between; width: 190px; height: 150px; margin: 0 auto; border: 5px solid #16205e; border-top: 0; border-radius: 0 0 24px 24px; overflow: hidden; background: #eef0ff; }\n.phone p { margin: 10px; padding: 5px 10px; border-radius: 10px; background: #fff; }\n.box { padding: 6px 0; background: #ffd65a; color: #16205e; font-weight: 600; }\n.keys { position: absolute; inset: auto 0 0; height: 64px; background: repeating-linear-gradient(90deg, transparent 0 3px, #fff 3px 17px) 0 6px / 100% 14px, repeating-linear-gradient(90deg, transparent 0 3px, #fff 3px 17px) 0 25px / 100% 14px, linear-gradient(#fff, #fff) 50% 44px / 100px 13px no-repeat, #7b88d9; background-repeat: repeat-x, repeat-x, no-repeat, repeat; }',
      prop: 'margin-bottom', vals: [['64px', '흉내. 자판의 높이만큼 입력 칸을 올렸어요'], ['env(keyboard-inset-height, 0px)', '지금 이 기기가 주는 값. 컴퓨터는 0'], ['0px', '견주기: 자판이 입력 칸을 가려요']],
    },
    see: ['fn-env', 'fn-env-safe-area', 'html:meta-viewport', 'unit-dvh', 'js:visual-viewport', 'position-fixed'],
    kw: '모바일 키보드 가림 입력창 가려짐 채팅 입력칸 키보드 위 고정 virtualKeyboard 가상 키보드 높이',
    mdn: 'Web/CSS/env',
  },
  {
    id: 'fn-env-titlebar', name: 'env(titlebar-area-width)', ko: '앱 창의 제목 줄 자리', cat: 'fn', lv: 3, kind: 'fn',
    easy: '컴퓨터에 설치한 웹 앱에서, 창을 닫는 단추를 뺀 제목 줄의 너비예요. 빈 제목 줄에 검색 칸이나 탭을 넣을 때 써요.',
    pro: '설치한 웹 앱(PWA)의 매니페스트에 display_override: ["window-controls-overlay"] 를 적고, 사용자가 제목 줄을 접어야 값이 생겨요. titlebar-area-x, -y, -width, -height 넷이 단추와 겹치지 않는 네모를 알려 줘요. 맥은 단추가 왼쪽이라 x 가 크고, 윈도는 오른쪽이라 x 가 0 이에요. 크롬과 엣지 93부터 되고, 사파리와 파이어폭스는 아직 몰라요. 보통 탭에서는 언제나 둘째 값이 쓰여요.',
    tips: ['둘째 값에는 탭에서 열었을 때의 크기를 적어요. 너비는 100%, x 와 y 는 0px 이 알맞아요.', '제목 줄을 덮으면 창을 끌 곳이 없어져요. 빈 곳에 app-region: drag 를, 단추에는 no-drag 를 줘요.'],
    demo: {
      html: '<div class="win"><span class="dots"><i></i><i></i><i></i></span><div class="box">날씨 찾기</div><p>제주는 맑아요</p></div>',
      css: '.win { position: relative; box-sizing: border-box; width: 240px; height: 130px; padding: 44px 0 0; border: 1px solid #7b88d9; border-radius: 10px; overflow: hidden; background: linear-gradient(#dbe1ff 36px, #fff 36px); }\n.dots { position: absolute; top: 12px; left: 12px; display: flex; gap: 6px; }\n.dots i { width: 12px; height: 12px; border-radius: 50%; background: #b3400a; }\n.box { position: absolute; top: 5px; right: 6px; height: 26px; border-radius: 6px; background: #3451c6; color: #fff; line-height: 26px; }',
      prop: 'width', vals: [['env(titlebar-area-width, 164px)', '흉내. 창 단추를 뺀 너비를 둘째 값에 적었어요'], ['env(titlebar-area-width, 95%)', '둘째 값이 너무 넓으면 창 단추를 덮어요'], ['80px', '견주기: 정해 둔 너비']],
    },
    see: ['fn-env', 'html:link-manifest', 'mq-display-mode', 'fn-var-fallback', 'fn-env-segment', 'position'],
    kw: 'PWA 타이틀바 제목표시줄 window controls overlay 설치형 웹앱 데스크톱 앱 창 닫기 버튼 영역',
    mdn: 'Web/CSS/env',
  },
  {
    id: 'fn-env-segment', name: 'env(viewport-segment-width 0 0)', ko: '접는 화면의 한쪽', cat: 'fn', lv: 3, kind: 'fn',
    easy: '접는 기기에서 화면이 둘로 나뉠 때 한쪽의 너비예요. 접힌 자리에 글이 걸치지 않게 목록과 내용을 양쪽에 나눠 놓아요.',
    pro: '뒤의 두 수는 몇째 칸인지예요. 앞이 가로, 뒤가 세로 차례이고 0 부터 세요. 책처럼 펴면 왼쪽이 0 0, 오른쪽이 1 0 이에요. width 말고 height, top, right, bottom, left 도 있어요. 접힌 자리의 너비는 오른쪽 칸의 left 에서 왼쪽 칸의 right 를 빼면 나와요. 크롬과 엣지 138부터 되고, 사파리와 파이어폭스는 아직 몰라요.',
    tips: ['두 칸일 때만 쓰는 배치는 @media (horizontal-viewport-segments: 2) 안에 적어요.', '사파리와 파이어폭스는 이름 뒤의 수를 못 읽어서 둘째 값도 쓰지 않고 선언을 버려요. 앞 줄에 보통 값을 적어요.', '크롬 개발자 도구의 기기 흉내에서 접는 기기를 고르면 컴퓨터로도 볼 수 있어요.'],
    demo: {
      html: '<div class="fold"><div class="box">도시 목록</div><div class="rest">제주 날씨</div><i class="hinge"></i></div>',
      css: '.fold { position: relative; display: flex; box-sizing: border-box; width: 250px; height: 130px; border: 5px solid #16205e; border-radius: 14px; overflow: hidden; line-height: 120px; font-weight: 600; white-space: nowrap; }\n.box { flex: none; background: #ffd65a; color: #16205e; }\n.rest { flex: 1; margin-left: 12px; background: #dbe1ff; color: #16205e; }\n.hinge { position: absolute; inset: 0 auto 0 114px; width: 12px; background: repeating-linear-gradient(#16205e 0 4px, #7b88d9 4px 8px); }',
      prop: 'width', vals: [['env(viewport-segment-width 0 0, 114px)', '흉내. 왼쪽 화면의 너비를 둘째 값에 적었어요'], ['50px', '견주기: 오른쪽 글이 접힌 자리에 걸려요'], ['160px', '견주기: 목록이 접힌 자리를 넘어가요']],
    },
    see: ['fn-env', 'fn-env-titlebar', 'mq-breakpoints', 'idea-responsive', 'fn-var-fallback', 'grid-template-columns'],
    kw: '폴더블 접는 폰 폴드 듀얼 스크린 힌지 접힌 부분 화면 분할 foldable segments',
    mdn: 'Web/CSS/env',
  },
  {
    id: 'val-revert-rule', name: 'revert-rule', ko: '이 규칙만 없던 셈', cat: 'fn', lv: 3, kind: 'val', since: 2026,
    easy: '이 값을 적은 규칙 하나만 없던 셈 치고, 그다음으로 센 규칙의 값을 써요. 조건에 맞을 때만 바꾸고 아니면 앞의 꾸밈을 그대로 둘 때 좋아요.',
    pro: 'revert-layer 는 계층 하나를, revert 는 사이트의 CSS 전부를 걷어 내지만 이 값은 규칙 하나만 걷어 내요. 혼자 적으면 안 적은 것과 같아서, 조건으로 값을 고르는 if() 와 함께 쓸 때 빛나요. if() 는 맞는 조건이 없으면 앞 규칙으로 돌아가지 않고 물려받은 값이나 초깃값이 되는데, else 에 이 값을 적으면 앞 규칙의 값이 살아나요. 크롬 148, 파이어폭스 150, 사파리 27 부터 되고 모두 2026년에 나온 판이에요.',
    tips: ['예시의 if() 는 파이어폭스가 아직 몰라요. 파이어폭스에서는 세 줄이 모두 노랗게 보여요.', '걷어 내는 것은 규칙이지 선언이 아니에요. 같은 중괄호 안 윗줄의 값으로는 돌아가지 않아요.'],
    code: `p {
  margin: 0 0 6px;
  padding: 8px 14px;
  border: 1px solid #7b88d9;
}
.city { background: #ffd65a; }

/* 비가 아니면 바로 위 규칙의 노랑으로 */
.keep.city {
  background: if(
    style(--weather: rain): #a9b9ff;
    else: revert-rule
  );
}

/* else 가 없으면 노랑까지 사라져요 */
.lost.city {
  background: if(style(--weather: rain): #a9b9ff);
}

.rain { --weather: rain; }`,
    html: `<p class="city keep rain">부산, 비</p>
<p class="city keep">제주, 맑음</p>
<p class="city lost">서울, 맑음 (else 없음)</p>`,
    see: ['val-revert-layer', 'val-revert', 'fn-if', 'val-unset', 'idea-cascade', 'val-global'],
    kw: '되돌리기 앞 규칙 값 유지 조건부 스타일 원래 값 그대로 취소 revert rule 덮어쓰기 취소',
    mdn: 'Web/CSS/Reference/Values/revert-rule',
  },
  {
    id: 'fn-counters', name: 'counters()', ko: '1.2.3 꼴의 겹친 번호', cat: 'fn', lv: 3, kind: 'fn',
    easy: '목록 안에 목록이 있을 때 바깥 번호까지 이어서 2.1 처럼 보여 줘요. 약관이나 설명서의 목차에 번호를 매길 때 써요.',
    pro: 'counters(이름, "사이 글자", 모양) 꼴이고 content 에 써요. 같은 이름의 카운터가 겹쳐 있으면 바깥 것부터 모두 꺼내 사이 글자로 이어요. 그러려면 ol 마다 counter-reset 을 적어서 깊이마다 새 카운터가 생겨야 해요. 모양은 list-style-type 의 이름이고 모든 깊이에 똑같이 들어가요. 안 적으면 decimal(1, 2, 3)이에요. s 없는 counter() 는 가장 안쪽 번호 하나만 꺼내요.',
    tips: ['번호가 1, 1.1, 1.1 처럼 안 올라가면 counter-reset 을 li 에 적은 것이에요. ol 로 옮겨요.', '깊이마다 모양을 다르게(1-가) 하려면 이름이 다른 카운터 둘을 counter() 로 따로 꺼내 이어요.', '둘째 값인 사이 글자는 뺄 수 없어요. 붙여 쓰려면 빈 따옴표를 적어요.'],
    demo: {
      html: '<ol><li>서울<ol><li>궁궐</li><li>한강</li></ol></li><li>제주<ol><li>오름</li></ol></li></ol>',
      css: 'ol { margin: 0; padding: 0; list-style: none; counter-reset: spot; }\nol ol { padding-left: 34px; }\nli { width: 150px; text-align: left; font-weight: 600; }\nli::before { counter-increment: spot; color: #b3400a; }',
      target: 'li', pseudo: '::before', prop: 'content', vals: [['counters(spot, ".") " "', '바깥 번호까지 점으로 이어요'], ['counters(spot, "-") " "', '사이를 줄표로'], ['counters(spot, ".", upper-alpha) " "', '모든 깊이를 알파벳으로'], ['counter(spot) " "', '견주기: s 가 없으면 안쪽 번호만']],
    },
    see: ['fn-counter', 'counter-reset', 'counter-increment', 'content', 'html:ol', 'list-style-type'],
    kw: '목차 번호 1.1 1.2 계층 번호 하위 번호 중첩 목록 번호 약관 조항 자동 번호',
    mdn: 'Web/CSS/counters',
  },
  {
    id: 'fn-xywh', name: 'xywh() · rect()', ko: '자리로 오려 내는 네모', cat: 'fn', lv: 3, kind: 'fn', since: 2024,
    easy: '사진에서 네모 한 조각만 오려 내요. xywh() 에는 시작하는 자리와 너비, 높이를 적어서 그림 편집기의 자르기와 똑같아요.',
    pro: 'xywh() 는 가로 자리, 세로 자리, 너비, 높이 차례로 적고, 왼쪽 위에서 잰 자리에 그 크기의 네모를 만들어요. rect() 는 위, 오른쪽, 아래, 왼쪽 변의 자리인데, 넷 모두 위와 왼쪽 가장자리에서 재요. 둘 다 끝에 round 8px 처럼 둥글기를 더할 수 있어요. 그래서 오른쪽 변에 90% 를 적으면 왼쪽에서 90% 인 곳이에요. auto 는 상자의 그 변을 뜻해요. 셋 다 같은 네모를 그릴 수 있고, 변마다 깎을 양으로 적는 inset() 과는 재는 곳만 달라요.',
    tips: ['옛 clip 속성의 rect() 는 쉼표로 나눴어요. 이 함수는 띄어쓰기로 나눠요.', '오려 내도 원래 자리는 그대로 남아요. 자리까지 줄이려면 object-fit 과 object-view-box 를 살펴봐요.'],
    demo: {
      html: CUT, css: `${CUT_CSS}\n.guide { background: repeating-linear-gradient(90deg, #16205e33 0 1px, transparent 1px 20px), repeating-linear-gradient(#16205e33 0 1px, transparent 1px 20px); }`,
      prop: 'clip-path', vals: [['xywh(100px 10px 80px 80px round 14px)', '왼쪽에서 100, 위에서 10픽셀 자리의 80픽셀 네모. 눈금 한 칸은 20픽셀'], ['xywh(0 50% 100% 50%)', '아래 절반'], ['rect(10px 90% 100px 50% round 14px)', '네 변의 자리로 적기. 모두 위와 왼쪽에서 재요'], ['rect(auto 50% auto 0)', 'auto 는 상자의 변. 왼쪽 절반']],
    },
    see: ['fn-inset', 'clip-path', 'fn-basic-shape', 'object-fit', 'fn-circle', 'offset-path'],
    kw: '사진 자르기 크롭 crop 이미지 일부분만 보이기 네모로 자르기 영역 좌표',
    mdn: 'Web/CSS/Reference/Values/basic-shape/xywh',
  },
  {
    id: 'fn-superellipse', name: 'superellipse()', ko: '모서리가 휘는 정도', cat: 'fn', lv: 3, kind: 'fn',
    easy: '모서리가 얼마나 휠지 수 하나로 정해요. 1 은 보통 둥근 모서리, 2 는 앱 아이콘처럼 통통한 모서리, 음수는 안으로 파인 모서리예요.',
    pro: 'corner-shape 의 값이에요. 낱말들은 모두 이 함수의 별명이에요. notch 는 -infinity, scoop 은 -1, bevel 은 0, round 는 1, squircle 은 2, square 는 infinity 예요. 그 사이의 1.4 같은 수도 돼요. 수가 이어지니 둥근 모서리가 파인 모서리로 부드럽게 바뀌는 움직임도 만들 수 있어요. 크롬 139와 사파리 27.3(2026년 12월)부터 되고, 파이어폭스는 아직 몰라요.',
    tips: ['border-radius 가 0 이면 휠 자리가 없어서 아무 일도 없어요.', '같은 반지름이면 2 가 1 보다 덜 깎여 보여요. squircle 로 바꿀 때는 반지름을 조금 키워요.', '모르는 브라우저는 1 처럼 보여요. 음수의 파인 모양이 꼭 필요하면 mask 로 만들어요.'],
    demo: {
      html: '<div class="wrap"><i></i><div class="box">날씨</div></div>',
      css: '.wrap { position: relative; width: 130px; height: 130px; margin: 0 auto; }\n.wrap i { position: absolute; inset: 0; border: 2px dashed #b3400a; border-radius: 50%; }\n.box { height: 130px; background: #3451c6; color: #fff; font-weight: 700; line-height: 130px; }',
      base: 'border-radius: 50%', prop: 'corner-shape', vals: [['superellipse(2)', 'squircle 과 같아요. 점선은 보통 둥근 모서리(1)'], ['superellipse(1)', 'round 와 같아서 점선에 딱 맞아요'], ['superellipse(0)', 'bevel 과 같아요. 곧게 깎여요'], ['superellipse(-1)', 'scoop 과 같아요. 안으로 파여요'], ['superellipse(4)', '거의 네모']],
    },
    see: ['corner-shape', 'border-radius', 'fn-calc-constants', 'radius-circle', 'mask'],
    kw: '스쿼클 squircle 앱 아이콘 모서리 초타원 부드러운 모서리 iOS 둥근 네모 안으로 파인',
    mdn: 'Web/CSS/Reference/Values/superellipse',
  },
  {
    id: 'fn-circle', name: 'circle()', ko: '동그랗게 오려 내기', cat: 'fn', lv: 2, kind: 'fn',
    easy: '반지름과 가운데 자리를 적어 동그라미를 만들어요. 사진을 둥글게 오리거나, 단추를 누른 곳에서 화면이 동그랗게 열리게 할 때 써요.',
    pro: 'circle(반지름 at 자리) 꼴이에요. 반지름을 빼면 가장 가까운 변까지(closest-side), 자리를 빼면 가운데예요. 반지름의 % 는 상자의 너비와 높이를 함께 따져요. 그래서 상자가 어떤 꼴이든 가운데에서 71% 면 네 모서리까지 다 덮고, 구석(at 0 0)에서는 142% 가 있어야 다 덮어요. 0% 에서 71% 로 이으면 동그랗게 열리는 움직임이 돼요.',
    tips: ['정사각형 사진이면 border-radius: 50% 가 더 간단해요. 네모난 사진의 한 곳만 동그랗게 오릴 때 이 함수를 써요.', '오려 낸 바깥은 눌러지지도 않아요. 초점 테두리도 잘리니 감싼 요소에 그려요.', '동그라미에서 네모로는 부드럽게 못 바꿔요. 움직일 때는 양쪽 다 circle() 로 적어요.'],
    demo: {
      html: '<div class="wrap"><div class="ghost"></div><div class="box"></div><div class="guide"></div><i class="radius"></i></div>',
      css: `.wrap { position: relative; width: 150px; height: 150px; margin: 0 auto; }\n.wrap > div { position: absolute; inset: 0; }\n.ghost, .box { background: url("${PIC}") 75% 50% / cover; }\n.ghost { opacity: 0.25; }\n.guide { background: repeating-radial-gradient(circle, transparent 0 14px, #16205e55 14px 15px); }\n.radius { position: absolute; top: 74px; left: 75px; width: 75px; border-top: 2px dashed #b3400a; }`,
      prop: 'clip-path', vals: [['circle(40%)', '반지름 40%. 고리 한 칸이 10% 예요'], ['circle(20% at 75% 30%)', '작게, 해가 있는 자리로'], ['circle(100% at 0 0)', '왼쪽 위 구석에서 부채꼴로'], ['circle(71%)', '모서리까지 다 덮어요'], ['circle()', '비워 두면 가까운 변까지. 50% 와 같아요']],
    },
    see: ['clip-path', 'fn-ellipse', 'fn-basic-shape', 'shape-outside', 'radius-circle', 'offset-path'],
    kw: '원 동그라미 사진 둥글게 자르기 원형 프로필 원형으로 열리는 효과 화면 전환 리빌',
    mdn: 'Web/CSS/Reference/Values/basic-shape/circle',
  },
  {
    id: 'fn-ellipse', name: 'ellipse()', ko: '두 반지름으로 타원', cat: 'fn', lv: 3, kind: 'fn',
    easy: '가로 반지름과 세로 반지름을 따로 적어 타원으로 오려 내요. 첫 화면의 큰 사진 아래쪽을 둥글게 휘게 할 때 많이 써요.',
    pro: 'ellipse(가로 세로 at 자리) 꼴이고, 가로의 % 는 상자의 너비를, 세로의 % 는 높이를 따라요. 그래서 50% 50% 는 늘 상자에 꼭 맞는 타원이에요. 반지름은 둘 다 적거나 둘 다 빼요. 하나만 적으면 틀린 값이에요. 빼면 둘 다 closest-side 예요. 가운데 자리를 상자의 변에 두면 반쪽 타원이 돼서, 한쪽 변만 휘는 모양이 나와요.',
    tips: ['아래만 휘게 하려면 ellipse(75% 100% at 50% 0) 처럼 가로 반지름을 50% 보다 크게 둬요. 클수록 완만해요.', '휜 만큼 양쪽 아래가 잘려요. 글은 가운데 쪽에 두어요.'],
    demo: {
      html: CUT, css: `${CUT_CSS}\n.guide { background: linear-gradient(90deg, #b3400a 60%, transparent 0) 0 50% / 10px 2px repeat-x, linear-gradient(#b3400a 60%, transparent 0) 50% 0 / 2px 10px repeat-y; }`,
      prop: 'clip-path', vals: [['ellipse(45% 30%)', '가로 45%, 세로 30%. 점선이 두 반지름을 재는 축이에요'], ['ellipse(75% 100% at 50% 0)', '가운데를 위쪽 변에. 아래만 둥글게 휘어요'], ['ellipse(50% 50%)', '상자에 꼭 맞는 타원'], ['ellipse(20% 50%)', '위아래로 길게']],
    },
    see: ['fn-circle', 'clip-path', 'fn-basic-shape', 'border-radius', 'fn-radial-gradient', 'shape-outside'],
    kw: '타원 배너 아래 둥글게 곡선 배경 히어로 휘어진 섹션 아치 계란 모양',
    mdn: 'Web/CSS/Reference/Values/basic-shape/ellipse',
  },
  {
    id: 'fn-inset', name: 'inset()', ko: '네 변에서 깎아 내기', cat: 'fn', lv: 2, kind: 'fn',
    easy: '위, 오른쪽, 아래, 왼쪽에서 얼마나 깎을지 적어요. 한쪽 값만 줄이면 커튼이 걷히듯 나타나서, 전과 후를 견주는 사진에 딱 맞아요.',
    pro: '네 값은 margin 처럼 줄여 쓸 수 있고 round 뒤에는 border-radius 와 같은 꼴로 둥글기를 적어요. 음수를 적으면 상자 밖까지 넓어져요. 그래서 inset(0 -20px -20px 0) 은 오른쪽과 아래의 그림자만 남기고 나머지 그림자를 잘라요. 마주 보는 두 값을 더해 100% 이상이면 넓이가 없어서 아무것도 안 보여요. inset(0) 과 none 사이는 부드럽게 이어지지 않으니, 움직일 때는 양쪽 다 inset() 으로 적어요.',
    tips: ['왼쪽에서 오른쪽으로 나타나게 하려면 inset(0 100% 0 0) 에서 inset(0) 으로 바꿔요.', 'inset 이라는 속성(top, right, bottom, left 를 묶은 것)과 이름만 같아요. 그쪽은 자리를 옮기고 이쪽은 잘라요.'],
    demo: {
      html: '<div class="wrap"><div class="night"></div><div class="box"></div></div>',
      css: `.wrap { position: relative; width: 210px; height: 130px; margin: 0 auto; }\n.wrap > div { position: absolute; inset: 0; background: url("${PIC}") center / cover; }\n.wrap .night { filter: brightness(0.35) saturate(0.6); }\n.wrap::after { content: ""; position: absolute; inset: -6px 50%; border-left: 2px dashed #b3400a; }`,
      prop: 'clip-path', vals: [['inset(0 50% 0 0)', '오른쪽 절반을 깎아 밤 사진이 보여요. 점선이 50% 자리'], ['inset(0 15% 0 0)', '오른쪽을 15%만 깎으면 낮이 넓어져요'], ['inset(15% 10% round 20px)', '사방을 깎고 모서리를 둥글게'], ['inset(0 0 60% 0)', '아래에서 60%'], ['inset(0)', '안 깎아요']],
    },
    see: ['clip-path', 'fn-xywh', 'fn-basic-shape', 'inset', 'border-radius', 'transition'],
    kw: '비포 애프터 전후 비교 슬라이더 커튼 효과 와이프 나타나기 한쪽 그림자만 잘라내기 reveal',
    mdn: 'Web/CSS/Reference/Values/basic-shape/inset',
  },
  {
    id: 'fn-polygon', name: 'polygon()', ko: '점을 이어 오려 내기', cat: 'fn', lv: 2, kind: 'fn',
    easy: '꼭짓점의 자리를 차례로 적으면 그 점들을 이은 모양으로 오려 내요. 점판에 고무줄을 거는 것과 같아요. 세모, 화살표, 비스듬한 배너를 만들어요.',
    pro: '점 하나는 x 와 y 를 띄어쓰고, 점과 점은 쉼표로 나눠요. 왼쪽 위가 0 0 이고 마지막 점은 첫 점과 저절로 이어져요. 선이 겹치는 모양은 맨 앞의 낱말로 안쪽을 정해요. nonzero(기본)는 겹친 곳도 채우고, evenodd 는 겹친 곳을 비워요. 점의 수가 같으면 두 모양 사이가 부드럽게 바뀌어요. 크롬 150부터는 앞에 round 12px 을 적어 꼭짓점을 둥글릴 수 있고, 사파리와 파이어폭스는 아직 몰라요.',
    tips: ['점은 한 방향으로 돌면서 적어요. 차례가 섞이면 나비넥타이처럼 꼬여요.', '% 와 px 을 섞을 수 있어요. calc(100% - 20px) 0 으로 적으면 커져도 화살촉의 길이가 그대로예요.', '세모에서 네모로 바뀌는 움직임은 세모의 꼭대기 점을 같은 자리에 두 번 적어 수를 맞춰요.'],
    demo: {
      html: '<div class="wrap"><div class="box"></div><div class="guide"></div><b>0</b><b>50%</b><b>100%</b></div>',
      css: '.wrap { position: relative; width: 130px; height: 130px; margin: 18px auto 4px; }\n.box { height: 130px; background: #3451c6; }\n.guide { position: absolute; inset: 0; outline: 1px dashed #7b88d9; }\n.guide::before { content: ""; position: absolute; inset: -5px; background: radial-gradient(circle, #b3400a 2.5px, transparent 3.5px) -11.25px -11.25px / 32.5px 32.5px; }\n.wrap b { position: absolute; bottom: 100%; width: 40px; margin: 0 0 4px -20px; font-size: 11px; line-height: 14px; text-align: center; }\nb:nth-of-type(1) { left: 0; }\nb:nth-of-type(2) { left: 50%; }\nb:nth-of-type(3) { left: 100%; }',
      prop: 'clip-path', vals: [['polygon(0 25%, 50% 25%, 50% 0, 100% 50%, 50% 100%, 50% 75%, 0 75%)', '점 일곱 개로 화살표. 점 사이는 25% 예요'], ['polygon(50% 0, 100% 100%, 0 100%)', '점 세 개로 세모'], ['polygon(0 0, 100% 0, 100% 75%, 0 100%)', '아래가 비스듬한 배너'], ['polygon(0 0, 100% 100%, 100% 0, 0 100%)', '차례가 섞여서 꼬인 모양'], ['polygon(round 14px, 50% 0, 100% 100%, 0 100%)', '크롬 150부터. 꼭짓점을 둥글게']],
    },
    see: ['clip-path', 'fn-basic-shape', 'fn-path', 'fn-shape', 'make-triangle', 'html:svg-polygon'],
    kw: '다각형 세모 화살표 사선 배너 비스듬한 배경 육각형 별 꼭짓점 좌표 클립패스 만들기',
    mdn: 'Web/CSS/Reference/Values/basic-shape/polygon',
  },
  {
    id: 'fn-path', name: 'path()', ko: 'SVG 경로로 오려 내기', cat: 'fn', lv: 3, kind: 'fn', since: 2021,
    easy: '그림 도구에서 그린 SVG 경로의 글자를 그대로 붙여 넣어 그 모양으로 오려 내요. 비행기나 하트처럼 굽은 모양도 돼요.',
    pro: 'path("M …") 의 글자는 SVG 의 path 태그에 있는 d 속성과 같은 문법이에요. 숫자는 늘 픽셀이고 왼쪽 위에서 재요. 그래서 상자가 커져도 모양은 그대로예요. 앞에 evenodd 를 적으면 안쪽에 또 그린 모양이 구멍이 돼요. clip-path 와 offset-path 에 쓰고, 명령의 종류와 수가 같은 두 경로 사이는 부드럽게 바뀌어요.',
    tips: ['상자의 크기에 맞춰 늘고 줄어야 하면 % 를 쓰는 shape() 나 polygon() 으로 옮겨 적어요.', '경로는 따옴표로 감싸고 한 줄로 적어요. 안에 var() 를 넣을 수는 없어요.', 'SVG 의 viewBox 가 24 면 경로도 24픽셀 크기예요. 그림 도구에서 크기를 맞춘 뒤 옮겨요.'],
    demo: {
      html: '<div class="wrap"><div class="box"></div></div>',
      css: '.wrap { display: inline-block; background: repeating-linear-gradient(90deg, #7b88d955 0 1px, transparent 1px 30px), repeating-linear-gradient(#7b88d955 0 1px, #fff 1px 30px); outline: 1px solid #7b88d9; }\n.box { width: 150px; height: 150px; background: linear-gradient(#3451c6, #7b88d9); }',
      prop: 'clip-path', vals: [['path("M64 55Q64 5 75 5T86 55L145 95V110L86 90 100 145H50L64 90 5 110V95Z")', '비행기. 눈금 한 칸이 30픽셀이에요'], ['path("M75 135C-5 75 9 -9 75 40 141 -9 155 75 75 135Z")', '하트'], ['path(evenodd, "M0 0H150V150H0ZM75 20A55 55 0 0 0 75 130A55 55 0 0 0 75 20Z")', 'evenodd 라서 안쪽 원이 구멍이 돼요']],
    },
    see: ['clip-path', 'fn-shape', 'path-d', 'html:svg-path', 'offset-path', 'fn-polygon'],
    kw: 'SVG 모양으로 자르기 하트 비행기 곡선 클립 구멍 뚫기 일러스트 피그마 경로 붙여넣기 패스',
    mdn: 'Web/CSS/Reference/Values/basic-shape/path',
  },
  {
    id: 'fn-gradient-stops', name: '#3451c6 30%, #ffd65a 0', ko: '그라디언트의 색 자리', cat: 'fn', lv: 2, kind: 'fn',
    easy: '색 뒤에 그 색이 놓일 자리를 적어요. 두 색의 자리를 벌리면 천천히 번지고, 같은 자리에 두면 딱 끊겨서 띠가 돼요.',
    pro: '안 적은 자리는 앞뒤 사이를 똑같이 나눠 채워요. 자리를 둘 적으면(#ffd65a 30% 60%) 그 사이는 한 색이에요. 앞 색보다 작은 자리는 앞 색의 자리로 올려 쳐요. 그래서 뒤 색에 0 만 적어도 앞 색이 끝난 곳에서 딱 끊겨요. 색 없이 자리만 적은 #3451c6, 20%, #ffd65a 는 두 색이 반반 섞이는 곳을 20% 로 옮겨요. 부채꼴 그라디언트에는 각도로도 적어요.',
    tips: ['띠의 자리를 고칠 때 뒤 색을 0 으로 적어 두면 숫자 하나만 바꾸면 돼요.', '끊긴 곳이 비스듬하면 계단처럼 보여요. 1px 만 벌려 적으면 매끄러워요.', '% 는 상자의 크기를 따르고 px 은 그대로예요. 12px 짜리 왼쪽 띠처럼 섞어 써도 돼요.'],
    demo: {
      html: '<div class="box"></div><div class="ruler"></div><div class="nums"><b>0</b><b>50%</b><b>100%</b></div>',
      css: '.box, .ruler { width: 240px; margin: 0 auto; }\n.box { height: 70px; }\n.ruler { height: 12px; background: repeating-linear-gradient(90deg, #16205e 0 1px, transparent 1px 24px); border-right: 1px solid #16205e; }\n.nums { display: flex; justify-content: space-between; width: 262px; margin: 0 auto; font-size: 11px; }',
      prop: 'background-image', vals: [['linear-gradient(90deg, #3451c6 30%, #ffd65a 0 60%, #b3400a 90%)', '30%에서 딱 끊기고, 60%부터 90%까지 번져요'], ['linear-gradient(90deg, #3451c6, #ffd65a, #b3400a)', '자리를 안 적으면 0, 50%, 100%'], ['linear-gradient(90deg, #3451c6 12px, #ffd65a 0)', '왼쪽에 12픽셀 띠'], ['linear-gradient(90deg, #3451c6, 20%, #ffd65a)', '반반 섞이는 곳을 20% 자리로']],
    },
    see: ['fn-linear-gradient', 'fn-gradient-in', 'fn-gradient-angle', 'fn-repeating-gradient', 'fn-conic-gradient', 'make-stripes'],
    kw: '그라데이션위치 비율 조절 딱 끊기게 두 색 반반 배경 color stop 경계 띠 중간점 hint',
    mdn: 'Web/CSS/gradient/linear-gradient',
  },
  {
    id: 'fn-gradient-in', name: 'in oklch · in hsl longer hue', ko: '색을 섞는 길', cat: 'fn', lv: 3, kind: 'fn', since: 2024,
    easy: '파랑에서 노랑으로 번질 때 가운데가 칙칙한 회색이 되는 일을 막아요. 어떤 색 공간을 지나며 섞을지 방향 뒤에 적어요.',
    pro: '안 적으면 #hex 나 rgb() 같은 옛 색끼리는 sRGB 로, oklch() 같은 새 색이 하나라도 있으면 oklab 으로 섞어요. hsl, hwb, lch, oklch 처럼 색상 각도가 있는 공간은 색상환을 따라 돌아서 섞여요. 이때 도는 길을 shorter hue(기본, 짧은 쪽), longer hue(긴 쪽), increasing hue, decreasing hue 로 골라요. linear, radial, conic 과 되풀이하는 것까지 모든 그라디언트에 통해요.',
    tips: ['회색을 확실히 없애려면 in oklch, 다른 색이 끼지 않고 조금만 덜 탁하면 될 때는 in oklab 을 골라요.', '방향과 함께 적을 때 차례는 상관없어요. 90deg in oklch 도 되고 in oklch 90deg 도 돼요.', '모르는 브라우저는 그라디언트를 통째로 버리니 앞 줄에 in 없는 것을 한 줄 둬요.'],
    demo: {
      html: '<small>안 적었을 때</small><div class="plain"></div><small>적었을 때</small><div class="box"></div>',
      css: '.plain, .box { width: 240px; height: 46px; border-radius: 8px; }\n.plain { margin-bottom: 8px; background: linear-gradient(90deg, #2f55ff, #ffe600); }\nsmall { display: block; text-align: left; }',
      prop: 'background-image', vals: [['linear-gradient(90deg in oklch, #2f55ff, #ffe600)', '색상환을 따라 청록과 초록을 지나가요'], ['linear-gradient(90deg in oklab, #2f55ff, #ffe600)', '회색이 덜한 은은한 길'], ['linear-gradient(90deg in oklch longer hue, #2f55ff, #ffe600)', '반대쪽으로 돌아 보라와 빨강을 지나가요'], ['linear-gradient(90deg in hsl longer hue, red, red)', '같은 빨강 사이를 한 바퀴 돌아 무지개']],
    },
    see: ['fn-linear-gradient', 'fn-color-mix', 'fn-oklch', 'idea-color-space', 'fn-gradient-stops', 'fn-hsl', 'make-rainbow'],
    kw: '그라데이션 탁함 칙칙 회색 중간색 무지개 그라데이션 색 공간 보간 선명한 oklab',
    mdn: 'Web/CSS/gradient/linear-gradient',
  },
  {
    id: 'fn-gradient-angle', name: 'to right · 45deg', ko: '그라디언트의 방향', cat: 'fn', lv: 2, kind: 'fn',
    easy: '색이 어느 쪽으로 번질지 정해요. to right 처럼 가는 쪽을 말로 적거나, 45deg 처럼 각도로 적어요. 안 적으면 위에서 아래예요.',
    pro: '각도는 0deg 가 위쪽이고 시계 방향으로 커져서 90deg 는 to right, 180deg 는 to bottom 과 같아요. to top right 는 45deg 와 달라요. 구석을 적으면 가운데 색이 지나는 선이 나머지 두 구석에 딱 맞도록 상자의 꼴에 맞춰 각도를 바꿔요. 정사각형일 때만 45deg 와 같아져요. 비스듬한 각도에서도 첫 색과 마지막 색은 구석에 꼭 닿아요.',
    tips: ['to 를 빼고 right 만 적으면 틀린 값이에요. 앞에 -webkit- 이 붙은 옛 꼴은 to 없이 시작하는 쪽을 적었어요.', '대각선을 긋거나 구석에서 구석까지 딱 나누려면 각도 말고 to top right 를 써요.'],
    demo: {
      html: '<div class="wrap"><b>to top</b><b>to right</b><b>to bottom</b><b>to left</b><div class="box"></div></div>',
      css: '.wrap { display: grid; grid-template: "a a a" "d x b" "c c c" / auto 110px auto; gap: 4px; align-items: center; justify-content: center; font-size: 12px; color: #3451c6; }\nb:nth-child(1) { grid-area: a; }\nb:nth-child(2) { grid-area: b; }\nb:nth-child(3) { grid-area: c; }\nb:nth-child(4) { grid-area: d; }\n.box { grid-area: x; height: 74px; border-radius: 4px; }',
      prop: 'background-image', vals: [['linear-gradient(45deg, #3451c6 50%, #ffd65a 0)', '45도. 넓은 상자라 나뉘는 선이 구석을 비껴가요'], ['linear-gradient(to top right, #3451c6 50%, #ffd65a 0)', '구석에서 구석까지 딱 나뉘어요'], ['linear-gradient(to right, #3451c6, #ffd65a)', '오른쪽으로 갈수록 노랑. 90deg 와 같아요'], ['linear-gradient(#3451c6, #ffd65a)', '안 적으면 아래로']],
    },
    see: ['fn-linear-gradient', 'unit-deg', 'fn-gradient-stops', 'fn-conic-from', 'fn-gradient-in', 'make-stripes'],
    kw: '그라데이션방향 각도 대각선 배경 왼쪽에서 오른쪽 사선 반반 나누기 to right to bottom',
    mdn: 'Web/CSS/gradient/linear-gradient',
  },
  {
    id: 'fn-cross-fade', name: 'cross-fade()', ko: '두 그림을 겹쳐 섞기', cat: 'fn', lv: 3, kind: 'val',
    easy: '그림 두 장을 정한 비율로 비치게 겹쳐 한 장처럼 써요. 낮 사진과 밤 사진을 섞어 해 질 녘을 만드는 식이에요.',
    pro: '-webkit-cross-fade(첫 그림, 둘째 그림, 비율) 꼴이 크롬과 사파리에서 통해요. 비율은 둘째 그림의 몫이라 0% 면 첫 그림만, 100% 면 둘째 그림만 보여요. 표준은 cross-fade(그림 30%, 그림) 처럼 그림마다 비율을 적고 색도 섞을 수 있게 바뀌었지만, 지금 나온 브라우저 가운데 이 꼴을 온전히 지원하는 것은 없어요. 파이어폭스는 어느 꼴도 몰라요.',
    tips: ['모든 브라우저에서 섞으려면 요소 둘을 겹치고 위쪽에 opacity 를 줘요.', '그림을 색으로 물들이는 일이라면 background-blend-mode 가 널리 통해요.'],
    code: `.sky {
  float: left;
  width: 76px;
  height: 100px;
  margin-right: 6px;
  background: center / cover;
}
.day { background-image: url("mountain.svg"); }
.night { background-image: url("night.svg"); }

/* 파이어폭스는 몰라서 낮 그림이 그대로 보여요 */
.mix {
  background-image: url("mountain.svg");
  background-image: -webkit-cross-fade(
    url("mountain.svg"),
    url("night.svg"),
    50%
  );
}`,
    html: `<div class="sky day"></div>
<div class="sky mix"></div>
<div class="sky night"></div>`,
    see: ['background-image', 'opacity', 'background-blend-mode', 'fn-image-set', 'fn-element', 'idea-vendor-prefix'],
    kw: '이미지 겹치기 사진 섞기 크로스페이드 반투명 이미지 두 장 합성 블렌드 webkit-cross-fade',
    mdn: 'Web/CSS/cross-fade',
  },
  {
    id: 'fn-element', name: '-moz-element()', ko: '요소를 그림으로 쓰기', cat: 'fn', lv: 3, kind: 'val',
    easy: '페이지에 있는 요소의 모습을 그대로 배경 그림으로 써요. 글자를 고치면 그림도 따라 바뀌어서, 물에 비친 모습 같은 것을 만들 수 있어요.',
    pro: '괄호에는 그림으로 쓸 요소의 id 를 # 과 함께 적어요. 찍어 둔 사진이 아니라 살아 있는 모습이라 움직임까지 비쳐요. 표준 이름은 element() 이지만 그 이름을 아는 브라우저는 아직 없어요. 파이어폭스만 앞말을 붙인 -moz-element() 를 알고, 크롬과 사파리는 몰라요. 배경 그림으로 그린 것이라 글자를 고르거나 단추를 누를 수는 없어요.',
    tips: ['실제 서비스에는 권하지 않아요. 비친 모습은 요소를 한 벌 더 두고 aria-hidden 을 붙여 만들어요.', '예시는 이 함수를 모르는 브라우저에서 같은 요소를 한 벌 더 놓아 흉내 내요.'],
    code: `.sign,
.mirror {
  box-sizing: border-box;
  width: 200px;
  height: 56px;
  font: 700 24px/56px system-ui;
  text-align: center;
}
.sign { background: #ffd65a; }

.mirror {
  background: #ffd65a;
  opacity: 0.45;
  transform: scaleY(-1);
}

/* 파이어폭스: 살아 있는 모습을 그대로 비춰요 */
@supports (background: -moz-element(#sign)) {
  .mirror {
    background: -moz-element(#sign);
    color: transparent;
  }
}`,
    html: `<div class="sign" id="sign">제주 바다</div>
<div class="mirror" aria-hidden="true">제주 바다</div>
<small>파이어폭스에서 보이는 모습</small>`,
    see: ['fn-cross-fade', 'background-image', 'html:canvas', 'fn-scale', 'idea-vendor-prefix', 'at-supports'],
    kw: '요소를 배경으로 반사 효과 물에 비친 거울 미러 복제 실시간 미리보기 미니맵 moz-element',
    mdn: 'Web/CSS/element',
  },
  {
    id: 'fn-asin', name: 'asin() · acos() · atan()', ko: '길이의 비로 각도 찾기', cat: 'fn', lv: 3, kind: 'fn', since: 2023,
    easy: '길이의 비를 넣으면 각도를 돌려줘요. 밑변 100, 높이 50 인 비탈이 몇 도로 기울었는지 셈해서 글자를 그만큼 눕힐 때 써요.',
    pro: 'sin(), cos(), tan() 을 거꾸로 한 함수예요. asin() 은 -90deg 에서 90deg, acos() 은 0deg 에서 180deg, atan() 은 -90deg 에서 90deg 사이를 돌려줘요. 넣는 값은 단위 없는 숫자예요. asin() 과 acos() 은 -1 에서 1 까지만 뜻이 있고, 벗어나면 셈할 수 없는 값(NaN)이라 0deg 로 그려져요. 세로와 가로의 길이를 따로 알면 atan2(세로, 가로) 가 편해요. 길이를 그대로 넣을 수 있어요.',
    tips: ['결과가 벌써 각도라서 1deg 를 곱하지 않아요. rotate 에 바로 적어요.', '밑변과 높이로 기울기를 구할 때는 atan(높이 / 밑변) 이에요. asin 은 빗변의 길이를 알 때 써요.'],
    demo: {
      html: '<div class="wrap"><div class="dial"></div><b>0</b><b>30</b><b>45</b><b>60</b><b>90</b><div class="box"></div></div>',
      css: '.wrap { position: relative; width: 240px; height: 136px; margin: 0 auto; font-size: 11px; }\n.dial { position: absolute; left: 20px; bottom: 0; width: 200px; height: 100px; border-radius: 100px 100px 0 0; background: radial-gradient(circle at 50% 100%, #eef0ff 86px, transparent 87px), repeating-conic-gradient(from -90.5deg at 50% 100%, #3451c6 0 1deg, #dbe1ff 0 15deg); }\n.wrap b { position: absolute; width: 20px; }\nb:nth-of-type(1) { left: 0; bottom: 0; }\nb:nth-of-type(2) { left: 13px; bottom: 50px; }\nb:nth-of-type(3) { left: 34px; bottom: 72px; }\nb:nth-of-type(4) { left: 58px; bottom: 90px; }\nb:nth-of-type(5) { left: 110px; bottom: 101px; }\n.box { position: absolute; right: 120px; bottom: -2px; width: 96px; height: 4px; border-radius: 9px; background: #b3400a; transform-origin: 100% 50%; }',
      prop: 'rotate', vals: [['asin(0.5)', '높이가 빗변의 절반이면 30도'], ['acos(0.5)', '밑변이 빗변의 절반이면 60도'], ['atan(1)', '높이와 밑변이 같으면 45도'], ['atan2(50px, 100px)', '세로 50, 가로 100. 약 26.6도'], ['asin(2)', '1 을 넘어 셈할 수 없어요. 0도']],
    },
    see: ['fn-trig', 'fn-calc', 'fn-calc-constants', 'rotate', 'unit-rad', 'js:math-trig'],
    kw: '아크사인 아크코사인 아크탄젠트 역삼각함수 기울기 각도 구하기 경사 대각선 각도 atan2',
    mdn: 'Web/CSS/asin',
  },
  {
    id: 'fn-ident', name: 'ident()', ko: '이름을 이어 붙여 짓기', cat: 'fn', lv: 3, kind: 'val',
    easy: '글자와 수를 이어 CSS 안에서 쓰는 이름을 만들어요. 카드 백 장에 card-1, card-2 같은 이름을 규칙 하나로 붙일 수 있어요.',
    pro: '문자열과 정수, 낱말을 띄어 적으면 붙여서 이름 하나로 만들어요. ident("day" 2) 는 day2 예요. sibling-index() 나 attr() 로 요소마다 다른 이름이 돼요. grid-area, view-transition-name, anchor-name, animation-name 처럼 이름을 받는 자리에 써요. -- 로 시작하는 이름은 ident(-- attr(id)) 처럼 앞에 -- 를 적어요. 사파리 27.3(2026년 12월)에서 처음 들어왔고, 크롬과 파이어폭스는 아직 몰라요.',
    tips: ['문자열을 이어 주는 함수가 아니에요. content 에 넣을 글은 띄어쓰기만으로 이어져요.', '아직은 예시의 앞쪽처럼 :nth-child() 로 하나씩 적거나 HTML 의 style 에 이름을 적어요.'],
    code: `ul {
  display: grid;
  grid-template-areas:
    "day3 day1"
    "day3 day2";
  gap: 6px;
  width: 230px;
  padding: 0;
  list-style: none;
}
li {
  padding: 14px;
  background: #ffd65a;
}

/* 모르는 브라우저: 하나씩 적어요 */
li:nth-child(1) { grid-area: day1; }
li:nth-child(2) { grid-area: day2; }
li:nth-child(3) { grid-area: day3; }

/* 아는 브라우저: 규칙 하나로 끝나요 */
@supports (grid-area: ident("day" 1)) {
  ul li { grid-area: ident("day" sibling-index()); }
}`,
    html: `<ul>
  <li>day1 서울</li>
  <li>day2 부산</li>
  <li>day3 제주</li>
</ul>`,
    see: ['fn-sibling-index', 'view-transition-name', 'fn-attr-type', 'grid-area', 'anchor-name', 'nth-child'],
    kw: '이름 자동 생성 동적 이름 번호 붙인 이름 custom-ident 뷰 트랜지션 이름 여러 개 문자열 합치기',
    mdn: '',
  },
  {
    id: 'unit-rlh', name: 'rlh', ko: '페이지 기본 줄 간격', cat: 'unit', lv: 3, kind: 'unit', since: 2023,
    easy: '페이지 맨 바깥 요소(html)의 줄 높이를 1로 보는 단위예요. 제목이든 작은 글이든 같은 줄 공책 위에 맞춰 앉힐 때 써요.',
    pro: '1rlh 는 html 의 line-height 를 길이로 바꾼 값이라 페이지 어디서나 같아요. lh 는 지금 요소의 줄 높이여서 글자가 큰 제목 안에서는 커지고, rlh 는 그대로예요. 줄 높이와 위아래 여백을 모두 1rlh 의 배수로 적으면 여러 단으로 나눈 글의 줄이 옆 단과 나란해요.',
    tips: ['html 의 line-height 가 normal 이면 글꼴마다 길이가 달라져요. html 에 1.6 처럼 수를 적어 두고 써요.', '큰 제목은 1rlh 에 안 들어가 글자가 겹쳐요. 2rlh 처럼 배수로 넓혀요.'],
    demo: { html: '<div class="page"><div class="box">서울은 흐리고 바람이 불어요. 부산은 맑아요. 제주는 비가 와요. 강릉은 눈이 와요.</div></div>', css: '.page { width: 210px; min-height: calc(5 * 1rlh); margin: 0 auto; padding: 0 10px; background: repeating-linear-gradient(#fff 0 calc(1rlh - 1.5px), #7b88d9 0 1rlh); outline: 1px solid #7b88d9; }\n.box { font-size: 15px; text-align: left; word-break: keep-all; }', prop: 'line-height', vals: [['1rlh', '글자가 작아도 공책 줄에 꼭 맞아요'], ['1.3', '견주기: 내려갈수록 줄에서 어긋나요'], ['2rlh', '한 줄씩 건너 써요']] },
    see: ['unit-lh', 'line-height', 'unit-rem', 'make-ruled-paper', 'columns', 'text-box'],
    kw: '줄 간격 맞추기 베이스라인 그리드 세로 리듬 루트 줄 높이 root line height 줄 공책 단 줄 맞춤',
    mdn: 'Web/CSS/length#rlh',
  },
  {
    id: 'unit-rex', name: 'rex · rcap · rch · ric', ko: '기본 글꼴로 재는 넷', cat: 'unit', lv: 3, kind: 'unit', since: 2026,
    easy: 'ex, cap, ch, ic 앞에 r 을 붙인 단위예요. 지금 요소가 아니라 페이지 맨 바깥(html)의 글꼴로 재서, 글자 크기가 달라도 길이가 같아요.',
    pro: 'rex 는 소문자 x 의 높이, rcap 은 대문자의 높이, rch 는 숫자 0 의 너비, ric 는 한자 水 의 너비예요. 넷 다 html 의 글꼴과 글자 크기로 재요. em 과 rem 의 사이와 같아요. 제목과 본문을 모두 60rch 로 묶으면 글자 크기가 달라도 오른쪽 끝이 나란해요. 크롬 118, 사파리 17.2, 파이어폭스 147(2026년 1월)에서 넷이 모두 갖춰졌어요.',
    tips: ['rem 은 글자 크기만 따르고, 이 넷은 글꼴이 바뀌어도 달라져요. 웹 글꼴이 늦게 오면 그때 길이가 바뀌어요.', '글자 수만큼의 입력 칸처럼 그 칸의 글자에 맞출 때는 r 이 없는 ch 를 써요.'],
    demo: { html: '<div class="box big">큰 제목</div><div class="box">작은 본문</div>', css: '.box { margin: 0 0 8px; padding: 6px 0; background: #dbe1ff; border-right: 4px solid #b3400a; font-size: 14px; white-space: nowrap; text-align: left; }\n.big { font-size: 28px; font-weight: 700; }', prop: 'width', vals: [['16rch', '글자 크기가 달라도 오른쪽 끝이 나란해요'], ['16ch', '견주기: 큰 글자의 상자만 두 배로 길어요'], ['8ric', '한자 여덟 자 너비'], ['16rcap', '대문자 높이의 16배'], ['16rex', '소문자 x 높이의 16배']] },
    see: ['unit-ch', 'unit-ex', 'unit-ic', 'unit-rem', 'unit-rlh'],
    kw: '루트 글꼴 단위 본문 너비 맞추기 글자 수 너비 오른쪽 끝 맞춤 root ch rch rex rcap ric',
    mdn: 'Web/CSS/length#rch',
  },
  {
    id: 'unit-ic', name: 'ic', ko: '한자 한 글자 너비', cat: 'unit', lv: 3, kind: 'unit', since: 2022,
    easy: '한자 水 한 글자의 너비를 1로 보는 단위예요. 한자나 한글처럼 네모난 글자가 한 줄에 몇 자 들어갈지로 너비를 정할 때 써요.',
    pro: '1ic 는 지금 글꼴로 그린 水 의 너비예요. 水 가 없는 글꼴이면 크롬과 사파리는 1em 으로 쳐요. 글꼴에 따라 네모 글자의 너비가 글자 크기보다 조금 좁아서, em 으로 적으면 몇 글자 뒤에 틈이 남아요. 애플의 기본 글꼴이나 나눔고딕은 한글과 한자의 너비가 같아 한글에도 맞는데, Noto Sans KR 처럼 한글이 더 좁은 글꼴도 있어요. 영어와 숫자의 너비는 ch 로 재요.',
    tips: ['띄어쓰기와 문장 부호는 더 좁아요. 30ic 로 적은 문단에는 서른 자보다 조금 더 들어가요.', '자간(letter-spacing)은 셈에 들어가지 않아요. 자간을 준 글은 그만큼 더 넓게 잡아요.'],
    demo: { html: '<div class="box">日月火水木金土</div>', css: '.box { margin: 0 auto; font-family: "Apple SD Gothic Neo", "Malgun Gothic", "Noto Sans KR", sans-serif; font-size: 30px; line-height: 1.5; text-align: left; background: #ffd65a; outline: 2px solid #b3400a; }', prop: 'width', vals: [['7ic', '일곱 글자가 꼭 맞게 들어가요'], ['4ic', '네 글자마다 줄이 바뀌어요'], ['7em', '견주기: 글꼴에 따라 오른쪽에 틈이 남아요']] },
    see: ['unit-ch', 'unit-em', 'unit-rex', 'letter-spacing', 'word-break', 'writing-mode'],
    kw: '한글 글자 수 너비 한 줄 글자 수 전각 글자 폭 한자 폭 일본어 중국어 ideographic 水',
    mdn: 'Web/CSS/length#ic',
  },
  {
    id: 'unit-mm', name: 'mm · in · pc · Q', ko: '종이에 쓰는 단위', cat: 'unit', lv: 2, kind: 'unit',
    easy: '밀리미터, 인치처럼 자로 재는 단위예요. 종이로 뽑으면 그 길이가 나와서 이름표나 여권 사진을 인쇄할 때 써요. 화면에서는 진짜 자와 안 맞아요.',
    pro: '모두 px 에 묶여 있어요. 1in 은 96px 이고 25.4mm, 6pc, 101.6Q 와 같아요. pc(파이카)는 12pt, Q 는 1mm 를 넷으로 나눈 길이예요. 화면에서는 기기마다 점의 크기가 달라서 50mm 가 진짜 50mm 로 보이지 않아요. 인쇄할 때는 배율이 100% 이면 종이 위의 길이와 맞아요.',
    tips: ['프린터 창의 배율이 용지에 맞춤이면 길이가 달라져요. 배율을 100%로 골라요.', '종이의 크기와 여백은 @page 안에 size: 90mm 50mm 처럼 적어요.', '화면만 쓰는 곳에서는 px 이나 rem 으로 적어요.'],
    demo: { html: `<div class="box"><b>나래</b>제주 여행 모임</div><div class="ruler"></div>`, css: `.box { box-sizing: border-box; height: 30mm; padding: 6mm 3mm; border-top: 5mm solid #3451c6; background: #dbe1ff; text-align: left; font-size: 13px; overflow: hidden; }\n.box b { display: block; font-size: 22px; }\n.ruler { width: 60mm; height: 14px; margin-top: 6px; background: repeating-linear-gradient(90deg, #16205e 0 2px, transparent 2px 10mm), repeating-linear-gradient(90deg, #16205e 0 1px, transparent 1px 5mm) 0 0 / 100% 7px no-repeat, #ffd65a; }`, prop: 'width', vals: [['50mm', '이름표의 너비. 자의 긴 눈금이 10mm 예요'], ['1in', '25.4mm. 화면에서는 96px'], ['9pc', '1.5in 과 같아요'], ['160Q', '40mm 와 같아요']] },
    see: ['unit-pt', 'unit-px', 'at-page', 'mq-print', 'idea-print', 'js:window-print'],
    kw: '밀리미터 인치 파이카 인쇄 크기 실제 크기 여권 사진 명함 라벨 용지 프린트 mm 안 맞음',
    mdn: 'Web/CSS/length#mm',
  },
  {
    id: 'unit-rad', name: 'rad · grad', ko: '라디안과 그레이드', cat: 'unit', lv: 3, kind: 'unit',
    easy: '도(deg) 말고 다른 각도 단위 둘이에요. 1rad 은 둘레를 반지름의 길이만큼 갔을 때의 각도, 100grad 은 직각이에요.',
    pro: '1rad 은 약 57.3도이고 한 바퀴는 2π, 곧 calc(2 * pi * 1rad) 예요. 자바스크립트의 Math.atan2() 같은 함수는 라디안으로 답해서, 그 수에 rad 만 붙이면 도로 바꾸지 않고 rotate 에 바로 쓸 수 있어요. CSS 의 sin() 과 cos() 도 단위 없는 수를 라디안으로 읽어요. grad 은 한 바퀴를 400으로 나눈 것으로 측량에서 쓰던 단위예요.',
    tips: ['sin(90) 이 1 이 아니라면 90 을 라디안으로 읽은 것이에요. sin(90deg) 로 적어요.', '3.14rad 은 반 바퀴에 조금 모자라요. 딱 맞추려면 calc(pi * 1rad) 이나 180deg 로 적어요.'],
    demo: { html: '<div class="dial"><i></i><div class="box"></div><b>반지름만큼</b></div>', css: '.dial { position: relative; width: 140px; height: 140px; margin: 0 auto; border-radius: 50%; background: radial-gradient(circle, #fff 58px, transparent 59px), conic-gradient(#b3400a 1rad, #dbe1ff 0); }\n.dial i { position: absolute; top: 0; left: 69px; height: 70px; border-left: 2px dashed #b3400a; }\n.box { position: absolute; top: 0; left: 68px; width: 4px; height: 70px; background: #3451c6; transform-origin: 50% 100%; }\n.dial b { position: absolute; top: 10px; left: 122px; font-size: 12px; white-space: nowrap; color: #b3400a; }', prop: 'rotate', vals: [['1rad', '빨간 둘레의 길이가 반지름과 같아요. 약 57.3도'], ['calc(pi * 1rad)', '반 바퀴'], ['100grad', '직각. 90deg 와 같아요'], ['-0.5rad', '시계 반대 방향으로 약 28.6도']] },
    see: ['unit-deg', 'fn-trig', 'fn-asin', 'fn-calc-constants', 'rotate', 'js:math-trig'],
    kw: '라디안 파이 원주율 호도법 각도 변환 그라디안 57.3 자바스크립트 각도 atan2 sin 값 이상',
    mdn: 'Web/CSS/angle',
  },
  {
    id: 'unit-cqh', name: 'cqh · cqb · cqmin · cqmax', ko: '담은 상자의 높이로', cat: 'unit', lv: 3, kind: 'unit', since: 2023,
    easy: '담고 있는 상자의 높이나, 가로와 세로 가운데 짧은 쪽을 100으로 보는 단위예요. 상자가 넓든 길든 안의 그림이 넘치지 않게 맞출 때 써요.',
    pro: '1cqh 는 담은 상자 높이의 1%, cqb 는 글이 쌓이는 방향의 1% 예요. cqmin 은 cqi 와 cqb 가운데 작은 쪽, cqmax 는 큰 쪽이에요. 세로를 재려면 담은 상자에 container-type: size 를 적어야 해요. inline-size 만 적은 상자는 너비만 재서, cqh 는 더 바깥의 size 상자를 찾고 그것도 없으면 화면의 높이로 셈해요.',
    tips: ['container-type: size 를 준 상자는 내용만큼 늘어나지 않아요. 높이를 꼭 정해 줘요.', '정사각형을 상자 안에 꽉 채우려면 너비를 100cqmin 으로, aspect-ratio 를 1 로 적어요.'],
    demo: { html: '<div class="row"><div class="frame wide"><div class="box"></div></div><div class="frame tall"><div class="box"></div></div></div>', css: '.row { display: flex; align-items: center; justify-content: center; gap: 14px; }\n.frame { container-type: size; display: grid; place-items: center; overflow: hidden; outline: 2px dashed #7b88d9; }\n.wide { width: 150px; height: 80px; }\n.tall { width: 80px; height: 150px; }\n.box { aspect-ratio: 1; border-radius: 50%; background: #ffd65a; }', prop: 'width', vals: [['90cqmin', '짧은 쪽의 90%. 두 상자에 모두 들어가요'], ['90cqh', '높이의 90%. 긴 상자에서는 넘쳐요'], ['90cqb', '가로쓰기에서는 cqh 와 같아요'], ['90cqmax', '긴 쪽의 90%. 둘 다 넘쳐요']] },
    see: ['unit-cq', 'container-type', 'at-container', 'unit-vmin', 'aspect-ratio', 'unit-vw'],
    kw: '컨테이너 단위 부모 높이 비율 상자 높이 짧은 쪽 cqh 안 됨 cqmin cqmax 컨테이너 쿼리',
    mdn: 'Web/CSS/length#cqh',
  },
] satisfies CssEntry[]

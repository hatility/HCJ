// 값 하나씩 · 섞기 · 그림 맞추기 · 글꼴 · 줄바꿈 · 목록 번호. name 은 '속성: 값' 이고, 무대의 첫 값이 그 값이에요
import type { CssEntry } from '../../types'
import { PIC, PIC2 } from '../stage'

// PIC 의 하늘 · 해 · 두 산을 노을빛으로 바꾼 그림
const DUSK = PIC.replace('%23bfd7ff', '%23ff9d6b').replace('%23ffd65a', '%23fff3c4').replace('%234f7a5a', '%238a3b5c').replace('%23375a41', '%235a1f45')

// object-fit: 세로로 긴 칸과 가로로 넓은 칸에 같은 그림(96×64)을 넣어요. 주황 테두리로 잘린 쪽이, 회색으로 남은 자리가 보여요.
// SVG 는 파일에 preserveAspectRatio='none' 이 있어야 fill 에서 사진처럼 늘어나요
const PHOTO = 'data:image/svg+xml,' + encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' width='96' height='64' viewBox='0 0 96 64' preserveAspectRatio='none'><rect width='96' height='64' fill='#bfd7ff'/><circle cx='48' cy='24' r='11' fill='#ffd65a'/><path d='M0 64 26 34 48 54 70 38 96 64Z' fill='#4f7a5a'/><path d='M2 2h92v60H2Z' fill='none' stroke='#b3400a' stroke-width='4'/></svg>")
const FIT = `<div class="fit">
  <img class="box tall" src="${PHOTO}" alt="">
  <img class="box wide" src="${PHOTO}" alt="">
  <p><img src="${PHOTO}" alt=""> 원래 그림</p>
</div>`
const FIT_CSS = `.fit { display: grid; grid-template-columns: 64px 160px; gap: 10px; text-align: left; }
.box { background: #d5d9e0; }
.tall { grid-row: span 2; width: 64px; height: 154px; }
.wide { width: 160px; height: 80px; }
.fit p { display: flex; align-items: center; gap: 8px; margin: 0; font-size: 12px; color: #555; }`

// 글꼴 갈래: 같은 글을 그 글꼴이 흔히 쓰이는 자리에 놓아요. 영어 줄은 lang 을 적어야 영어에 맞는 글꼴이 골라져요
const TITLE = `<div class="box">
  <b>제주 여행</b>
  <p lang="en">Jeju 2026</p>
</div>`
const TITLE_CSS = `.box b { display: block; font-size: 34px; font-weight: 400; line-height: 1.4; }
.box p { margin: 0; font-size: 25px; line-height: 1.4; }`

export default [
  // ── 섞기: 값마다 그 섞기가 가장 빛나는 그림을 골랐어요. '얹은 색' 은 이 값을 준 요소, '뒤의 색' 은 그 아래에 이미 그려진 것이에요
  {
    id: 'blend-multiply', name: 'mix-blend-mode: multiply', ko: '진하게 겹치기', cat: 'effect', lv: 2, kind: 'val',
    easy: '얹은 색과 뒤의 색을 곱해서 그려요. 겹친 곳은 더 진해지고 흰색은 사라져요. 흰 바탕이 붙은 로고나 도장을 종이 위에 얹을 때 써요.',
    pro: '빨강, 초록, 파랑을 저마다 0 에서 1 사이의 수로 보고 서로 곱해요. 흰색은 1 이라 뒤의 색이 그대로 남고, 검은색은 0 이라 늘 검어요. 결과는 두 색 가운데 어두운 쪽보다 밝아지지 않아요. 위아래를 맞바꿔도 같은 색이 나와요.',
    tips: ['로고 바탕이 #fff 가 아니면 네모난 자리가 옅게 남아요. 종이를 사진으로 찍은 그림이 그래요.', '뒤가 어두우면 도장도 함께 묻혀요. 어두운 화면에서는 normal 로 되돌려요.', '바탕이 투명한 그림을 구할 수 있으면 그쪽이 나아요. 섞기는 그림을 고칠 수 없을 때 써요.'],
    demo: {
      html: `<div class="page">
  <b class="box a">SEOUL</b>
  <b class="box b">BUSAN</b>
  <b class="box c">JEJU</b>
</div>`,
      css: `.page { position: relative; width: 236px; height: 148px; background: #f6dd9c; }
.box { position: absolute; display: grid; place-items: center; background: #fff; border: 4px solid; font-size: 17px; }
.a { left: 16px; top: 18px; width: 104px; height: 52px; color: #c2410c; rotate: -9deg; }
.b { left: 88px; top: 26px; width: 92px; height: 92px; border-radius: 50%; color: #3451c6; rotate: 12deg; }
.c { left: 138px; top: 84px; width: 76px; height: 44px; color: #2f6b45; rotate: -5deg; }`,
      prop: 'mix-blend-mode',
      vals: [['multiply', '흰 바탕은 사라지고 도장만 남아요'], ['normal', '흰 바탕까지 그대로 (초깃값)']],
    },
    see: ['mix-blend-mode', 'blend-screen', 'blend-darken', 'blend-color-burn', 'isolation', 'background-blend-mode'],
    kw: '멀티플라이 곱하기 흰배경없애기 로고 배경 투명 도장 그림자 겹치기 블렌드 모드',
  },
  {
    id: 'blend-screen', name: 'mix-blend-mode: screen', ko: '밝게 겹치기', cat: 'effect', lv: 2, kind: 'val',
    easy: '빛을 비추듯 뒤를 밝혀요. 겹칠수록 밝아지고 검은색은 사라져요. 검은 바탕으로 찍은 불꽃이나 눈송이를 사진에 얹을 때 써요.',
    pro: '두 색을 더한 값에서 둘을 곱한 값을 빼요. 그래서 1 을 넘는 일이 없고, 두 색 가운데 밝은 쪽보다 어두워지지도 않아요. 검은색을 얹으면 뒤가 그대로 보이고 흰색을 얹으면 늘 하얘요. 영사기 두 대로 한 벽을 함께 비춘 것과 비슷해요.',
    tips: ['뒤가 밝을수록 티가 안 나요. 흰 종이 위에서는 아예 사라져요.', '얹는 그림의 바탕이 #000 이 아니면 네모 자리가 뿌옇게 떠요. filter: contrast(1.3) 을 같이 주면 가라앉아요.', '동영상에는 투명한 바탕을 담기 어려워요. 검은 바탕으로 만든 눈 영상을 video 째로 이렇게 얹어요.'],
    demo: {
      html: `<div class="night">
  <i class="box a"></i>
  <i class="box b"></i>
  <i class="box c"></i>
</div>`,
      css: `.night { position: relative; width: 240px; height: 148px; overflow: hidden; background: linear-gradient(#1c2560, #7a4a96); }
.night::after { content: ''; position: absolute; inset: 68% 0 0; background: #141a3d; clip-path: polygon(0 60%, 18% 10%, 38% 70%, 62% 24%, 82% 66%, 100% 30%, 100% 100%, 0 100%); }
.box { position: absolute; width: 104px; height: 104px; background: radial-gradient(#0000 25%, #000 68%), repeating-conic-gradient(var(--c) 0 5deg, #000 5deg 20deg); }
.a { left: 8px; top: 18px; --c: #ffd65a; }
.b { left: 76px; top: 0; --c: #ff8a7a; }
.c { left: 132px; top: 26px; --c: #7fd6ff; }`,
      prop: 'mix-blend-mode',
      vals: [['screen', '검은 바탕은 사라지고 빛만 남아요'], ['lighten', '밝은 쪽만 골라요. 빛이 더해지지는 않아요'], ['normal', '검은 네모까지 그대로 (초깃값)']],
    },
    see: ['mix-blend-mode', 'blend-multiply', 'blend-lighten', 'blend-color-dodge', 'blend-plus-lighter', 'html:video'],
    kw: '스크린 검은배경없애기 빛 번짐 불꽃 눈 내리는 효과 밝게 합성 블렌드',
  },
  {
    id: 'blend-overlay', name: 'mix-blend-mode: overlay', ko: '명암 살려 물들이기', cat: 'effect', lv: 2, kind: 'val',
    easy: '뒤의 밝은 곳은 밝게, 어두운 곳은 어둡게 둔 채 색을 입혀요. 흐릿한 사진에 노을빛 같은 분위기를 줄 때 써요.',
    pro: '뒤의 색을 보고 셈을 골라요. 0.5 이하면 multiply 로, 그보다 밝으면 screen 으로 섞어요. 그래서 사진의 밝고 어두운 모양이 살아 있어요. 뒤가 새하얗거나 새까만 곳은 그대로 남고, 50% 회색을 얹으면 아무것도 바뀌지 않아요. 얹은 것과 뒤를 맞바꾸면 hard-light 와 같아요.',
    tips: ['흰 종이나 까만 화면 위에서는 안 먹은 것처럼 보여요. 뒤에 중간 밝기의 사진이 있어야 해요.', '사진 위의 흰 글자를 돋보이게 하는 덮개로는 맞지 않아요. 새하얀 하늘은 그대로 남거든요. 반투명한 검은색을 깔아요.', '색이 너무 세면 opacity 를 낮춰요. 섞인 그림과 원래 그림이 그만큼 어우러져요.'],
    demo: {
      html: `<div class="photo">
  <i class="box"></i>
</div>`,
      css: `.photo { position: relative; width: 224px; height: 140px; background: linear-gradient(#0000 60%, #5d6b70 60% 62%, #0000 62%), radial-gradient(circle at 70% 30%, #e9ecec 12px, #0000 13px), linear-gradient(#8f9fa8, #c4c9c8 60%, #7c8a8c 60%, #55636a); }
.box { position: absolute; inset: 0 0 0 50%; background: linear-gradient(#ff8a3c, #d6336c); }`,
      prop: 'mix-blend-mode',
      vals: [['overlay', '해와 바다가 보이는 채로 노을빛이 들어요'], ['multiply', '밝은 해까지 어둡게 물들어요'], ['hard-light', '얹은 색이 세서 사진이 흐려져요'], ['normal', '색만 보이고 사진은 가려져요 (초깃값)']],
    },
    see: ['mix-blend-mode', 'blend-hard-light', 'blend-soft-light', 'blend-color', 'background-blend-mode', 'opacity'],
    kw: '오버레이 사진 색 입히기 대비 올리기 노을 필터 분위기 사진 보정 블렌드 안먹힘',
  },
  {
    id: 'blend-darken', name: 'mix-blend-mode: darken', ko: '어두운 쪽만 남기기', cat: 'effect', lv: 3, kind: 'val',
    easy: '얹은 색과 뒤의 색을 견주어 어두운 쪽을 보여 줘요. 글자는 까맣게 두고 흰 종이만 물들이는 형광펜 자국에 알맞아요.',
    pro: '빨강, 초록, 파랑을 따로 견주어 저마다 작은 값을 골라요. 그래서 둘 다 아닌 색이 나오기도 해요. 노랑과 하늘색이 겹치면 연두가 돼요. multiply 처럼 곱하지 않고 고르기만 해서, 같은 색을 여러 번 겹쳐도 더 진해지지 않아요.',
    tips: ['덧칠한 자리가 얼룩지지 않아요. 붓 자국이 서로 겹치는 그림에는 multiply 보다 깔끔해요.', '어두운 바탕에 흰 글자면 거꾸로 글자가 물들어요. 그때는 어두운 색을 lighten 으로 얹어요.', '글 속의 낱말 몇 개만 칠할 때는 mark 태그가 먼저예요. 이쪽은 글과 상관없이 자유롭게 그은 자국에 써요.'],
    demo: {
      html: `<div class="ticket">
  <p>09:00 서울 출발</p>
  <p>11:40 부산 도착</p>
  <p>12:30 점심</p>
  <i class="box a"></i>
  <i class="box b"></i>
</div>`,
      css: `.ticket { position: relative; width: 210px; padding: 12px 16px; box-sizing: border-box; background: #fff; border: 1px solid #c9cfdd; text-align: left; font-size: 17px; font-weight: 600; }
.ticket p { margin: 0; line-height: 34px; }
.box { position: absolute; height: 15px; background: #ffe14d; }
.a { left: 10px; top: 48px; width: 150px; rotate: -1deg; }
.b { left: 12px; top: 59px; width: 158px; rotate: 1deg; }`,
      prop: 'mix-blend-mode',
      vals: [['darken', '두 번 그어도 한 번 칠한 색 그대로예요'], ['multiply', '겹쳐 그은 자리가 더 진해져요'], ['normal', '색 막대가 글자를 가려요 (초깃값)']],
    },
    see: ['mix-blend-mode', 'blend-lighten', 'blend-multiply', 'html:mark', 'make-highlighter'],
    kw: '다큰 형광펜 어두운 쪽 밑줄 긋기 글자 위에 색 칠하기 하이라이트 블렌드',
  },
  {
    id: 'blend-lighten', name: 'mix-blend-mode: lighten', ko: '밝은 쪽만 남기기', cat: 'effect', lv: 3, kind: 'val',
    easy: '얹은 색과 뒤의 색을 견주어 밝은 쪽을 보여 줘요. 밤하늘 사진 여러 장을 겹쳐 별이 지나간 자국을 만들 때처럼 빛만 모을 때 써요.',
    pro: '빨강, 초록, 파랑마다 큰 값을 골라요. 더하지 않고 고르기만 해서, 몇 장을 겹쳐도 하늘의 밝기는 한 장일 때와 같아요. screen 은 어두운 하늘끼리도 조금씩 더해져서 겹칠수록 뿌예져요. 검은색을 얹으면 아무것도 바뀌지 않아요.',
    tips: ['온통 하얗게 나오면 뒤의 흰 화면까지 견주고 있는 거예요. 그림들을 감싼 부모에 isolation: isolate 를 줘요.', '맨 아래 그림에도 이 값이 들어 있으면 부모의 배경색과도 견줘요. 부모의 배경은 비워 두는 편이 안전해요.'],
    demo: {
      html: `<div class="sky">
  <i class="box"></i>
  <i class="box"></i>
  <i class="box"></i>
  <i class="box"></i>
  <i class="box"></i>
  <i class="box"></i>
</div>`,
      css: `.sky { position: relative; width: 150px; height: 150px; isolation: isolate; }
.sky i, .sky::after { position: absolute; inset: 0; border-radius: 50%; }
.sky i { --s: #0000 3px; background: radial-gradient(circle at 50% 34%, #fff 2px, var(--s)), radial-gradient(circle at 20% 40%, #ffd65a 2px, var(--s)), radial-gradient(circle at 70% 62%, #bfd7ff 2px, var(--s)), radial-gradient(circle at 92% 44%, #ffb4a2 2px, var(--s)), radial-gradient(circle at 62% 10%, #fff 2px, var(--s)), radial-gradient(circle at 34% 60%, #fff 2px, var(--s)), radial-gradient(circle at 14% 72%, #fff 2px, var(--s)), radial-gradient(circle at 30% 14%, #bfd7ff 2px, var(--s)), #1f2a5c; }
.sky i:nth-child(2) { rotate: 8deg; }
.sky i:nth-child(3) { rotate: 16deg; }
.sky i:nth-child(4) { rotate: 24deg; }
.sky i:nth-child(5) { rotate: 32deg; }
.sky i:nth-child(6) { rotate: 40deg; }
.sky::after { content: ''; background: conic-gradient(from 130deg at 44% 70%, #0b1030 100deg, #0000 0); }`,
      prop: 'mix-blend-mode',
      vals: [['lighten', '사진 여섯 장의 별이 모두 모여요'], ['screen', '하늘까지 더해져 뿌옇게 떠요'], ['normal', '맨 위의 한 장만 보여요 (초깃값)']],
    },
    see: ['mix-blend-mode', 'blend-darken', 'blend-screen', 'isolation', 'make-night-sky'],
    kw: '라이튼 별 궤적 밝은 쪽 사진 겹치기 야경 빛 모으기 하얗게 나올 때 블렌드',
  },
  {
    id: 'blend-color-dodge', name: 'mix-blend-mode: color-dodge', ko: '밝은 곳만 빛내기', cat: 'effect', lv: 3, kind: 'val',
    easy: '얹은 색이 밝을수록 뒤를 눈부시게 밝혀요. 어두운 곳은 거의 그대로라, 밤 사진의 창문이나 간판에만 불을 켜 줄 때 써요.',
    pro: '뒤의 색을, 1 에서 얹은 색을 뺀 값으로 나눠요. 1 을 넘으면 1 로 잘라요. 뒤가 새까만 곳은 0 이라 무엇을 얹어도 검고, 조금이라도 빛이 있던 곳은 크게 밝아져요. 검은색을 얹으면 바뀌지 않아요. 사진을 인화할 때 빛을 가려 밝게 남기던 손기술(dodge)에서 온 이름이에요.',
    tips: ['흰색을 얹으면 조금이라도 밝던 곳이 모두 하얗게 날아가요. 갈색이나 어두운 주황으로 시작해요.', '빛 그림은 검은색으로 끝나는 그라디언트로 만들어요. 검은 곳은 아무 일도 하지 않아서 가장자리가 티 나지 않아요.'],
    demo: {
      html: `<div class="city">
  <i></i>
  <i></i>
  <i></i>
  <i></i>
  <div class="box"></div>
</div>`,
      css: `.city { position: relative; display: flex; align-items: end; gap: 6px; width: 232px; height: 148px; padding: 0 12px; box-sizing: border-box; background: #12163a; }
.city i { flex: 1; height: 84px; background: linear-gradient(#05060f 8px, #0000 0) 0 0 / 100% 18px, linear-gradient(90deg, #05060f 7px, #0000 0) 0 0 / 15px 100%, #7d683a; border-right: 7px solid #05060f; }
.city i:nth-child(2) { height: 124px; }
.city i:nth-child(3) { height: 64px; }
.city i:nth-child(4) { height: 104px; }
.box { position: absolute; inset: 0; background: radial-gradient(circle at 50% 70%, #b98245, #000 75%); }`,
      prop: 'mix-blend-mode',
      vals: [['color-dodge', '창문만 환해지고 벽은 까만 채로'], ['screen', '까만 벽까지 뿌옇게 밝아져요'], ['normal', '빛 그림이 건물을 가려요 (초깃값)']],
    },
    see: ['mix-blend-mode', 'blend-color-burn', 'blend-screen', 'blend-plus-lighter', 'fn-radial-gradient', 'make-text-neon'],
    kw: '컬러 닷지 색상 닷지 네온 빛나게 불 켜기 야경 조명 간판 블렌드',
  },
  {
    id: 'blend-color-burn', name: 'mix-blend-mode: color-burn', ko: '그을리듯 태우기', cat: 'effect', lv: 3, kind: 'val',
    easy: '얹은 색이 어두울수록 뒤를 불에 그을린 듯 진하게 태워요. 낡은 지도나 오래된 사진의 가장자리를 만들 때 써요.',
    pro: '뒤의 색을 뒤집어 얹은 색으로 나누고, 그 결과를 다시 뒤집어요. 흰색을 얹으면 바뀌지 않아요. 새하얀 종이는 뒤집으면 0 이라 무엇을 얹어도 타지 않아요. 빨강, 초록, 파랑을 따로 계산해서 누런 종이는 누런빛이 짙어지며 타들어 가요.',
    tips: ['흰 종이에 안 먹으면 배경을 #f1e6cf 같은 누런색으로 바꿔요. 조금이라도 색이 있어야 타요.', '가장자리만 태우려면 흰 상자를 덮고 box-shadow: inset 으로 안쪽에 검은 그림자를 줘요.', '사진 전체에 쓰면 어두운 곳이 까맣게 뭉개져요. 옅은 회색부터 얹어 봐요.'],
    demo: {
      html: `<div class="map">
  <svg viewBox="0 0 220 140" width="220" height="140" fill="none" stroke="#8a5a2b" stroke-width="3">
    <path d="M44 102c20-36 40-8 58-32s34-30 52-16" stroke-dasharray="7 7"/>
    <path d="m160 48 18 18m0-18-18 18" stroke="#b3261e" stroke-width="5"/>
    <path d="m46 58 13-18 13 18m4 0 9-13 9 13"/>
  </svg>
  <div class="box"></div>
</div>`,
      css: `.map { position: relative; width: 220px; height: 140px; background: #f1e6cf; }
.box { position: absolute; inset: 0; background: #fff; box-shadow: inset 0 0 30px 12px #000; }`,
      prop: 'mix-blend-mode',
      vals: [['color-burn', '가장자리가 누렇게 타들어 가요'], ['multiply', '그림자만 덮인 듯 고르게 어두워져요'], ['normal', '흰 상자가 지도를 가려요 (초깃값)']],
    },
    see: ['mix-blend-mode', 'blend-color-dodge', 'blend-multiply', 'box-shadow', 'make-torn-paper'],
    kw: '컬러 번 색상 번 그을린 종이 낡은 사진 빈티지 지도 태우기 가장자리 어둡게',
  },
  {
    id: 'blend-hard-light', name: 'mix-blend-mode: hard-light', ko: '빛과 그늘 입히기', cat: 'effect', lv: 3, kind: 'val',
    easy: '얹은 그림의 밝은 곳은 빛이 되고 어두운 곳은 그늘이 돼요. 흑백 음영 그림 한 장으로 여러 색의 공을 볼록하게 만들 때 써요.',
    pro: '얹은 색이 셈을 골라요. 0.5 이하면 뒤를 어둡게 곱하고, 그보다 밝으면 screen 으로 밝혀요. 50% 회색을 얹은 곳은 뒤의 색이 그대로 남아요. 흰색을 얹으면 하얘지고 검은색을 얹으면 검어져요. overlay 와 식은 같고, 셈을 고르는 쪽이 얹은 색이라는 점만 달라요.',
    tips: ['음영 그림의 가운데 밝기는 #808080 에 맞춰요. 더 밝거나 어두우면 공의 색까지 달라져요.', '천이나 종이의 결도 회색 그림으로 만들어 두면 어떤 색 위에든 같은 결을 입힐 수 있어요.'],
    demo: {
      html: `<div class="balls">
  <i class="r"><b class="box"></b></i>
  <i class="g"><b class="box"></b></i>
  <i class="y"><b class="box"></b></i>
</div>`,
      css: `.balls { display: flex; gap: 12px; }
.balls i { width: 68px; height: 68px; border-radius: 50%; overflow: hidden; isolation: isolate; }
.r { background: #d9432f; }
.g { background: #2f8f6b; }
.y { background: #e0a100; }
.box { display: block; height: 100%; background: radial-gradient(circle at 35% 28%, #fff, #808080 45%, #1a1a1a); }`,
      prop: 'mix-blend-mode',
      vals: [['hard-light', '음영 한 장으로 세 공이 모두 볼록해요'], ['overlay', '빛이 덜 맺히고 그늘이 옅어요'], ['normal', '회색 음영 그림만 보여요 (초깃값)']],
    },
    see: ['mix-blend-mode', 'blend-overlay', 'blend-soft-light', 'fn-radial-gradient', 'isolation', 'make-btn-3d'],
    kw: '하드 라이트 입체 볼록 음영 공 질감 입히기 텍스처 명암 블렌드',
  },
  {
    id: 'blend-soft-light', name: 'mix-blend-mode: soft-light', ko: '은은하게 비치기', cat: 'effect', lv: 3, kind: 'val',
    easy: '여린 조명을 비춘 것처럼 뒤를 살짝 밝히거나 어둡게 해요. 카드 뒤에 큰 글자나 무늬를 비칠 듯 말 듯 깔 때 써요.',
    pro: '얹은 색이 50% 회색보다 밝으면 뒤를 조금 밝히고, 어두우면 조금 어둡게 해요. hard-light 와 달리 흰색이나 검은색을 얹어도 새하얗거나 새까매지지 않아요. 바탕색을 따라 밝아져서, 그라디언트 위에 흰 글자 하나만 얹어도 곳곳이 어울려요.',
    tips: ['사파리는 밝은 색을 얹을 때 조금 다른 식으로 계산해요. 색을 똑같이 맞춰야 하는 로고에는 쓰지 않아요.', '바탕이 아주 밝거나 어두우면 거의 안 보여요. 중간 밝기의 색 위에서 가장 잘 비쳐요.', '꾸밈으로 깐 글자는 화면 낭독기가 또 읽지 않게 aria-hidden="true" 를 줘요.'],
    demo: {
      html: `<div class="card">
  <b class="box" aria-hidden="true">JEJU</b>
  <p>제주 여행</p>
  <small>12월 24일부터 사흘</small>
</div>`,
      css: `.card { position: relative; width: 230px; height: 140px; padding: 14px 16px; box-sizing: border-box; background: linear-gradient(120deg, #e8622c, #c2256b); color: #fff; text-align: left; }
.card p { margin: 0; font-size: 20px; font-weight: 700; }
.box { position: absolute; left: 14px; bottom: -4px; font-size: 78px; line-height: 1; letter-spacing: 2px; }`,
      prop: 'mix-blend-mode',
      vals: [['soft-light', '바탕색에 스민 듯 은은해요'], ['overlay', '조금 더 또렷해요'], ['normal', '흰 글자가 앞글보다 튀어요 (초깃값)']],
    },
    see: ['mix-blend-mode', 'blend-hard-light', 'blend-overlay', 'opacity', 'html:aria-hidden'],
    kw: '소프트 라이트 은은하게 워터마크 배경 글자 비치는 글자 무늬 깔기 블렌드',
  },
  {
    id: 'blend-difference', name: 'mix-blend-mode: difference', ko: '바탕 따라 뒤집기', cat: 'effect', lv: 2, kind: 'val',
    easy: '얹은 색과 뒤의 색의 차이를 그려요. 흰 글자에 주면 흰 바탕에서는 검게, 검은 바탕에서는 희게 보여서 어디서나 읽혀요.',
    pro: '빨강, 초록, 파랑마다 큰 값에서 작은 값을 빼요. 흰색을 얹으면 뒤의 색이 뒤집히고, 검은색을 얹으면 그대로예요. 얹은 색과 뒤의 색이 같으면 0 이 되어 새까매요. 그래서 시안과 만든 화면을 겹쳐 두고 어긋난 곳만 찾을 때도 써요.',
    tips: ['글자색은 꼭 흰색으로 둬요. 검은 글자는 뒤의 색이 그대로 나와 사라져요.', '중간 밝기의 회색 위에서는 뒤집어도 거의 같은 색이라 글자가 안 보여요. 그런 사진 위에는 쓰지 않아요.', '따라다니는 머리글에서 안 먹으면 position: fixed 를 준 그 요소에 섞기를 옮겨요. 안쪽 글자는 머리글 안에 갇혀 있어요.'],
    demo: {
      html: `<div class="split">
  <b class="box">어디서나 보여요</b>
</div>`,
      css: `.split { display: grid; place-items: center; width: 240px; height: 120px; background: linear-gradient(90deg, #fff 38%, #000 38% 70%, #3451c6 70%); outline: 1px solid #c9cfdd; }
.box { color: #fff; font-size: 30px; white-space: nowrap; }`,
      prop: 'mix-blend-mode',
      vals: [['difference', '바탕이 바뀌는 자리에서 글자색도 뒤집혀요'], ['normal', '흰 바탕 위의 글자가 안 보여요 (초깃값)']],
    },
    see: ['mix-blend-mode', 'blend-exclusion', 'fn-invert', 'position-fixed', 'idea-stacking-context'],
    kw: '디퍼런스 차이 반전 글자 어디서나 보이는 글자 스크롤 머리글 색 뒤집기 비교 안먹힘',
  },
  {
    id: 'blend-exclusion', name: 'mix-blend-mode: exclusion', ko: '부드럽게 뒤집기', cat: 'effect', lv: 3, kind: 'val',
    easy: '얹은 색이 밝은 만큼 뒤의 색을 뒤집어요. 도형을 겹치면 겹친 자리마다 부드러운 새 색이 나와서 포스터나 무늬를 만들 때 좋아요.',
    pro: '두 색을 더한 값에서 둘을 곱한 값의 두 배를 빼요. 흰색을 얹으면 뒤집히고 검은색을 얹으면 그대로인 것은 difference 와 같아요. 다른 것은 중간 색이에요. 둘 가운데 하나라도 50% 회색이면 결과도 늘 50% 회색이라, 대비가 낮고 부드러워요.',
    tips: ['흰 글자를 뒤집는 일이라면 difference 와 결과가 같아요. 색이 있는 도형끼리 겹칠 때 둘을 견주어 골라요.', '똑같은 그림을 겹쳐도 까매지지 않아요. 두 화면의 다른 곳을 찾을 때는 difference 를 써요.'],
    demo: {
      html: `<div class="poster">
  <i class="box"></i>
  <i class="box"></i>
  <i class="box"></i>
  <i class="box"></i>
  <i class="box"></i>
</div>`,
      css: `.poster { display: flex; align-items: center; width: 230px; height: 140px; padding-left: 10px; box-sizing: border-box; background: #24306b; }
.box { flex: none; width: 90px; height: 90px; margin-right: -60px; border-radius: 50%; background: #ffc9b0; }`,
      prop: 'mix-blend-mode',
      vals: [['exclusion', '겹친 자리마다 부드러운 색이 나와요'], ['difference', '겹친 자리의 대비가 더 세요'], ['normal', '뒤의 동그라미를 가려요 (초깃값)']],
    },
    see: ['mix-blend-mode', 'blend-difference', 'blend-multiply', 'fn-invert', 'border-radius'],
    kw: '익스클루전 제외 반전 겹친 동그라미 포스터 무늬 만들기 색 뒤집기 블렌드',
  },
  {
    id: 'blend-hue', name: 'mix-blend-mode: hue', ko: '색깔만 바꾸기', cat: 'effect', lv: 3, kind: 'val',
    easy: '뒤의 밝기와 맑기는 두고 색깔만 얹은 색으로 바꿔요. 사진 속 우산이나 옷을 다른 색으로 미리 보여 줄 때 써요.',
    pro: '얹은 색에서 색상만 가져오고 채도와 밝기는 뒤의 것을 써요. 뒤가 흰색이나 회색이면 채도가 0 이라 색이 들지 않아요. 그래서 회색 벽은 그대로 있고 우산만 달라져요. 다른 섞기는 빨강, 초록, 파랑을 따로 계산해요. hue, saturation, color, luminosity 넷은 한 색으로 묶어 계산해요.',
    tips: ['회색이나 검은색을 얹으면 가져올 색깔이 없어서 흑백이 돼요.', '밝은 노랑을 파랑으로 바꾸면 짙은 파랑이 아니라 옅은 하늘색이 돼요. 밝기는 그대로 두기 때문이에요.', 'filter: hue-rotate() 는 모든 색을 같은 각도로 돌려요. 여러 색을 한 색깔로 모으려면 이 값이 맞아요.'],
    demo: {
      html: `<div class="shop">
  <svg viewBox="0 0 160 140" width="160" height="140">
    <path d="M20 72a60 60 0 0 1 120 0Z" fill="#e8622c"/>
    <path d="M20 72a60 60 0 0 1 60-60 66 66 0 0 0-30 60Z" fill="#b8430f"/>
    <path d="M110 72a66 66 0 0 0-30-60 60 60 0 0 1 60 60Z" fill="#f58a58"/>
    <path d="M80 72v46a10 10 0 0 1-20 0" fill="none" stroke="#5b6270" stroke-width="5"/>
  </svg>
  <i class="box"></i>
</div>`,
      css: `.shop { position: relative; width: 220px; height: 140px; background: #e3e6ec; }
.box { position: absolute; inset: 0 0 0 50%; background: #2f6bff; }`,
      prop: 'mix-blend-mode',
      vals: [['hue', '오른쪽 반만 파란 우산이 돼요. 회색 벽은 그대로예요'], ['color', '회색 벽까지 파랗게 물들어요'], ['normal', '파란 상자가 우산을 가려요 (초깃값)']],
    },
    see: ['mix-blend-mode', 'blend-color', 'blend-saturation', 'fn-hue-rotate', 'color'],
    kw: '휴 색상 바꾸기 색조 옷 색 바꾸기 상품 색 미리보기 사진 색 바꾸기 블렌드',
  },
  {
    id: 'blend-saturation', name: 'mix-blend-mode: saturation', ko: '채도만 바꾸기', cat: 'effect', lv: 3, kind: 'val',
    easy: '색깔과 밝기는 두고 맑고 탁한 정도(채도)만 얹은 색을 따라가요. 회색을 얹은 자리는 흑백이 돼서, 사진에서 한 곳만 색을 남길 수 있어요.',
    pro: '얹은 색에서 쓰는 것은 채도뿐이에요. 채도가 같으면 빨강을 얹든 파랑을 얹든 결과가 같아요. 회색, 흰색, 검은색은 채도가 0 이라 뒤를 흑백으로 만들고, 맑은 색은 뒤를 쨍하게 만들어요. 뒤가 원래 회색이면 무엇을 얹어도 회색이에요.',
    tips: ['사진 한 장을 통째로 흑백으로 바꿀 때는 filter: grayscale(1) 이 간단해요. 이 값은 일부만 덮을 때 써요.', '맑은 색을 얹어 쨍하게 만들면 옅은 얼룩까지 도드라져요. filter: saturate(1.4) 처럼 비율로 올리는 편이 자연스러워요.'],
    demo: {
      html: `<div class="sky">
  <svg viewBox="0 0 240 140" width="240" height="140">
    <ellipse cx="46" cy="60" rx="30" ry="34" fill="#d9432f"/>
    <ellipse cx="120" cy="52" rx="30" ry="34" fill="#e0a100"/>
    <ellipse cx="194" cy="60" rx="30" ry="34" fill="#3451c6"/>
    <path d="M38 104h16v12H38Zm74-8h16v12h-16Zm74 8h16v12h-16Z" fill="#7a4a1e"/>
  </svg>
  <i class="box a"></i>
  <i class="box b"></i>
</div>`,
      css: `.sky { position: relative; width: 240px; height: 140px; background: #a8d0f5; }
svg { display: block; }
.box { position: absolute; top: 0; bottom: 0; background: gray; }
.a { left: 0; width: 82px; }
.b { right: 0; width: 82px; }`,
      prop: 'mix-blend-mode',
      vals: [['saturation', '회색 상자로 덮은 양쪽만 흑백이 돼요'], ['normal', '회색 상자가 열기구를 가려요 (초깃값)']],
    },
    see: ['mix-blend-mode', 'blend-hue', 'blend-color', 'fn-grayscale', 'fn-saturate'],
    kw: '새추레이션 채도 흑백 부분 컬러 한 곳만 색 남기기 쨍하게 블렌드',
  },
  {
    id: 'blend-color', name: 'mix-blend-mode: color', ko: '흑백에 색칠하기', cat: 'effect', lv: 2, kind: 'val',
    easy: '뒤의 밝기는 두고 색깔과 맑기를 얹은 색으로 바꿔요. 흑백 사진의 하늘과 산에 색을 칠할 때 써요.',
    pro: '얹은 색의 색상과 채도에 뒤의 밝기를 합쳐요. 그래서 그늘과 주름은 그대로 남고 색만 입혀져요. hue 는 회색에서 아무 일도 못 하지만, color 는 채도까지 가져와서 회색에도 색이 들어요. 얹은 것과 뒤를 맞바꾸면 luminosity 와 같은 그림이 돼요.',
    tips: ['새하얗거나 새까만 곳에는 색이 들지 않아요. 눈 덮인 봉우리는 하얀 채로 남아요.', '칠할 조각이 여럿이면 투명한 상자 하나에 넣고 그 상자에만 이 값을 줘요. 조각끼리는 섞이지 않고 한 번에 얹혀요.', '사진 전체를 #704214 같은 갈색으로 덮으면 오래된 사진처럼 한 가지 색이 돼요.'],
    demo: {
      html: `<div class="photo">
  <svg viewBox="0 0 224 140" width="224" height="140">
    <path d="M0 0h224v140H0Z" fill="#b9b9b9"/>
    <path d="M30 34a12 12 0 0 1 24-4 10 10 0 0 1 18 8H34Zm96 22a10 10 0 0 1 20-3 8 8 0 0 1 15 6h-32Z" fill="#efefef"/>
    <circle cx="178" cy="34" r="15" fill="#e2e2e2"/>
    <path d="M0 140 66 52l48 52 40-34 70 70Z" fill="#8a8a8a"/>
    <path d="M0 140 66 52l8 88Zm96 0 58-70 2 70Z" fill="#565656"/>
    <path d="m66 52 14 15-9 6-6-5-9 8-5-4Z" fill="#f4f4f4"/>
  </svg>
  <div class="box">
    <i class="sun"></i>
    <i class="hill"></i>
  </div>
</div>`,
      css: `.photo { position: relative; width: 224px; height: 140px; }
svg { display: block; }
.box { position: absolute; inset: 0 0 0 42%; background: #2f86f0; clip-path: polygon(18% 0, 100% 0, 100% 100%, 0 100%); }
.sun { position: absolute; left: 48%; top: 8%; width: 46px; height: 46px; border-radius: 50%; background: #ffae00; }
.hill { position: absolute; inset: 48% 0 0; background: #3a9a3f; clip-path: polygon(0 30%, 14% 50%, 46% 0, 100% 100%, 0 100%); }`,
      prop: 'mix-blend-mode',
      vals: [['color', '칠한 쪽의 하늘, 해, 산에 색이 들어요'], ['hue', '회색에는 색이 들지 않아요'], ['normal', '색칠 조각이 사진을 가려요 (초깃값)']],
    },
    see: ['mix-blend-mode', 'blend-luminosity', 'blend-hue', 'background-blend-mode', 'fn-sepia', 'clip-path'],
    kw: '컬러 흑백 사진 색 입히기 채색 색칠 세피아 한 가지 색 듀오톤 블렌드',
  },
  {
    id: 'blend-luminosity', name: 'mix-blend-mode: luminosity', ko: '밝기만 가져오기', cat: 'effect', lv: 3, kind: 'val',
    easy: '색깔은 뒤의 것을 쓰고 밝고 어두운 정도만 얹은 그림에서 가져와요. 색이 제각각인 사진들을 한 가지 색으로 맞출 때 써요.',
    pro: '얹은 그림의 밝기에 뒤의 색상과 채도를 입혀요. 밝기는 빨강 30%, 초록 59%, 파랑 11% 를 더해서 정해요. color 와 얹는 차례만 반대라서, 이번에는 색 상자를 뒤에 깔고 사진에 이 값을 줘요. 뒤가 회색이면 흑백 사진이 돼요.',
    tips: ['색은 다르고 밝기가 비슷한 것은 하나로 묻혀요. 무대의 하늘색 하늘과 노란 해가 그래요.', '사진이 배경 그림이면 배경색을 깔고 background-blend-mode: luminosity 를 줘요. 요소 하나로 끝나요.', '마우스를 올렸을 때 normal 로 바꾸면 원래 색이 돌아와요. 값 사이가 부드럽게 이어지지는 않아요.'],
    demo: {
      html: `<div class="row">
  <div><img class="box" src="${PIC}" alt=""></div>
  <div><img class="box" src="${PIC2}" alt=""></div>
  <div><img class="box" src="${DUSK}" alt=""></div>
</div>`,
      css: `.row { display: flex; gap: 8px; }
.row div { width: 76px; height: 108px; background: #3451c6; }
.box { display: block; width: 100%; height: 100%; object-fit: cover; object-position: 80% 0; }`,
      prop: 'mix-blend-mode',
      vals: [['luminosity', '사진 셋이 모두 파란 사진이 돼요'], ['color', '사진의 색만 남고 밝고 어두운 모양은 사라져요'], ['normal', '낮, 밤, 노을이 저마다의 색으로 (초깃값)']],
    },
    see: ['mix-blend-mode', 'blend-color', 'background-blend-mode', 'fn-grayscale', 'isolation'],
    kw: '루미노시티 명도 광도 사진 톤 맞추기 한 가지 색 듀오톤 모노톤 물들이기 블렌드',
  },
  {
    id: 'blend-plus-lighter', name: 'mix-blend-mode: plus-lighter', ko: '색을 그대로 더하기', cat: 'effect', lv: 3, kind: 'val',
    easy: '두 색을 그대로 더해서 그려요. 사진 한 장이 다른 사진으로 서서히 바뀔 때, 중간에 흐릿하게 비쳐 보이지 않게 해 줘요.',
    pro: '색뿐 아니라 불투명도까지 더하고 1 에서 멈춰요. 반투명한 두 장을 그냥 겹치면 뒤의 화면이 4분의 1 만큼 비쳐요. 이 값은 절반과 절반을 더해 꼭 채워요. background-blend-mode 에 적으면 크롬과 사파리는 알아듣지 못해요. 화면 전환(view transition)의 기본 애니메이션이 이 값을 써요.',
    tips: ['사라지는 쪽과 나타나는 쪽의 시간과 빠르기를 똑같이 맞춰요. 둘을 더해 1 이 안 되면 중간에 어두워지거나 번쩍여요.', '두 장을 감싼 부모에 isolation: isolate 를 줘요. 없으면 뒤의 흰 화면까지 더해져 하얗게 떠요.'],
    demo: {
      html: `<div class="film">
  <div><i class="day"></i></div>
  <div>
    <i class="day half"></i>
    <i class="night half box"></i>
  </div>
  <div><i class="night"></i></div>
  <small>낮</small>
  <small>바뀌는 중</small>
  <small>밤</small>
</div>`,
      css: `.film { display: grid; grid-template-columns: repeat(3, 76px); gap: 6px 8px; }
.film div { position: relative; height: 104px; isolation: isolate; }
.film i { position: absolute; inset: 0; background: conic-gradient(from 135deg at 50% 46%, #2f5a43 90deg, #0000 0), radial-gradient(circle at var(--x) 22%, var(--c) 9px, #0000 10px), var(--sky); }
.film .day { --x: 74%; --c: #ffd65a; --sky: #9cc7ff; }
.film .night { --x: 26%; --c: #fff; --sky: #1f2a5c; }
.film small { font-size: 13px; }
.half { opacity: 0.5; }`,
      prop: 'mix-blend-mode',
      vals: [['plus-lighter', '가운데도 양옆처럼 꽉 찬 그림이에요'], ['normal', '가운데가 흐릿해서 뒤가 비쳐요 (초깃값)']],
    },
    since: 2022,
    see: ['mix-blend-mode', 'blend-screen', 'isolation', 'opacity', 'at-view-transition', 'js:view-transition'],
    kw: '플러스 라이터 크로스페이드 사진 서서히 바꾸기 교차 겹쳐 사라지기 화면 전환 깜빡임 블렌드',
  },
  // ── 그림 맞추기: 다섯 값이 같은 무대를 써요
  {
    id: 'fit-cover', name: 'object-fit: cover', ko: '비율 지켜 꽉 채우기', cat: 'effect', lv: 2, kind: 'val',
    easy: '그림의 비율을 지키면서 칸을 빈틈없이 덮어요. 넘친 곳은 잘려요. 크기가 제각각인 사진을 앨범이나 목록에 고르게 채울 때 써요.',
    pro: '가로를 맞출 배율과 세로를 맞출 배율 가운데 큰 쪽으로 그려요. 그래서 한쪽은 딱 맞고 다른 쪽은 넘쳐요. 넘친 곳은 양쪽이 똑같이 잘리고, 남길 쪽은 object-position 으로 골라요. 칸보다 작은 그림은 키워서 덮기 때문에 흐려질 수 있어요.',
    tips: ['글자가 든 포스터나 표에는 쓰지 않아요. 잘린 곳에 무엇이 있었는지 알 수 없어요.', '카드마다 사진 높이를 맞추려면 width: 100% 와 aspect-ratio: 4 / 3 을 같이 줘요. 칸이 정해져야 넘친 곳을 잘라요.'],
    demo: { html: FIT, css: FIT_CSS, prop: 'object-fit', vals: [['cover', '두 칸 모두 꽉 차고 넘친 쪽이 잘려요'], ['contain', '다 보이지만 빈자리가 남아요'], ['fill', '꽉 차지만 찌그러져요 (초깃값)']] },
    see: ['object-fit', 'fit-contain', 'object-position', 'aspect-ratio', 'vs-cover-contain', 'make-gallery'],
    kw: '커버 사진 꽉 채우기 자르기 썸네일 앨범 프로필 사진 잘림 찌그러지지 않게',
  },
  {
    id: 'fit-contain', name: 'object-fit: contain', ko: '비율 지켜 다 보이기', cat: 'effect', lv: 2, kind: 'val',
    easy: '그림의 비율을 지키면서 칸 안에 통째로 넣어요. 잘리지 않는 대신 빈자리가 남아요. 로고나 지도처럼 끝까지 보여야 하는 그림에 써요.',
    pro: '가로를 맞출 배율과 세로를 맞출 배율 가운데 작은 쪽으로 그려요. 큰 그림은 줄이고 작은 그림은 키워요. 그림은 칸 가운데에 놓이고, 빈자리에는 요소의 background 가 보여요. 배경을 주지 않았으면 투명해요.',
    tips: ['테두리와 둥근 모서리는 그림이 아니라 칸에 걸려요. 사진에 딱 맞추려면 이 값 대신 max-width 와 max-height 로 줄여요.', '로고를 나란히 놓으면 가로로 긴 로고만 작아 보여요. 칸의 가로를 넉넉하게 잡아요.'],
    demo: { html: FIT, css: FIT_CSS, prop: 'object-fit', vals: [['contain', '그림이 다 보이고 빈자리는 회색이에요'], ['cover', '꽉 차지만 넘친 쪽이 잘려요'], ['scale-down', '작은 그림은 키우지 않아요'], ['fill', '꽉 차지만 찌그러져요 (초깃값)']] },
    see: ['object-fit', 'fit-cover', 'fit-scale-down', 'background-size', 'vs-cover-contain'],
    kw: '컨테인 다 보이게 안 잘리게 사진 전체 로고 포스터 여백 레터박스',
  },
  {
    id: 'fit-fill', name: 'object-fit: fill', ko: '늘려서 꽉 채우기', cat: 'effect', lv: 2, kind: 'val',
    easy: '그림을 칸에 딱 맞게 늘이거나 눌러요. 비율이 다르면 찌그러져 보여요. 물결이나 그라디언트처럼 찌그러져도 되는 그림에 써요.',
    pro: 'object-fit 의 초깃값이에요. 가로와 세로를 따로 늘여서 그림의 네 모서리가 칸의 네 모서리에 닿아요. SVG 그림은 파일 안의 preserveAspectRatio 를 먼저 따라요. 그래서 fill 이어도 늘어나지 않고 빈자리가 남는 일이 많아요.',
    tips: ['사진이 눌려 보이면 width 와 height 를 둘 다 준 탓이에요. height: auto 로 되돌리거나 object-fit: cover 를 줘요.', '찌그러졌는지는 동그란 것을 보면 바로 알아요. 무대의 해가 타원이 돼요.', 'SVG 를 꽉 늘이려면 파일의 svg 태그에 preserveAspectRatio="none" 을 적어요.'],
    demo: { html: FIT, css: FIT_CSS, prop: 'object-fit', vals: [['fill', '긴 칸에서는 홀쭉하게, 넓은 칸에서는 납작하게'], ['cover', '비율을 지키고 넘친 쪽을 잘라요'], ['contain', '비율을 지키고 빈자리를 남겨요']] },
    see: ['object-fit', 'fit-cover', 'fit-contain', 'html:svg-preserveaspectratio', 'html:img'],
    kw: '필 사진 찌그러짐 눌림 늘어남 비율 깨짐 스트레치 기본값 꽉 채우기',
  },
  {
    id: 'fit-none', name: 'object-fit: none', ko: '원래 크기 그대로', cat: 'effect', lv: 3, kind: 'val',
    easy: '그림을 키우지도 줄이지도 않고 원래 크기로 놓아요. 칸보다 크면 가운데만 보여요. 지도나 사진의 한 부분만 보여 줄 때 써요.',
    pro: '칸의 크기와 상관없이 그림 파일의 원래 크기로 그려요. 칸이 더 작으면 넘친 곳이 잘리고, 더 크면 둘레에 요소의 background 가 보여요. 어느 부분을 보여 줄지는 object-position 이 정하고, 처음에는 가운데예요.',
    tips: ['선명한 화면에 맞춰 두 배로 만든 그림은 두 배 크기로 나와요. srcset 에 2x 로 적어 주면 알맞은 크기가 돼요.', '아이콘을 모아 둔 그림이면 object-position: -32px 0 처럼 밀어 한 칸씩 보여 줘요.'],
    demo: { html: FIT, css: FIT_CSS, prop: 'object-fit', vals: [['none', '두 칸의 그림이 같은 크기예요. 긴 칸은 양옆이 잘려요'], ['scale-down', '긴 칸에서는 줄여서 다 보여 줘요'], ['contain', '넓은 칸에서는 키워서 채워요']] },
    see: ['object-fit', 'object-position', 'fit-scale-down', 'html:attr-srcset', 'image-rendering'],
    kw: '원본 크기 실제 크기 부분만 보이기 스프라이트 아이콘 확대 안 하기 잘라 보기',
  },
  {
    id: 'fit-scale-down', name: 'object-fit: scale-down', ko: '클 때만 줄이기', cat: 'effect', lv: 3, kind: 'val',
    easy: '그림이 칸보다 크면 다 보이게 줄이고, 작으면 원래 크기로 둬요. 크기를 미리 알 수 없는 그림을 흐려지지 않게 늘어놓을 때 써요.',
    pro: 'none 으로 그린 크기와 contain 으로 그린 크기 가운데 작은 쪽을 골라요. 그래서 원래보다 커지는 일이 없고 비율도 늘 지켜요. max-width: 100% 도 큰 그림만 줄이지만 요소의 크기까지 달라져요. 이 값은 칸을 그대로 두고 그 안의 그림만 줄여요.',
    tips: ['contain 과의 차이는 작은 그림에서만 보여요. 큰 사진으로만 시험하면 놓치기 쉬워요.', '작은 그림은 칸 가운데에 덩그러니 놓여요. 칸에 옅은 배경색을 깔면 빈자리가 자연스러워요.'],
    demo: { html: FIT, css: FIT_CSS, prop: 'object-fit', vals: [['scale-down', '긴 칸에서는 줄이고 넓은 칸에서는 그대로 둬요'], ['contain', '넓은 칸에서 원래보다 크게 키워요'], ['none', '긴 칸에서 줄이지 않아 잘려요']] },
    see: ['object-fit', 'fit-contain', 'fit-none', 'max-width', 'html:img'],
    kw: '스케일 다운 작은 그림 확대 안 되게 흐려짐 막기 로고 크기 제각각 올린 사진',
  },
  // ── 글꼴 갈래
  {
    id: 'font-serif', name: 'font-family: serif', ko: '삐침 있는 글꼴', cat: 'font', lv: 2, kind: 'val',
    easy: '획 끝에 삐침이 달린 글꼴로 보여 줘요. 한글은 명조체예요. 책이나 신문처럼 차분한 느낌이 나서 여행기, 편지, 긴 읽을거리에 어울려요.',
    pro: '글꼴 하나의 이름이 아니라 갈래의 이름이에요. 보는 사람의 기기에 있는 명조 계열 가운데 하나로 이어져서 기기마다 생김새가 달라요. 이어진 글꼴에 모든 글자가 들어 있지는 않아요. 없는 글자는 브라우저가 다른 글꼴에서 찾아 그려요.',
    tips: ['같은 serif 라도 lang 에 따라 글꼴이 달라져요. 맥에서는 lang="ko" 인 글이면 영어까지 한글 명조의 글자로 나와요.', '꼭 그 명조여야 하는 제목이면 글꼴 파일을 @font-face 로 불러와요. serif 는 맨 끝에 적어 둬요.', '작은 글씨에서는 가는 획이 흐려져요. 본문은 16px 보다 작게 하지 않아요.'],
    demo: {
      html: TITLE,
      css: `${TITLE_CSS}
.box { width: 190px; padding: 18px 10px; background: #fbf6e9; border: 1px solid #d8ccb0; border-left: 10px solid #b3400a; }`,
      prop: 'font-family',
      vals: [['serif', '획 끝에 삐침이 있어요 (명조)'], ['sans-serif', '획 끝이 반듯해요 (고딕)'], ['monospace', '글자마다 너비가 같아요']],
    },
    see: ['font-family', 'font-sans-serif', 'at-font-face', 'font-size', 'html:attr-lang'],
    kw: '세리프 명조 바탕체 책 글꼴 신문 글꼴 삐침 글씨체 폰트',
  },
  {
    id: 'font-sans-serif', name: 'font-family: sans-serif', ko: '반듯한 글꼴', cat: 'font', lv: 2, kind: 'val',
    easy: '획 끝에 꾸밈이 없는 반듯한 글꼴로 보여 줘요. 한글은 고딕체예요. 작은 글씨도 또렷해서 단추, 메뉴, 안내판 같은 화면 글자에 두루 써요.',
    pro: 'sans 는 없다는 뜻이에요. 삐침(serif)이 없는 글꼴의 갈래를 부르는 이름이라 기기마다 다른 글꼴로 이어져요. 크롬과 파이어폭스에서는 보는 사람이 설정에서 이 글꼴을 바꿀 수도 있어요. 그래서 글자 너비를 재서 딱 맞춘 배치는 다른 기기에서 어긋나요.',
    tips: ['하이픈까지가 이름이에요. sans serif 처럼 띄어 적으면 그런 이름의 글꼴을 찾다가 못 찾아요.', 'system-ui 와 닮았지만 같은 글꼴은 아니에요. 맥의 영어 글에서 sans-serif 는 Helvetica, system-ui 는 San Francisco 예요.'],
    demo: {
      html: TITLE,
      css: `${TITLE_CSS}
.box { width: 190px; padding: 14px 10px; background: #1f6b4f; color: #fff; border: 4px solid #fff; border-radius: 14px; outline: 4px solid #1f6b4f; }`,
      prop: 'font-family',
      vals: [['sans-serif', '획 끝이 반듯해요 (고딕)'], ['serif', '획 끝에 삐침이 생겨요 (명조)'], ['system-ui', '기기의 메뉴에 쓰이는 글꼴이에요']],
    },
    see: ['font-family', 'font-serif', 'font-system-ui', 'font-weight', 'at-font-face'],
    kw: '산세리프 고딕 돋움 반듯한 글꼴 헬베티카 안내판 글씨 글씨체 폰트',
  },
  {
    id: 'font-monospace', name: 'font-family: monospace', ko: '너비가 같은 글꼴', cat: 'font', lv: 2, kind: 'val',
    easy: '모든 글자가 똑같은 너비를 차지하는 글꼴이에요. 위아래 줄의 글자가 칸칸이 맞아서 코드, 시간표, 영수증처럼 줄을 맞추는 글에 써요.',
    pro: '가는 i 도 넓은 W 도 같은 너비를 차지해요. font-family 에 monospace 하나만 적으면 글자가 작아지기도 해요. 브라우저가 이런 글꼴의 기본 크기를 16px 이 아니라 13px 로 따로 두거든요. 파이어폭스만 lang="ko" 인 글에서는 16px 이에요. font-size 를 px 로 적으면 적은 크기대로 나와요.',
    tips: ['monospace, monospace 처럼 두 번 적으면 글자가 작아지지 않아요. 앞에 다른 글꼴 이름을 하나 적어도 마찬가지예요.', '한글은 칸이 잘 안 맞아요. 맥에서는 한글 한 자가 영어 한 칸 반쯤이에요. 한글이 든 표는 table 이나 그리드로 맞춰요.', '숫자 자리만 맞추려면 글꼴은 두고 font-variant-numeric: tabular-nums 를 줘요.'],
    demo: {
      html: `<p class="box">09:10 SEOUL ON TIME
11:40 BUSAN BOARDING
14:05 JEJU  DELAYED</p>`,
      css: `.box { margin: 0; padding: 14px 16px; background: repeating-linear-gradient(90deg, #ffffff24 0 1ch, #0000 0 2ch) content-box, #16205e; color: #ffd65a; font-size: 18px; line-height: 2; text-align: left; white-space: pre; }`,
      prop: 'font-family',
      vals: [['monospace', '글자가 한 칸에 하나씩 들어가요'], ['sans-serif', '글자마다 너비가 달라 열이 어긋나요'], ['serif', '여기서도 열이 어긋나요']],
    },
    see: ['font-family', 'font-variant-numeric', 'unit-ch', 'html:code', 'space-pre', 'tab-size'],
    kw: '모노스페이스 고정폭 글꼴 코드 글꼴 타자기 글자 너비 같게 줄 맞추기 글자 작아짐',
  },
  {
    id: 'font-cursive', name: 'font-family: cursive', ko: '손글씨 느낌 글꼴', cat: 'font', lv: 3, kind: 'val',
    easy: '손으로 쓴 듯한 글꼴로 보여 줘요. 엽서나 초대장처럼 다정한 느낌을 낼 때 써요. 한글은 기기에 따라 손글씨가 아닐 수도 있어요.',
    pro: '어떤 글꼴이 나올지 가장 짐작하기 어려운 이름이에요. 같은 맥에서도 크롬은 한글을 고딕으로, 사파리는 명조로 보여 줘요. 표준은 serif, sans-serif, monospace 에 적어도 글꼴 하나는 꼭 이어 두라고 해요. cursive 에는 그런 약속이 없어요.',
    tips: ['한글 손글씨가 꼭 필요하면 글꼴 파일을 @font-face 로 불러와요. cursive 는 그 글꼴이 늦을 때를 위해 맨 끝에 적어요.', '맥의 사파리와 파이어폭스는 lang="ko" 인 글이면 영어도 손글씨로 보여 주지 않아요. 영어 줄에 lang="en" 을 적으면 돌아와요.', '이어 쓴 글자는 작으면 읽기 어려워요. 제목이나 짧은 인사말에만 써요.'],
    demo: {
      html: TITLE,
      css: `${TITLE_CSS}
.box { position: relative; width: 216px; height: 132px; padding: 20px 16px; box-sizing: border-box; background: #fff; border: 1px solid #c9cfdd; border-bottom: 5px solid #c9cfdd; text-align: left; }
.box::after { content: ''; position: absolute; right: 12px; top: 12px; width: 26px; height: 32px; background: radial-gradient(circle at 50% 42%, #ffd65a 6px, #bfd7ff 7px); border: 3px dotted #fff; outline: 1px solid #c9cfdd; }`,
      prop: 'font-family',
      vals: [['cursive', '영어가 손으로 쓴 듯해요. 한글은 기기마다 달라요'], ['serif', '삐침 있는 글꼴 (명조)'], ['sans-serif', '반듯한 글꼴 (고딕)']],
    },
    see: ['font-family', 'at-font-face', 'font-style', 'html:attr-lang', 'html:make-invitation', 'font-fantasy'],
    kw: '커시브 필기체 손글씨체 붓글씨 엽서 초대장 글씨 흘림체 폰트 한글 안먹힘',
  },
  {
    id: 'font-system-ui', name: 'font-family: system-ui', ko: '기기가 쓰는 글꼴', cat: 'font', lv: 2, kind: 'val',
    easy: '휴대폰이나 컴퓨터가 메뉴와 알림에 쓰는 글꼴을 그대로 써요. 앱처럼 익숙한 화면이 되고, 글꼴 파일을 내려받지 않아서 바로 보여요.',
    pro: '기기마다 다른 글꼴이 나와요. 맥에서는 영어가 San Francisco, 한글이 Apple SD Gothic Neo 예요. 기기의 언어 설정에 따라 달라지기도 해요. 표준은 단추나 메뉴 같은 화면 부품에 쓰라고 만든 이름이라고 해요. 긴 글에는 맞지 않을 수도 있어요.',
    tips: ['기기마다 글자 너비가 달라요. 단추의 너비를 글자에 딱 맞춰 px 로 고정하지 않아요.', '예전에는 -apple-system 과 BlinkMacSystemFont 를 늘어놓았어요. 지금은 이 이름 하나로 크롬, 사파리, 파이어폭스가 다 알아들어요.', '맨 끝에 sans-serif 를 붙여 둬요. 이 이름을 모르는 옛 브라우저가 받아 써요.'],
    demo: {
      html: `<div class="box">
  <i></i>
  <b>제주 날씨 <small>10:24</small></b>
  <p>내일은 18도, 비가 와요. 우산을 챙겨 가요.</p>
</div>`,
      css: `.box { display: grid; grid-template-columns: 42px 1fr; gap: 2px 12px; width: 236px; padding: 14px; box-sizing: border-box; border-radius: 22px; background: #eef1f7; box-shadow: 0 8px 20px #1b235040; font-size: 15px; text-align: left; }
.box i { grid-row: span 2; height: 42px; border-radius: 11px; background: radial-gradient(circle at 50% 50%, #ffd65a 11px, #5b9bf5 12px); }
.box b { display: flex; justify-content: space-between; }
.box small { color: #667; font-weight: 400; }
.box p { margin: 0; word-break: keep-all; }`,
      prop: 'font-family',
      vals: [['system-ui', '기기의 알림과 같은 글꼴이에요'], ['sans-serif', '비슷하지만 숫자의 생김새가 달라요'], ['serif', '알림에서 보던 느낌이 사라져요']],
    },
    since: 2021,
    see: ['font-family', 'font-sans-serif', 'font', 'at-font-face', 'make-alert-box', 'font-ui-rounded'],
    kw: '시스템 글꼴 기본 글꼴 앱처럼 애플 시스템 맑은 고딕 로보토 폰트 안 불러오기 유아이',
  },
  // ── 빈칸과 줄바꿈
  {
    id: 'space-nowrap', name: 'white-space: nowrap', ko: '줄 안 바꾸기', cat: 'text', lv: 2, kind: 'val',
    easy: '글이 길어도 줄을 바꾸지 않고 한 줄로 이어요. 단추의 글자, 날짜, 가격처럼 두 줄로 쪼개지면 안 되는 짧은 글에 써요.',
    pro: '줄 끝에서 저절로 줄을 바꾸는 일만 막아요. 이어진 빈칸과 줄바꿈은 normal 처럼 한 칸으로 접고, br 태그를 넣은 곳에서는 그대로 줄이 바뀌어요. 물려받는 속성이라 부모에 주면 그 안의 글이 모두 한 줄이 돼요.',
    tips: ['휴대폰에서 화면이 옆으로 밀리면 긴 글에 이 값이 걸려 있지 않은지 살펴봐요.', '문장 속의 이름이나 전화번호만 붙여 두려면 그 부분만 span 으로 감싸서 줘요.', '무대의 둘째 상자처럼 끝에 … 를 붙이려면 두 가지를 더 줘요. overflow: hidden 과 text-overflow: ellipsis 예요.'],
    demo: {
      html: `<p class="box">제주 바닷길을 따라 천천히 걸었어요</p>
<p class="box cut">제주 바닷길을 따라 천천히 걸었어요</p>`,
      css: `.box { width: 160px; margin: 0 0 14px; padding: 7px 10px; background: #dbe1ff; text-align: left; font-size: 15px; }
.cut { margin: 0; overflow: hidden; text-overflow: ellipsis; }`,
      prop: 'white-space',
      vals: [['nowrap', '한 줄로 이어져 상자 밖으로 나가요'], ['normal', '상자 끝에서 줄이 바뀌어요 (초깃값)']],
    },
    see: ['white-space', 'text-overflow', 'space-pre', 'break-keep-all', 'html:br'],
    kw: '노랩 한 줄로 줄바꿈 막기 줄바꿈안되게 단추 글자 두 줄 쪼개짐 말줄임 옆으로 밀림 글자가두줄로나와요 두줄로나옴',
  },
  {
    id: 'space-pre', name: 'white-space: pre', ko: '적은 대로 보이기', cat: 'text', lv: 2, kind: 'val',
    easy: 'HTML 에 적은 빈칸과 줄바꿈을 한 칸도 빠짐없이 보여 줘요. 글자로 그린 그림이나 코드처럼 모양이 흐트러지면 안 되는 글에 써요.',
    pro: '빈칸 여러 개, 줄바꿈, 탭을 접지 않고 모두 살려요. 긴 줄은 상자 끝을 넘어도 저절로 바뀌지 않아요. pre 태그가 처음부터 이 값으로 그려져요. 탭 한 번의 너비는 tab-size 로 정하고, 처음에는 여덟 칸이에요.',
    tips: ['긴 줄이 화면까지 밀어내면 overflow-x: auto 를 같이 줘요. 그 상자 안에서만 옆으로 굴러가요.', '그림이 어긋나면 글꼴을 봐요. monospace 처럼 글자 너비가 같은 글꼴이라야 칸이 맞아요.', '탭과 빈칸을 섞어 적으면 편집기에서 보던 모양과 달라져요. 빈칸으로만 맞춰요.'],
    demo: {
      html: `<div class="box">       .-^-.
    .'   |   '.
   /_____|_____\\
         |
         |
       '-'   비 오는 날에 꼭 챙겨요</div>`,
      css: '.box { width: 190px; padding: 8px; background: #eef0ff; font: 13px/1.25 ui-monospace, Menlo, Consolas, monospace; text-align: left; }',
      prop: 'white-space',
      vals: [['pre', '적은 그대로. 긴 줄은 상자 밖으로 나가요'], ['pre-wrap', '그림은 그대로 두고 긴 줄만 바꿔요'], ['normal', '모두 이어져 그림이 무너져요 (초깃값)']],
    },
    see: ['white-space', 'space-pre-wrap', 'html:pre', 'tab-size', 'font-monospace', 'overflow-x'],
    kw: '프리 빈칸 유지 공백 그대로 코드 블록 글자 그림 아스키 아트 여러 칸 띄우기 들여쓰기',
  },
  {
    id: 'space-pre-wrap', name: 'white-space: pre-wrap', ko: '적은 대로 줄도 바꾸기', cat: 'text', lv: 2, kind: 'val',
    easy: '적은 빈칸과 줄바꿈은 살리고, 긴 줄은 상자 끝에서 바꿔요. 메모, 댓글, 채팅처럼 사람이 적은 글을 그대로 보여 줄 때 써요.',
    pro: 'textarea 안의 글이 처음부터 이렇게 보여요. 그래서 적을 때 본 모습 그대로 화면에 옮길 수 있어요. 줄 끝에 온 빈칸은 다음 줄로 넘어가지 않고 상자 끝에 걸려 보이지 않아요. 그 빈칸까지 자리를 차지하게 하려면 break-spaces 를 써요.',
    tips: ['받은 글의 엔터를 br 로 바꿔 innerHTML 에 넣지 않아도 돼요. textContent 로 넣고 이 값을 주는 편이 간단하고 안전해요.', '띄어쓰기 없이 긴 주소는 그대로 넘쳐요. overflow-wrap: anywhere 를 같이 줘요.'],
    demo: {
      html: `<div class="box">내일 챙길 것
   - 우산
   - 충전기

비가 오면 바다 대신 실내 전시관으로 가요.</div>`,
      css: '.box { width: 200px; padding: 10px 14px; border-radius: 16px 16px 16px 4px; background: #dbe1ff; text-align: left; word-break: keep-all; }',
      prop: 'white-space',
      vals: [['pre-wrap', '들여쓴 빈칸과 빈 줄이 살고 긴 줄은 바뀌어요'], ['pre', '긴 줄이 말풍선 밖으로 나가요'], ['pre-line', '줄바꿈만 살고 들여쓴 빈칸은 사라져요'], ['normal', '모두 한 문단으로 이어져요 (초깃값)']],
    },
    see: ['white-space', 'space-pre', 'space-pre-line', 'overflow-wrap', 'html:textarea', 'js:text-content', 'break-spaces'],
    kw: '프리랩 엔터 그대로 채팅 메모 댓글 줄바꿈 유지 줄바꿈안나옴 적은 글 보여 주기',
  },
  {
    id: 'space-pre-line', name: 'white-space: pre-line', ko: '줄바꿈만 살리기', cat: 'text', lv: 3, kind: 'val',
    easy: '적은 줄바꿈은 살리고, 여러 번 띄운 빈칸은 한 칸으로 줄여요. 시, 주소, 초대 글처럼 줄을 나눈 자리만 지키면 되는 글에 써요.',
    pro: '줄의 앞과 뒤에 있는 빈칸은 모두 지워서 들여쓴 자국이 남지 않아요. 탭도 빈칸 한 칸으로 줄어요. 빈 줄은 적은 만큼 그대로 보이고, 긴 줄은 상자 끝에서 바뀌어요.',
    tips: ['여는 태그 바로 뒤에서 줄을 바꾸면 맨 위에 빈 줄이 생겨요. 글을 태그에 붙여서 시작해요.', '코드에는 쓰지 않아요. 들여쓰기가 모두 사라져요.', '줄마다 br 을 넣지 않아도 돼서, 자주 고치는 글이면 이쪽이 편해요.'],
    demo: {
      html: `<div class="box">제주 바다에서
      함께 노을을 봐요

   12월 24일      오후 다섯 시</div>`,
      css: '.box { width: 200px; padding: 16px 10px; background: #fffaf0; border: 2px dashed #e0a100; font-size: 17px; line-height: 1.6; }',
      prop: 'white-space',
      vals: [['pre-line', '나눈 줄만 지켜서 가운데가 반듯해요'], ['pre-wrap', '들여쓴 빈칸까지 살아서 비뚤어져요'], ['normal', '모두 이어져요 (초깃값)']],
    },
    see: ['white-space', 'space-pre-wrap', 'white-space-collapse', 'html:br', 'html:address'],
    kw: '프리라인 엔터만 살리기 줄바꿈 유지 공백 없애기 시 주소 초대장 br 없이 줄 나누기',
  },
  {
    id: 'break-keep-all', name: 'word-break: keep-all', ko: '한글을 낱말로 끊기', cat: 'text', lv: 2, kind: 'val',
    easy: '한글도 띄어쓴 자리에서만 줄을 바꿔요. 낱말이 두 줄로 쪼개지지 않아서 제목과 안내 글이 훨씬 읽기 편해져요.',
    pro: '브라우저는 한글을 글자마다 떼어도 되는 글로 봐요. 그래서 normal 에서는 낱말 가운데에서도 줄이 바뀌어요. keep-all 은 한글, 한자, 가나의 글자 사이를 모두 막아요. 영어는 원래 낱말 단위로 끊어서 달라지지 않아요.',
    tips: ['물려받는 속성이라 body 에 한 번만 주면 온 페이지에 들어요.', '일본어와 중국어는 띄어쓰지 않아서 문장이 통째로 넘치기도 해요. 여러 언어를 쓰면 :lang(ko) 에만 걸어요.', '좁은 단에서는 줄 끝이 많이 남아 들쭉날쭉해요. 단을 넓히거나 글자를 줄여 봐요.'],
    demo: {
      html: `<p class="box">
  <i>바닷가에서</i> <i>아름다운</i>
  <i>노을을</i> <i>바라보며</i>
  <i>천천히</i> <i>걸었어요.</i>
</p>`,
      css: `.box { margin: 0; width: 194px; padding: 8px; background: #eef0ff; font-size: 19px; line-height: 1.75; text-align: left; }
.box i { font-style: normal; background: #ffd65a; }
.box i:nth-child(even) { background: #ffb38a; }`,
      prop: 'word-break',
      vals: [['keep-all', '낱말이 통째로 다음 줄로 가요'], ['normal', '낱말이 줄 끝에서 둘로 갈라져요 (초깃값)']],
    },
    see: ['word-break', 'break-all', 'overflow-wrap', 'lang', 'wrap-balance', 'html:attr-lang'],
    kw: '킵올 한글 줄바꿈 단어 단위 낱말 잘림 단어 쪼개짐 막기 띄어쓰기 기준 줄바꿈이상함',
  },
  {
    id: 'break-all', name: 'word-break: break-all', ko: '아무 데서나 끊기', cat: 'text', lv: 2, kind: 'val',
    easy: '영어 낱말이든 숫자든 줄 끝에 닿으면 그 자리에서 끊어요. 예약 번호나 암호처럼 낱말이 아닌 긴 글자를 상자에 꽉 채울 때 써요.',
    pro: '다음 줄에 통째로 들어갈 낱말이라도 가리지 않고 끊어서 줄 끝이 빈틈없이 차요. 가장 좁은 너비(min-content)도 글자 하나만큼 작아져요. 그래서 긴 글이 표나 플렉스의 칸을 벌리지 않아요. 마침표나 닫는 괄호를 줄 맨 앞에 두지 않는 규칙은 그대로 지켜요. 다만 파이어폭스에서는 영어와 숫자 뒤의 마침표가 줄 맨 앞에 오기도 해요.',
    tips: ['주소 하나가 넘친다고 본문 전체에 주지 않아요. 멀쩡한 낱말까지 갈라져요. 넘치는 a 나 code 에만 줘요.', '사람이 보고 옮겨 적을 번호면 네 자리씩 띄어 적는 편이 나아요. 줄 끝에서 갈라진 번호는 틀리기 쉬워요.'],
    demo: {
      html: '<p class="box">예약 번호 JEJU2026122409001120SEATA12GATE7</p>',
      css: '.box { margin: 0; width: 170px; padding: 8px 10px; background: #1b2350; color: #ffd65a; font: 16px/1.6 ui-monospace, Menlo, Consolas, monospace; text-align: left; }',
      prop: 'word-break',
      vals: [['break-all', '줄마다 끝까지 채우고 끊어요'], ['normal', '번호가 통째로 상자를 넘쳐요 (초깃값)']],
    },
    see: ['word-break', 'break-keep-all', 'overflow-wrap', 'line-break', 'html:wbr', 'vs-word-break-wrap'],
    kw: '브레이크올 긴 영어 줄바꿈 글자 단위 숫자 넘침 예약 번호 긴 글자 상자 밖으로 나감',
  },
  {
    id: 'wrap-balance', name: 'text-wrap: balance', ko: '줄 길이 고르기', cat: 'text', lv: 2, kind: 'val',
    easy: '두세 줄짜리 글을 줄마다 길이가 비슷하게 나눠요. 마지막 줄에 낱말 하나만 덩그러니 남던 제목이 고르게 모여요.',
    pro: '줄 수는 늘어나지 않고 줄을 나누는 자리만 앞으로 당겨져요. 가운데 맞춘 제목에서 가장 티가 나요. 계산이 무거워서 크롬은 여섯 줄, 파이어폭스는 열 줄을 넘는 글이면 보통 줄바꿈으로 돌아가요. 사파리는 긴 글도 끝까지 맞춰요.',
    tips: ['한글 제목에는 word-break: keep-all 을 같이 줘요. 없으면 길이를 맞추느라 낱말 가운데를 끊어요.', '상자 너비는 그대로라 제목에 배경색을 주면 양옆이 비어 보여요. 글을 span 으로 감싸고 span 에 색을 줘요.', 'h1, h2, h3 에 한꺼번에 걸어 두면 편해요. 이 값을 모르는 옛 브라우저는 보통 제목으로 보여 줘요.'],
    demo: {
      html: `<h3 class="box">
  <span>제주 바닷길을 따라 천천히 걸었어요</span>
</h3>`,
      css: `.box { margin: 0; width: 236px; padding: 12px 0; outline: 1px dashed #9aa5e8; font-size: 20px; line-height: 1.5; word-break: keep-all; }
.box span { background: #ffd65a; }`,
      prop: 'text-wrap',
      vals: [['balance', '두 줄의 길이가 비슷해요'], ['wrap', '첫 줄을 다 채우고 남은 낱말이 내려가요 (초깃값)']],
    },
    since: 2024,
    see: ['text-wrap', 'wrap-pretty', 'break-keep-all', 'text-align', 'html:h1'],
    kw: '밸런스 제목 줄 맞추기 줄 길이 고르게 제목 두 줄 예쁘게 마지막 낱말 외톨이 가운데 정렬',
  },
  {
    id: 'wrap-pretty', name: 'text-wrap: pretty', ko: '마지막 줄 다듬기', cat: 'text', lv: 3, kind: 'val',
    easy: '문단의 마지막 줄에 낱말 하나만 남지 않게 줄을 다듬어요. 여러 줄로 이어지는 본문에 써요.',
    pro: '앞줄의 낱말을 조금 내려보내 마지막 줄을 채워요. 얼마나 다듬을지는 브라우저가 정해요. 크롬은 문단의 끝 네 줄만 살피고, 사파리는 문단 전체를 살펴 줄 길이까지 고르게 해요. 파이어폭스는 아직 이 값을 몰라요.',
    tips: ['모르는 브라우저는 보통 줄바꿈으로 보여 줘서 글이 깨지지 않아요. 본문에 그냥 더해 둬도 돼요.', '안 먹은 것처럼 보이면 마지막 줄이 이미 넉넉한 거예요. 창의 너비를 바꿔 보면 차이가 나타나요.', '제목에는 balance 가 더 어울려요. 이 값은 줄 길이를 똑같이 맞추지는 않아요.'],
    demo: {
      html: `<p class="box">
  <span>아침에는 맑았는데 낮부터 구름이 많아졌어요. 우산을 사러 시장에 <b>들렀어요.</b></span>
</p>`,
      css: `.box { margin: 0; width: 218px; padding: 10px 0; outline: 1px dashed #9aa5e8; font-size: 15px; line-height: 1.7; word-break: keep-all; text-align: left; }
.box span { background: #dbe1ff; }
.box b { background: #ffd65a; font-weight: 400; }`,
      prop: 'text-wrap',
      vals: [['pretty', '마지막 줄에 낱말이 둘 이상 남아요'], ['wrap', '마지막 줄에 한 낱말만 남아요 (초깃값)']],
    },
    see: ['text-wrap', 'wrap-balance', 'break-keep-all', 'hyphens', 'html:p'],
    kw: '프리티 마지막 줄 한 단어 외톨이 낱말 고아 본문 줄바꿈 예쁘게 문단 다듬기 안먹힘',
  },
  // ── 목록의 점과 번호
  {
    id: 'marker-none', name: 'list-style-type: none', ko: '목록 점 없애기', cat: 'listtable', lv: 2, kind: 'val',
    easy: '목록 앞의 점이나 번호를 없애요. 메뉴, 카드, 태그처럼 목록이지만 점은 필요 없는 자리에 써요.',
    pro: '점만 사라지고 점이 있던 자리는 남아요. ul 과 ol 이 처음부터 가진 왼쪽 안쪽 여백(40px)은 padding-left: 0 으로 따로 지워요. list-style-image 로 넣은 그림도 이 값으로는 없어지지 않아요. list-style: none 이라고 적으면 점과 그림이 한꺼번에 사라져요.',
    tips: ['사파리의 낭독기는 점을 없앤 목록을 목록이라고 알려 주지 않아요. nav 안에 있거나 role="list" 를 적으면 알려 줘요.', 'list-style-type: "" 처럼 빈 글자를 적어도 점이 안 보여요. 이때는 사파리도 목록으로 알려 줘요.', '차례가 중요한 ol 에는 쓰지 않아요. 몇 번째인지 알 길이 없어져요.'],
    demo: {
      html: `<div class="two">
  <ul>
    <li>여행지</li>
    <li>날씨</li>
    <li>준비물</li>
  </ul>
  <ul class="box">
    <li>여행지</li>
    <li>날씨</li>
    <li>준비물</li>
  </ul>
</div>`,
      css: `.two { display: flex; gap: 20px; }
ul { margin: 0; padding: 12px 18px 12px 32px; background: #eef0ff; font-size: 17px; line-height: 1.8; text-align: left; }
.box { background: #ffe9a8; }`,
      prop: 'list-style-type',
      vals: [['none', '오른쪽 목록의 점이 사라져요. 자리는 남아요'], ['disc', '검은 동그라미 (초깃값)'], ['decimal', '1, 2, 3 번호']],
    },
    see: ['list-style-type', 'list-style', 'padding', 'html:ul', 'html:nav', 'html:role-list'],
    kw: '점 없애기 불릿 제거 글머리 기호 지우기 메뉴 만들기 리스트 점 동그라미 없애기 낭독기',
  },
  {
    id: 'marker-hangul', name: 'list-style-type: hangul', ko: '가나다 번호', cat: 'listtable', lv: 2, kind: 'val',
    easy: '목록에 가, 나, 다 차례로 번호를 붙여요. 문제의 보기나 규칙의 작은 항목에 어울려요. 파이어폭스는 이 이름을 몰라 1, 2, 3 으로 보여요.',
    pro: '하 다음에는 가가, 가나로 이어져요. ㄱ, ㄴ, ㄷ 은 hangul-consonant 예요. 둘 다 표준에 없는 이름이에요. 표준에는 한국어 번호가 셋 있어요. korean-hangul-formal 은 일, 이, 삼이고 korean-hanja-informal 은 一, 二, 三이에요. korean-hanja-formal 은 壹, 貳, 參이에요. 세 브라우저가 다 알고, 번호 뒤에는 마침표 대신 쉼표가 붙어요.',
    tips: ['파이어폭스까지 맞추려면 @counter-style hangul 을 직접 만들어요. system: alphabetic 과 가부터 하까지의 글자를 적으면 돼요.', '1. 가. 처럼 번호가 깊어지는 글이면 안쪽 ol 에만 이 값을 줘요.'],
    demo: {
      html: `<div class="quiz">
  <b>내일 제주의 날씨는?</b>
  <ol class="box">
    <li>맑음</li>
    <li>흐림</li>
    <li>비</li>
    <li>눈</li>
  </ol>
</div>`,
      css: `.quiz { width: 190px; padding: 12px 18px; background: #fff; border: 1px solid #c9cfdd; border-top: 6px solid #b3400a; text-align: left; font-size: 16px; }
.box { margin: 4px 0 0; padding-left: 36px; line-height: 1.6; }
.box li::marker { color: #b3400a; font-weight: 700; }`,
      prop: 'list-style-type',
      vals: [['hangul', '가, 나, 다 (파이어폭스는 1, 2, 3)'], ['hangul-consonant', 'ㄱ, ㄴ, ㄷ (파이어폭스는 1, 2, 3)'], ['korean-hangul-formal', '일, 이, 삼'], ['korean-hanja-informal', '一, 二, 三'], ['korean-hanja-formal', '壹, 貳, 參']],
    },
    see: ['list-style-type', 'at-counter-style', 'marker-alpha', 'marker', 'html:ol'],
    kw: '가나다 매기기 한글 번호 ㄱㄴㄷ 한자 번호 일이삼 보기 번호 조항 번호 순서 매기기',
  },
  {
    id: 'marker-alpha', name: 'list-style-type: lower-alpha', ko: 'a, b, c 번호', cat: 'listtable', lv: 2, kind: 'val',
    easy: '목록에 a, b, c 차례로 번호를 붙여요. 1, 2, 3 안에 한 단계 더 들어간 목록에 쓰면 바깥 번호와 헷갈리지 않아요.',
    pro: 'z 다음에는 aa, ab 로 이어져요. 대문자는 upper-alpha 예요. lower-latin, upper-latin 이라고 적어도 똑같아요. 0 이나 음수는 알파벳으로 셀 수 없어서 숫자로 보여요. ol 태그에 type="a" 를 적어도 같은 모양이지만, 둘 다 있으면 CSS 가 이겨요.',
    tips: ['글에서 b 번을 보라고 가리킬 때는 CSS 보다 ol type="a" 로 적어요. CSS 가 빠져도 번호가 그대로예요.', '번호를 글자로 직접 적지 않아요. li 를 세어 붙이기 때문에 가운데 줄을 지워도 저절로 맞춰져요.'],
    demo: {
      html: `<ol>
  <li>서울
    <ol class="box">
      <li>궁궐 걷기</li>
      <li>강변 자전거</li>
    </ol>
  </li>
  <li>부산
    <ol class="box">
      <li>바닷가 산책</li>
      <li>시장 구경</li>
    </ol>
  </li>
</ol>`,
      css: `ol { margin: 0; padding-left: 24px; font-size: 16px; font-weight: 700; line-height: 1.55; text-align: left; }
.box { color: #3451c6; font-weight: 400; }`,
      prop: 'list-style-type',
      vals: [['lower-alpha', 'a, b, c 작은 글자'], ['upper-alpha', 'A, B, C 큰 글자'], ['lower-greek', '알파, 베타, 감마 같은 그리스 글자'], ['decimal', '바깥과 같은 1, 2, 3']],
    },
    see: ['list-style-type', 'marker-roman', 'marker-hangul', 'html:ol', 'html:attr-type', 'fn-counter', 'marker-greek'],
    kw: '알파벳 번호 abc 매기기 영어 순서 소문자 대문자 겹친 목록 안쪽 목록 번호 매기기',
  },
  {
    id: 'marker-roman', name: 'list-style-type: upper-roman', ko: '로마 숫자 번호', cat: 'listtable', lv: 3, kind: 'val',
    easy: '목록에 I, II, III 처럼 로마 숫자로 번호를 붙여요. 책의 장이나 공연 순서처럼 격식 있는 차례에 어울려요.',
    pro: '1 부터 3999 까지만 로마 숫자로 적고, 그 밖의 수는 보통 숫자로 보여요. 소문자는 lower-roman 이고 i, ii, iii 로 나와요. Ⅳ 처럼 한 글자로 된 기호가 아니라 알파벳 I 와 V 를 이어 적어요. 그래서 글꼴을 바꾸면 번호의 생김새도 같이 바뀌어요.',
    tips: ['번호마다 길이가 크게 달라요. VIII 같은 긴 번호가 왼쪽에서 잘리면 padding-left 를 늘려요.', 'VIII 과 IX 를 바로 읽기는 쉽지 않아요. 열 줄이 넘는 목록에는 보통 숫자가 나아요.'],
    demo: {
      html: `<div class="toc">
  <b>제주 여행기</b>
  <ol class="box">
    <li>떠나기 전</li>
    <li>바닷길 사흘</li>
    <li>비 오는 날</li>
    <li>돌아오는 길</li>
  </ol>
</div>`,
      css: `.toc { width: 190px; padding: 12px 10px; background: #fbf6e9; border: 1px solid #d8ccb0; font: 16px/1.6 serif; }
.box { margin: 6px 0 0; padding-left: 62px; text-align: left; }`,
      prop: 'list-style-type',
      vals: [['upper-roman', 'I, II, III, IV'], ['lower-roman', 'i, ii, iii, iv'], ['decimal', '1, 2, 3, 4 보통 숫자']],
    },
    see: ['list-style-type', 'marker-alpha', 'marker', 'html:ol', 'at-counter-style', 'html:make-toc'],
    kw: '로마자 숫자 번호 책 차례 목차 장 번호 ⅠⅡⅢ 고풍스러운 순서 매기기',
  },
  {
    id: 'marker-string', name: 'list-style-type: "★ "', ko: '점 대신 글자 넣기', cat: 'listtable', lv: 2, kind: 'val',
    easy: '따옴표 안에 적은 글자를 목록 앞에 붙여요. 별, 체크 표시, 줄표처럼 목록의 뜻에 맞는 표시를 넣을 때 써요.',
    pro: '적은 글자가 모든 줄에 그대로 나와요. 번호와 달리 마침표나 빈칸이 저절로 붙지 않아서, 글과 띄우려면 따옴표 안에 빈칸까지 적어요. 색과 크기는 ::marker 로 바꿔요.',
    tips: ['li::before 로 넣는 것보다 간단해요. 글이 두 줄이 돼도 둘째 줄이 표시 밑으로 들어가지 않아요.', '마친 줄에만 다른 표시를 주려면 li.done 에 "✓ " 를 줘요. 줄마다 다른 글자를 쓸 수 있어요.', '그림 이모지는 기기마다 생김새가 다르고 color 도 듣지 않아요. 색을 맞추려면 ★ 같은 기호를 써요.'],
    demo: {
      html: `<ul class="box">
  <li>바다가 가까워요</li>
  <li>아침이 맛있어요</li>
  <li>방이 조용해요</li>
</ul>`,
      css: `.box { margin: 0; padding-left: 30px; font-size: 19px; line-height: 1.9; text-align: left; }
.box li::marker { color: #d97800; }`,
      prop: 'list-style-type',
      vals: [['"★ "', '별과 빈칸 하나'], ['"★"', '빈칸을 빼면 글에 딱 붙어요'], ['"✓ "', '체크 표시'], ['disc', '검은 동그라미 (초깃값)']],
    },
    since: 2021,
    see: ['list-style-type', 'marker', 'at-counter-style', 'before', 'list-style-image', 'html:ul'],
    kw: '별 목록 체크 목록 불릿 바꾸기 점 모양 글자로 글머리 기호 이모지 따옴표 커스텀 점',
  },
] satisfies CssEntry[]

// Temporal 로 셈하기: 더하고 빼기, 사이 세기, 한 부분만 바꾸기, 견주기
// 종류마다의 설명(PlainDate, Duration …)은 date2.ts 에 있어요
import type { JsEntry } from '../../types'

export default [
  {
    id: 'temporal-add', name: '.add() · .subtract()', ko: '날짜 더하고 빼기', cat: 'date', lv: 3, since: 2026, kind: 'method', html: '', tok: ['subtract'],
    easy: 'Temporal 의 날짜와 시각에 며칠, 몇 달, 몇 시간을 더하고 빼요. { days: 3 } 처럼 단위를 적어 넘기면, 원본은 그대로 두고 새 값을 돌려줘요.',
    pro: "단위는 years, months, weeks, days, hours, minutes 처럼 복수형으로 적어요. 여러 단위를 함께 주면 해와 달을 먼저, 주와 날을 나중에 더해요. 'P1M3D'(한 달과 사흘) 같은 ISO 8601 글자나 Duration 도 받아요. 옮겨 간 달에 그 날이 없으면 마지막 날로 맞추고, { overflow: 'reject' } 를 주면 RangeError 예요. PlainTime 은 자정을 지나면 돌아가고, Instant 에는 시간까지만 더할 수 있어요.",
    tips: [
      '크롬 144, 파이어폭스 139 부터 되고, 사파리는 27.3(2026년 12월)부터 돼요.',
      '{ day: 3 } 처럼 단수로 적으면 TypeError 예요. 더하고 뺄 때는 days, 한 부분을 바꾸는 with() 에서는 day 예요.',
      '한 달을 더했다가 빼도 제자리가 아닐 수 있어요. 1월 31일은 2월 28일이 되고, 다시 빼면 1월 28일이에요.',
    ],
    sig: 'date.add(duration, options) · date.subtract(duration, options)', params: [['duration', "{ days: 3 } 같은 객체, 'P3D' 같은 기간 글자, Duration"], ['options', "{ overflow: 'reject' } 를 주면 없는 날일 때 RangeError. 안 줘도 돼요"]], ret: '새 값. 원본은 그대로예요',
    code: `if (typeof Temporal === 'undefined') {
  console.log('이 브라우저는 아직 Temporal 을 지원하지 않아요.');
} else {
  const leave = Temporal.PlainDate.from('2026-12-30');
  const back = leave.add({ days: 3 });
  console.log('떠나는 날', String(leave));
  console.log('오는 날', String(back));
  console.log('짐 싸는 날', String(leave.subtract({ weeks: 1 })));

  const rain = Temporal.PlainTime.from('22:30');
  console.log('비가 그치는 시각', String(rain.add({ hours: 3 })));

  const jan = Temporal.PlainDate.from('2026-01-31');
  const feb = jan.add({ months: 1 });
  console.log('한 달 뒤', String(feb));
  console.log('다시 한 달 전', String(feb.subtract({ months: 1 })));
}`,
    see: ['temporal', 'temporal-plain-date', 'temporal-until', 'temporal-with', 'temporal-duration', 'date-add'],
    kw: '날짜 계산 며칠 뒤 며칠 전 한 달 뒤 일주일 뒤 말일 시간 더하기 덧셈 뺄셈 템포럴 overflow',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Temporal/PlainDate/add',
  },
  {
    id: 'temporal-until', name: '.until() · .since()', ko: '두 날짜 사이 세기', cat: 'date', lv: 3, since: 2026, kind: 'method', html: '',
    easy: '두 날짜나 시각이 얼마나 떨어져 있는지 세요. a.until(b) 는 a 에서 b 까지예요. b 가 앞으로 올 날이면 양수, 이미 지난 날이면 음수가 나와요.',
    pro: "답은 Duration 이라 .days 처럼 칸을 골라 읽어요. PlainDate 는 날 수로만 세고, { largestUnit: 'month' } 를 주면 2달 14일처럼 큰 단위부터 나눠요. 이때 .days 는 모두 센 날이 아니라 달을 빼고 남은 날이에요. 안 주면 PlainDateTime 은 날부터, ZonedDateTime 은 시간부터, Instant 는 초로 세요. a.since(b) 는 방향만 반대라서 지나온 날을 셀 때 읽기 좋아요. smallestUnit 을 주면 그보다 작은 단위는 버려요.",
    tips: [
      '크롬 144, 파이어폭스 139 부터 되고, 사파리는 27.3(2026년 12월)부터 돼요.',
      '디데이는 둘 다 PlainDate 로 만들어 세요. 시각이 섞인 Date 끼리 빼면 몇 시인지에 따라 하루가 어긋나요.',
      '12월 30일에서 1월 2일까지는 3 이에요. 묵는 밤의 수라서, 여행이 며칠짜리인지는 1 을 더해요.',
    ],
    sig: 'a.until(b, options) · a.since(b, options)', params: [['b', "견줄 날짜나 시각. '2027-01-01' 같은 글자도 돼요"], ['options', "{ largestUnit: 'month' } 처럼 어느 단위부터 나눌지. 안 줘도 돼요"]], ret: '사이의 길이를 담은 Duration',
    code: `if (typeof Temporal === 'undefined') {
  console.log('이 브라우저는 아직 Temporal 을 지원하지 않아요.');
} else {
  const today = Temporal.PlainDate.from('2026-12-16');
  const trip = Temporal.PlainDate.from('2027-03-02');
  console.log(\`부산 여행 D-\${today.until(trip).days}\`);

  const left = today.until(trip, { largestUnit: 'month' });
  console.log(\`\${left.months}달 \${left.days}일 남았어요\`);

  const last = Temporal.PlainDate.from('2026-10-03');
  console.log(\`제주에 다녀온 지 \${today.since(last).days}일\`);
  console.log('지난 날까지 세면', today.until(last).days);

  const open = Temporal.PlainTime.from('09:30');
  const visit = open.until('18:00');
  console.log(\`문 여는 동안 \${visit.hours}시간 \${visit.minutes}분\`);
}`,
    see: ['temporal-duration', 'temporal-add', 'temporal-compare', 'temporal-plain-date', 'date-diff', 'make-dday'],
    kw: '디데이 날짜 차이 며칠 남았는지 며칠 지났는지 경과일 사귄 날 나이 계산 몇 달 몇 일 largestUnit 사이 일수',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Temporal/PlainDate/until',
  },
  {
    id: 'temporal-with', name: '.with()', ko: '한 부분만 바꾸기', cat: 'date', lv: 3, since: 2026, kind: 'method', html: '', tok: [],
    easy: '날짜나 시각에서 고른 부분만 바꾼 새 값을 만들어요. date.with({ day: 1 }) 은 같은 달의 1일이에요. 나머지 부분과 원본은 그대로예요.',
    pro: "칸 이름은 year, month, day, hour, minute 처럼 단수형이에요. 바꾼 날이 그달에 없으면 마지막 날로 맞춰져서, { day: 31 } 은 어느 달에서나 말일이에요. { overflow: 'reject' } 를 주면 맞추지 않고 RangeError 를 내요. 아는 칸이 하나도 없거나 다른 날짜를 통째로 넘기면 TypeError 예요. Date 의 setDate() 는 원본을 고치고 없는 날이면 다음 달로 넘어가지만, 이것은 새 값을 주고 그달을 벗어나지 않아요.",
    tips: [
      '크롬 144, 파이어폭스 139 부터 되고, 사파리는 27.3(2026년 12월)부터 돼요.',
      '다음 날을 구할 때는 add({ days: 1 }) 을 써요. with({ day: day + 1 }) 은 말일에서 더 가지 않고 멈춰요.',
      '그 종류에 없는 칸은 조용히 버려져요. PlainDate 에 { day: 3, hour: 7 } 을 넘기면 날만 바뀌어요.',
    ],
    sig: 'date.with(fields, options)', params: [['fields', '바꿀 칸만 담은 객체. { day: 1 }, { hour: 7, minute: 0 }'], ['options', "{ overflow: 'reject' } 를 주면 없는 날일 때 RangeError. 안 줘도 돼요"]], ret: '새 값. 원본은 그대로예요',
    code: `if (typeof Temporal === 'undefined') {
  console.log('이 브라우저는 아직 Temporal 을 지원하지 않아요.');
} else {
  const trip = Temporal.PlainDate.from('2026-02-14');
  console.log('그달 첫날', String(trip.with({ day: 1 })));
  console.log('그달 끝날', String(trip.with({ day: 31 })));
  console.log('이듬해', String(trip.with({ year: 2027 })));
  console.log('원본', String(trip));

  const flight = Temporal.PlainDateTime.from('2026-02-14T09:41');
  console.log(String(flight.with({ hour: 7, minute: 0 })));

  const old = new Date(2026, 1, 14);
  old.setDate(31);
  console.log('Date 로 하면', old.toLocaleDateString('ko-KR'));
}`,
    see: ['temporal-plain-date', 'temporal-add', 'temporal-plain-date-time', 'temporal', 'date-set', 'array-with'],
    kw: '말일 구하기 그달 마지막 날 첫날 1일로 월초 월말 년도만 바꾸기 시간만 바꾸기 setDate setMonth 불변',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Temporal/PlainDate/with',
  },
  {
    id: 'temporal-compare', name: '.equals() · Temporal.PlainDate.compare()', ko: '견주고 줄 세우기', cat: 'date', lv: 3, since: 2026, kind: 'method', html: '', tok: ['equals'],
    easy: '두 날짜가 같은지는 equals() 로, 어느 쪽이 앞인지는 compare() 로 봐요. compare 는 앞이면 -1, 같으면 0, 뒤면 1 이라 sort 에 그대로 넣어요.',
    pro: "Temporal 값은 객체라서 같은 날이어도 === 는 false 예요. <, > 로 견주거나 빼면 TypeError 가 나요. 둘 다 '2026-12-20' 같은 글자도 받아요. compare 는 PlainTime, ZonedDateTime 처럼 종류마다 따로 있고, 해가 없는 PlainMonthDay 에는 없어요. ZonedDateTime 의 compare 는 시간대가 달라도 같은 순간이면 0 이지만, equals 는 시간대까지 같아야 true 예요. Duration 에는 compare 만 있어요.",
    tips: [
      '크롬 144, 파이어폭스 139 부터 되고, 사파리는 27.3(2026년 12월)부터 돼요.',
      '배열의 includes() 와 indexOf() 는 같은 날을 못 찾아요. some((day) => day.equals(trip)) 로 찾아요.',
      '여행 기간에 드는 날인지는 compare(start, day) <= 0 이고 compare(day, end) <= 0 인지 봐요.',
    ],
    sig: 'a.equals(b) · Temporal.PlainDate.compare(a, b)', params: [['a, b', "견줄 날짜. '2026-12-20' 같은 글자도 돼요"]], ret: 'equals 는 참 · 거짓, compare 는 -1, 0, 1',
    code: `if (typeof Temporal === 'undefined') {
  console.log('이 브라우저는 아직 Temporal 을 지원하지 않아요.');
} else {
  const { PlainDate } = Temporal;
  const trips = [
    { city: '제주', day: PlainDate.from('2026-12-25') },
    { city: '전주', day: PlainDate.from('2026-03-01') },
    { city: '강릉', day: PlainDate.from('2026-08-15') },
  ];
  trips.sort((a, b) => PlainDate.compare(a.day, b.day));
  console.log(trips.map((trip) => trip.city));

  const jeju = trips[2].day;
  const xmas = PlainDate.from('2026-12-25');
  console.log(jeju === xmas, jeju.equals(xmas));
  console.log(PlainDate.compare(jeju, '2026-12-31'));
  try {
    console.log(jeju < xmas);
  } catch (error) {
    console.log(error.name);
  }
}`,
    see: ['temporal', 'temporal-plain-date', 'temporal-until', 'temporal-zoned-date-time', 'array-sort', 'array-some'],
    kw: '날짜 비교 같은 날인지 날짜 정렬 날짜순 빠른 순 이전 이후 기간 안에 드는지 크다 작다 valueOf 오류',
    mdn: 'Web/JavaScript/Reference/Global_Objects/Temporal/PlainDate/compare',
  },
] satisfies JsEntry[]

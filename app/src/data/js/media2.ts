// 브라우저 기능: 소리와 영상 다루기, 저장소와 서비스 워커, 파일, 암호와 보안, 성능 재기
// 지원은 2026-12-23 의 MDN 호환 자료(BCD)로 적었어요. 소리는 단추를 눌러야 나고, 그림은 OfflineAudioContext 로 셈만 해서 그려요
import type { JsEntry } from '../../types'

export default [
  {
    id: 'audio-oscillator', name: 'ctx.createOscillator()', ko: '소리 만들기', cat: 'web', lv: 2, kind: 'method', tok: ['createOscillator', 'OscillatorNode'],
    easy: '정해진 높이의 소리를 코드로 만들어요. 소리 파일 없이 삑 소리나 게임 효과음을 낼 때 써요.',
    pro: 'frequency 는 1초에 떨리는 횟수(Hz)이고 기본은 440(라)이에요. type 은 물결의 꼴이에요. 기본인 sine 이 가장 부드럽고 square 와 sawtooth 는 거칠어요. start() 와 stop() 에는 지금부터 몇 초가 아니라 ctx.currentTime 을 기준으로 한 시각을 넣어요. destination 까지 connect 로 이어야 들려요. 한 번 멈춘 것은 다시 켤 수 없어요.',
    tips: ['start() 를 두 번 부르면 InvalidStateError 가 나요. 소리를 낼 때마다 새로 만들어요.', '같은 크기를 줘도 square 와 sawtooth 는 sine 보다 훨씬 크게 들려요. 더 줄여서 써요.', '소리가 뚝 끊기면 딱 하는 잡음이 섞여요. 멈추기 바로 앞에서 크기를 0 으로 줄여요.'],
    sig: 'ctx.createOscillator()', ret: '한 높이로 계속 울리는 OscillatorNode',
    html: `<button value="sine">
  <canvas width="120" height="50"></canvas> sine
</button>
<button value="square">
  <canvas width="120" height="50"></canvas> square
</button>
<button value="sawtooth">
  <canvas width="120" height="50"></canvas> sawtooth
</button>
<button value="triangle">
  <canvas width="120" height="50"></canvas> triangle
</button>`,
    css: `button {
  width: 144px;
  padding: 8px;
  margin: 0 4px 8px 0;
}

canvas { display: block; }`,
    code: `let speaker;

function ring(ctx, type, loud) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.value = 440;
  gain.gain.value = loud;
  osc.connect(gain).connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + 0.5);
}

for (const button of document.querySelectorAll('button')) {
  // 소리는 내지 않고 셈만 해서, 물결의 생김새를 그려요
  const paper = new OfflineAudioContext(1, 300, 44100);
  ring(paper, button.value, 1);
  paper.startRendering().then((sound) => {
    const pen = button.querySelector('canvas').getContext('2d');
    const wave = sound.getChannelData(0);
    wave.forEach((v, i) => pen.lineTo(i * 0.4, 25 - v * 18));
    pen.stroke();
  });
  button.addEventListener('click', () => {
    speaker ??= new AudioContext();
    ring(speaker, button.value, 0.08);
  });
}`,
    see: ['web-audio', 'audio-gain', 'audio-ramp', 'audio-filter', 'audio-analyser', 'make-piano'],
    kw: '오실레이터 비프음 삑 소리 효과음 만들기 주파수 헤르츠 사인파 사각파 톱니파 신시사이저',
    mdn: 'Web/API/BaseAudioContext/createOscillator',
  },
  {
    id: 'audio-gain', name: 'ctx.createGain()', ko: '소리 크기 조절', cat: 'web', lv: 2, kind: 'method', tok: ['createGain', 'GainNode'],
    easy: '지나가는 소리를 키우거나 줄여요. 소리와 스피커 사이에 끼워서 음량 손잡이처럼 써요.',
    pro: '들어온 소리의 모든 값에 gain.gain.value 를 곱해서 내보내요. 1 은 그대로, 0 은 안 들림, 2 는 물결의 높이가 두 배예요. 여러 소리를 한 노드에 connect 하면 더해지니, 맨 끝에 하나를 두면 전체 음량이 돼요. 스피커로 나갈 때 -1~1 을 넘은 부분은 잘려서 지직거려요. 소리가 나는 도중에도 바꿀 수 있어요.',
    tips: ['gain 은 노드이고 숫자는 그 안의 gain.gain.value 에 있어요. gain.value 에 넣으면 오류 없이 아무 일도 안 일어나요.', '손잡이 값을 그대로 넣으면 낮은 쪽에서만 크게 변하게 들려요. 제곱해서 넣으면 더 고르게 들려요.', '여러 소리를 함께 내면 더해져서 1 을 넘기 쉬워요. 소리 수만큼 나눠서 줄여 둬요.'],
    sig: 'ctx.createGain()', ret: '소리에 숫자를 곱하는 GainNode',
    html: `<canvas id="wave" width="300" height="90"></canvas>
<p>
  <label>
    크기
    <input type="range" id="loud" min="0" max="1" step="0.05" value="0.4">
  </label>
  <button id="play">들어 보기</button>
</p>`,
    css: `#wave {
  background: linear-gradient(#e6edff, #e6edff) center / 100% 80px no-repeat;
}`,
    code: `const slider = document.querySelector('#loud');
const pen = document.querySelector('#wave').getContext('2d');
let speaker;
function ring(ctx, loud) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  gain.gain.value = loud;
  osc.connect(gain).connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + 0.6);
}

// 파란 띠의 높이가 크기 1 이에요
async function draw() {
  const paper = new OfflineAudioContext(1, 300, 44100);
  ring(paper, slider.valueAsNumber);
  const sound = await paper.startRendering();
  pen.clearRect(0, 0, 300, 90);
  pen.beginPath();
  sound.getChannelData(0).forEach((v, x) => pen.lineTo(x, 45 - v * 40));
  pen.stroke();
}
slider.addEventListener('input', draw);
draw();
document.querySelector('#play').addEventListener('click', () => {
  speaker ??= new AudioContext();
  ring(speaker, slider.valueAsNumber * 0.2);
});`,
    see: ['audio-oscillator', 'audio-ramp', 'audio-panner', 'web-audio', 'media-playback'],
    kw: '게인 볼륨 음량 소리 줄이기 소리 키우기 증폭 마스터 볼륨 음소거 volume',
    mdn: 'Web/API/BaseAudioContext/createGain',
  },
  {
    id: 'audio-ramp', name: 'param.linearRampToValueAtTime()', ko: '스르르 작아지기', cat: 'web', lv: 3, kind: 'method', tok: ['linearRampToValueAtTime', 'setValueAtTime', 'exponentialRampToValueAtTime', 'cancelScheduledValues'],
    easy: '소리의 크기나 높이를 정한 시각까지 조금씩 바꿔요. 음악이 뚝 끊기지 않고 스르르 사라지게 할 때 써요.',
    pro: '바로 앞에 예약한 값에서 넣은 값까지 곧은 선으로 이어요. 그래서 setValueAtTime(지금 값, ctx.currentTime) 으로 출발점을 먼저 적어요. 시각은 ctx.currentTime 기준의 초예요. gain, frequency, pan, delayTime 처럼 AudioParam 인 값이면 모두 쓸 수 있어요. 타이머가 아니라 소리를 만드는 쪽이 계산해서, 화면이 버벅여도 고르게 바뀌어요.',
    tips: ['출발점을 적지 않으면 스르르 시작하지 않고 처음에 값이 갑자기 뛰기도 해요. 파이어폭스에는 가끔 곧바로 끝 값으로 뛰는 버그가 있어요(2026년 12월).', '가는 도중에 다른 값으로 돌리려면 cancelScheduledValues(ctx.currentTime) 으로 남은 예약부터 지워요.', '0.01초만 줄여도 끊을 때 나는 딱 소리가 없어져요.'],
    sig: 'param.linearRampToValueAtTime(value, endTime)', params: [['value', '끝에 닿을 값'], ['endTime', '그 값에 닿을 시각(초). ctx.currentTime + 1 처럼 적어요']], ret: '같은 AudioParam. 이어서 또 예약할 수 있어요',
    html: `<button value="cut">
  <canvas width="130" height="60"></canvas> 뚝 끊기
</button>
<button value="fade">
  <canvas width="130" height="60"></canvas> 스르르 줄이기
</button>`,
    css: `button {
  width: 150px;
  padding: 8px;
}

canvas { display: block; }`,
    code: `let speaker;

function ring(ctx, how, loud) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const now = ctx.currentTime;
  gain.gain.setValueAtTime(loud, now);
  if (how === 'fade') gain.gain.linearRampToValueAtTime(0, now + 1);
  osc.connect(gain).connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 1);
}

for (const button of document.querySelectorAll('button')) {
  // 1.3초 동안의 소리를 셈만 해서 그려요
  const paper = new OfflineAudioContext(1, 10400, 8000);
  ring(paper, button.value, 1);
  paper.startRendering().then((sound) => {
    const pen = button.querySelector('canvas').getContext('2d');
    const wave = sound.getChannelData(0);
    wave.forEach((v, i) => pen.lineTo(i / 80, 30 - v * 26));
    pen.stroke();
  });
  button.addEventListener('click', () => {
    speaker ??= new AudioContext();
    ring(speaker, button.value, 0.1);
  });
}`,
    see: ['audio-gain', 'audio-oscillator', 'audio-panner', 'web-audio', 'css:transition'],
    kw: '페이드아웃 페이드인 fade out 소리 서서히 줄이기 볼륨 천천히 램프 엔벨로프 딱 소리 틱 잡음 AudioParam',
    mdn: 'Web/API/AudioParam/linearRampToValueAtTime',
  },
  {
    id: 'audio-analyser', name: 'ctx.createAnalyser()', ko: '소리를 막대로 보기', cat: 'web', lv: 3, kind: 'method', tok: ['createAnalyser', 'AnalyserNode', 'getByteFrequencyData', 'getByteTimeDomainData', 'fftSize'],
    easy: '지금 나는 소리에 낮은음과 높은음이 얼마나 들었는지 숫자로 알려 줘요. 음악에 맞춰 움직이는 막대를 그릴 때 써요.',
    pro: '소리는 바꾸지 않고 지나가게만 해요. getByteFrequencyData(배열) 은 낮은음부터 높은음까지의 세기를 0~255 로 채워요. 칸 수는 fftSize 의 절반이고, 한 칸의 너비는 ctx.sampleRate / fftSize Hz 예요. fftSize 는 32~32768 사이의 2의 거듭제곱이고 기본은 2048 이에요. 물결 꼴이 필요하면 getByteTimeDomainData 를 써요. 그때는 조용한 값이 128 이에요.',
    tips: ['배열은 한 번만 만들어 두고 화면을 그릴 때마다 다시 채워요.', '다른 출처의 audio 를 이으면 값이 모두 0 이에요. crossorigin 을 적고 서버도 허락해야 읽혀요.', '막대가 굼뜨면 smoothingTimeConstant 를 줄여요. 기본 0.8 은 앞의 값을 많이 섞어요.'],
    sig: 'ctx.createAnalyser()', ret: '소리의 세기를 숫자로 읽는 AnalyserNode',
    html: `<canvas id="bars" width="320" height="100"></canvas>
<p><button id="play">화음 울리기</button></p>`,
    code: `const pen = document.querySelector('#bars').getContext('2d');
function chord(ctx, loud) {
  const analyser = ctx.createAnalyser();
  analyser.fftSize = 128;
  for (const hertz of [1000, 5000, 12000]) {
    const osc = new OscillatorNode(ctx, { frequency: hertz });
    osc.connect(new GainNode(ctx, { gain: loud })).connect(analyser);
    osc.start();
    osc.stop(ctx.currentTime + 1);
  }
  analyser.connect(ctx.destination);
  const bars = new Uint8Array(analyser.frequencyBinCount);
  return () => {
    analyser.getByteFrequencyData(bars);
    pen.clearRect(0, 0, 320, 100);
    bars.forEach((v, i) => pen.fillRect(i * 5, 100, 4, -v * 0.38));
  };
}
// 소리를 내지 않고 0.5초만 셈해서 먼저 그려요
const paper = new OfflineAudioContext(1, 22050, 44100);
const drawOnce = chord(paper, 0.1);
paper.startRendering().then(drawOnce);

document.querySelector('#play').addEventListener('click', () => {
  const draw = chord(new AudioContext(), 0.03);
  const timer = setInterval(draw, 30);
  setTimeout(() => clearInterval(timer), 2000);
}, { once: true });`,
    see: ['web-audio', 'audio-filter', 'audio-buffer', 'canvas-loop', 'request-animation-frame', 'get-user-media'],
    kw: '이퀄라이저 비주얼라이저 음악 시각화 스펙트럼 주파수 분석 FFT 막대 그래프 소리 파형 마이크 음량',
    mdn: 'Web/API/BaseAudioContext/createAnalyser',
  },
  {
    id: 'audio-filter', name: 'ctx.createBiquadFilter()', ko: '낮은음 높은음 거르기', cat: 'web', lv: 3, kind: 'method', tok: ['createBiquadFilter', 'BiquadFilterNode', 'getFrequencyResponse'],
    easy: '소리에서 낮은음이나 높은음만 남기고 나머지를 줄여요. 문밖의 음악처럼 먹먹하게 하거나, 웅웅거리는 소리를 뺄 때 써요.',
    pro: "type 이 'lowpass' 면 frequency 보다 낮은음만, 'highpass' 면 높은음만 지나가요. 'bandpass' 는 그 둘레만 남기고 'notch' 는 그 둘레만 빼요. 'lowshelf', 'highshelf', 'peaking' 은 거르지 않고 gain(데시벨)만큼 키우거나 줄여서 이퀄라이저를 만들 때 써요. 칼로 자르듯 없어지지는 않고, 멀어질수록 조금씩 작아져요. Q 가 크면 그 높이에서 더 가파르고 뾰족해요.",
    tips: ['더 가파르게 거르려면 같은 필터를 둘 이어요.', 'gain 은 lowshelf, highshelf, peaking 에서만 쓰여요. lowpass 에서는 바꿔도 그대로예요.', 'getFrequencyResponse() 로 소리를 내지 않고도 어느 높이가 얼마나 남는지 알 수 있어요.'],
    sig: 'ctx.createBiquadFilter()', ret: '높낮이를 골라 거르는 BiquadFilterNode',
    html: `<canvas id="curve" width="300" height="90"></canvas>
<p>왼쪽은 낮은음, 오른쪽은 높은음이에요.</p>
<label>
  남길 소리
  <select id="kind">
    <option value="lowpass">낮은음</option>
    <option value="highpass">높은음</option>
    <option value="bandpass">가운데</option>
  </select>
</label>
<button id="play">바람 소리 듣기</button>`,
    code: `const kind = document.querySelector('#kind');
const pen = document.querySelector('#curve').getContext('2d');
let speaker;
function makeFilter(ctx) {
  const filter = ctx.createBiquadFilter();
  filter.type = kind.value;
  filter.frequency.value = 600;
  return filter;
}
function draw() {
  const paper = new OfflineAudioContext(1, 1, 44100);
  const hertz = new Float32Array(300).map((_, x) => 20 * 10 ** (x / 100));
  const left = new Float32Array(300);
  makeFilter(paper).getFrequencyResponse(hertz, left, new Float32Array(300));
  pen.clearRect(0, 0, 300, 90);
  left.forEach((v, x) => pen.fillRect(x, 90, 1, -v * 60));
}
kind.addEventListener('change', draw);
draw();
document.querySelector('#play').addEventListener('click', () => {
  speaker ??= new AudioContext();
  const buffer = speaker.createBuffer(1, 44100, 44100);
  const noise = buffer.getChannelData(0);
  noise.forEach((_, i) => (noise[i] = Math.random() * 0.2 - 0.1));
  const wind = new AudioBufferSourceNode(speaker, { buffer });
  wind.connect(makeFilter(speaker)).connect(speaker.destination);
  wind.start();
});`,
    see: ['web-audio', 'audio-gain', 'audio-analyser', 'audio-delay', 'audio-buffer'],
    kw: '필터 로우패스 하이패스 저역 통과 고역 통과 이퀄라이저 EQ 베이스 잡음 제거 바람 소리 lowpass highpass',
    mdn: 'Web/API/BaseAudioContext/createBiquadFilter',
  },
  {
    id: 'audio-delay', name: 'ctx.createDelay()', ko: '메아리 만들기', cat: 'web', lv: 3, kind: 'method', tok: ['createDelay', 'DelayNode', 'delayTime'],
    easy: '들어온 소리를 조금 늦게 내보내요. 늦춘 소리를 줄여서 다시 넣으면 산에서 외친 것처럼 메아리가 져요.',
    pro: 'delayTime 만큼 소리를 붙잡았다가 내보내요. 기본은 0초라 값을 넣어야 늦어져요. 원래 소리는 스피커로 바로도 잇고 이 노드로도 이어요. 나온 소리를 크기를 줄여 되돌려 이으면 되풀이돼요. 이렇게 둥글게 이을 때는 그 안에 DelayNode 가 꼭 하나 있어야 해요. 늦출 수 있는 가장 긴 시간은 만들 때 정하고, 안 적으면 1초예요.',
    tips: ['1초보다 늦추려면 createDelay(5) 처럼 가장 긴 시간을 먼저 줘요. 안 그러면 1초에서 멈춰요.', '되돌리는 크기가 1 이상이면 메아리가 줄지 않고 자꾸 커져요. 0.6 안쪽으로 둬요.', '큰 방에서 울리는 느낌은 메아리와 달라요. 그때는 createConvolver() 를 써요.'],
    sig: 'ctx.createDelay(maxDelayTime)', params: [['maxDelayTime', '늦출 수 있는 가장 긴 시간(초). 안 주면 1 이에요']], ret: '소리를 늦게 내보내는 DelayNode',
    html: `<canvas id="wave" width="300" height="80"></canvas>
<p><button id="play">산에서 외치기</button></p>`,
    code: `const pen = document.querySelector('#wave').getContext('2d');
let speaker;

function shout(ctx, loud) {
  const osc = new OscillatorNode(ctx, { frequency: 520 });
  const voice = new GainNode(ctx, { gain: loud });
  const delay = ctx.createDelay();
  const back = new GainNode(ctx, { gain: 0.5 });
  delay.delayTime.value = 0.3;
  osc.connect(voice).connect(ctx.destination);
  // 늦춘 소리를 반으로 줄여서 다시 넣어요
  voice.connect(delay).connect(back).connect(delay);
  back.connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + 0.12);
}
// 1.5초 동안의 소리를 셈만 해서 그려요
const paper = new OfflineAudioContext(1, 12000, 8000);
shout(paper, 1);
paper.startRendering().then((sound) => {
  const wave = sound.getChannelData(0);
  wave.forEach((v, i) => pen.lineTo(i / 40, 40 - v * 36));
  pen.stroke();
});
document.querySelector('#play').addEventListener('click', () => {
  speaker ??= new AudioContext();
  shout(speaker, 0.12);
});`,
    see: ['web-audio', 'audio-gain', 'audio-filter', 'audio-panner', 'audio-oscillator'],
    kw: '딜레이 에코 echo 울림 리버브 잔향 소리 늦추기 피드백 반복 소리',
    mdn: 'Web/API/BaseAudioContext/createDelay',
  },
  {
    id: 'audio-panner', name: 'ctx.createStereoPanner()', ko: '왼쪽 오른쪽으로 옮기기', cat: 'web', lv: 3, kind: 'method', tok: ['createStereoPanner', 'StereoPannerNode', 'pan'],
    easy: '소리를 왼쪽 귀나 오른쪽 귀 쪽으로 옮겨요. 버스가 옆을 지나가는 것처럼 들리게 할 때 써요.',
    pro: 'pan 의 -1 은 왼쪽 끝, 0 은 가운데, 1 은 오른쪽 끝이에요. 한쪽을 줄이는 만큼 다른 쪽을 키워서, 옮겨 가도 전체 크기가 비슷하게 들려요. pan 도 AudioParam 이라 linearRampToValueAtTime 으로 천천히 옮길 수 있어요. 왼쪽과 오른쪽만 있고 앞뒤나 멀고 가까움은 없어요. 그런 것은 createPanner() 로 해요.',
    tips: ['스피커가 하나인 기기에서는 옮겨도 똑같이 들려요. 이어폰으로 들어 봐요.', '한쪽 귀로만 듣는 사람도 있어요. 꼭 알아야 할 것을 방향으로만 알리지 않아요.'],
    sig: 'ctx.createStereoPanner()', ret: '왼쪽과 오른쪽으로 나누는 StereoPannerNode',
    html: `<p>왼쪽 귀</p>
<canvas width="300" height="50"></canvas>
<p>오른쪽 귀</p>
<canvas width="300" height="50"></canvas>
<p><button id="play">버스 지나가기</button></p>`,
    css: `p { margin: 4px 0; }

canvas { background: #eef2fb; }`,
    code: `const lanes = document.querySelectorAll('canvas');
let speaker;
function bus(ctx, loud) {
  const osc = new OscillatorNode(ctx, { type: 'triangle', frequency: 110 });
  const gain = new GainNode(ctx, { gain: loud });
  const panner = ctx.createStereoPanner();
  const now = ctx.currentTime;
  panner.pan.setValueAtTime(-1, now);
  panner.pan.linearRampToValueAtTime(1, now + 2);
  osc.connect(gain).connect(panner).connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 2);
}
// 두 귀로 갈 소리 2초를 셈만 해서 그려요
const paper = new OfflineAudioContext(2, 16000, 8000);
bus(paper, 1);
paper.startRendering().then((sound) => {
  lanes.forEach((canvas, ear) => {
    const pen = canvas.getContext('2d');
    const wave = sound.getChannelData(ear);
    wave.forEach((v, i) => pen.lineTo(i * 300 / 16000, 25 - v * 22));
    pen.stroke();
  });
});
document.querySelector('#play').addEventListener('click', () => {
  speaker ??= new AudioContext();
  bus(speaker, 0.15);
});`,
    see: ['audio-gain', 'audio-ramp', 'web-audio', 'audio-delay', 'audio-buffer'],
    kw: '스테레오 패닝 좌우 이어폰 한쪽 소리 방향 입체 음향 공간 음향 panning 왼쪽만 들리게',
    since: 2021,
    mdn: 'Web/API/BaseAudioContext/createStereoPanner',
  },
  {
    id: 'audio-buffer', name: 'ctx.decodeAudioData()', ko: '소리 파일 풀어 두기', cat: 'web', lv: 3, kind: 'method', async: true, tok: ['decodeAudioData', 'createBufferSource', 'AudioBuffer', 'AudioBufferSourceNode', 'getChannelData'],
    easy: '받아 온 소리 파일을 풀어서 메모리에 올려 둬요. 누르자마자 나야 하는 효과음이나, 파형을 그릴 때 써요.',
    pro: 'mp3 나 wav 의 바이트(ArrayBuffer)를 숫자의 줄로 푼 AudioBuffer 를 줘요. 소리를 낼 때는 createBufferSource() 로 만든 노드의 buffer 에 넣고 start() 를 불러요. 노드는 한 번만 쓰지만 AudioBuffer 는 몇 번이고 다시 써요. 여러 번 겹쳐 틀어도 돼요. 풀 때 ctx.sampleRate 에 맞춰 바뀌어요. 못 푸는 형식이면 EncodingError 로 거부돼요.',
    tips: ['넣은 ArrayBuffer 는 대개 비워져서 다시 못 써요. 또 써야 하면 bytes.slice(0) 을 넣어요.', '풀면 아주 커져요. 44100Hz 스테레오 1분이 21MB 쯤이니, 긴 음악은 audio 요소로 틀어요.', '파일 전체를 받아야 풀 수 있어요. 앞부분만 넣으면 형식에 따라 실패하거나 거기까지만 풀려요.'],
    sig: 'ctx.decodeAudioData(arrayBuffer)', params: [['arrayBuffer', '소리 파일 전체의 바이트']], ret: '풀어 둔 소리(AudioBuffer)를 주는 프로미스',
    html: `<canvas id="wave" width="300" height="80"></canvas>
<p>
  <button value="1">그대로</button>
  <button value="2">두 배 빠르게</button>
</p>`,
    code: `const pen = document.querySelector('#wave').getContext('2d');
let speaker;

async function main() {
  const response = await fetch('beep.wav');
  const bytes = await response.arrayBuffer();
  // 풀기만 할 때는 소리를 내지 않는 OfflineAudioContext 로도 돼요
  const paper = new OfflineAudioContext(1, 1, 44100);
  const sound = await paper.decodeAudioData(bytes);
  console.log(sound.duration.toFixed(2) + '초', sound.sampleRate + 'Hz');

  const wave = sound.getChannelData(0);
  wave.forEach((v, i) => pen.lineTo((i / wave.length) * 300, 40 - v * 60));
  pen.stroke();

  for (const button of document.querySelectorAll('button')) {
    button.addEventListener('click', () => {
      speaker ??= new AudioContext();
      const source = speaker.createBufferSource();
      source.buffer = sound;
      source.playbackRate.value = Number(button.value);
      const gain = new GainNode(speaker, { gain: 0.3 });
      source.connect(gain).connect(speaker.destination);
      source.start();
    });
  }
}
main();`,
    see: ['web-audio', 'audio-play', 'array-buffer', 'fetch', 'audio-analyser', 'audio-gain'],
    kw: '오디오 버퍼 효과음 바로 재생 지연 없이 소리 파형 그리기 wav mp3 디코딩 겹쳐서 재생 createBufferSource',
    mdn: 'Web/API/BaseAudioContext/decodeAudioData',
  },
  {
    id: 'media-stream-track', name: 'track.stop() · enabled', ko: '카메라 끄기와 가리기', cat: 'web', lv: 3, kind: 'method', tok: ['MediaStreamTrack', 'stop', 'enabled'],
    easy: '카메라나 마이크에서 오는 한 줄기를 멈춰요. stop() 은 아주 끄고, enabled 를 false 로 두면 잠깐 가려요.',
    pro: "MediaStream 에는 영상 줄기와 소리 줄기(track)가 따로 들어 있어요. enabled 가 false 면 줄기는 살아 있고 검은 화면이나 조용한 소리가 나가요. 통화의 음소거 단추가 이거예요. stop() 을 부르면 readyState 가 'ended' 가 되고 다시 켤 수 없어요. 같은 카메라를 쓰는 줄기를 모두 멈춰야 카메라가 꺼져요. 직접 stop() 을 부른 때에는 ended 이벤트가 오지 않아요.",
    tips: ['video.pause() 나 srcObject = null 로는 카메라가 꺼지지 않아요. getTracks() 의 줄기마다 stop() 을 불러요.', 'enabled 를 false 로 해도 카메라 불이 켜져 있을 수 있어요. 정말 끄려면 stop() 을 불러요.', '사용자가 허락을 거두거나 카메라를 뽑으면 ended 가 와요. 그때 다시 켜는 단추를 보여 줘요.'],
    sig: 'track.stop()', ret: '없음. 멈춘 줄기는 다시 켤 수 없어요',
    html: `<canvas width="130" height="80"></canvas>
<video width="130" height="80" autoplay muted playsinline></video>
<p>
  <button id="hide">가리기</button>
  <button id="stop">아주 끄기</button>
</p>
<p id="out"></p>`,
    css: `canvas,
video { background: #1b1d22; }`,
    code: `const canvas = document.querySelector('canvas');
const video = document.querySelector('video');
const out = document.querySelector('#out');
const pen = canvas.getContext('2d');
let x = 0;
// 카메라 대신, 해가 움직이는 캔버스를 찍어요
setInterval(() => {
  pen.fillStyle = '#8fc4f0';
  pen.fillRect(0, 0, 130, 80);
  pen.fillStyle = '#ffd65a';
  x = (x + 2) % 130;
  pen.fillRect(x, 24, 30, 30);
}, 40);
video.srcObject = canvas.captureStream(25);
const [track] = video.srcObject.getVideoTracks();
const show = () => {
  out.textContent = \`\${track.readyState}, enabled: \${track.enabled}\`;
};
show();
document.querySelector('#hide').addEventListener('click', () => {
  track.enabled = !track.enabled;
  show();
});
document.querySelector('#stop').addEventListener('click', () => {
  track.stop();
  show();
});`,
    see: ['get-user-media', 'get-display-media', 'media-recorder', 'webrtc', 'permissions-api'],
    kw: '카메라 끄기 카메라 불 안 꺼짐 마이크 끄기 음소거 getTracks 스트림 멈추기 화상 통화 트랙 웹캠 종료',
    mdn: 'Web/API/MediaStreamTrack/stop',
  },
  {
    id: 'media-source', name: 'MediaSource', ko: '영상 조각 이어 붙이기', cat: 'web', lv: 3, kind: 'class', async: true, tok: ['MediaSource', 'addSourceBuffer', 'appendBuffer', 'endOfStream', 'isTypeSupported', 'ManagedMediaSource'],
    easy: '영상을 작은 조각으로 받아서 틀면서 이어 붙여요. 인터넷 빠르기에 따라 화질을 바꾸는 영상 사이트가 이렇게 해요.',
    pro: "URL.createObjectURL(source) 를 video 의 src 에 넣으면 sourceopen 이벤트가 와요. 그때 addSourceBuffer(형식) 로 칸을 만들고 appendBuffer(바이트) 로 넣어요. 한 조각을 넣는 동안에는 또 넣을 수 없어서 updateend 를 기다려요. 다 넣으면 endOfStream() 으로 끝을 알려요. 형식에는 'video/webm; codecs=\"vp9\"' 처럼 코덱까지 적어요. 직접 다 짜기보다 HLS 나 DASH 를 다루는 꾸러미를 많이 써요.",
    tips: ['아이폰에는 MediaSource 가 없고, 17.1 부터 ManagedMediaSource 가 있어요. 조각을 넣는 법은 거의 같아요.', '여느 mp4 파일은 잘라 넣어도 안 틀어져요. 조각용(fragmented) mp4 로 만들어야 해요.', '오래 틀면 넣어 둔 조각이 쌓여 QuotaExceededError 가 나요. 지난 부분은 buffer.remove() 로 지워요.'],
    sig: 'new MediaSource()', ret: '조각을 넣어 채우는 빈 영상',
    html: `<video width="240" height="150" controls muted playsinline></video>
<p id="out"></p>`,
    code: `const video = document.querySelector('video');
const out = document.querySelector('#out');
const type = 'video/webm; codecs="vp9"';
const once = (target, name) =>
  new Promise((done) => target.addEventListener(name, done, { once: true }));

async function load() {
  const response = await fetch('jeju.webm');
  const file = await response.arrayBuffer();
  const source = new MediaSource();
  const open = once(source, 'sourceopen');
  video.src = URL.createObjectURL(source);
  // 이 갇힌 창의 사파리는 blob 주소를 막아서, 그때는 바로 넣어요
  video.addEventListener('error', () => (video.srcObject = source));
  await open;
  const buffer = source.addSourceBuffer(type);
  for (let from = 0; from < file.byteLength; from += 9000) {
    buffer.appendBuffer(file.slice(from, from + 9000));
    await once(buffer, 'updateend');
    const { buffered } = buffer;
    const ready = buffered.length ? buffered.end(0) : 0;
    console.log(\`\${from / 9000 + 1}번째 조각, \${ready.toFixed(1)}초까지\`);
  }
  source.endOfStream();
  out.textContent = '다 이어 붙였어요. 틀어 보세요.';
}
if (window.MediaSource?.isTypeSupported(type)) load();
else out.textContent = '이 브라우저는 이 영상을 이어 붙이지 못해요.';`,
    see: ['media-element', 'media-time-ranges', 'object-url', 'array-buffer', 'media-recorder', 'html:video'],
    kw: 'MSE 미디어 소스 스트리밍 HLS DASH hls.js 화질 자동 변경 blob 영상 주소 버퍼 끊김 없는 재생 SourceBuffer',
    mdn: 'Web/API/MediaSource',
  },
  {
    id: 'media-time-ranges', name: 'video.buffered · played', ko: '받은 곳과 본 곳', cat: 'web', lv: 3, kind: 'prop', tok: ['buffered', 'played', 'seekable', 'TimeRanges'],
    easy: '영상에서 어디까지 받아 두었는지, 어디를 보았는지 알려 줘요. 재생 막대에 회색으로 받은 곳을 칠할 때 써요.',
    pro: '둘 다 TimeRanges 라는 구간 목록이에요. 건너뛰면 구간이 여러 개가 되니 length 만큼 돌면서 start(번호) 와 end(번호) 로 초를 읽어요. 배열이 아니라 map 이나 for...of 는 못 써요. 겹치거나 맞닿은 구간은 하나로 합쳐져요. 받은 곳이 늘면 progress 이벤트가 와요. 옮겨 갈 수 있는 곳은 seekable 에 있어요.',
    tips: ['아무것도 안 받았을 때 end(0) 을 부르면 IndexSizeError 가 나요. length 부터 봐요.', 'played 로 본 시간을 더하면 건너뛴 곳은 빠져요. 다시 본 곳도 한 번만 세요.', '브라우저는 앞에 받아 둔 것을 버리기도 해요. buffered 가 늘 0초부터 시작하지는 않아요.'],
    ret: '구간 목록(TimeRanges). start(번호) 와 end(번호) 로 읽어요',
    html: `<video src="jeju.webm" width="240" height="150" muted playsinline></video>
<canvas width="240" height="16"></canvas>
<p>회색은 받은 곳, 파란색은 본 곳이에요.</p>`,
    css: `video,
canvas { display: block; }

canvas { background: #eceff4; }`,
    code: `const video = document.querySelector('video');
const pen = document.querySelector('canvas').getContext('2d');

function paint(ranges, color) {
  pen.fillStyle = color;
  const scale = 240 / video.duration;
  for (let i = 0; i < ranges.length; i++) {
    const from = ranges.start(i);
    pen.fillRect(from * scale, 0, (ranges.end(i) - from) * scale, 16);
  }
}

video.addEventListener('timeupdate', () => {
  paint(video.buffered, '#aab4c3');
  paint(video.played, '#3451c6');
});

// 1초쯤 보다가 4초로 건너뛰고, 거기서 또 1초쯤 봐요
video.play();
setTimeout(() => (video.currentTime = 4), 1000);
setTimeout(() => {
  video.pause();
  console.log('본 구간:', video.played.length + '개');
}, 2200);`,
    see: ['media-element', 'media-playback', 'media-source', 'event-media', 'html:video'],
    kw: '버퍼링 버퍼 표시 로딩 막대 재생 막대 시청 구간 시청 시간 진도율 본 비율 TimeRanges seekable',
    mdn: 'Web/API/HTMLMediaElement/buffered',
  },
  {
    id: 'media-playback', name: 'currentTime · playbackRate · volume', ko: '건너뛰기와 배속', cat: 'web', lv: 2, kind: 'prop', tok: ['currentTime', 'playbackRate', 'defaultPlaybackRate', 'preservesPitch', 'seeked'],
    easy: 'currentTime 에 초를 넣어 원하는 장면으로 가고, playbackRate 로 빠르기를, volume 으로 소리 크기를 바꿔요.',
    pro: 'currentTime 을 바꾸면 seeking 이 오고, 그 장면이 준비되면 seeked 가 와요. 장면을 캔버스에 옮기려면 seeked 를 기다려요. playbackRate 는 1 이 보통이고, 브라우저가 못 내는 빠르기를 넣으면 NotSupportedError 가 나요. src 를 바꾸면 playbackRate 는 defaultPlaybackRate 로 돌아가요. volume 은 0~1 이고, 끄고 켜는 것은 muted 로 해서 앞의 크기를 기억하게 해요.',
    tips: ['다음 영상에서 배속이 풀리면 defaultPlaybackRate 에도 같은 값을 넣어요.', '옮겨도 0초로 돌아가면 서버를 봐요. 파일의 일부만 달라는 요청(Range)을 못 받는 서버일 수 있어요.', '10초 뒤로 가기는 currentTime -= 10 이면 돼요. 0 보다 작아지면 저절로 0 이 돼요.'],
    ret: '지금 보는 자리(초). 값을 넣으면 그 장면으로 가요',
    html: `<video src="jeju.webm" width="240" height="150" muted playsinline></video>
<p>
  <button value="0"><canvas width="64" height="40"></canvas> 0초</button>
  <button value="2.5"><canvas width="64" height="40"></canvas> 2.5초</button>
  <button value="5"><canvas width="64" height="40"></canvas> 5초</button>
</p>
<label>
  <input type="checkbox" id="fast"> 두 배 빠르게
</label>`,
    css: `button canvas { display: block; }`,
    code: `const video = document.querySelector('video');
const scenes = document.querySelectorAll('button');

function seek(seconds) {
  return new Promise((done) => {
    video.addEventListener('seeked', done, { once: true });
    video.currentTime = seconds;
  });
}

// 장면마다 옮겨 가서 작은 그림을 찍어요
async function shoot() {
  for (const scene of scenes) {
    await seek(Number(scene.value));
    const pen = scene.querySelector('canvas').getContext('2d');
    pen.drawImage(video, 0, 0, 64, 40);
    scene.addEventListener('click', () => {
      video.currentTime = Number(scene.value);
      video.play();
    });
  }
}
video.addEventListener('loadeddata', shoot, { once: true });

document.querySelector('#fast').addEventListener('change', (event) => {
  video.playbackRate = event.target.checked ? 2 : 1;
  console.log(video.playbackRate + '배');
});`,
    see: ['media-element', 'event-media', 'media-time-ranges', 'canvas-draw-image', 'html:video', 'audio-gain'],
    kw: '배속 재생 속도 10초 건너뛰기 되감기 앞으로 이동 썸네일 만들기 영상 캡처 볼륨 조절 seek',
    mdn: 'Web/API/HTMLMediaElement/currentTime',
  },
  {
    id: 'text-track', name: 'video.textTracks · VTTCue', ko: '자막을 코드로 다루기', cat: 'web', lv: 3, kind: 'api', tok: ['textTracks', 'VTTCue', 'addTextTrack', 'addCue', 'activeCues', 'cuechange'],
    easy: '영상의 자막을 코드로 넣고, 지금 나오는 자막을 읽어요. 자막을 내 마음대로 꾸미거나 노래 가사를 따라가게 할 때 써요.',
    pro: "자막 한 줄은 new VTTCue(시작 초, 끝 초, 글) 이에요. addTextTrack() 으로 만든 트랙이나 track 요소의 트랙에 addCue() 로 넣어요. 바뀔 때마다 cuechange 가 오고, 지금 줄은 activeCues 에 있어요. mode 가 'showing' 이면 브라우저가 그려 주고, 'hidden' 이면 그리지 않고 이벤트만 와요. 'disabled' 면 이벤트도 안 와요. 직접 꾸며 보여 줄 때는 hidden 으로 둬요.",
    tips: ['track 요소의 자막은 mode 가 disabled 면 받지도 않아요. cues 가 null 이면 mode 부터 바꿔요.', 'addTextTrack() 으로 만든 트랙은 지울 수 없어요. 자막을 바꾸려면 안의 줄만 removeCue() 로 빼요.', 'cuechange 는 한 줄이 끝날 때도 와요. 그때는 activeCues 가 비어 있어요.'],
    sig: 'new VTTCue(start, end, text)', params: [['start', '나오기 시작하는 초'], ['end', '사라지는 초'], ['text', '보여 줄 글']], ret: '자막 한 줄. track.addCue() 로 넣어요',
    html: `<video src="jeju.webm" width="260" height="162" muted autoplay playsinline>
</video>
<p id="line"></p>`,
    css: `video { display: block; }

#line {
  width: 260px;
  min-height: 28px;
  margin: 0;
  padding: 6px 0;
  background: #17324d;
  color: #ffd65a;
  text-align: center;
}`,
    code: `const video = document.querySelector('video');
const line = document.querySelector('#line');

const track = video.addTextTrack('captions', '한국어', 'ko');
// 브라우저가 그리지 않게 하고, 아래 칸에 직접 보여 줘요
track.mode = 'hidden';
track.addCue(new VTTCue(0, 2, '제주 바다에 왔어요'));
track.addCue(new VTTCue(2, 4, '해가 떠올라요'));
track.addCue(new VTTCue(4, 6, '오늘은 맑고 18도예요'));

track.addEventListener('cuechange', () => {
  const [cue] = track.activeCues;
  line.textContent = cue?.text ?? '';
  if (cue) console.log(cue.startTime + '초', cue.text);
});`,
    see: ['html:track', 'media-element', 'event-media', 'media-playback', 'html:video'],
    kw: '자막 넣기 자막 바꾸기 가사 싱크 노래방 캡션 웹VTT WebVTT cue 텍스트 트랙 자막 스타일',
    mdn: 'Web/API/VTTCue',
  },
  {
    id: 'idb-open', name: 'indexedDB.open()', ko: '열면서 저장소 만들기', cat: 'web', lv: 3, kind: 'method', norun: true, tok: ['onupgradeneeded', 'upgradeneeded', 'oldVersion', 'onversionchange', 'createObjectStore'],
    easy: '브라우저 안의 데이터베이스를 열어요. 처음 열거나 버전 숫자를 올려서 열면, 그때 한 번 저장소를 만들거나 고칠 수 있어요.',
    pro: '결과가 아니라 요청을 바로 돌려줘요. 저장된 버전보다 큰 숫자로 열면 upgradeneeded 가 먼저 오고, 끝나면 success 가 와요. 저장소와 인덱스는 이 안에서만 만들고 지워요. event.oldVersion 은 전에 쓰던 버전이고 처음이면 0 이에요. 다른 탭이 옛 버전을 열어 두었으면 그 탭에 versionchange 가 가요. 그 탭이 닫아 주지 않으면 여는 쪽에 blocked 가 와요. 저장된 것보다 작은 숫자로 열면 VersionError 가 나요.',
    tips: ['if (event.oldVersion < 2) 처럼 버전마다 할 일을 차례로 적어요. 오래 안 온 사람은 여러 버전을 한꺼번에 건너뛰어요.', 'versionchange 가 오면 db.close() 를 불러요. 안 그러면 새 버전을 여는 탭이 계속 기다려요.', '버전은 정수로 적어요. 1.5 를 넣으면 1 로 잘려서 upgradeneeded 가 안 와요.'],
    sig: 'indexedDB.open(name, version)', params: [['name', '데이터베이스의 이름. 없으면 새로 만들어요'], ['version', '1부터 시작하는 정수. 틀을 바꿀 때마다 올려요']], ret: '여는 요청. 다 열리면 request.result 에 데이터베이스가 있어요',
    code: `// 이 실행 창은 출처가 없어서 indexedDB 가 막혀요. 직접 만든 페이지에서 돌려요
const request = indexedDB.open('trip', 2);

request.onupgradeneeded = (event) => {
  const db = request.result;
  console.log(\`버전 \${event.oldVersion} 에서 \${event.newVersion} 로\`);
  // 처음 온 사람은 둘 다, 1 을 쓰던 사람은 아래 것만 만들어요
  if (event.oldVersion < 1) {
    db.createObjectStore('days', { keyPath: 'day' });
  }
  if (event.oldVersion < 2) {
    db.createObjectStore('memos', { autoIncrement: true });
  }
};

request.onsuccess = () => {
  const db = request.result;
  // 다른 탭이 더 높은 버전을 열려고 하면 비켜 줘요
  db.onversionchange = () => db.close();
  console.log('저장소:', [...db.objectStoreNames]);
};

request.onblocked = () => console.log('이 사이트의 다른 탭을 닫아 주세요.');
request.onerror = () => console.log('열지 못했어요:', request.error.name);`,
    see: ['indexed-db', 'idb-put', 'idb-index', 'idb-get-all', 'storage-manager', 'local-storage'],
    kw: '인덱스드DB 열기 버전 올리기 마이그레이션 저장소 추가 스키마 변경 upgradeneeded 안 불림 blocked VersionError',
    mdn: 'Web/API/IDBFactory/open',
  },
  {
    id: 'idb-put', name: 'store.put() · add() · get()', ko: '한 건 넣고 꺼내기', cat: 'web', lv: 3, kind: 'method', norun: true, tok: ['put', 'objectStore', 'transaction', 'oncomplete'],
    easy: '저장소에 객체를 하나 넣고, 키로 다시 꺼내요. 같은 키가 이미 있으면 put 은 덮어쓰고 add 는 오류를 내요.',
    pro: '키는 저장소를 만들 때 정한 keyPath 에서 꺼내요. keyPath 가 없으면 put(값, 키) 처럼 따로 줘요. 이미 있는 키를 add 하면 ConstraintError 가 나고, 막지 않으면 그 트랜잭션에서 한 일이 모두 취소돼요. get 에 없는 키를 주면 오류 없이 undefined 가 와요. 요청의 success 는 넣기를 해냈다는 뜻이에요. 정말 저장됐는지는 트랜잭션의 complete 로 알아요.',
    tips: ["쓰려면 transaction(이름, 'readwrite') 로 열어요. 안 적으면 읽기만 돼서 put 이 ReadOnlyError 를 내요.", 'put 은 합치지 않고 통째로 바꿔요. 한 칸만 고치려면 get 으로 꺼내 고친 뒤 다시 넣어요.', '함수나 화면의 요소가 든 객체는 담을 수 없어요. DataCloneError 가 나요.'],
    sig: 'store.put(value, key)', params: [['value', '담을 값. 객체, 배열, Date, Blob 도 돼요'], ['key', 'keyPath 를 안 정한 저장소에서만 줘요']], ret: '요청. result 는 넣은 키이고, get() 이면 찾은 값이에요',
    code: `// 이 실행 창은 출처가 없어서 indexedDB 가 막혀요. 직접 만든 페이지에서 돌려요
const request = indexedDB.open('trip-put', 1);
request.onupgradeneeded = () => {
  request.result.createObjectStore('days', { keyPath: 'day' });
};

request.onsuccess = () => {
  const tx = request.result.transaction('days', 'readwrite');
  const days = tx.objectStore('days');
  days.put({ day: 1, city: '제주' });
  // 키가 같아서 앞의 것을 덮어써요
  days.put({ day: 1, city: '부산' });

  const again = days.add({ day: 1, city: '서울' });
  again.onerror = (event) => {
    console.log('add 는 덮어쓰지 않아요:', again.error.name);
    // 막지 않으면 위의 put 까지 모두 취소돼요
    event.preventDefault();
  };

  const found = days.get(1);
  found.onsuccess = () => console.log('1일째:', found.result.city);
  const none = days.get(9);
  none.onsuccess = () => console.log('9일째:', none.result);
  tx.oncomplete = () => console.log('저장을 마쳤어요');
};`,
    see: ['indexed-db', 'idb-open', 'idb-get-all', 'idb-cursor', 'structured-clone'],
    kw: '인덱스드DB 저장 수정 덮어쓰기 읽기 꺼내기 트랜잭션 ConstraintError ReadOnlyError DataCloneError 저장안됨',
    mdn: 'Web/API/IDBObjectStore/put',
  },
  {
    id: 'idb-get-all', name: 'store.getAll()', ko: '한꺼번에 꺼내기', cat: 'web', lv: 3, kind: 'method', norun: true, tok: ['getAll', 'getAllKeys', 'getAllRecords', 'IDBKeyRange'],
    easy: '저장소에 든 것을 배열 하나로 꺼내요. 범위를 주면 그 안의 것만, 개수를 주면 앞에서부터 그만큼만 와요.',
    pro: '넣은 차례가 아니라 키의 차례로 와요. 범위는 IDBKeyRange 의 bound(2, 4), lowerBound(3), upperBound(5) 로 만들고, 안 주면 전부예요. 아무것도 없으면 빈 배열이에요. 키만 필요하면 getAllKeys() 가 가벼워요. 인덱스에도 같은 메서드가 있어요. 키와 값을 함께 주고 거꾸로도 꺼내는 getAllRecords() 는 사파리 27.3(2026년 12월)이 나오면서 세 브라우저에 다 들어왔어요.',
    tips: ['꺼낸 것이 모두 메모리에 올라와요. 사진처럼 큰 것은 개수를 정해 나눠 꺼내거나 커서로 하나씩 봐요.', "키를 문자열로 넣으면 글자 차례라서 '10' 이 '2' 보다 앞에 와요. 번호는 숫자로 넣어요.", '키가 아닌 값으로 거르려면 인덱스를 만들어요. 몇백 건이면 꺼낸 뒤 filter 로 걸러도 충분해요.'],
    sig: 'store.getAll(query, count)', params: [['query', '키 하나나 IDBKeyRange. null 이면 전부'], ['count', '많아야 몇 건인지. 안 주면 모두']], ret: '요청. result 에 키 차례로 놓인 배열이 있어요',
    code: `// 이 실행 창은 출처가 없어서 indexedDB 가 막혀요. 직접 만든 페이지에서 돌려요
const request = indexedDB.open('trip-all', 1);
request.onupgradeneeded = () => {
  const days = request.result.createObjectStore('days', { keyPath: 'day' });
  // 뒤죽박죽 넣어도 키(day)의 차례로 나와요
  days.put({ day: 3, city: '강릉' });
  days.put({ day: 1, city: '서울' });
  days.put({ day: 4, city: '전주' });
  days.put({ day: 2, city: '부산' });
};

function show(label, asked) {
  asked.onsuccess = () => {
    console.log(label, asked.result.map((trip) => trip.city));
  };
}

request.onsuccess = () => {
  const days = request.result.transaction('days').objectStore('days');
  show('전부:', days.getAll());
  show('2일째부터 3일째:', days.getAll(IDBKeyRange.bound(2, 3)));
  show('앞의 둘:', days.getAll(null, 2));
};`,
    see: ['indexed-db', 'idb-put', 'idb-index', 'idb-cursor', 'array-filter'],
    kw: '인덱스드DB 전체 조회 목록 불러오기 모두 읽기 범위 조회 정렬 페이지 나누기 IDBKeyRange getAllRecords',
    mdn: 'Web/API/IDBObjectStore/getAll',
  },
  {
    id: 'idb-index', name: 'store.createIndex() · index()', ko: '키가 아닌 값으로 찾기', cat: 'web', lv: 3, kind: 'method', norun: true, tok: ['createIndex', 'multiEntry', 'index'],
    easy: '도시 이름처럼 키가 아닌 값으로 빨리 찾게 인덱스를 만들어요. 책 뒤의 찾아보기처럼, 하나씩 넘겨 보지 않고 바로 찾아가요.',
    pro: 'createIndex(이름, 속성) 은 upgradeneeded 안에서만 불러요. 찾을 때는 store.index(이름) 에 get, getAll, openCursor 를 불러요. get 은 맞는 것 가운데 첫째만 줘요. { unique: true } 면 같은 값을 또 넣을 때 ConstraintError 가 나요. { multiEntry: true } 면 배열에 든 하나하나로 찾을 수 있어요. 그 속성이 없는 객체는 저장은 되지만 인덱스에는 안 올라요.',
    tips: ['true 와 false 는 키가 될 수 없어서 인덱스에 안 올라요. 1 과 0 으로 바꿔 넣어요.', '이미 쓰던 저장소에 더하려면 버전을 올리고, request.transaction.objectStore(이름) 으로 꺼내 만들어요.', "두 값으로 함께 찾으려면 ['city', 'day'] 처럼 속성을 배열로 줘요. 찾을 때도 배열로 물어요."],
    sig: 'store.createIndex(name, keyPath, options)', params: [['name', '인덱스의 이름'], ['keyPath', '찾을 때 볼 속성의 이름'], ['options', '{ unique, multiEntry }. 안 줘도 돼요']], ret: '만들어진 IDBIndex. 나중에는 store.index(이름) 으로 꺼내요',
    code: `// 이 실행 창은 출처가 없어서 indexedDB 가 막혀요. 직접 만든 페이지에서 돌려요
const request = indexedDB.open('trip-index', 1);
request.onupgradeneeded = () => {
  const days = request.result.createObjectStore('days', { keyPath: 'day' });
  days.createIndex('by-city', 'city');
  days.createIndex('by-item', 'pack', { multiEntry: true });
  days.put({ day: 1, city: '제주', pack: ['우산', '모자'] });
  days.put({ day: 2, city: '제주', pack: ['물병'] });
  days.put({ day: 3, city: '부산', pack: ['우산'] });
};

function show(label, asked) {
  asked.onsuccess = () => console.log(label, asked.result);
}

request.onsuccess = () => {
  const days = request.result.transaction('days').objectStore('days');
  const byCity = days.index('by-city');
  show('제주에 간 첫날:', byCity.get('제주'));
  show('제주에 간 날:', byCity.getAllKeys('제주'));
  // 배열에 우산이 든 날을 바로 찾아요
  show('우산을 챙긴 날:', days.index('by-item').getAllKeys('우산'));
};`,
    see: ['indexed-db', 'idb-open', 'idb-get-all', 'idb-cursor', 'idb-put'],
    kw: '인덱스드DB 검색 조건 조회 색인 찾기 필터 unique 중복 막기 multiEntry 배열로 찾기 태그 검색',
    mdn: 'Web/API/IDBObjectStore/createIndex',
  },
  {
    id: 'idb-cursor', name: 'store.openCursor()', ko: '하나씩 훑으며 고치기', cat: 'web', lv: 3, kind: 'method', norun: true, tok: ['openCursor', 'openKeyCursor', 'advance'],
    easy: '저장된 것을 하나씩 짚어 가며 읽어요. 지나가면서 고치거나 지울 수 있고, 찾던 것이 나오면 거기서 그만둬도 돼요.',
    pro: "success 가 한 건마다 와요. cursor.value 를 보고 continue() 를 부르면 다음 것으로 또 오고, 더 없으면 result 가 null 이에요. 둘째 값에 'prev' 를 주면 키가 큰 것부터 와요. 그 자리의 것을 update(값) 으로 고치고 delete() 로 지워요. 고치려면 readwrite 트랜잭션이어야 해요. advance(20) 은 스무 건을 한 번에 넘어가요. 모두 읽기만 할 때는 getAll() 이 더 빨라요.",
    tips: ['끝에서는 cursor 가 null 이에요. 없을 때 먼저 돌아가지 않으면 null 을 읽다가 오류가 나요.', 'continue() 앞에서 fetch 나 타이머를 기다리면 트랜잭션이 끝나 TransactionInactiveError 가 나요.', "가장 최근 것 하나만 보려면 openCursor(null, 'prev') 로 열고 continue() 를 부르지 않아요."],
    sig: 'store.openCursor(query, direction)', params: [['query', '훑을 범위. null 이면 전부'], ['direction', "'next' 는 작은 키부터, 'prev' 는 큰 키부터"]], ret: '요청. result 가 지금 자리의 커서이고 끝이면 null 이에요',
    code: `// 이 실행 창은 출처가 없어서 indexedDB 가 막혀요. 직접 만든 페이지에서 돌려요
const request = indexedDB.open('trip-cursor', 1);
request.onupgradeneeded = () => {
  const days = request.result.createObjectStore('days', { keyPath: 'day' });
  days.put({ day: 1, city: '서울', temp: 3 });
  days.put({ day: 2, city: '강릉', temp: -2 });
  days.put({ day: 3, city: '제주', temp: 12 });
};

request.onsuccess = () => {
  const tx = request.result.transaction('days', 'readwrite');
  // 마지막 날부터 거꾸로 훑어요
  const walk = tx.objectStore('days').openCursor(null, 'prev');
  walk.onsuccess = () => {
    const cursor = walk.result;
    if (!cursor) {
      console.log('끝까지 봤어요');
      return;
    }
    const trip = cursor.value;
    console.log(trip.day + '일째', trip.city, trip.temp + '도');
    // 추운 날에는 그 자리에서 준비물을 더해요
    if (trip.temp < 0) cursor.update({ ...trip, pack: ['장갑'] });
    cursor.continue();
  };
};`,
    see: ['indexed-db', 'idb-get-all', 'idb-index', 'idb-put', 'iterator'],
    kw: '인덱스드DB 커서 반복 하나씩 읽기 거꾸로 최신순 역순 모두 수정 여러 개 지우기 continue IDBCursor',
    mdn: 'Web/API/IDBObjectStore/openCursor',
  },
  {
    id: 'sw-install', name: 'install · activate', ko: '새 워커가 넘겨받는 차례', cat: 'web', lv: 3, kind: 'event', norun: true, tok: ['skipWaiting', 'waitUntil', 'claim'],
    easy: '서비스 워커가 깔릴 때 install, 일을 넘겨받을 때 activate 가 한 번씩 와요. 깔 때 파일을 담고, 넘겨받을 때 옛것을 지워요.',
    pro: 'sw.js 가 조금이라도 바뀌면 브라우저가 새 워커로 보고 install 을 일으켜요. 다 깔려도 옛 워커가 맡은 탭이 남아 있으면 기다리고, 모두 닫히면 activate 가 와요. self.skipWaiting() 을 부르면 기다리지 않아요. event.waitUntil(프로미스) 는 그 일이 끝날 때까지 다음 단계로 못 넘어가게 해요. install 의 프로미스가 거부되면 새 워커는 버려지고 옛 워커가 그대로 일해요.',
    tips: ['cache.addAll() 은 하나라도 못 받으면 통째로 실패해요. 꼭 있어야 하는 파일만 적어요.', '옛 캐시를 install 에서 지우지 않아요. 옛 워커가 아직 그 파일로 화면을 보여 주고 있어요.', 'skipWaiting() 은 열려 있던 옛 화면에도 새 워커를 붙여요. 옛 화면이 찾는 파일이 남아 있는지 봐요.'],
    code: `// sw.js 에 적는 코드예요. 워커 파일과 진짜 출처가 있어야 해서 여기서는 못 돌려요
const NOW = 'trip-v2';
const files = ['/', '/style.css', '/cities.json'];

self.addEventListener('install', (event) => {
  const ready = caches.open(NOW).then((cache) => cache.addAll(files));
  // 다 담을 때까지는 깔린 것으로 치지 않아요
  event.waitUntil(ready);
  self.skipWaiting();
});

async function clean() {
  const names = await caches.keys();
  const old = names.filter((name) => name.startsWith('trip-') && name !== NOW);
  await Promise.all(old.map((name) => caches.delete(name)));
  console.log('지운 캐시:', old);
  // 이미 열려 있던 페이지도 바로 맡아요
  await self.clients.claim();
}

self.addEventListener('activate', (event) => {
  event.waitUntil(clean());
});`,
    see: ['service-worker', 'sw-fetch', 'cache-api', 'background-sync', 'install-prompt', 'promise-all'],
    kw: '서비스 워커 업데이트 안됨 옛 화면 그대로 캐시 지우기 새 버전 적용 waiting 대기 중 skipWaiting clients.claim 생명 주기',
    mdn: 'Web/API/ServiceWorkerGlobalScope/install_event',
  },
  {
    id: 'sw-fetch', name: 'event.respondWith()', ko: '요청에 대신 답하기', cat: 'web', lv: 3, kind: 'method', norun: true, tok: ['respondWith', 'FetchEvent'],
    easy: '서비스 워커가 맡은 페이지에서 요청이 나갈 때마다 fetch 이벤트가 와요. 새로 받은 것이나 담아 둔 것을 골라 대신 답해요.',
    pro: '넣는 값은 Response 나 그것을 주는 프로미스예요. 이벤트가 온 그 자리에서 바로 불러야 해요. await 한 뒤에 부르면 InvalidStateError 가 나요. 부르지 않으면 브라우저가 평소대로 요청해요. 자주 바뀌는 것은 인터넷 먼저, 글꼴이나 그림은 캐시 먼저가 알맞아요. 응답은 한 번만 읽을 수 있어서 캐시에는 clone() 을 담아요. 페이지를 여는 요청은 request.mode 가 navigate 예요.',
    tips: ['캐시에는 GET 만 담을 수 있어요. 다른 방식의 요청은 그냥 지나가게 둬요.', '캐시 먼저로 HTML 까지 답하면 고친 화면이 안 보여요. HTML 은 인터넷 먼저로 해요.', '넣은 프로미스가 거부되면 페이지에는 통신 오류로 보여요. 마지막에 꼭 줄 응답을 하나 둬요.'],
    sig: 'event.respondWith(response)', params: [['response', 'Response 나 그것을 주는 프로미스']], ret: '없음. 페이지는 넣은 응답을 서버가 준 것처럼 받아요',
    code: `// sw.js 에 적는 코드예요. 워커 파일과 진짜 출처가 있어야 해서 여기서는 못 돌려요
self.addEventListener('fetch', (event) => {
  // 보내는 요청(POST)은 건드리지 않아요
  if (event.request.method !== 'GET') return;
  event.respondWith(answer(event));
});

async function answer(event) {
  const cache = await caches.open('trip-v2');
  try {
    const fresh = await fetch(event.request);
    if (fresh.ok) {
      // 답은 바로 주고, 담는 일은 뒤에서 마저 해요
      event.waitUntil(cache.put(event.request, fresh.clone()));
    }
    return fresh;
  } catch {
    // 인터넷이 끊겼어요. 담아 둔 것이라도 보여 줘요
    const saved = await cache.match(event.request);
    if (saved) return saved;
    return new Response('인터넷에 이어지면 보여 드릴게요.', {
      status: 503,
      headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    });
  }
}`,
    see: ['service-worker', 'sw-install', 'cache-api', 'fetch', 'idea-http-cache'],
    kw: '서비스 워커 fetch 이벤트 요청 가로채기 오프라인 화면 네트워크 우선 캐시 우선 network first cache first 인터넷 끊김 PWA',
    mdn: 'Web/API/FetchEvent/respondWith',
  },
  {
    id: 'background-sync', name: 'registration.sync.register()', ko: '이어지면 마저 보내기', cat: 'web', lv: 3, kind: 'method', async: true, norun: true, tok: ['sync', 'SyncManager', 'lastChance'],
    easy: '인터넷이 끊겨 못 보낸 것을, 다시 이어졌을 때 서비스 워커가 마저 보내게 부탁해요. 그사이에 탭을 닫아도 돼요.',
    pro: '이름을 부탁해 두면, 이어졌을 때 서비스 워커에 sync 이벤트가 와요. 이미 이어져 있으면 바로 와요. 보낼 내용은 함께 가지 않으니 캐시나 IndexedDB 에 담아 두고 워커가 꺼내요. event.waitUntil() 에 넣은 프로미스가 거부되면 시간을 두고 몇 번 더 불러요. 같은 이름을 여러 번 부탁해도 기다리는 것은 하나예요. 크롬 계열만 지원하고, 사파리와 파이어폭스에는 아직 없어요.',
    tips: ["'sync' in registration 으로 먼저 살펴요. 없으면 바로 보내고, 실패하면 online 이벤트에서 다시 보내요.", '마지막 시도면 event.lastChance 가 참이에요. 그때도 실패하면 사용자에게 알려요.', '같은 것이 두 번 갈 수 있어요. 글마다 번호를 붙여 보내서 서버가 한 번만 받게 해요.'],
    sig: 'registration.sync.register(tag)', params: [['tag', '부탁의 이름. sync 이벤트의 event.tag 로 돌아와요']], ret: '부탁을 받아 두면 이행하는 프로미스. 다 보냈다는 뜻은 아니에요',
    code: `// 서비스 워커와 진짜 출처가 있어야 해서 이 창에서는 돌릴 수 없어요
// 페이지 쪽: 워커도 읽을 수 있는 캐시에 담아 두고 부탁해요
async function send(memo) {
  const box = await caches.open('outbox');
  await box.put('/memo', new Response(memo));
  const registration = await navigator.serviceWorker.ready;
  if ('sync' in registration) await registration.sync.register('send-memo');
  else await flush();
}

// 페이지와 sw.js 가 함께 쓰는 함수예요
async function flush() {
  const box = await caches.open('outbox');
  const saved = await box.match('/memo');
  if (!saved) return;
  const body = await saved.text();
  const response = await fetch('/api/memo', { method: 'POST', body });
  // 여기서 실패하면 브라우저가 나중에 다시 불러 줘요
  if (!response.ok) throw new Error('서버가 받지 않았어요');
  await box.delete('/memo');
}

// sw.js 쪽: 인터넷이 이어지면 와요
self.addEventListener('sync', (event) => {
  if (event.tag === 'send-memo') event.waitUntil(flush());
});`,
    see: ['service-worker', 'sw-install', 'cache-api', 'indexed-db', 'send-beacon', 'push-api'],
    kw: '백그라운드 싱크 백그라운드 동기화 오프라인 전송 나중에 보내기 재전송 끊겼을 때 저장 SyncManager 다시 보내기',
    mdn: 'Web/API/SyncManager/register',
  },
  {
    id: 'storage-access', name: 'document.requestStorageAccess()', ko: '끼워 넣은 창의 쿠키', cat: 'web', lv: 3, kind: 'method', async: true, tok: ['requestStorageAccess', 'hasStorageAccess'],
    easy: '다른 사이트에 끼워 넣은 창(iframe)이 제 사이트의 쿠키를 쓰게 해 달라고 물어요. 끼워 넣은 댓글 창이 로그인한 사람을 알아볼 때 써요.',
    pro: '그 iframe 안의 단추를 누른 때에 iframe 안에서 불러요. 허락되면 그다음 요청부터 쿠키가 실리고, 아니면 NotAllowedError 로 거부돼요. 사파리와 파이어폭스는 끼워 넣은 창의 쿠키를 처음부터 막거나 따로 떼어 두고, 크롬은 사용자가 막아 두었을 때 막아요. 대개 그 사이트에 직접 들어가 본 적이 있어야 허락돼요. 쿠키에는 SameSite=None 과 Secure 가 있어야 해요. 지금 되는지는 hasStorageAccess() 로 봐요.',
    tips: ['sandbox 를 준 iframe 이면 allow-same-origin 과 allow-storage-access-by-user-activation 도 적어 줘야 해요.', '허락은 그 창이 떠 있는 동안이에요. 새로 열리면 다시 부르되, 한 번 허락한 사람에게는 대개 또 묻지 않아요.', '맨 바깥 페이지에서 부르면 묻지 않고 바로 돼요. 시험은 꼭 다른 사이트에 끼워 넣고 해요.'],
    sig: 'document.requestStorageAccess()', ret: '허락되면 이행하고, 아니면 거부되는 프로미스',
    html: `<p>댓글 창</p>
<button id="login">로그인한 이름 불러오기</button>
<p id="out"></p>`,
    code: `const out = document.querySelector('#out');
const say = (text) => {
  out.textContent = text;
};

// 묻기 전에, 지금 쿠키를 쓸 수 있는지부터 봐요
document.hasStorageAccess?.().then((ok) => {
  say(ok ? '이미 쿠키를 쓸 수 있어요.' : '아직 쿠키를 쓸 수 없어요.');
});

document.querySelector('#login').addEventListener('click', async () => {
  try {
    await document.requestStorageAccess();
    say('허락받았어요. 다음 요청부터 쿠키가 실려요.');
  } catch (e) {
    // 이 미리보기는 출처가 없는 갇힌 창이라 늘 거절돼요
    say(\`허락받지 못했어요 (\${e.name})\`);
  }
});`,
    see: ['cookie', 'html:iframe', 'html:attr-sandbox', 'permissions-api', 'post-message', 'header-set-cookie'],
    kw: '서드파티 쿠키 third party cookie iframe 로그인 안됨 쿠키 안 실림 사파리 iframe 쿠키 크로스 사이트 ITP 스토리지 액세스',
    since: 2023,
    mdn: 'Web/API/Document/requestStorageAccess',
  },
  {
    id: 'file-info', name: 'file.name · size · type · lastModified', ko: '파일의 이름과 크기', cat: 'web', lv: 2, kind: 'prop', tok: ['lastModified'],
    easy: '고른 파일의 이름, 크기(바이트), 종류, 마지막으로 고친 때를 알려 줘요. 올리기 전에 너무 크거나 그림이 아닌 파일을 거를 때 봐요.',
    pro: "name 은 이름만이고 폴더 경로는 없어요. size 는 바이트라서 1024 로 두 번 나누면 MB 예요. type 은 'image/png' 같은 MIME 형식인데, 내용을 열어 보지 않고 확장자로 짐작한 값이에요. 모르는 확장자면 빈 문자열이에요. lastModified 는 1970년부터 센 밀리초라 new Date() 에 넣어 날짜로 바꿔요. 넷 다 고칠 수 없어서, 이름을 바꾸려면 new File([file], 새 이름) 으로 새로 만들어요.",
    tips: ['확장자만 바꾼 파일도 type 은 그럴듯하게 나와요. 진짜 그림인지는 서버에서 내용을 보고 확인해요.', '아이폰 사진(heic)처럼 컴퓨터가 모르는 형식은 type 이 비기도 해요. 이름의 확장자도 함께 봐요.', 'lastModified 는 사진을 찍은 날이 아니에요. 찍은 날은 사진 안의 EXIF 에 따로 있어요.'],
    ret: '이름과 종류는 문자열, 크기와 고친 때는 숫자예요',
    code: `const lastModified = new Date(2026, 11, 20).getTime();
const memo = new File(['제주 바다'], '제주.txt', {
  type: 'text/plain',
  lastModified,
});
// 한글 한 글자는 3바이트예요
console.log(memo.name, memo.size, memo.type);
console.log(new Date(memo.lastModified).toLocaleDateString('ko-KR'));

function check(file) {
  if (!file.type.startsWith('image/')) return '그림이 아니에요';
  if (file.size > 5 * 1024 * 1024) return '5MB 보다 커요';
  return '올려도 돼요';
}
const sixMB = new Uint8Array(6 * 1024 * 1024);
const photo = new File([sixMB], '한라산.jpg', { type: 'image/jpeg' });
console.log(memo.name, check(memo));
console.log(photo.name, check(photo));

const renamed = new File([memo], '제주-여행.txt', { type: memo.type });
console.log(renamed.name, renamed.size);`,
    see: ['blob-file', 'input-files', 'file-list', 'make-file-size', 'html:input-file', 'html:attr-accept'],
    kw: '파일 용량 확인 파일 크기 제한 확장자 확인 이미지만 올리기 업로드 용량 초과 파일 이름 바꾸기 수정 날짜 MIME',
    mdn: 'Web/API/File',
  },
  {
    id: 'file-list', name: 'FileList', ko: '고른 파일 하나만 빼기', cat: 'web', lv: 2, kind: 'class', tok: ['FileList', 'DataTransfer'],
    easy: 'input.files 가 주는 파일 목록이에요. 배열과 비슷하지만 넣거나 뺄 수 없어서, 하나를 빼려면 남길 것만 담은 새 목록으로 갈아 끼워요.',
    pro: 'length, 번호, item(번호) 로 읽고 for...of 로도 돌아요. map 과 filter 는 없어서 [...files] 로 배열로 바꿔요. new FileList() 는 없어요. 대신 new DataTransfer() 에 items.add(파일) 로 담으면 그 files 가 새 목록이에요. 이것을 input.files 에 넣으면 폼을 보낼 때도 그대로 가요. 코드로 갈아 끼울 때는 change 이벤트가 오지 않아요.',
    tips: ['다시 고르면 앞서 고른 것은 사라져요. 더하고 싶으면 옛 목록까지 함께 담아서 넣어요.', "모두 비울 때는 input.value = '' 면 돼요.", '폼을 그대로 보내지 않는다면 배열에 모아 두었다가 FormData 에 하나씩 append 하는 쪽이 쉬워요.'],
    sig: 'new DataTransfer()', ret: '빈 짐. items.add(파일) 로 담으면 files 가 새 FileList 예요',
    html: `<label>여행 사진 <input type="file" accept="image/*" multiple></label>
<ul></ul>`,
    css: `li {
  margin-bottom: 6px;
}`,
    code: `const input = document.querySelector('input');
const list = document.querySelector('ul');

function put(files) {
  const box = new DataTransfer();
  for (const file of files) box.items.add(file);
  input.files = box.files;
  draw();
}

function draw() {
  const rows = [...input.files].map((file, at) => {
    const row = document.createElement('li');
    const button = document.createElement('button');
    button.textContent = \`\${file.name} 빼기\`;
    const others = [...input.files].filter((_, i) => i !== at);
    button.addEventListener('click', () => put(others));
    row.append(button);
    return row;
  });
  list.replaceChildren(...rows);
  console.log('고른 파일:', input.files.length + '개');
}

input.addEventListener('change', draw);
// 고르기 전에도 보이게, 만든 파일 셋을 담아 둬요
const names = ['제주.jpg', '부산.jpg', '강릉.jpg'];
put(names.map((name) => new File(['사진'], name)));`,
    see: ['input-files', 'file-info', 'data-transfer', 'form-data', 'array-like', 'html:input-file'],
    kw: '파일 목록 파일 삭제 첨부 하나만 취소 파일 추가하기 누적 배열로 바꾸기 filter 안됨 map is not a function DataTransfer',
    mdn: 'Web/API/FileList',
  },
  {
    id: 'blob-slice', name: 'blob.slice()', ko: '파일을 조각으로 자르기', cat: 'web', lv: 3, kind: 'method',
    easy: '파일이나 Blob 의 한 부분만 떼어 새 Blob 으로 줘요. 큰 파일을 나눠 올리거나, 앞부분만 읽어 볼 때 써요.',
    pro: '시작 바이트부터 끝 바이트 바로 앞까지예요. 음수는 뒤에서부터 세고, 크기를 넘는 끝은 알아서 줄여요. 자를 때는 내용을 읽지 않아서 몇 GB 짜리 파일도 바로 끝나요. text() 나 arrayBuffer() 로 읽을 때 그 조각만 메모리에 올라와요. 조각의 type 은 비어 있으니 필요하면 셋째 값으로 줘요. File 을 잘라도 이름이 없는 Blob 이 나와요.',
    tips: ['글자가 아니라 바이트로 세요. 한글은 UTF-8 로 한 글자가 3바이트라, 가운데를 자르면 글자가 깨져요.', '나눠 올릴 때는 몇 번째 조각인지와 모두 몇 개인지를 함께 보내요. 차례가 뒤바뀌어 도착하기도 해요.', '다 올린 조각의 번호를 적어 두면, 끊겨도 거기서부터 이어 올릴 수 있어요.'],
    sig: 'blob.slice(start, end, type)', params: [['start', '시작 바이트. 음수면 뒤에서부터'], ['end', '이 바이트 바로 앞까지. 안 주면 끝까지'], ['type', '조각에 붙일 MIME 형식']], ret: '잘라 낸 새 Blob. 원본은 그대로예요',
    code: `const memo = new Blob(['제주는 맑고 18도'], { type: 'text/plain' });

async function main() {
  const head = memo.slice(0, 6);
  console.log('앞의 6바이트:', await head.text());
  // 둘째 글자의 가운데를 잘라서 깨져요
  console.log('앞의 4바이트:', await memo.slice(0, 4).text());
  console.log('뒤의 5바이트:', await memo.slice(-5).text());

  // 큰 파일은 이렇게 나눠서 하나씩 올려요
  const size = 10;
  const count = Math.ceil(memo.size / size);
  for (let i = 0; i < count; i++) {
    const part = memo.slice(i * size, (i + 1) * size);
    console.log(\`\${count}개 가운데 \${i + 1}번째: \${part.size}바이트\`);
  }
}
main();`,
    see: ['blob-file', 'blob-read', 'file-info', 'file-reader-progress', 'media-source', 'string-slice'],
    kw: '파일 자르기 조각 업로드 청크 chunk 분할 업로드 대용량 파일 이어 올리기 앞부분만 읽기 바이트',
    mdn: 'Web/API/Blob/slice',
  },
  {
    id: 'object-url', name: 'URL.createObjectURL() · revokeObjectURL()', ko: 'Blob 에 임시 주소 달기', cat: 'web', lv: 2, kind: 'method', tok: ['createObjectURL', 'revokeObjectURL'],
    easy: '메모리에 있는 파일이나 Blob 에 잠깐 쓰는 주소를 달아요. 고른 사진을 서버에 올리기 전에 img 로 바로 보여 줄 때 써요.',
    pro: "'blob:' 으로 시작하는 짧은 주소를 바로 돌려줘요. 내용을 글자로 바꾸지 않아서 data: 주소보다 가벼워요. img, video, a 의 주소나 fetch 에 쓸 수 있어요. 만든 페이지가 떠 있는 동안만 살아서, 저장하거나 남에게 보내면 열리지 않아요. revokeObjectURL() 로 풀기 전에는 Blob 이 메모리에 남아요. 풀어도 이미 그려진 그림은 그대로 있어요.",
    tips: ['img 에 넣자마자 풀면 그림이 안 나오는 브라우저가 있어요. load 이벤트에서 풀어요.', '화면을 다시 그릴 때마다 만들면 주소가 쌓여요. 한 번 만들어 두고, 그림을 치울 때 풀어요.', 'CSP 를 쓰는 사이트에서는 img-src 에 blob: 도 적어야 보여요.'],
    sig: 'URL.createObjectURL(blob)', params: [['blob', '주소를 달 Blob 이나 File']], ret: 'blob: 으로 시작하는 주소',
    html: `<img alt="바다 위의 해" width="160" height="100">
<p id="out"></p>`,
    code: `const img = document.querySelector('img');
const out = document.querySelector('#out');

const drawing = \`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 50">
  <rect width="80" height="50" fill="#8fc4f0"/>
  <circle cx="56" cy="18" r="9" fill="#ffd65a"/>
  <rect y="34" width="80" height="16" fill="#2f6fb0"/>
</svg>\`;
const blob = new Blob([drawing], { type: 'image/svg+xml' });
const url = URL.createObjectURL(blob);
out.textContent = url;
img.src = url;

img.addEventListener('load', async () => {
  // 그림이 나왔으니 주소를 풀어요. 그림은 그대로 있어요
  URL.revokeObjectURL(url);
  try {
    await fetch(url);
  } catch (e) {
    console.log('푼 주소로는 다시 못 읽어요:', e.name);
  }
});`,
    see: ['blob-file', 'download-file', 'input-files', 'file-reader', 'html:img', 'media-source'],
    kw: '이미지 미리보기 blob 주소 임시 URL 메모리 누수 사진 미리 보기 blob: 안 열림 주소 해제 오브젝트 URL',
    mdn: 'Web/API/URL/createObjectURL_static',
  },
  {
    id: 'file-reader-progress', name: 'reader.onprogress', ko: '얼마나 읽었는지 알기', cat: 'web', lv: 3, kind: 'event', tok: ['onprogress', 'progress', 'loaded', 'lengthComputable'],
    easy: '큰 파일을 읽는 동안 지금까지 몇 바이트를 읽었는지 알려 줘요. 영상처럼 큰 파일을 고른 뒤 진행 막대를 채울 때 써요.',
    pro: 'event.loaded 는 읽은 양이고 event.total 은 전체예요. 둘 다 바이트예요. 차례는 loadstart, progress, load, loadend 예요. progress 는 대략 0.05초마다 와서 금방 읽는 파일이면 한 번으로 끝나요. 크롬에서 재 보니 50MB 도 한 번만 왔어요. abort() 를 부르면 load 대신 abort 가 오고 result 는 null 이에요. 컴퓨터 안에서 읽는 정도라서, 서버로 올리는 정도와는 달라요.',
    tips: ['올리는 정도를 보여 주려면 XMLHttpRequest 의 upload 에서 progress 를 들어요.', '아주 큰 파일을 한 번에 읽으면 NotReadableError 가 나기도 해요. blob.slice() 로 나눠 읽으면 막대도 고르게 차요.', '막대를 끝까지 채우는 일은 load 에서 해요. 실패하면 error 가 오니 그때는 까닭을 보여 줘요.'],
    html: `<progress value="0" max="100"></progress>
<span id="out"></span>`,
    code: `const bar = document.querySelector('progress');
const out = document.querySelector('#out');
const reader = new FileReader();

reader.addEventListener('progress', (event) => {
  const percent = Math.round((event.loaded / event.total) * 100);
  bar.value = percent;
  console.log('progress', percent + '%');
});

for (const name of ['loadstart', 'load', 'error', 'loadend']) {
  reader.addEventListener(name, () => console.log(name));
}
reader.addEventListener('load', () => {
  out.textContent = reader.result.byteLength / 1024 / 1024 + 'MB 읽음';
});

// 고른 파일 대신, 1MB 를 스무 번 이어 붙인 것을 읽어요
const oneMB = new Uint8Array(1024 * 1024);
reader.readAsArrayBuffer(new Blob(Array(20).fill(oneMB)));`,
    see: ['file-reader', 'blob-slice', 'xml-http-request', 'html:progress', 'blob-read', 'event-load'],
    kw: '파일 읽기 진행률 퍼센트 로딩 막대 프로그레스 바 loaded total 읽기 취소 abort progress 한 번만 옴',
    mdn: 'Web/API/FileReader/progress_event',
  },
  {
    id: 'data-transfer', name: 'event.dataTransfer', ko: '끌어다 놓는 짐', cat: 'web', lv: 3, kind: 'prop', tok: ['dataTransfer', 'setData', 'getData', 'dropEffect', 'effectAllowed', 'setDragImage'],
    easy: '끌어다 놓을 때 함께 옮기는 짐이에요. 끌기 시작할 때 글이나 주소를 넣고, 놓은 곳에서 꺼내요. 컴퓨터에서 끌어 온 파일도 여기 들어 있어요.',
    pro: 'setData(형식, 글) 로 같은 것을 여러 형식으로 담고 getData(형식) 으로 꺼내요. 파일은 files 에 있어요. 내용은 dragstart 와 drop 에서만 볼 수 있고, 그사이의 dragover 에서는 types 로 어떤 형식이 들었는지만 알아요. effectAllowed 와 dropEffect 를 맞추면 마우스 모양이 복사나 옮기기로 바뀌어요. 둘이 안 맞으면 drop 이 오지 않아요. 붙여넣기의 event.clipboardData 도 같은 객체예요.',
    tips: ["dragover 에서 types.includes('Files') 를 보면 파일을 끌어 왔는지 미리 알 수 있어요.", 'drop 이 끝나면 짐이 비워져요. await 를 쓰기 전에 필요한 글과 파일을 모두 꺼내 둬요.', "주소는 'text/uri-list' 와 'text/plain' 두 형식으로 함께 담아요. 그래야 주소창과 메모장에 다 놓여요."],
    ret: '형식마다 글을 담고 파일도 담는 DataTransfer 객체',
    html: `<p><span id="card" draggable="true">제주</span></p>
<p id="bag">여기에 놓아요</p>`,
    css: `#card {
  padding: 8px 16px;
  background: #ffd65a;
  color: #1b1d22;
  border-radius: 8px;
}

#bag {
  padding: 16px;
  border: 2px dashed #3451c6;
  border-radius: 8px;
}`,
    code: `const card = document.querySelector('#card');
const bag = document.querySelector('#bag');

bag.addEventListener('drop', (event) => {
  event.preventDefault();
  const city = event.dataTransfer.getData('text/plain');
  const files = [...event.dataTransfer.files].map((file) => file.name);
  bag.textContent = \`글: \${city}, 파일: \${files.length}개\`;
  console.log('든 형식:', [...event.dataTransfer.types]);
  console.log('글:', city, '파일:', files);
});

card.addEventListener('dragstart', (event) => {
  event.dataTransfer.setData('text/plain', card.textContent);
  event.dataTransfer.effectAllowed = 'copy';
});
bag.addEventListener('dragover', (event) => {
  event.preventDefault();
  event.dataTransfer.dropEffect = 'copy';
});

// 끌기 전에도 보이게, 글과 파일이 든 짐을 만들어 놓아 봐요
const box = new DataTransfer();
box.setData('text/plain', '부산');
box.items.add(new File(['지도'], '부산-지도.png'));
bag.dispatchEvent(new DragEvent('drop', { dataTransfer: box }));`,
    see: ['event-drag', 'event-drop-files', 'file-list', 'make-file-drop', 'html:attr-draggable', 'clipboard'],
    kw: '드래그 데이터 끌어서 옮기기 드롭 파일 받기 setData getData 빈 문자열 드래그 이미지 바꾸기 커서 모양 clipboardData',
    mdn: 'Web/API/DataTransfer',
  },
  {
    id: 'crypto-encrypt', name: 'crypto.subtle.encrypt()', ko: '열쇠로 글 잠그기', cat: 'web', lv: 3, kind: 'method', tok: ['encrypt', 'decrypt', 'deriveKey'],
    easy: '글이나 파일을 열쇠로 잠가요. 잠근 것은 뜻 모를 바이트로 보이고, 같은 열쇠가 있어야 다시 열 수 있어요.',
    pro: '방법, 열쇠, 바이트를 주면 잠근 바이트를 주는 프로미스가 와요. 글은 TextEncoder 로 바이트로 바꿔서 넣어요. 보통 AES-GCM 을 써요. 잠글 때마다 새로 만든 12바이트 iv 가 필요하고, 열 때도 같은 iv 를 줘요. 결과는 넣은 것보다 16바이트 길어요. 그 꼬리로 누가 건드렸는지 확인해요. 한 바이트라도 바뀌었거나 열쇠가 다르면 decrypt() 가 OperationError 를 내요.',
    tips: ['iv 와 소금(salt)은 비밀이 아니라서 잠근 글 옆에 같이 저장해요. 다만 같은 열쇠에 같은 iv 를 두 번 쓰면 안 돼요.', '비밀번호는 그대로 열쇠가 못 돼요. 예시처럼 PBKDF2 로 수십만 번 돌려서 열쇠로 바꿔요. 그래서 여는 데 조금 걸려요.', '비밀번호를 페이지의 코드에 적어 두면 누구나 볼 수 있어요. 예시와 달리 진짜로는 사람에게 물어봐요.'],
    sig: 'crypto.subtle.encrypt(algorithm, key, data)', params: [['algorithm', "방법과 iv. { name: 'AES-GCM', iv } 처럼 적어요"], ['key', '쓰임에 encrypt 가 든 열쇠'], ['data', '잠글 바이트. 글은 TextEncoder 로 바꿔서 줘요']], ret: '잠근 바이트(ArrayBuffer)를 주는 프로미스',
    html: `<p>잠근 쪽지예요. 비밀번호를 umbrella-7 로 고치면 열려요.</p>
<p id="view"></p>
<input id="pass" value="umbrella-8" aria-label="비밀번호">
<button id="open">열어 보기</button>`,
    css: `#view {
  padding: 12px 14px;
  border-radius: 10px;
  background: #eef2f7;
  overflow-wrap: anywhere;
}`,
    code: `const { subtle } = crypto;
const view = document.querySelector('#view');
const salt = crypto.getRandomValues(new Uint8Array(16));
const way = { name: 'AES-GCM', iv: crypto.getRandomValues(new Uint8Array(12)) };

async function makeKey(password) {
  const word = new TextEncoder().encode(password);
  const use = ['deriveKey'];
  const seed = await subtle.importKey('raw', word, 'PBKDF2', false, use);
  const rule = { name: 'PBKDF2', hash: 'SHA-256', salt, iterations: 600000 };
  const kind = { name: 'AES-GCM', length: 256 };
  return subtle.deriveKey(rule, seed, kind, false, ['encrypt', 'decrypt']);
}

async function start() {
  const memo = new TextEncoder().encode('선물은 귤 모자');
  const locked = await subtle.encrypt(way, await makeKey('umbrella-7'), memo);
  view.textContent = [...new Uint8Array(locked)].join(' ');
  document.querySelector('#open').addEventListener('click', async () => {
    const key = await makeKey(document.querySelector('#pass').value);
    const opened = await subtle.decrypt(way, key, locked).catch(() => null);
    const text = opened && new TextDecoder().decode(opened);
    view.textContent = text ?? '비밀번호가 달라서 안 열려요';
  });
}

if (subtle) start();
else view.textContent = 'https 나 localhost 에서 열면 돼요';`,
    see: ['crypto-generate-key', 'crypto-sign', 'idea-hash-encrypt', 'idea-password-hash', 'get-random-values', 'text-encoder'],
    kw: '암호화 복호화 AES-GCM 비밀번호로 잠그기 PBKDF2 암호 풀기 OperationError 메모 잠금',
    mdn: 'Web/API/SubtleCrypto/encrypt',
  },
  {
    id: 'crypto-sign', name: 'crypto.subtle.sign()', ko: '고치지 못하게 서명하기', cat: 'web', lv: 3, kind: 'method', tok: ['sign', 'verify'],
    easy: '글에 비밀 열쇠로 표시를 남겨요. 나중에 그 표시를 확인하면 글이 한 글자라도 바뀌었는지 알 수 있어요.',
    pro: '비밀 열쇠로 만든 서명 바이트가 프로미스로 와요. 확인은 verify() 에 공개 열쇠, 서명, 글을 줘요. 글이 달라졌으면 오류가 아니라 false 가 와요. 글을 숨겨 주지는 않고, 누가 썼는지와 그대로인지만 알려 줘요. ECDSA 는 서명하는 열쇠와 확인하는 열쇠가 달라서 공개 열쇠는 누구에게 줘도 돼요. HMAC 은 열쇠 하나로 둘 다 해서, 서로 믿는 서버끼리 써요.',
    tips: ['ECDSA 는 같은 글도 서명할 때마다 값이 달라요. 서명 둘을 견주지 말고 verify() 로 확인해요.', 'P-256 서명은 64바이트예요. DER 꼴을 바라는 서버 도구가 많아서, 안 맞으면 먼저 꼴을 봐요.', 'JWT 에 적힌 ES256 이 예시와 같은 방법이에요. HS256 은 HMAC 이에요.'],
    sig: 'crypto.subtle.sign(algorithm, key, data)', params: [['algorithm', "방법. { name: 'ECDSA', hash: 'SHA-256' } 이나 'HMAC'"], ['key', '쓰임에 sign 이 든 열쇠. 짝으로 만든 것은 privateKey'], ['data', '서명할 바이트']], ret: '서명 바이트(ArrayBuffer)를 주는 프로미스',
    html: `<p>서명한 기차표예요. 글자를 하나만 고쳐 보세요.</p>
<input id="ticket" value="부산행 10시 3호차" aria-label="기차표">
<p id="view"></p>`,
    css: `#ticket {
  box-sizing: border-box;
  width: 100%;
  padding: 12px;
  font-size: 18px;
}

#view {
  padding: 12px 14px;
  border-radius: 10px;
  color: #fff;
}

.same {
  background: #1f7a4d;
}

.changed {
  background: #b3261e;
}`,
    code: `const { subtle } = crypto;
const ticket = document.querySelector('#ticket');
const view = document.querySelector('#view');
const bytes = () => new TextEncoder().encode(ticket.value);

async function start() {
  const kind = { name: 'ECDSA', namedCurve: 'P-256' };
  const keys = await subtle.generateKey(kind, false, ['sign', 'verify']);

  // 비밀 열쇠로 서명하고, 남에게 줘도 되는 공개 열쇠로 확인해요
  const way = { name: 'ECDSA', hash: 'SHA-256' };
  const signature = await subtle.sign(way, keys.privateKey, bytes());
  console.log('서명', signature.byteLength + '바이트');

  async function check() {
    const same = await subtle.verify(way, keys.publicKey, signature, bytes());
    view.textContent = same ? '서명한 그대로예요' : '누가 고친 표예요';
    view.className = same ? 'same' : 'changed';
  }
  ticket.addEventListener('input', check);
  check();
}

if (subtle) start();
else view.textContent = 'https 나 localhost 에서 열면 돼요';`,
    see: ['crypto-generate-key', 'crypto-encrypt', 'crypto-subtle', 'idea-jwt', 'idea-hash-encrypt', 'text-encoder'],
    kw: '전자 서명 검증 ECDSA HMAC 위조 막기 공개키 개인키 ES256 verify',
    mdn: 'Web/API/SubtleCrypto/sign',
  },
  {
    id: 'crypto-generate-key', name: 'crypto.subtle.generateKey()', ko: '쓸 열쇠 만들기', cat: 'web', lv: 3, kind: 'method', tok: ['generateKey', 'exportKey', 'importKey', 'CryptoKey'],
    easy: '글을 잠그거나 서명할 때 쓸 열쇠를 브라우저가 무작위로 만들어요. 열쇠의 내용을 꺼내 볼 수 있는지도 이때 정해요.',
    pro: '종류, 꺼내도 되는지(extractable), 쓰임 배열을 줘요. AES 와 HMAC 은 열쇠 하나, ECDSA 와 RSA 는 privateKey 와 publicKey 가 든 짝을 줘요. extractable 이 false 면 exportKey() 가 InvalidAccessError 를 내서, 이 페이지의 코드도 내용을 못 봐요. 공개 열쇠는 늘 꺼낼 수 있어요. 적지 않은 쓰임으로 써도 같은 오류가 나요. 열쇠를 글로 옮길 때는 jwk 꼴로 꺼내고 importKey() 로 되살려요.',
    tips: ['되도록 false 로 만들어요. 나쁜 코드가 끼어들어도 열쇠를 훔쳐 가지 못해요. 그 자리에서 몰래 쓰는 것까지는 못 막아요.', '열쇠를 JSON 으로 바꾸면 빈 객체가 돼요. 꺼내지 말고 그대로 indexedDB 에 넣으면 다음에 또 쓸 수 있어요.', '쓰임을 빈 배열로 주면 SyntaxError 가 나요. 할 일만 골라 적어요.'],
    sig: 'crypto.subtle.generateKey(algorithm, extractable, keyUsages)', params: [['algorithm', "종류와 크기. { name: 'AES-GCM', length: 256 } 처럼 적어요"], ['extractable', 'true 면 exportKey() 로 꺼낼 수 있어요'], ['keyUsages', "쓰임 배열. ['encrypt', 'decrypt'] 나 ['sign', 'verify']"]], ret: '열쇠(CryptoKey)나 열쇠 한 짝을 주는 프로미스',
    html: `<label><input type="checkbox" id="take" checked> 꺼낼 수 있는 열쇠로</label>
<button id="make">열쇠 만들기</button>
<p id="view"></p>`,
    css: `#view {
  padding: 12px 14px;
  border-radius: 10px;
  background: #eef2f7;
  overflow-wrap: anywhere;
}`,
    code: `const rule = { name: 'AES-GCM', length: 256 };
const view = document.querySelector('#view');

async function make() {
  const { subtle } = crypto;
  const canTake = document.querySelector('#take').checked;
  const use = ['encrypt', 'decrypt'];
  const key = await subtle.generateKey(rule, canTake, use);
  console.log(key.type, key.usages);

  try {
    const { k } = await subtle.exportKey('jwk', key);
    view.textContent = k;
  } catch (e) {
    // 볼 수 없어도 잠그고 여는 데는 쓸 수 있어요
    view.textContent = '내용은 볼 수 없는 열쇠예요';
    console.log(e.name);
  }
}

if (crypto.subtle) {
  document.querySelector('#make').addEventListener('click', make);
  make();
} else {
  view.textContent = 'https 나 localhost 에서 열면 돼요';
}`,
    see: ['crypto-encrypt', 'crypto-sign', 'crypto-subtle', 'get-random-values', 'crypto-random-uuid', 'idb-put'],
    kw: '키 생성 암호 키 만들기 비밀키 공개키 exportKey importKey JWK 열쇠 저장',
    mdn: 'Web/API/SubtleCrypto/generateKey',
  },
  {
    id: 'passkey', name: 'PublicKeyCredential', ko: '패스키를 쓸 수 있나 보기', cat: 'web', lv: 3, kind: 'class', tok: ['PublicKeyCredential', 'getClientCapabilities', 'isUserVerifyingPlatformAuthenticatorAvailable', 'parseCreationOptionsFromJSON'],
    easy: '지문이나 얼굴로 들어가는 패스키를 이 브라우저와 기기에서 어디까지 쓸 수 있는지 알려 줘요. 안 되면 단추를 숨길 수 있어요.',
    pro: 'getClientCapabilities() 는 할 수 있는 일마다 true 나 false 를 적어 줘요. 패스키를 만들 때는 서버가 준 설정을 parseCreationOptionsFromJSON() 으로 바꿔 navigator.credentials.create({ publicKey }) 에 넣어요. 그러면 이 꼴의 객체가 와요. JSON.stringify() 로 바꾼 글을 서버에 보내면, 서버는 그 안의 공개 열쇠를 저장해요. 비밀 열쇠는 사이트에 오지 않아서, 서버가 털려도 새어 나갈 비밀번호가 없어요.',
    tips: ['getClientCapabilities() 는 2025년부터 세 브라우저에 다 있어요. 없으면 isUserVerifyingPlatformAuthenticatorAvailable() 로 이 기기만 물어요.', 'https 나 localhost 에서만 돼요. 만든 패스키는 그 도메인에서만 쓰여서, 가짜 사이트에 속아 내줄 일이 없어요.', '서버에서 지운 패스키는 signalUnknownCredential() 로 알려요. 파이어폭스에는 아직 없어요(2026년 12월).'],
    sig: 'PublicKeyCredential.getClientCapabilities()', ret: '일마다 true 나 false 를 적은 객체를 주는 프로미스',
    html: `<p>이 브라우저와 기기에서</p>
<ul id="list"></ul>`,
    css: `#list {
  padding: 0;
  list-style: none;
}

#list li {
  padding: 8px 0;
  border-bottom: 1px solid #dfe3e8;
}

#list li::before {
  display: inline-block;
  width: 1.8em;
  color: #1f7a4d;
  content: '✓';
}

#list .no {
  color: #6b7280;
}

#list .no::before {
  color: #b3261e;
  content: '✕';
}`,
    code: `const names = {
  userVerifyingPlatformAuthenticator: '이 기기의 지문이나 얼굴로 들어가기',
  hybridTransport: '옆에 둔 휴대폰으로 들어가기',
  conditionalGet: '아이디 칸에서 패스키 고르기',
  conditionalCreate: '비밀번호로 들어온 김에 만들어 두기',
  signalUnknownCredential: '지운 패스키를 목록에서 빼기',
};
const list = document.querySelector('#list');

async function show() {
  const able = await PublicKeyCredential.getClientCapabilities();
  for (const [key, label] of Object.entries(names)) {
    const li = document.createElement('li');
    li.textContent = label;
    li.className = able[key] ? 'yes' : 'no';
    list.append(li);
  }
}

// http 로 연 페이지에서는 크롬과 파이어폭스에 PublicKeyCredential 도 없어요
if (window.PublicKeyCredential?.getClientCapabilities) show();
else list.textContent = '이 창에서는 물어볼 수 없어요';`,
    see: ['credentials', 'web-otp', 'crypto-sign', 'idea-two-factor', 'html:auto-username', 'html:make-login', 'html:auto-webauthn'],
    kw: '패스키 등록 만들기 지원 확인 WebAuthn 웹어슨 지문 얼굴 인식 비밀번호 없는 로그인',
    mdn: 'Web/API/PublicKeyCredential',
  },
  {
    id: 'web-otp', name: 'OTPCredential', ko: '문자의 번호 받아 오기', cat: 'web', lv: 3, kind: 'class', norun: true, tok: ['OTPCredential'],
    easy: '문자로 온 인증 번호를 페이지가 받아서 칸에 채워 줘요. 문자를 열어 옮겨 적지 않아도 돼요. 안드로이드의 크롬에서 돼요.',
    pro: 'navigator.credentials.get() 에 otp 를 주면 문자가 올 때까지 기다려요. 문자의 마지막 줄이 @example.com #123456 꼴이고 주소가 이 사이트와 맞아야 해요. 문자가 오면 번호를 사이트에 줄지 묻고, 허락하면 code 에 번호가 든 OTPCredential 이 와요. 기다리는 동안 손으로 적어 보내면 signal 로 그만두게 해요. 그때는 AbortError 가 나요. 2026년 12월까지 사파리와 파이어폭스에는 없어요.',
    tips: ['칸에는 autocomplete="one-time-code" 를 늘 같이 적어요. 아이폰은 이것을 보고 자판 위에 문자의 번호를 띄워 줘요.', '다른 사이트에 끼워 넣은 창(iframe)이라면 바깥 페이지가 allow="otp-credentials" 로 허락해야 해요.', '문자 번호는 가짜 사이트에 속아 적어 주기 쉬워요. 될 수 있으면 패스키를 먼저 권해요.'],
    sig: 'navigator.credentials.get({ otp, signal })', params: [['otp', "{ transport: ['sms'] } 로 적어요"], ['signal', '기다리기를 그만두게 하는 AbortSignal']], ret: 'code 에 번호가 든 OTPCredential 을 주는 프로미스',
    html: `<form>
  <label for="code">문자로 받은 번호</label>
  <input id="code" inputmode="numeric" autocomplete="one-time-code">
  <button>확인</button>
</form>`,
    code: `// 진짜 문자가 와야 해서 이 창에서는 돌릴 수 없어요
const form = document.querySelector('form');
const input = document.querySelector('#code');

async function waitForSms() {
  const stop = new AbortController();
  // 손으로 먼저 적어 보냈으면 더 기다리지 않아요
  form.addEventListener('submit', () => stop.abort(), { once: true });
  const { signal } = stop;
  const otp = { transport: ['sms'] };

  try {
    const message = await navigator.credentials.get({ otp, signal });
    input.value = message.code;
    form.requestSubmit();
  } catch (e) {
    console.log('번호를 받지 못했어요:', e.name);
  }
}

// 없는 브라우저에서는 칸에 손으로 적어요
if ('OTPCredential' in window) waitForSms();`,
    see: ['html:auto-one-time-code', 'make-otp-input', 'passkey', 'abort-controller', 'idea-two-factor', 'html:attr-inputmode'],
    kw: '인증번호 자동 입력 문자 인증 SMS OTP 본인 확인 번호 자동 채우기 웹 오티피',
    mdn: 'Web/API/OTPCredential',
  },
  {
    id: 'trusted-types', name: 'trustedTypes.createPolicy()', ko: '거른 글만 넣게 하기', cat: 'web', lv: 3, kind: 'method', tok: ['trustedTypes', 'createPolicy', 'createHTML'],
    easy: 'innerHTML 처럼 위험한 곳에 아무 글이나 못 넣게 잠가 두고, 내가 만든 함수를 거친 것만 들어가게 해요.',
    pro: "서버가 Content-Security-Policy 헤더에 require-trusted-types-for 'script' 를 적으면 잠겨요. 그때부터 innerHTML 이나 script 의 text 에 글을 바로 넣으면 TypeError 가 나요. createPolicy() 로 만든 정책이 돌려준 TrustedHTML 같은 객체만 들어가요. 정책이 저절로 걸러 주는 것은 없어요. 무엇을 남길지는 함수 안에 직접 적어요. 이름을 default 로 지은 정책은 바로 넣은 글에도 저절로 쓰여서, 오래된 코드를 옮길 때 도움이 돼요.",
    tips: ['글만 보여 줄 때는 textContent 가 먼저예요. 잠겨 있어도 그대로 쓸 수 있어요.', '헤더에 trusted-types memo 도 적으면 memo 라는 정책만 만들 수 있어요. 끼어든 코드가 제 정책을 만드는 것도 막아요.', '처음에는 Content-Security-Policy-Report-Only 로 보내요. 막지는 않고 걸리는 곳만 알려 줘요.'],
    sig: 'trustedTypes.createPolicy(name, rules)', params: [['name', '정책의 이름'], ['rules', 'createHTML, createScript, createScriptURL 함수를 담은 객체']], ret: '정책. policy.createHTML(글) 로 써요',
    html: `<button id="lock">잠그기</button>
<button id="raw">바로 넣기</button>
<button id="safe">정책을 거쳐 넣기</button>
<p id="view">잠그기 전과 뒤에 넣어 보세요.</p>`,
    css: `#view {
  padding: 12px 14px;
  border: 2px solid #2a6fb8;
  border-radius: 10px;
}`,
    code: `const memo = \`<b>제주</b> <img src="x" onerror="console.log('몰래 돌았어요')">\`;
const view = document.querySelector('#view');

// 굵은 글씨만 남기고 다른 태그는 글로 보여 줘요
const policy = window.trustedTypes?.createPolicy('memo', {
  createHTML: (text) => text.replace(/<(?!\\/?b>)/g, '&lt;'),
});
if (!policy) view.textContent = '이 브라우저에는 아직 trustedTypes 가 없어요';

document.querySelector('#lock').addEventListener('click', () => {
  // 진짜로는 서버가 헤더로 보내요. 여기서는 meta 로 대신해요
  const rule = document.createElement('meta');
  rule.httpEquiv = 'Content-Security-Policy';
  rule.content = "require-trusted-types-for 'script'";
  document.head.append(rule);
});

document.querySelector('#raw').addEventListener('click', () => {
  try {
    view.innerHTML = memo;
  } catch (e) {
    view.textContent = '브라우저가 막았어요: ' + e.name;
  }
});

document.querySelector('#safe').addEventListener('click', () => {
  if (policy) view.innerHTML = policy.createHTML(memo);
});`,
    see: ['inner-html', 'sanitizer', 'idea-xss', 'idea-csp', 'csp-violation', 'make-escape-html'],
    kw: 'XSS 막기 신뢰할 수 있는 타입 innerHTML 막힘 TrustedHTML assignment 오류 보안 정책',
    since: 2026, mdn: 'Web/API/TrustedTypePolicyFactory/createPolicy',
  },
  {
    id: 'csp-violation', name: 'securitypolicyviolation', ko: '막혔다고 알리는 이벤트', cat: 'web', lv: 3, kind: 'event', tok: ['securitypolicyviolation', 'effectiveDirective', 'blockedURI'],
    easy: 'CSP 규칙이 사진이나 코드를 막을 때마다 오는 이벤트예요. 무엇이 어느 규칙에 걸렸는지 알 수 있어요.',
    pro: 'document 에서 들어요. effectiveDirective 는 막은 규칙, blockedURI 는 막힌 주소예요. 페이지에 바로 적은 코드가 막히면 blockedURI 가 inline 이에요. disposition 은 정말 막았으면 enforce, Report-Only 라서 알리기만 했으면 report 예요. 막힌 사진은 error 이벤트만, 막힌 fetch 는 TypeError 만 남겨서 까닭을 몰라요. CSP 때문인지는 이 이벤트로 알아요.',
    tips: ['듣기 전에 막힌 것은 다시 알려 주지 않아요. 다른 코드보다 먼저 등록해요.', '막힌 것이 보인다고 규칙부터 풀지 않아요. 브라우저에 깐 확장 프로그램이 넣은 것일 때도 많아요.', '서버에 모을 때는 헤더의 report-to 가 나아요. 페이지의 코드가 막혀도 보고는 가요.'],
    sig: "document.addEventListener('securitypolicyviolation', listener)", params: [['listener', '막힌 것이 있을 때마다 돌 함수. 받는 것은 SecurityPolicyViolationEvent']],
    html: `<button id="lock">규칙 켜기</button>
<button id="photo">사진 붙이기</button>
<button id="load">기온 불러오기</button>
<ul id="list"></ul>`,
    css: `#list {
  padding: 0;
  list-style: none;
}

#list li {
  padding: 10px 14px;
  margin-top: 8px;
  border-left: 4px solid #b3261e;
  background: #fdecea;
}`,
    code: `document.addEventListener('securitypolicyviolation', (event) => {
  const li = document.createElement('li');
  const file = event.blockedURI.split('/').at(-1);
  li.textContent = \`\${event.effectiveDirective} 규칙이 막았어요: \${file}\`;
  document.querySelector('#list').append(li);
  console.log(event.disposition, event.blockedURI);
});

document.querySelector('#lock').addEventListener('click', () => {
  // 진짜로는 서버가 헤더로 보내요. 여기서는 meta 로 대신해요
  const rule = document.createElement('meta');
  rule.httpEquiv = 'Content-Security-Policy';
  rule.content = "img-src 'none'; connect-src 'none'";
  document.head.append(rule);
});

document.querySelector('#photo').addEventListener('click', () => {
  const img = new Image(120);
  img.src = 'mountain.svg';
  img.alt = '눈 덮인 산';
  document.body.append(img);
});

document.querySelector('#load').addEventListener('click', () => {
  // 막힌 fetch 의 오류에는 까닭이 없어요
  fetch('cities.json').catch((e) => console.log(e.name, e.message));
});`,
    see: ['idea-csp', 'header-csp', 'html:meta-csp', 'msg-csp-eval', 'reporting-observer', 'trusted-types'],
    kw: 'CSP 위반 콘텐츠 보안 정책 막힌 사진 스크립트 차단 refused to load 위반 기록 모으기',
    since: 2022, mdn: 'Web/API/Document/securitypolicyviolation_event',
  },
  {
    id: 'reporting-observer', name: 'ReportingObserver', ko: '브라우저의 경고 모으기', cat: 'web', lv: 3, kind: 'class', tok: ['ReportingObserver'],
    easy: '브라우저가 개발자 도구에만 적던 경고를 코드로 받아요. 곧 없어질 기능을 쓰고 있다는 알림 같은 것이에요.',
    pro: '받을 함수를 주고 observe() 로 시작해요. 보고마다 type 과 body 가 있어요. 없어질 기능을 쓰면 deprecation, 브라우저가 느린 것을 막아서면 intervention, CSP 에 걸리면 csp-violation 이에요. buffered 를 true 로 하면 만들기 전에 온 것도 받아요. 보내는 종류는 브라우저마다 달라요. intervention 은 크롬 계열만 보내요. 사파리는 없어질 기능을 알려 주지 않아요. CSP 보고는 사파리와 파이어폭스 모두 정책에 report-to 를 적어야 줘요.',
    tips: ["types: ['deprecation'] 처럼 적으면 그 종류만 받아요.", '브라우저가 새 버전에서 기능을 빼기 전에 미리 알 수 있어요. 방문한 사람들의 보고를 서버로 모아 두면 좋아요.', '콘솔의 경고를 모두 주는 것은 아니에요. 코드의 오류는 error 이벤트로 따로 들어요.'],
    sig: 'new ReportingObserver(callback, options)', params: [['callback', '보고 배열과 자기 자신을 받는 함수'], ['options', '{ types, buffered }. 안 적으면 모든 종류를 지금부터 받아요']], ret: 'observe() 와 disconnect(), takeRecords() 를 가진 객체',
    html: `<button id="old">옛 방법으로 기온 불러오기</button>
<ul id="list"></ul>`,
    css: `#list {
  padding: 0;
  list-style: none;
}

#list li {
  padding: 10px 14px;
  margin-top: 8px;
  border-left: 4px solid #c77700;
  background: #fff4e0;
}

#list:empty::before {
  content: '아직 온 보고가 없어요. 안 보내는 브라우저도 있어요.';
}`,
    code: `const list = document.querySelector('#list');

function show(reports) {
  for (const { type, body } of reports) {
    const li = document.createElement('li');
    li.textContent = \`\${type}: \${body.message ?? body.effectiveDirective}\`;
    list.append(li);
    console.log(type, body.lineNumber + '번째 줄');
  }
}

if ('ReportingObserver' in window) {
  const watcher = new ReportingObserver(show, { buffered: true });
  watcher.observe();
} else {
  list.textContent = '이 브라우저에는 아직 ReportingObserver 가 없어요';
}

document.querySelector('#old').addEventListener('click', () => {
  // 답이 올 때까지 페이지를 통째로 멈추는 옛 방법이라 경고가 나요
  const request = new XMLHttpRequest();
  request.open('GET', 'cities.json', false);
  request.send();
  console.log(JSON.parse(request.responseText).length + '곳의 기온');
});`,
    see: ['csp-violation', 'global-error', 'report-error', 'performance-observer', 'send-beacon', 'xml-http-request'],
    kw: '브라우저 경고 받기 사라질 기능 deprecation 지원 중단 알림 intervention 리포팅 API 보고',
    since: 2026, mdn: 'Web/API/ReportingObserver',
  },
  {
    id: 'perf-navigation', name: 'PerformanceNavigationTiming', ko: '여는 데 걸린 시간', cat: 'web', lv: 3, kind: 'class', tok: ['PerformanceNavigationTiming', 'domInteractive', 'loadEventEnd'],
    easy: '지금 페이지가 열리는 동안 무엇을 언제 마쳤는지 적은 기록이에요. 어디에서 오래 걸렸는지 찾을 때 봐요.',
    pro: "performance.getEntriesByType('navigation') 의 첫 번째예요. 시각은 모두 페이지를 열기 시작한 때부터 센 밀리초예요. responseStart 는 서버의 첫 답, domInteractive 는 HTML 을 다 읽은 때, domContentLoadedEventEnd 는 그 이벤트의 일까지 마친 때, loadEventEnd 는 그림까지 다 받은 때예요. type 은 어떻게 열었는지예요. 새로 열면 navigate, 새로 고치면 reload, 뒤로 가면 back_forward 예요.",
    tips: ['load 이벤트 안에서 보면 loadEventEnd 가 아직 0 이에요. setTimeout 으로 한 박자 뒤에 봐요.', '첫 답까지 길면 서버나 거리가, 그 뒤가 길면 페이지의 코드와 그림이 느린 거예요.', '옛 performance.timing 은 1970년부터 센 시각이라 빼기를 해야 했어요. 이제는 이것을 써요.'],
    sig: "performance.getEntriesByType('navigation')", ret: 'PerformanceNavigationTiming 하나가 든 배열',
    html: `<p>이 미리보기 창이 열린 과정</p>
<ol id="steps"></ol>`,
    css: `#steps {
  padding: 0;
  list-style: none;
}

#steps li {
  margin-bottom: 14px;
}

#steps li::after {
  display: block;
  width: calc(var(--share) * 100%);
  height: 14px;
  margin-top: 6px;
  border-radius: 7px;
  background: linear-gradient(90deg, #7cc4f0, #2a6fb8);
  content: '';
}`,
    code: `const names = {
  responseStart: '서버의 첫 답',
  domInteractive: 'HTML 을 다 읽음',
  domContentLoadedEventEnd: '코드까지 준비됨',
  loadEventEnd: '그림까지 다 받음',
};

function show() {
  const [page] = performance.getEntriesByType('navigation');
  console.log(page.type, Math.round(page.duration) + 'ms');
  for (const [key, label] of Object.entries(names)) {
    const li = document.createElement('li');
    li.textContent = \`\${label} \${page[key].toFixed(1)}ms\`;
    li.style.setProperty('--share', page[key] / page.duration);
    document.querySelector('#steps').append(li);
  }
}

// 다 열린 다음 박자여야 loadEventEnd 가 채워져요
if (document.readyState === 'complete') setTimeout(show);
else window.addEventListener('load', () => setTimeout(show));`,
    see: ['perf-resource', 'performance-now', 'performance-observer', 'event-load', 'event-dom-content-loaded', 'idea-web-vitals'],
    kw: '페이지 로딩 시간 재기 TTFB 첫 바이트 새로 고침인지 확인 performance.timing 대신 로드 속도',
    since: 2021, mdn: 'Web/API/PerformanceNavigationTiming',
  },
  {
    id: 'perf-resource', name: 'PerformanceResourceTiming', ko: '파일마다 걸린 시간', cat: 'web', lv: 3, kind: 'class', tok: ['PerformanceResourceTiming', 'initiatorType', 'transferSize'],
    easy: '페이지가 받은 파일마다 하나씩 남는 기록이에요. 그림이나 fetch 로 받은 자료가 언제 시작해서 얼마나 걸렸는지 알려 줘요.',
    pro: "performance.getEntriesByType('resource') 로 받아요. name 은 주소, initiatorType 은 무엇이 불렀는지(img, link, script, fetch)예요. startTime 에서 responseEnd 까지가 duration 이고, 그 가운데 requestStart 에서 responseStart 까지가 서버를 기다린 시간이에요. transferSize 는 오간 크기라서, 저장해 둔 것을 썼으면 0 이에요. 다른 출처의 파일은 Timing-Allow-Origin 헤더이 없으면 크기와 자세한 시각이 모두 0 이에요.",
    tips: ['처음 250개까지만 쌓여요. 더 필요하면 performance.setResourceTimingBufferSize() 로 늘려요.', '앞으로 받는 것까지 보려면 PerformanceObserver 로 resource 를 들어요.', '막대가 계단처럼 이어지면 차례로 기다리는 거예요. 같이 받아도 되는 것은 한꺼번에 시작해요.'],
    sig: "performance.getEntriesByType('resource')", ret: '받은 파일마다 하나씩, PerformanceResourceTiming 이 든 배열',
    html: `<ol id="bars"></ol>`,
    css: `#bars {
  padding: 0;
  list-style: none;
}

#bars li {
  margin-bottom: 14px;
}

#bars li::after {
  display: block;
  width: max(4px, var(--long) * 100%);
  height: 14px;
  margin-top: 6px;
  margin-left: calc(var(--from) * 100%);
  border-radius: 4px;
  background: #2a6fb8;
  content: '';
}`,
    code: `function draw() {
  const files = performance.getEntriesByType('resource');
  const start = files[0].startTime;
  const total = Math.max(...files.map((f) => f.responseEnd)) - start;
  for (const { name, initiatorType, startTime, duration } of files) {
    const li = document.createElement('li');
    const file = name.split('/').at(-1);
    li.textContent = \`\${file} (\${initiatorType}) \${duration.toFixed(1)}ms\`;
    li.style.setProperty('--from', (startTime - start) / total);
    li.style.setProperty('--long', duration / total);
    document.querySelector('#bars').append(li);
  }
}

function getImage(name) {
  const img = new Image();
  img.src = name;
  return img.decode();
}

async function start() {
  await fetch('cities.json').then((answer) => answer.json());
  // 이 셋은 한꺼번에 시작해서 막대가 나란해요
  await Promise.all(['mountain.svg', 'night.svg', 'weather.svg'].map(getImage));
  draw();
}

start();`,
    see: ['perf-navigation', 'performance-observer', 'promise-all', 'idea-http-cache', 'html:idea-resource-hints', 'fetch'],
    kw: '파일 로딩 시간 네트워크 폭포 워터폴 느린 그림 찾기 캐시 썼는지 확인 리소스 타이밍 크기',
    mdn: 'Web/API/PerformanceResourceTiming',
  },
  {
    id: 'perf-lcp', name: 'largest-contentful-paint', ko: '가장 큰 것이 보인 때', cat: 'web', lv: 3, kind: 'api', tok: ['LargestContentfulPaint'],
    easy: '화면에서 가장 큰 그림이나 글이 언제 보였는지 알려 주는 기록이에요. 사람이 페이지가 다 떴다고 느끼는 때와 비슷해요.',
    pro: '지금까지보다 더 큰 것이 그려질 때마다 PerformanceObserver 에 후보가 하나씩 더 와요. 맨 나중 것이 LCP 예요. 사람이 누르거나 스크롤하면 더는 안 와요. element 는 그 요소, size 는 보인 넓이, url 은 그림의 주소예요. startTime 이 2.5초를 넘지 않으면 좋다고 봐요. 사파리 26.2(2025년 12월)부터 세 브라우저에 다 있어요.',
    tips: ['가장 큰 그림에 loading="lazy" 를 붙이면 오히려 늦어져요. fetchpriority="high" 를 붙여요.', '안 보이는 탭에서 열린 페이지의 값은 버려요. 사람이 탭을 볼 때까지 기다린 시간이 섞여요.', '개발자 도구를 열어 재면 내 빠른 컴퓨터의 값만 나와요. 방문한 사람들의 값을 모아서 봐요.'],
    sig: "observer.observe({ type: 'largest-contentful-paint', buffered: true })",
    html: `<h1>제주 여행 사흘째</h1>
<div id="photo"></div>
<p id="state">안 알려 주는 창이나 브라우저도 있어요.</p>`,
    css: `#photo img {
  display: block;
  width: 100%;
  max-width: 260px;
}

#state {
  font-size: 14px;
}

.biggest {
  outline: 3px solid #d9480f;
  outline-offset: 2px;
}`,
    code: `const type = 'largest-contentful-paint';
const state = document.querySelector('#state');

function mark(paint) {
  state.textContent = paint.startTime.toFixed() + 'ms 에 보였어요';
  document.querySelector('.biggest')?.classList.remove('biggest');
  paint.element?.classList.add('biggest');
  console.log(paint.element?.tagName, paint.size + '제곱 픽셀', paint.url);
}

if (PerformanceObserver.supportedEntryTypes.includes(type)) {
  const watcher = new PerformanceObserver((list) => {
    list.getEntries().forEach(mark);
  });
  watcher.observe({ type, buffered: true });
}

// 큰 사진이 늦게 오면 가장 큰 것이 제목에서 사진으로 바뀌어요
setTimeout(() => {
  const img = new Image();
  img.src = 'mountain.svg';
  img.alt = '눈 덮인 산';
  document.querySelector('#photo').append(img);
}, 1200);`,
    see: ['idea-web-vitals', 'performance-observer', 'perf-event-timing', 'perf-layout-shift', 'html:attr-fetchpriority', 'html:attr-loading'],
    kw: 'LCP 재기 가장 큰 콘텐츠 페이지 속도 첫 화면 느림 큰 사진 코어 웹 바이탈 엘시피',
    since: 2025, mdn: 'Web/API/LargestContentfulPaint',
  },
  {
    id: 'perf-layout-shift', name: 'layout-shift', ko: '화면이 밀린 정도', cat: 'web', lv: 3, kind: 'api', tok: ['LayoutShift', 'hadRecentInput'],
    easy: '이미 그린 글이나 단추가 갑자기 밀려난 정도를 숫자로 알려 줘요. 광고나 사진이 늦게 끼어들 때 커져요.',
    pro: '밀릴 때마다 PerformanceObserver 에 하나씩 와요. value 는 밀린 넓이와 거리로 셈한 값이고, sources 에 밀린 요소와 앞뒤 자리가 있어요. 사람이 누르거나 키를 친 뒤 0.5초 안에 밀린 것은 hadRecentInput 이 true 라서 셈에서 빼요. 가까이 이어진 것끼리 더해서 가장 큰 값이 CLS 예요. 0.1 을 넘지 않으면 좋다고 봐요. 2026년 12월까지 사파리와 파이어폭스에는 없어요.',
    tips: ['그림에는 width 와 height 를 적고, 늦게 오는 것의 자리는 min-height 로 비워 둬요.', 'transform 으로 움직인 것은 밀린 것으로 치지 않아요. 움직임은 top 이나 margin 대신 transform 으로 만들어요.', '개발자 도구의 렌더링 칸에서 밀린 곳을 색으로 칠해 볼 수 있어요.'],
    sig: "observer.observe({ type: 'layout-shift', buffered: true })",
    html: `<button id="push">소식 끼워 넣기</button>
<button id="fill">비워 둔 자리에 넣기</button>
<div id="slot"></div>
<p>제주는 오후부터 비가 와요. 우산을 챙겨요.</p>
<p id="score">밀린 정도 0</p>`,
    css: `#slot {
  min-height: 48px;
  margin: 12px 0;
  border: 2px dashed #9aa5b1;
  border-radius: 10px;
}

.news {
  padding: 12px 14px;
  margin-top: 12px;
  border-radius: 8px;
  background: #ffe3b3;
}

#slot .news {
  margin-top: 0;
}

#score {
  font-size: 22px;
  font-weight: 700;
}`,
    code: `const slot = document.querySelector('#slot');
const score = document.querySelector('#score');
let sum = 0;

function insert(place) {
  // 누른 지 0.5초 안에 밀린 것은 세지 않아서 조금 뒤에 넣어요
  setTimeout(() => {
    const news = document.createElement('div');
    news.className = 'news';
    news.textContent = '강릉 가는 길에 눈이 와요';
    if (place === 'slot') slot.replaceChildren(news);
    else slot.before(news);
  }, 700);
}
document.querySelector('#push').onclick = () => insert('before');
document.querySelector('#fill').onclick = () => insert('slot');

if (PerformanceObserver.supportedEntryTypes.includes('layout-shift')) {
  new PerformanceObserver((list) => {
    for (const shift of list.getEntries()) {
      console.log(shift.value.toFixed(3), shift.hadRecentInput);
      if (!shift.hadRecentInput) sum += shift.value;
    }
    score.textContent = '밀린 정도 ' + sum.toFixed(3);
  }).observe({ type: 'layout-shift' });
} else {
  score.textContent = '이 브라우저는 밀린 정도를 알려 주지 않아요';
}`,
    see: ['idea-web-vitals', 'performance-observer', 'perf-lcp', 'idea-reflow', 'html:attr-width-height', 'perf-event-timing'],
    kw: 'CLS 재기 레이아웃 시프트 화면 덜컥 밀림 광고 때문에 밀림 누적 레이아웃 이동 씨엘에스',
    mdn: 'Web/API/LayoutShift',
  },
  {
    id: 'perf-long-frame', name: 'long-animation-frame', ko: '오래 걸린 화면 찾기', cat: 'web', lv: 3, kind: 'api', tok: ['PerformanceLongAnimationFrameTiming', 'blockingDuration'],
    easy: '화면 한 장을 그리는 데 0.05초가 넘게 걸리면 알려 줘요. 그동안 어떤 코드가 붙잡고 있었는지도 같이 와요.',
    pro: 'duration 은 그 화면에 걸린 시간, blockingDuration 은 그 가운데 50밀리초를 넘겨 붙잡은 시간이에요. 이만큼은 눌러도 답이 늦어요. scripts 에는 5밀리초 넘게 돈 코드가 하나씩 들어 있어요. invoker 는 무엇이 불렀는지, sourceURL 과 sourceFunctionName 은 어느 파일의 어떤 함수인지예요. 예전의 longtask 는 오래 걸렸다는 것만 알려 줘서 까닭을 찾기 어려웠어요. 2026년 12월까지 사파리와 파이어폭스에는 없어요.',
    tips: ['기다려도 되는 일은 잘게 나눠요. setTimeout 이나 scheduler.yield() 로 사이마다 쉬면 화면이 안 멈춰요.', '숫자만 계산하는 큰 일은 Worker 로 보내요. 화면을 그리는 줄과 따로 돌아요.', '남의 도메인에서 온 코드는 자세한 이름이 비어 있을 수 있어요. script 에 crossorigin 을 붙이고 그 서버도 허락하면 보여요.'],
    sig: "observer.observe({ type: 'long-animation-frame', buffered: true })",
    html: `<div id="ball"></div>
<button id="once">한 번에 하기</button>
<button id="split">나눠서 하기</button>
<p>0.05초보다 오래 걸린 화면만 아래에 적혀요.</p>
<ul id="list"></ul>`,
    css: `#ball {
  position: relative;
  width: 28px;
  height: 28px;
  margin-bottom: 16px;
  border-radius: 50%;
  background: #f08c00;
  animation: roll 1.2s ease-in-out infinite alternate;
}

@keyframes roll {
  to {
    left: calc(100% - 28px);
  }
}`,
    code: `const type = 'long-animation-frame';
const list = document.querySelector('#list');

function countRain(ms) {
  const end = performance.now() + ms;
  while (performance.now() < end) Math.sqrt(performance.now());
}

document.querySelector('#once').addEventListener('click', () => {
  countRain(300);
});
document.querySelector('#split').addEventListener('click', () => {
  for (let i = 0; i < 20; i += 1) setTimeout(countRain, i * 30, 15);
});

if (PerformanceObserver.supportedEntryTypes.includes(type)) {
  new PerformanceObserver((frames) => {
    for (const frame of frames.getEntries()) {
      const names = frame.scripts.map((script) => script.invoker);
      const li = document.createElement('li');
      li.textContent = \`\${Math.round(frame.duration)}ms \${names.join(', ')}\`;
      list.append(li);
    }
  }).observe({ type });
} else {
  list.textContent = '이 브라우저는 오래 걸린 화면을 알려 주지 않아요';
}`,
    see: ['performance-observer', 'scheduler', 'web-worker', 'perf-event-timing', 'request-animation-frame', 'event-loop'],
    kw: '화면 버벅임 렉 찾기 멈추는 코드 LoAF longtask 긴 작업 프레임 끊김 메인 스레드 막힘',
    mdn: 'Web/API/PerformanceLongAnimationFrameTiming',
  },
  {
    id: 'perf-event-timing', name: 'PerformanceEventTiming', ko: '누른 뒤 걸린 시간', cat: 'web', lv: 3, kind: 'class', tok: ['PerformanceEventTiming', 'processingStart', 'processingEnd', 'interactionId', 'durationThreshold'],
    easy: '단추를 누르고 화면이 바뀌기까지 걸린 시간을 알려 줘요. 기다림, 코드, 그리기로 나눠서 어디가 느린지 볼 수 있어요.',
    pro: 'PerformanceObserver 에 event 종류를 달라고 해요. startTime 은 누른 때, processingStart 와 processingEnd 는 내 코드가 돈 앞뒤, duration 은 다음 화면이 그려질 때까지예요. duration 은 8밀리초 단위로 어림한 값이에요. 따로 적지 않으면 104밀리초부터 오고, durationThreshold 로 16까지 낮춰요. 한 번 누를 때 같이 생긴 이벤트는 interactionId 가 같아요. 이 시간들로 셈한 것이 INP 이고, 200밀리초를 넘지 않으면 좋아요.',
    tips: ['화면부터 바꾸고 무거운 일은 그 뒤에 해요. setTimeout 이나 scheduler.yield() 로 한 박자 쉬면 duration 이 줄어요.', '스크롤이나 마우스를 움직이는 것은 세지 않아요. 누르기와 키 입력만 INP 에 들어가요.', '사파리 26.2(2025년 12월)부터 세 브라우저에 다 있어요. 그 전 것에서는 아무것도 안 와요.'],
    sig: "observer.observe({ type: 'event', durationThreshold: 16 })",
    html: `<button id="fast">바로 답하기</button>
<button id="slow">일하고 답하기</button>
<div id="bar"><i>기다림</i><i>코드</i><i>그리기</i></div>
<p id="total">단추를 눌러 보세요.</p>
<p>16ms 안에 끝나면 기록이 안 와요.</p>`,
    css: `#bar {
  display: flex;
  height: 44px;
  margin-top: 16px;
}

#bar i {
  display: grid;
  flex: 1 0 auto;
  place-items: center;
  padding: 0 8px;
  color: #fff;
  background: #6b7280;
  font-style: normal;
}

#bar i:nth-child(2) {
  background: #b3261e;
}

#bar i:nth-child(3) {
  background: #2a6fb8;
}`,
    code: `const parts = document.querySelectorAll('#bar i');
const total = document.querySelector('#total');

function show(entry) {
  const wait = entry.processingStart - entry.startTime;
  const work = entry.processingEnd - entry.processingStart;
  const paint = entry.duration - wait - work;
  [wait, work, paint].forEach((ms, i) => {
    parts[i].style.flexGrow = Math.max(ms, 0);
  });
  total.textContent = \`\${entry.duration}ms (코드 \${Math.round(work)}ms)\`;
}

if (!PerformanceObserver.supportedEntryTypes.includes('event')) {
  total.textContent = '이 브라우저는 아직 알려 주지 않아요';
}
new PerformanceObserver((list) => {
  const click = list.getEntries().find((e) => e.name === 'click');
  if (click) show(click);
}).observe({ type: 'event', durationThreshold: 16 });

document.querySelector('#fast').onclick = () => {
  total.textContent = '아직 온 기록이 없어요';
};
document.querySelector('#slow').onclick = () => {
  const end = performance.now() + 200;
  while (performance.now() < end) Math.sqrt(end);
};`,
    see: ['idea-web-vitals', 'performance-observer', 'perf-long-frame', 'scheduler', 'perf-lcp', 'event-click'],
    kw: 'INP 재기 단추 반응 느림 클릭 지연 입력 지연 이벤트 타이밍 코어 웹 바이탈 아이엔피',
    since: 2025, mdn: 'Web/API/PerformanceEventTiming',
  },
] satisfies JsEntry[]

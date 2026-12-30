// 브라우저 기능 셋째 묶음: 권한과 저장 공간, 소리와 영상, 기기, 주소, 그림과 캔버스, 성능, 이동
import type { JsEntry } from '../../types'

export default [
  {
    id: 'permissions-api', name: 'navigator.permissions.query()', ko: '권한 상태 알아보기', cat: 'web', lv: 3, kind: 'method', async: true, tok: ['permissions', 'PermissionStatus'],
    easy: '위치, 카메라, 알림 같은 권한을 사용자가 허락했는지, 막았는지, 아직 묻지 않았는지 알아봐요. 허락 창은 띄우지 않고 상태만 봐요.',
    pro: "query({ name }) 는 PermissionStatus 를 주는 프로미스예요. state 는 'granted'(허락함), 'denied'(막음), 'prompt'(쓰려 하면 물어봄) 가운데 하나예요. 사용자가 설정을 바꾸면 그 객체에서 change 이벤트가 일어나요. 알아볼 수 있는 이름은 브라우저마다 달라서, 모르는 이름이면 TypeError 로 거부돼요. 이것으로 허락을 받지는 못해요. 허락 창은 getCurrentPosition 처럼 그 기능을 쓸 때 떠요.",
    tips: [
      "'denied' 면 그 기능을 다시 불러도 허락 창이 뜨지 않아요. 브라우저 설정에서 바꾸는 길을 알려 줘요.",
      "'clipboard-read' 처럼 크롬에만 있는 이름도 있어요. try...catch 로 TypeError 를 받아요.",
      '사파리는 change 이벤트를 아직 보내지 않아요. 탭에 돌아올 때 다시 물어보는 편이 안전해요.',
    ],
    sig: 'navigator.permissions.query(descriptor)', params: [['descriptor', "{ name: 'geolocation' } 처럼 알아볼 권한의 이름을 담은 객체"]], ret: 'state 와 change 이벤트가 있는 PermissionStatus 를 주는 프로미스',
    html: '<ul id="list"></ul>',
    code: `const list = document.querySelector('#list');
const names = ['geolocation', 'notifications', 'camera', 'clipboard-read'];

async function check(name, li) {
  try {
    const status = await navigator.permissions.query({ name });
    li.textContent = \`\${name}: \${status.state}\`;
    status.addEventListener('change', () => {
      li.textContent = \`\${name}: \${status.state} (바뀜)\`;
    });
  } catch (e) {
    // 이 브라우저가 모르는 이름이면 TypeError 로 거부돼요
    li.textContent = \`\${name}: 알아볼 수 없어요 (\${e.name})\`;
  }
  console.log(li.textContent);
}

// 이 미리보기 창은 권한이 막힌 iframe 이라 denied 가 많이 나와요
for (const name of names) {
  const li = document.createElement('li');
  list.append(li);
  check(name, li);
}`,
    see: ['geolocation', 'notification', 'get-user-media', 'clipboard', 'event-visibility', 'html:attr-allow'],
    kw: '권한 확인 퍼미션 Permissions API PermissionStatus 허락 여부 granted denied prompt 권한 상태 권한 바뀜',
    since: 2022,
    mdn: 'Web/API/Permissions/query',
  },
  {
    id: 'storage-manager', name: 'navigator.storage', ko: '저장 공간 살펴보기', cat: 'web', lv: 3, kind: 'api', norun: true, module: true, async: true, tok: ['StorageManager', 'estimate', 'persist', 'persisted'],
    easy: '이 사이트가 브라우저에 얼마나 저장했고 얼마나 더 쓸 수 있는지 알려 줘요. 저장한 자료를 브라우저가 함부로 지우지 않게 부탁할 수도 있어요.',
    pro: 'estimate() 는 { usage, quota } 를 주는 프로미스로, 쓴 양과 쓸 수 있는 한도를 바이트로 알려 줘요. indexedDB, Cache, OPFS 처럼 출처마다 쓰는 저장소를 더한 값이고, 정확한 값이 아니라 어림값이에요. 공간이 모자라면 브라우저는 오래 안 쓴 사이트의 자료부터 지워요. persist() 는 지우지 말아 달라고 부탁하고, 허락되면 true 를 줘요. 크롬은 사이트를 쓴 정도를 보고 스스로 정하고, 파이어폭스는 사용자에게 물어요.',
    tips: [
      'quota 는 기기의 빈 공간에 따라 달라져요. 정해진 숫자로 짐작하지 말고 그때그때 물어봐요.',
      'persist() 가 false 여도 저장은 돼요. 공간이 모자랄 때 먼저 지워질 수 있다는 뜻이에요.',
      '사파리는 사용자가 7일 동안 사이트를 찾지 않으면 스크립트로 저장한 자료를 지울 수 있어요.',
    ],
    sig: 'navigator.storage.estimate()', ret: '{ usage, quota } 를 주는 프로미스. persist() 와 persisted() 는 참 · 거짓을 주는 프로미스',
    code: `// 이 실행 창은 출처가 없어서 navigator.storage 가 막혀요. 직접 만든 페이지에서 돌려요
const toMB = (bytes) => (bytes / 1024 / 1024).toFixed(1) + 'MB';

const { usage, quota } = await navigator.storage.estimate();
console.log('쓴 양:', toMB(usage), '한도:', toMB(quota));
console.log('쓴 비율:', ((usage / quota) * 100).toFixed(2) + '%');

console.log('지우지 않게 되어 있나요?', await navigator.storage.persisted());
// 크롬은 브라우저가 스스로 정하고, 파이어폭스는 사용자에게 물어요
const kept = await navigator.storage.persist();
console.log('부탁한 결과:', kept);`,
    see: ['indexed-db', 'cache-api', 'opfs', 'local-storage', 'permissions-api'],
    kw: '저장 공간 용량 할당량 quota usage 남은 공간 StorageManager 영구 저장 persist 저장소 지워짐 데이터 삭제',
    since: 2023,
    mdn: 'Web/API/StorageManager',
  },
  {
    id: 'opfs', name: 'navigator.storage.getDirectory()', ko: '브라우저 안 파일 시스템', cat: 'web', lv: 3, kind: 'method', norun: true, module: true, async: true, tok: ['getDirectory', 'getDirectoryHandle', 'getFileHandle', 'createWritable', 'createSyncAccessHandle'],
    easy: '이 사이트만 쓰는 숨은 폴더를 브라우저 안에 만들어요. 그 안에 파일과 폴더를 만들어 읽고 쓰지만, 사용자의 진짜 폴더에는 보이지 않아요.',
    pro: 'OPFS(출처 전용 파일 시스템)는 getDirectory() 가 주는 맨 위 폴더(FileSystemDirectoryHandle)에서 시작해요. getFileHandle(이름, { create: true }) 로 파일을 열거나 만들고, createWritable() 로 쓴 다음 close() 를 불러야 파일에 남아요. 읽을 때는 getFile() 로 File 을 받아요. 워커 안에서는 createSyncAccessHandle() 로 기다림 없이 빠르게 읽고 쓸 수 있어요. 저장 공간은 indexedDB 와 함께 출처마다 셈하고, 모자라면 브라우저가 지울 수 있어요.',
    tips: [
      'close() 를 부르기 전에는 쓴 내용이 파일에 반영되지 않아요. 쓰기를 마치면 꼭 닫아요.',
      '사용자의 폴더에 저장하는 것이 아니에요. 사용자에게 건네려면 내려받기로 줘요.',
      '사파리는 26(2025년)부터 createWritable() 을 써요. 그 전에는 워커의 createSyncAccessHandle() 만 됐어요.',
    ],
    sig: 'navigator.storage.getDirectory()', ret: '맨 위 폴더(FileSystemDirectoryHandle)를 주는 프로미스',
    code: `// 이 실행 창은 출처가 없어서 OPFS 가 막혀요. 직접 만든 페이지에서 돌려요
const root = await navigator.storage.getDirectory();
const trips = await root.getDirectoryHandle('trips', { create: true });

const handle = await trips.getFileHandle('jeju.txt', { create: true });
const writable = await handle.createWritable();
await writable.write('제주 여행 기록\\n첫날: 맑음 18도');
await writable.close();

const file = await handle.getFile();
console.log(file.name, file.size + '바이트');
console.log(await file.text());

for await (const [name, entry] of trips.entries()) {
  console.log(name, entry.kind);
}
await trips.removeEntry('jeju.txt');`,
    see: ['storage-manager', 'indexed-db', 'blob-file', 'web-worker', 'download-file'],
    kw: 'OPFS 출처 전용 파일 시스템 Origin Private File System 파일 저장 파일 쓰기 폴더 FileSystemFileHandle FileSystemDirectoryHandle 브라우저 파일',
    since: 2025,
    mdn: 'Web/API/File_System_API/Origin_private_file_system',
  },
  {
    id: 'media-element', name: 'HTMLMediaElement', ko: '소리와 영상 조종하기', cat: 'web', lv: 2, kind: 'api', tok: ['HTMLMediaElement', 'currentTime', 'duration', 'volume', 'muted', 'playbackRate', 'paused', 'ended', 'buffered', 'preservesPitch'],
    easy: 'audio 와 video 요소를 JS 로 다뤄요. 틀고 멈추고, 원하는 곳으로 옮기고, 소리 크기와 빠르기를 바꿔서 나만의 재생 단추를 만들어요.',
    pro: 'audio 와 video 는 둘 다 HTMLMediaElement 를 이어받아서 쓰는 법이 같아요. currentTime 은 지금 위치(초)이고 값을 넣으면 그 자리로 옮겨 가요. duration 은 전체 길이인데, 파일 정보를 읽기 전에는 NaN 이라 loadedmetadata 뒤에 읽어요. volume 은 0~1 이고 벗어난 값을 넣으면 IndexSizeError 가 나요. playbackRate 는 빠르기로 1 이 보통이에요. paused 는 멈춰 있는지, ended 는 끝까지 틀었는지 알려 줘요.',
    tips: [
      '아이폰과 아이패드에서는 volume 을 바꿔도 소리 크기가 그대로예요. 끄고 켜는 것은 muted 로 해요.',
      'playbackRate 를 바꿔도 소리 높낮이는 그대로예요. 높낮이까지 바꾸려면 preservesPitch 를 false 로 줘요.',
      '단추만 있으면 될 때는 controls 속성으로 브라우저의 단추를 쓰고, 꾸밀 때만 직접 만들어요.',
    ],
    html: `<audio id="sound" src="beep.wav" preload="auto"></audio>
<p>
  <label>
    빠르기
    <select id="rate">
      <option value="1">1배</option>
      <option value="0.5">0.5배</option>
    </select>
  </label>
  <button id="play">틀기</button>
</p>
<p id="out"></p>`,
    code: `const sound = document.querySelector('#sound');
const out = document.querySelector('#out');

function show() {
  const now = sound.currentTime.toFixed(2);
  const all = sound.duration.toFixed(2);
  const rate = sound.playbackRate;
  out.textContent = \`\${now} / \${all}초, \${rate}배, 멈춤: \${sound.paused}\`;
}
// 파일 정보를 이미 읽었으면 바로, 아니면 다 읽은 뒤에 보여 줘요
if (sound.readyState >= 1) show();
else sound.addEventListener('loadedmetadata', show);
sound.addEventListener('timeupdate', show);
sound.addEventListener('ended', () => console.log('ended:', sound.ended));

document.querySelector('#play').addEventListener('click', () => {
  sound.currentTime = 0;
  sound.playbackRate = Number(document.querySelector('#rate').value);
  sound.play();
});

try {
  sound.volume = 2;
} catch (e) {
  console.log('volume 은 0~1 이에요:', e.name, sound.volume);
}`,
    see: ['audio-play', 'event-media', 'web-audio', 'html:audio', 'html:video', 'html:attr-controls', 'barcode-detector', 'msg-play-interrupted'],
    kw: '오디오 비디오 재생 제어 미디어 컨트롤 currentTime duration volume playbackRate 재생 속도 배속 건너뛰기 seek 음소거 muted 플레이어 만들기',
    mdn: 'Web/API/HTMLMediaElement',
  },
  {
    id: 'media-session', name: 'navigator.mediaSession', ko: '잠금 화면 재생 정보', cat: 'web', lv: 3, kind: 'api', tok: ['mediaSession', 'MediaMetadata', 'setActionHandler', 'setPositionState'],
    easy: '음악이나 강의를 틀 때 휴대폰 잠금 화면, 알림 칸, 키보드의 재생 단추에 제목을 보여 줘요. 그 단추를 누르면 할 일도 정해요.',
    pro: "metadata 에 new MediaMetadata({ title, artist, album, artwork }) 를 넣으면 운영체제의 재생 화면에 보여요. setActionHandler('pause', 함수) 처럼 동작마다 할 일을 정하고, 함수 대신 null 을 넣으면 그 동작을 빼요. 브라우저가 모르는 동작 이름이면 TypeError 가 나요. playbackState 와 setPositionState({ duration, position, playbackRate }) 로 재생 상태와 위치를 알려 줘요. 이 정보는 페이지에서 소리가 나는 동안 보여요.",
    tips: [
      'artwork 에 크기가 다른 그림을 여러 개 주면 기기가 알맞은 것을 골라 써요.',
      '모든 동작을 정할 필요는 없어요. play 와 pause 는 정하지 않아도 브라우저가 알아서 틀고 멈춰요.',
      '짧은 효과음에는 쓰지 않아요. 음악, 강의, 팟캐스트처럼 길게 트는 재생에 써요.',
    ],
    html: `<audio id="sound" src="beep.wav" loop></audio>
<button id="toggle">틀고 멈추기</button>
<p id="out">단추를 눌러 틀어 보세요.</p>`,
    code: `const sound = document.querySelector('#sound');
const out = document.querySelector('#out');

navigator.mediaSession.metadata = new MediaMetadata({
  title: '파도 소리',
  artist: '나의 여행 기록',
  album: '제주 여행',
});
console.log('잠금 화면 제목:', navigator.mediaSession.metadata.title);

// 키보드의 재생 단추나 잠금 화면의 단추를 누르면 불려요
navigator.mediaSession.setActionHandler('play', () => sound.play());
navigator.mediaSession.setActionHandler('pause', () => sound.pause());

function sync() {
  const state = sound.paused ? 'paused' : 'playing';
  navigator.mediaSession.playbackState = state;
  out.textContent = \`재생 상태: \${state}\`;
  console.log(state);
}
sound.addEventListener('play', sync);
sound.addEventListener('pause', sync);
document.querySelector('#toggle').addEventListener('click', () => {
  if (sound.paused) sound.play();
  else sound.pause();
});`,
    see: ['media-element', 'audio-play', 'event-media', 'event-keydown', 'html:audio'],
    kw: '미디어 세션 잠금 화면 재생 정보 미디어 키 재생 단추 알림 칸 음악 플레이어 MediaMetadata setActionHandler 앨범 아트 이어폰 단추 블루투스',
    mdn: 'Web/API/Media_Session_API',
  },
  {
    id: 'media-recorder', name: 'MediaRecorder', ko: '녹음하고 녹화하기', cat: 'web', lv: 3, kind: 'class', tok: ['MediaRecorder', 'isTypeSupported', 'captureStream'],
    easy: '카메라, 마이크, 캔버스에서 오는 영상과 소리를 파일로 담아요. 담은 것은 바로 다시 틀어 보거나 내려받게 할 수 있어요.',
    pro: 'new MediaRecorder(stream, { mimeType }) 에 MediaStream 을 넘기고 start() 로 시작해 stop() 으로 끝내요. 담긴 조각은 dataavailable 이벤트의 event.data(Blob)로 오고, stop 이벤트가 오면 모아서 한 파일로 만들어요. start(1000) 처럼 밀리초를 주면 그 간격마다 조각이 와요. 기본 형식은 크롬과 파이어폭스가 WebM, 사파리가 MP4 예요. 원하는 형식은 MediaRecorder.isTypeSupported() 로 먼저 확인해요.',
    tips: [
      '마지막 조각은 stop 이벤트 바로 전에 와요. 파일은 stop 이벤트 안에서 만들어요.',
      '되지 않는 mimeType 을 주면 NotSupportedError 가 나요. isTypeSupported 로 확인한 것만 넣어요.',
      '녹화한 영상은 커요. 다 본 blob: 주소는 URL.revokeObjectURL 로 풀어요.',
    ],
    sig: 'new MediaRecorder(stream, options)', params: [['stream', '담을 MediaStream. getUserMedia 나 canvas.captureStream() 으로 얻어요'], ['options', "{ mimeType: 'video/webm' } 같은 설정. 안 줘도 돼요"]], ret: 'MediaRecorder 객체',
    html: `<canvas id="sky" width="160" height="90"></canvas>
<video id="replay" width="160" height="90" controls></video>
<p id="out">1초 동안 캔버스를 녹화하는 중이에요.</p>`,
    code: `const canvas = document.querySelector('#sky');
const ctx = canvas.getContext('2d');
let x = 0;
// 해가 오른쪽으로 움직이는 그림을 그려요
const timer = setInterval(() => {
  ctx.fillStyle = '#dbe1ff';
  ctx.fillRect(0, 0, 160, 90);
  ctx.fillStyle = '#ffd65a';
  ctx.beginPath();
  ctx.arc(x % 160, 45, 18, 0, Math.PI * 2);
  ctx.fill();
  x += 4;
}, 40);

const recorder = new MediaRecorder(canvas.captureStream(25));
const chunks = [];
recorder.addEventListener('dataavailable', (event) => chunks.push(event.data));
recorder.addEventListener('stop', () => {
  clearInterval(timer);
  // 형식은 받은 조각에서 읽어요 (파이어폭스는 멈추면 recorder.mimeType 이 비어요)
  const video = new Blob(chunks, { type: chunks[0].type });
  document.querySelector('#replay').src = URL.createObjectURL(video);
  document.querySelector('#out').textContent = '다 담았어요. 틀어 보세요.';
  console.log(video.type, video.size + '바이트');
});
recorder.start();
console.log('상태:', recorder.state);
setTimeout(() => recorder.stop(), 1000);`,
    see: ['get-user-media', 'get-display-media', 'canvas-2d', 'blob-file', 'download-file', 'html:video'],
    kw: '녹음 녹화 미디어 레코더 화면 녹화 영상 저장 WebM MP4 dataavailable 캔버스 녹화 captureStream 마이크 녹음 동영상 만들기',
    since: 2021,
    mdn: 'Web/API/MediaRecorder',
  },
  {
    id: 'get-display-media', name: 'getDisplayMedia()', ko: '화면 공유하기', cat: 'web', lv: 3, kind: 'method', manual: true, async: true, tok: ['getDisplayMedia'],
    easy: '사용자가 고른 화면, 창, 탭을 영상으로 받아 와요. 화상 회의의 화면 공유나 화면 녹화를 만들 때 써요.',
    pro: 'navigator.mediaDevices.getDisplayMedia({ video: true }) 는 브라우저의 공유 창을 띄우고, 사용자가 고르면 MediaStream 을 주는 프로미스예요. 무엇을 보낼지는 페이지가 아니라 사용자가 골라요. 사용자가 누른 동작 안에서만 되고, 거절하거나 창을 닫으면 NotAllowedError 로 거부돼요. 브라우저의 공유 중지 단추를 누르면 비디오 트랙에서 ended 이벤트가 일어나요. audio: true 로 소리도 부탁할 수 있지만, 탭이나 시스템 소리를 담는 것은 크롬만 돼요.',
    tips: [
      '안드로이드의 크롬과 파이어폭스에는 화면 공유가 없어요. getDisplayMedia 가 있는지 먼저 확인해요.',
      '공유를 마칠 때는 모든 트랙에 stop() 을 불러요. 그래야 공유 중 표시가 사라져요.',
      'iframe 안에서는 바깥 페이지가 allow="display-capture" 를 줘야 해요.',
    ],
    sig: 'navigator.mediaDevices.getDisplayMedia(options)', params: [['options', '{ video: true, audio: true } 처럼 받을 것. 안 주면 영상만 받아요']], ret: 'MediaStream 을 주는 프로미스',
    html: `<video id="preview" width="240" autoplay playsinline muted></video>
<p>
  <button id="share">화면 공유</button>
  <button id="stop">그만하기</button>
</p>`,
    css: `#preview {
  background: #1b1d22;
  border-radius: 8px;
}`,
    code: `const preview = document.querySelector('#preview');
let stream = null;

document.querySelector('#share').addEventListener('click', async () => {
  if (!navigator.mediaDevices?.getDisplayMedia) {
    return console.log('이 브라우저는 화면 공유를 할 수 없어요');
  }
  try {
    stream = await navigator.mediaDevices.getDisplayMedia({ video: true });
    preview.srcObject = stream;
    const [track] = stream.getVideoTracks();
    console.log('공유하는 것:', track.label);
    // 브라우저의 공유 중지 단추를 눌러도 여기로 와요
    track.addEventListener('ended', () => console.log('공유가 끝났어요'));
  } catch (e) {
    // 이 미리보기 창은 화면 공유를 허락받지 않은 iframe 이라 막혀요
    console.log('공유하지 못했어요:', e.name);
  }
});

document.querySelector('#stop').addEventListener('click', () => {
  stream?.getTracks().forEach((track) => track.stop());
  preview.srcObject = null;
});`,
    see: ['get-user-media', 'media-recorder', 'html:video', 'html:attr-allow', 'event-click'],
    kw: '화면 공유 화면 캡처 스크린 공유 screen share 화면 녹화 탭 공유 창 공유 display-capture 화상 회의 스크린 캡처',
    mdn: 'Web/API/MediaDevices/getDisplayMedia',
  },
  {
    id: 'screen-orientation', name: 'screen.orientation', ko: '화면 방향 알기', cat: 'web', lv: 3, kind: 'api', tok: ['orientation', 'ScreenOrientation'],
    easy: '화면이 가로인지 세로인지, 몇 도 돌아가 있는지 알려 줘요. 기기를 돌릴 때마다 알림을 받고, 휴대폰에서는 한 방향으로 묶어 둘 수도 있어요.',
    pro: "type 은 'portrait-primary', 'landscape-primary' 처럼 방향을, angle 은 기본 방향에서 돌아간 각도(0, 90, 180, 270)를 알려 줘요. 방향이 바뀌면 screen.orientation 에서 change 이벤트가 일어나요. lock('landscape') 는 그 방향으로 묶는 프로미스인데, 대개 휴대폰에서 전체 화면일 때만 되고 그 밖에는 오류로 거부돼요. 사파리에는 lock() 이 없어요. 묶은 것은 unlock() 으로 풀어요.",
    tips: [
      '모양만 바꿀 거라면 CSS 의 @media (orientation: landscape) 로 충분해요.',
      '옛 코드의 window.orientation 과 orientationchange 이벤트는 이제는 쓰지 않아요.',
      '방향을 묶지 못하는 기기가 많아요. 묶이지 않아도 쓸 수 있게 화면을 짜요.',
    ],
    html: `<p id="out"></p>
<button id="lock">가로로 묶기</button>`,
    code: `const out = document.querySelector('#out');

function show() {
  const { type, angle } = screen.orientation;
  out.textContent = \`방향: \${type}, 각도: \${angle}도\`;
  console.log(type, angle);
}
show();
screen.orientation.addEventListener('change', show);

document.querySelector('#lock').addEventListener('click', async () => {
  if (!screen.orientation.lock) {
    return console.log('이 브라우저는 방향을 묶을 수 없어요');
  }
  try {
    await screen.orientation.lock('landscape');
    console.log('가로로 묶었어요');
  } catch (e) {
    // 컴퓨터나 이 미리보기 창처럼 묶을 수 없는 곳에서는 거부돼요
    console.log('묶지 못했어요:', e.name);
  }
});`,
    see: ['css:mq-orientation', 'match-media', 'fullscreen', 'event-resize', 'window-size'],
    kw: '화면 방향 가로 세로 회전 방향 잠금 portrait landscape orientationchange 기기 회전 lock 가로 모드 세로 모드',
    since: 2023,
    mdn: 'Web/API/ScreenOrientation',
  },
  {
    id: 'gamepad', name: 'navigator.getGamepads()', ko: '게임 패드 읽기', cat: 'web', lv: 3, kind: 'method', tok: ['getGamepads', 'gamepadconnected', 'gamepaddisconnected', 'Gamepad'],
    easy: '컴퓨터에 이은 게임 패드의 단추와 막대(스틱)를 읽어요. 웹으로 만든 게임을 패드로 움직이게 할 때 써요.',
    pro: "패드는 이은 뒤 단추를 한 번 누르거나 움직여야 페이지에 보이고, 그때 window 에서 gamepadconnected 이벤트가 일어나요. getGamepads() 는 Gamepad 배열을 주고, 빈 자리는 null 일 수 있어요. 단추를 누를 때마다 이벤트가 오지는 않아서, requestAnimationFrame 으로 화면마다 getGamepads() 를 다시 불러 읽어요. buttons[i].pressed 는 눌렸는지, value 는 얼마나 눌렸는지(0~1), axes 는 막대의 기울기(-1~1)예요. mapping 이 'standard' 면 단추 차례가 표준 배치를 따라요.",
    tips: [
      '패드를 이었어도 단추를 누르기 전에는 안 보여요. 화면에 단추를 눌러 달라고 알려 줘요.',
      '막대는 가만히 있어도 0 이 아닌 작은 값이 나와요. 0.1 아래는 0 으로 쳐요.',
      "mapping 이 'standard' 가 아니면 패드마다 단추 차례가 달라요. 단추를 바꿔 고르는 설정을 둬요.",
    ],
    sig: 'navigator.getGamepads()', ret: 'Gamepad 객체의 배열. 빈 자리는 null 일 수 있어요',
    html: '<p id="out">게임 패드를 잇고 아무 단추나 눌러 보세요.</p>',
    code: `const out = document.querySelector('#out');

window.addEventListener('gamepadconnected', (event) => {
  const pad = event.gamepad;
  console.log('이어졌어요:', pad.index, pad.id, pad.mapping);
  requestAnimationFrame(read);
});
window.addEventListener('gamepaddisconnected', (event) => {
  console.log('떨어졌어요:', event.gamepad.id);
});

function read() {
  const pad = navigator.getGamepads().find((p) => p);
  if (!pad) return;
  const pressed = pad.buttons
    .map((button, i) => (button.pressed ? i : -1))
    .filter((i) => i >= 0);
  // 가만히 있어도 작은 값이 나와서 0.1 아래는 0 으로 쳐요
  const [x, y] = pad.axes.map((v) => (Math.abs(v) < 0.1 ? 0 : v.toFixed(2)));
  const buttons = pressed.join(', ') || '없음';
  out.textContent = \`단추: \${buttons}, 막대: \${x}, \${y}\`;
  requestAnimationFrame(read);
}
const pads = navigator.getGamepads().filter((p) => p);
console.log('지금 보이는 패드:', pads.length);
if (pads.length) requestAnimationFrame(read);`,
    see: ['request-animation-frame', 'event-keydown', 'navigator', 'event-pointer'],
    kw: '게임패드 조이스틱 컨트롤러 패드 게임 Gamepad API 스틱 아날로그 단추 진동 gamepadconnected 게임 조작',
    mdn: 'Web/API/Gamepad_API',
  },
  {
    id: 'pointer-lock', name: 'requestPointerLock()', ko: '마우스 커서 가두기', cat: 'web', lv: 3, kind: 'method', async: true, tok: ['requestPointerLock', 'exitPointerLock', 'pointerLockElement', 'pointerlockchange', 'movementX', 'movementY'],
    easy: '마우스 커서를 숨기고 요소 하나에 가둬요. 커서가 화면 끝에 닿아도 움직인 만큼을 계속 받아서, 3D 게임에서 시점을 돌릴 때 써요.',
    pro: 'el.requestPointerLock() 은 사용자가 누른 때처럼 직접 한 동작 안에서만 돼요. 잠기면 document 에서 pointerlockchange 가, 실패하면 pointerlockerror 가 일어나고 돌려받은 프로미스도 거부돼요(파이어폭스는 152부터). 잠긴 동안은 clientX 같은 위치가 그대로라서 mousemove 의 movementX, movementY 로 움직인 거리를 읽어요. 사용자가 Esc 를 누르면 브라우저가 풀고, 코드로는 document.exitPointerLock() 으로 풀어요. 잠긴 요소는 document.pointerLockElement 로 알아요.',
    tips: [
      'Esc 로 풀었는지는 pointerlockchange 에서 pointerLockElement 가 null 인지로 알아요.',
      'sandbox 를 단 iframe 안에서는 allow-pointer-lock 이 있어야 해요.',
      '아이폰 사파리에는 이 기능이 없어요. 마우스가 없는 기기를 위한 조작법도 함께 둬요.',
    ],
    sig: 'el.requestPointerLock(options)', params: [['options', '{ unadjustedMovement: true } 를 주면 운영체제의 마우스 가속을 빼고 받아요. 안 줘도 돼요']], ret: '잠기면 이행하는 프로미스 (파이어폭스는 152부터)',
    html: `<div id="field">눌러서 마우스를 가둬 보세요. Esc 로 풀어요.</div>
<p id="out"></p>`,
    css: `#field {
  display: grid;
  place-content: center;
  height: 90px;
  border-radius: 8px;
  background: #dbe1ff;
}`,
    code: `const field = document.querySelector('#field');
const out = document.querySelector('#out');
let x = 0;
let y = 0;

field.addEventListener('click', async () => {
  try {
    await field.requestPointerLock();
  } catch (e) {
    // 이 미리보기 창은 sandbox 에 allow-pointer-lock 이 없어서 막혀요
    console.log('가두지 못했어요:', e.name);
  }
});
document.addEventListener('pointerlockchange', () => {
  console.log('잠김:', document.pointerLockElement === field);
});
document.addEventListener('pointerlockerror', () => {
  console.log('pointerlockerror 가 일어났어요');
});

field.addEventListener('mousemove', (event) => {
  if (document.pointerLockElement !== field) return;
  x += event.movementX;
  y += event.movementY;
  out.textContent = \`움직인 거리: \${x}, \${y}\`;
});`,
    see: ['event-mouse', 'event-pointer', 'pointer-capture', 'fullscreen', 'request-animation-frame', 'html:attr-sandbox'],
    kw: '포인터 락 마우스 잠금 커서 숨기기 마우스 가두기 1인칭 시점 회전 movementX movementY pointerlockchange exitPointerLock FPS',
    mdn: 'Web/API/Pointer_Lock_API',
  },
  {
    id: 'url-can-parse', name: 'URL.canParse() · URL.parse()', ko: '주소인지 확인하기', cat: 'web', lv: 2, kind: 'method', tok: ['canParse'],
    easy: '글자가 올바른 주소인지 오류 없이 확인해요. 사용자가 적은 주소를 링크로 쓰기 전에 걸러 낼 때 써요.',
    pro: 'URL.canParse(url, base) 는 new URL() 로 풀 수 있으면 true, 아니면 false 를 줘요. URL.parse(url, base) 는 풀 수 있으면 URL 객체를, 없으면 오류를 던지는 대신 null 을 줘요. 그래서 try...catch 없이 주소를 확인하고 바로 쓸 수 있어요. 둘 다 new URL() 과 같은 규칙으로 풀어서, javascript: 같은 위험한 주소도 올바른 주소로 통과해요. 링크로 쓸 주소는 protocol 까지 확인해요.',
    tips: [
      'canParse 는 2023년, parse 는 2024년에 주요 브라우저에 다 들어왔어요. 옛 브라우저까지 챙기려면 new URL() 을 try...catch 로 감싸요.',
      "'example.com/trips' 처럼 https:// 를 빼고 적은 글자는 주소가 아니에요. 사용자에게 앞부분까지 적게 하거나 붙여 줘요.",
      '되는지만 알면 될 때는 canParse, 풀어서 바로 쓸 때는 parse 가 편해요.',
    ],
    sig: 'URL.canParse(url, base)', params: [['url', '확인할 주소 글자'], ['base', '상대 주소를 풀 때 기준이 되는 주소. 안 줘도 돼요']], ret: 'canParse 는 true 나 false. URL.parse 는 URL 객체나 null',
    code: `const inputs = [
  'https://example.com/trips?city=제주',
  'example.com/trips',
  '/trips/jeju',
  'javascript:alert(1)',
];
for (const text of inputs) {
  console.log(URL.canParse(text), text);
}

// 기준 주소를 함께 주면 상대 주소도 풀려요
console.log(URL.canParse('/trips/jeju', 'https://example.com'));

// URL.parse 는 오류를 던지지 않고 URL 이나 null 을 줘요
const photo = URL.parse('photos/sea.png', 'https://example.com/trips/');
console.log(photo.href);
console.log(URL.parse('제주 여행'));

// 링크로 쓸 주소는 https: 인지까지 확인해요
function safeLink(text) {
  const url = URL.parse(text);
  return url?.protocol === 'https:' ? url.href : null;
}
console.log(safeLink('https://example.com/map'));
console.log(safeLink('javascript:alert(1)'));`,
    see: ['url', 'url-search-params', 'try-catch', 'op-optional-chaining', 'html:input-url', 'html:attr-href'],
    kw: '주소 확인 주소 검사 URL 검사 URL 유효성 링크 확인 올바른 주소 canParse URL.parse 주소 검증 try catch 없이',
    since: 2024,
    mdn: 'Web/API/URL/canParse_static',
  },
  {
    id: 'url-pattern', name: 'URLPattern', ko: '주소 모양 맞춰 보기', cat: 'web', lv: 3, kind: 'class', tok: ['URLPattern'],
    easy: "'/trips/:city' 같은 주소 모양을 정해 두고, 주소가 그 모양에 맞는지와 빈칸에 무엇이 들어왔는지 알아내요. 주소에 따라 다른 화면을 보여 줄 때 써요.",
    pro: "new URLPattern({ pathname: '/trips/:city' }) 처럼 주소의 부분(protocol, hostname, pathname, search 등)마다 모양을 적고, 적지 않은 부분은 아무것이나 받아요. :이름 은 빈칸이고, 뒤에 (\\d+) 처럼 정규식을 붙이면 그 꼴만 받아요. * 는 아무 글자나 받아요. test(url) 은 맞는지만 알려 주고, exec(url) 은 맞으면 부분마다 input 과 groups 를 담은 결과를, 아니면 null 을 줘요. 크롬은 2021년부터 있었지만 파이어폭스 142 와 사파리 26 은 2025년에야 들어와서, 옛 브라우저를 챙기려면 있는지 먼저 확인해요.",
    tips: [
      "글자 안에서는 \\ 를 두 번 적어요. ':day(\\\\d+)' 라고 써야 패턴이 :day(\\d+) 로 읽혀요.",
      "끝의 / 가 있어도 없어도 맞게 하려면 '/trips{/}?' 처럼 { } 로 묶고 ? 를 붙여요.",
      "* 로 받은 값은 groups 에 '0', '1' 같은 번호 이름으로 들어가요.",
    ],
    sig: 'new URLPattern(input, baseURL)', params: [['input', "{ pathname: '/trips/:city' } 처럼 부분별 모양, 또는 'https://example.com/trips/:city' 같은 글자"], ['baseURL', "'/trips/:city' 처럼 앞부분을 뺀 글자를 줄 때 기준이 되는 주소"]], ret: 'test() 와 exec() 를 가진 URLPattern 객체',
    html: '',
    code: `if (typeof URLPattern === 'undefined') {
  console.log('이 브라우저에는 URLPattern 이 없어요');
} else {
  // :이름 은 빈칸이고, (\\d+) 를 붙이면 숫자만 받아요
  const trip = new URLPattern({ pathname: '/trips/:city/:day(\\\\d+)' });
  console.log(trip.test('https://example.com/trips/jeju/2'));
  console.log(trip.test('https://example.com/trips/jeju/둘째날'));

  const found = trip.exec('https://example.com/trips/busan/3?rain=1');
  console.log(found.pathname.groups);
  console.log(found.search.input);

  // 한글은 %EC%A0%9C 처럼 바뀐 채로 와서 풀어 써요
  const ko = trip.exec('https://example.com/trips/제주/1');
  console.log(decodeURIComponent(ko.pathname.groups.city));

  // 글자 하나로 만들 때는 기준 주소를 함께 줘요
  const photo = new URLPattern('/photos/*.png', 'https://example.com');
  console.log(photo.test('https://example.com/photos/sea.png'));
  console.log(photo.test('https://example.com/photos/sea.jpg'));
}`,
    see: ['url', 'url-can-parse', 'regex-groups', 'location', 'navigation-api', 'encode-uri-component'],
    kw: '주소 패턴 라우터 라우팅 주소 맞추기 경로 매칭 path pattern 와일드카드 주소 변수 route 경로 파라미터 :id',
    since: 2025,
    mdn: 'Web/API/URLPattern',
  },
  {
    id: 'blob-read', name: 'blob.text() · bytes() · stream()', ko: 'Blob 내용 읽기', cat: 'web', lv: 3, kind: 'method', async: true, tok: ['bytes', 'arrayBuffer', 'stream'],
    easy: 'Blob 이나 File 에 담긴 내용을 글자, 바이트, 조각 흐름 가운데 알맞은 꼴로 꺼내요. 사용자가 고른 파일을 읽거나 받은 데이터를 살펴볼 때 써요.',
    pro: 'text() 는 UTF-8 글자로, arrayBuffer() 는 ArrayBuffer 로, bytes() 는 Uint8Array 로 읽어 주는 프로미스예요. 셋 다 내용을 한꺼번에 메모리에 올려요. 아주 큰 파일은 stream() 이 주는 ReadableStream 으로 조각(Uint8Array)씩 읽거나, slice(시작, 끝) 로 바이트 범위를 잘라 조금씩 읽어요. Blob 은 바뀌지 않는 값이라 몇 번이고 다시 읽을 수 있어요. bytes() 는 파이어폭스 128 과 사파리 18(2024년)에 이어 크롬 144(2026년)에 들어온 새 기능이라, 없으면 new Uint8Array(await blob.arrayBuffer()) 로 대신해요.',
    tips: [
      "text() 는 늘 UTF-8 로 읽어요. 옛 한글(EUC-KR) 파일은 new TextDecoder('euc-kr') 로 풀어요.",
      'stream() 은 for await...of 로도 돌 수 있지만 사파리는 27(2026년)부터 돼요. 그 전 브라우저까지 챙기려면 getReader() 로 읽어요.',
      'JSON 파일은 new Response(blob).json() 처럼 Response 로 감싸면 바로 풀 수 있어요.',
    ],
    sig: 'blob.bytes()', ret: 'Uint8Array 를 주는 프로미스. text() 는 글자, arrayBuffer() 는 ArrayBuffer 를 주고, stream() 은 ReadableStream 을 바로 줘요',
    code: `const note = new Blob(['제주 맑음\\n', '부산 비\\n'], { type: 'text/plain' });

async function main() {
  console.log(await note.text());

  const buffer = await note.arrayBuffer();
  console.log('ArrayBuffer', buffer.byteLength + '바이트');

  // bytes() 가 없는 브라우저에서는 arrayBuffer 로 대신해요
  const bytes = note.bytes
    ? await note.bytes()
    : new Uint8Array(await note.arrayBuffer());
  console.log('앞 세 바이트:', bytes.slice(0, 3));

  // 큰 파일은 stream 으로 조각씩 읽어요
  const reader = note.stream().getReader();
  let total = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.length;
  }
  console.log('조각으로 읽은 양:', total + '바이트');

  // 한글은 한 글자에 3바이트라서 0~6 바이트는 '제주' 예요
  console.log(await note.slice(0, 6).text());
}
main();`,
    see: ['blob-file', 'file-reader', 'readable-stream', 'text-encoder', 'typed-array', 'response-object', 'array-buffer'],
    kw: '블롭 읽기 파일 내용 읽기 바이트 읽기 bytes arrayBuffer text stream Uint8Array 큰 파일 나눠 읽기 slice 조각 읽기 청크 getReader',
    mdn: 'Web/API/Blob/bytes',
  },
  {
    id: 'clipboard-item', name: 'ClipboardItem', ko: '그림 · 서식 복사하기', cat: 'web', lv: 3, kind: 'class', manual: true, tok: ['ClipboardItem'],
    easy: '글자뿐 아니라 그림이나 꾸민 글(HTML)도 클립보드에 넣어요. 캔버스로 만든 날씨 카드를 복사해서 메신저에 바로 붙여 넣게 할 때 써요.',
    pro: "new ClipboardItem({ 'image/png': blob }) 처럼 형식마다 내용을 담고 navigator.clipboard.write([item]) 으로 넣어요. 값에는 Blob, 글자, 또는 그것을 줄 프로미스를 줄 수 있어요. 사파리는 사용자가 누른 바로 그때 write 를 불러야 해서, 그림을 만드는 데 시간이 걸리면 프로미스째 넘겨요. text/plain, text/html, image/png 는 어느 브라우저나 받고, 다른 형식은 ClipboardItem.supports() 로 확인해요. 파이어폭스는 127(2024년)부터 돼요. 읽을 때는 clipboard.read() 가 ClipboardItem 배열을 주고, getType(형식) 으로 꺼내요.",
    tips: [
      '크롬과 파이어폭스는 한 번에 ClipboardItem 하나만 받아요. 여러 형식은 ClipboardItem 하나에 함께 담아요.',
      '그림은 image/png 로 넣어요. JPEG 는 받지 않는 브라우저가 많으니 canvas.toBlob 으로 PNG 를 만들어요.',
      'text/html 과 text/plain 을 함께 넣으면, 붙여 넣는 곳이 알맞은 쪽을 골라 써요.',
    ],
    sig: 'new ClipboardItem(items)', params: [['items', "{ 'image/png': blob } 처럼 형식과 내용(또는 그 프로미스)의 짝"]], ret: 'ClipboardItem 객체. navigator.clipboard.write([item]) 으로 넣어요',
    html: `<canvas id="card" width="200" height="80"></canvas>
<p><button id="copy">그림 복사</button></p>
<div id="paste" contenteditable="true">여기에 붙여 넣어 보세요</div>`,
    css: `#paste {
  min-height: 90px;
  padding: 8px;
  border: 1px dashed #9aa3b5;
  border-radius: 8px;
}`,
    code: `const card = document.querySelector('#card');
const ctx = card.getContext('2d');
ctx.fillStyle = '#dbe1ff';
ctx.fillRect(0, 0, 200, 80);
ctx.fillStyle = '#1b1d22';
ctx.font = '20px sans-serif';
ctx.fillText('제주 맑음 18도', 20, 48);

document.querySelector('#copy').addEventListener('click', async () => {
  if (typeof ClipboardItem === 'undefined') {
    return console.log('이 브라우저는 그림을 복사할 수 없어요');
  }
  // 그림이 다 만들어지기를 기다리지 않고 프로미스째 넘겨요
  const png = new Promise((resolve) => card.toBlob(resolve, 'image/png'));
  const item = new ClipboardItem({ 'image/png': png });
  try {
    await navigator.clipboard.write([item]);
    console.log('그림을 복사했어요. 아래 칸에 붙여 넣어 보세요.');
  } catch (e) {
    // 권한이 없는 창이거나 이 형식을 받지 않으면 여기로 와요
    console.log('복사하지 못했어요:', e.name);
  }
});`,
    see: ['clipboard', 'canvas-to-blob', 'event-clipboard', 'canvas-2d', 'blob-file', 'html:attr-contenteditable'],
    kw: '그림 복사 이미지 복사 클립보드 이미지 ClipboardItem clipboard.write HTML 복사 서식 복사 image/png 캔버스 복사 사진 복사',
    since: 2024,
    mdn: 'Web/API/ClipboardItem',
  },
  {
    id: 'offscreen-canvas', name: 'OffscreenCanvas', ko: '화면 밖 캔버스', cat: 'web', lv: 3, kind: 'class', tok: ['OffscreenCanvas', 'transferControlToOffscreen', 'convertToBlob', 'transferToImageBitmap'],
    easy: '화면에 붙지 않은 캔버스예요. 워커에서도 그릴 수 있어서, 오래 걸리는 그림을 그리는 동안에도 페이지가 멈추지 않아요.',
    pro: "new OffscreenCanvas(너비, 높이) 는 화면(DOM)에 붙지 않고 메모리에만 있는 캔버스예요. getContext('2d') 로 그리는 법은 보통 캔버스와 같고, window 가 없는 워커 안에서도 만들 수 있어요. 화면의 캔버스를 워커에 맡기려면 canvas.transferControlToOffscreen() 이 주는 값을 postMessage(값, [값]) 처럼 옮겨 보내요. 그러면 워커가 그린 것이 화면에 그대로 나와요. 맡긴 캔버스에 페이지 쪽에서 다시 getContext 를 부르면 InvalidStateError 가 나요. 다 그린 것은 convertToBlob() 으로 Blob, transferToImageBitmap() 으로 ImageBitmap 이 돼요.",
    tips: [
      '워커 안에는 document 가 없어요. 그릴 그림은 createImageBitmap 으로 만들어 postMessage 로 보내 줘요.',
      "보통 캔버스의 toBlob 은 콜백을 받지만 convertToBlob 은 프로미스를 줘요. { type: 'image/jpeg', quality: 0.8 } 도 줄 수 있어요.",
      '사파리는 16.4(2023년)부터 돼요. 가벼운 그림이라면 워커 없이 보통 캔버스로 충분해요.',
    ],
    sig: 'new OffscreenCanvas(width, height)', params: [['width', '가로 픽셀 수'], ['height', '세로 픽셀 수']], ret: 'getContext 로 그릴 수 있는 OffscreenCanvas 객체',
    html: `<canvas id="sky" width="200" height="90"></canvas>
<img id="badge" alt="화면 밖 캔버스로 만든 그림" width="60" height="60">`,
    css: `#sky {
  background: #dbe1ff;
}
#badge:not([src]) {
  display: none;
}`,
    code: `// 워커가 돌릴 코드를 글자로 적어 Blob 주소로 만들어요
const source = \`
  self.onmessage = (event) => {
    const ctx = event.data.getContext('2d');
    ctx.fillStyle = '#ffd65a';
    ctx.beginPath();
    ctx.arc(100, 45, 28, 0, Math.PI * 2);
    ctx.fill();
    self.postMessage('워커가 해를 그렸어요');
  };
\`;
const worker = new Worker(URL.createObjectURL(new Blob([source])));
worker.addEventListener('message', (event) => console.log(event.data));

// 화면의 캔버스를 워커에 맡겨요. 맡긴 뒤에는 여기서 그릴 수 없어요
const sky = document.querySelector('#sky').transferControlToOffscreen();
worker.postMessage(sky, [sky]);

// 화면에 없는 캔버스에 그려서 그림 파일로 만들어요
const badge = new OffscreenCanvas(60, 60);
const pen = badge.getContext('2d');
pen.fillStyle = '#4f6bed';
pen.fillRect(0, 0, 60, 60);
badge.convertToBlob().then((blob) => {
  document.querySelector('#badge').src = URL.createObjectURL(blob);
  console.log(blob.type, blob.size + '바이트');
});`,
    see: ['canvas-2d', 'web-worker', 'post-message', 'canvas-to-blob', 'image-decode', 'request-animation-frame', 'video-decoder'],
    kw: '오프스크린 캔버스 워커에서 그리기 캔버스 워커 화면 밖 그리기 transferControlToOffscreen convertToBlob 무거운 그림 게임 렌더링 백그라운드 그리기',
    since: 2023,
    mdn: 'Web/API/OffscreenCanvas',
  },
  {
    id: 'canvas-to-blob', name: 'canvas.toBlob()', ko: '캔버스를 그림 파일로', cat: 'web', lv: 3, kind: 'method', tok: ['toBlob', 'toDataURL'],
    easy: '캔버스에 그린 것을 PNG 나 JPEG 그림 파일로 만들어요. 만든 그림을 내려받게 하거나 서버로 올릴 때 써요.',
    pro: 'canvas.toBlob(콜백, 형식, 품질) 은 그림을 파일로 만든 뒤 콜백에 Blob 을 넘겨요. 형식을 안 주면 image/png 이고, image/jpeg 와 image/webp 는 품질을 0~1 로 줄 수 있어요. 받지 않는 형식을 달라고 하면 PNG 를 줘요(사파리는 WebP 를 만들지 못해요). 그래서 blob.type 으로 실제 형식을 확인해요. toDataURL(형식, 품질) 은 같은 그림을 data: 주소 글자로 바로 주지만, Base64 라서 3분의 1쯤 커지고 만드는 동안 화면이 멈춰요. 다른 출처의 그림을 그린 캔버스는 더럽혀져서(tainted) 둘 다 SecurityError 가 나요.',
    tips: [
      '내려받게 하려면 URL.createObjectURL(blob) 을 a 요소의 href 에 넣고 download 속성을 붙여요.',
      'OffscreenCanvas 에서는 프로미스를 주는 convertToBlob() 을 써요.',
      '다른 출처의 그림은 img 의 crossorigin 속성과 서버의 CORS 허락이 있어야 캔버스가 더럽혀지지 않아요.',
    ],
    sig: 'canvas.toBlob(callback, type, quality)', params: [['callback', '만든 Blob 을 받을 함수. 만들지 못하면 null 이 와요'], ['type', "'image/png'(기본), 'image/jpeg', 'image/webp' 같은 형식"], ['quality', 'jpeg 와 webp 의 품질. 0~1']], ret: '없음 (undefined). 결과는 콜백으로 와요',
    html: `<canvas id="card" width="200" height="90"></canvas>
<p><a id="save" download="weather-card.png">그림 내려받기</a></p>
<img id="copy" alt="캔버스로 만든 날씨 카드">`,
    css: '#copy:not([src]) { display: none; }',
    code: `const card = document.querySelector('#card');
const ctx = card.getContext('2d');
ctx.fillStyle = '#dbe1ff';
ctx.fillRect(0, 0, 200, 90);
ctx.fillStyle = '#1b1d22';
ctx.font = '20px sans-serif';
ctx.fillText('제주 맑음 18도', 24, 52);

// data: 주소 글자로 바로 받아요
console.log(card.toDataURL().slice(0, 30) + '…');

// Blob 으로 받아서 그림과 내려받기 링크에 써요
card.toBlob((blob) => {
  const url = URL.createObjectURL(blob);
  document.querySelector('#copy').src = url;
  document.querySelector('#save').href = url;
  console.log(blob.type, blob.size + '바이트');
});

// JPEG 는 품질(0~1)을 낮추면 작아져요. 사파리는 webp 대신 PNG 를 줘요
card.toBlob((blob) => console.log(blob.type, blob.size), 'image/jpeg', 0.5);
card.toBlob((blob) => console.log('webp:', blob.type), 'image/webp');`,
    see: ['canvas-2d', 'download-file', 'blob-file', 'clipboard-item', 'offscreen-canvas', 'html:canvas'],
    kw: '캔버스 저장 캔버스 그림 저장 이미지 저장 toBlob toDataURL PNG 만들기 JPEG 품질 이미지 다운로드 캔버스 다운로드 data URL 그림 파일 만들기',
    mdn: 'Web/API/HTMLCanvasElement/toBlob',
  },
  {
    id: 'image-decode', name: 'img.decode() · createImageBitmap()', ko: '그림 미리 풀어 두기', cat: 'web', lv: 3, kind: 'method', async: true, tok: ['decode', 'createImageBitmap', 'ImageBitmap', 'naturalWidth', 'naturalHeight'],
    easy: '그림을 화면에 넣기 전에 미리 풀어(디코딩해) 둬요. 큰 그림을 넣는 순간 화면이 멈칫하거나 반쯤 그려진 그림이 보이는 것을 막아요.',
    pro: 'img.decode() 는 그림을 받아서 그릴 수 있는 픽셀로 다 풀면 이행하는 프로미스예요. 다 푼 뒤에 DOM 에 넣으면 넣는 순간 화면이 멈추지 않아요. 주소가 틀렸거나 풀 수 없는 그림이면 EncodingError 로 거부돼요. createImageBitmap(그림, 설정) 은 img, canvas, Blob 같은 것을 캔버스에 바로 그릴 수 있는 ImageBitmap 으로 풀어 줘요. { resizeWidth, resizeHeight } 를 주면 작게 풀어서 메모리를 아끼고, ImageBitmap 은 워커로 옮겨 보낼 수도 있어요. 다 쓴 ImageBitmap 은 close() 로 메모리를 돌려줘요.',
    tips: [
      'load 이벤트는 받기를 마친 때예요. 그림을 다 푼 뒤를 기다리려면 decode() 를 써요.',
      'HTML 에서는 <img decoding="async"> 로 그림을 따로 풀어도 된다고 알려 줄 수 있어요.',
      'createImageBitmap 은 사파리 15(2021년)부터, 크기를 줄이는 설정은 파이어폭스 98(2022년)부터 돼요.',
    ],
    sig: 'img.decode()', ret: '그림을 다 풀면 이행하는 프로미스. createImageBitmap 은 ImageBitmap 을 주는 프로미스',
    html: `<p id="out">그림을 푸는 중이에요.</p>
<canvas id="small" width="60" height="45"></canvas>`,
    code: `const out = document.querySelector('#out');

async function show() {
  const img = new Image();
  img.src = 'weather.svg';
  img.alt = '해와 구름';
  // 다 풀 때까지 기다렸다가 넣으면 반쯤 그려진 그림이 보이지 않아요
  await img.decode();
  out.after(img);
  out.textContent = '다 풀었어요.';
  console.log('크기:', img.naturalWidth, img.naturalHeight);

  // 작게 풀어서 캔버스에 그려요
  const bitmap = await createImageBitmap(img, {
    resizeWidth: 60,
    resizeHeight: 45,
  });
  document.querySelector('#small').getContext('2d').drawImage(bitmap, 0, 0);
  console.log('ImageBitmap:', bitmap.width, bitmap.height);
  bitmap.close();
  console.log('close 뒤:', bitmap.width);

  const broken = new Image();
  broken.src = 'nothing.png';
  await broken.decode().catch((e) => console.log('풀지 못했어요:', e.name));
}
show();`,
    see: ['event-load', 'canvas-2d', 'offscreen-canvas', 'html:attr-decoding', 'html:attr-loading', 'html:img', 'image-bitmap'],
    kw: '이미지 디코딩 그림 풀기 이미지 미리 불러오기 프리로드 decode createImageBitmap ImageBitmap 이미지 로딩 깜빡임 그림 줄이기 썸네일',
    mdn: 'Web/API/HTMLImageElement/decode',
  },
  {
    id: 'path2d', name: 'Path2D', ko: '캔버스 모양 담아 두기', cat: 'web', lv: 3, kind: 'class', tok: ['Path2D', 'isPointInPath', 'isPointInStroke', 'addPath'],
    easy: '캔버스에 그릴 모양을 객체로 만들어 두고 몇 번이고 다시 그려요. 누른 곳이 그 모양 안인지도 알아낼 수 있어서 캔버스 지도나 놀이에 써요.',
    pro: "new Path2D() 에 moveTo, lineTo, arc, rect 같은 메서드로 모양을 담고 ctx.fill(path), ctx.stroke(path) 로 그려요. new Path2D('M10 10 L90 10 Z') 처럼 SVG 의 d 속성 글자를 그대로 넣을 수도 있어요. ctx.isPointInPath(path, x, y) 는 그 점이 모양 안인지, isPointInStroke 는 선 위인지 알려 줘요. 이때 x, y 는 캔버스 픽셀 좌표라서 마우스 이벤트의 offsetX, offsetY 를 쓰고, CSS 로 캔버스 크기를 바꿨다면 비율을 곱해요. addPath(다른 모양) 로 모양을 합칠 수 있어요.",
    tips: [
      '같은 모양을 여러 번 그릴 때 경로를 다시 짜지 않아도 돼요. 움직이는 그림에서 코드가 짧아져요.',
      "isPointInPath 의 마지막 인수로 'evenodd' 를 주면 가운데가 뚫린 모양도 알맞게 가려내요.",
      '캔버스 그림은 화면 낭독기가 읽지 못해요. 누를 수 있는 곳은 단추나 목록으로도 함께 둬요.',
    ],
    sig: 'new Path2D(path)', params: [['path', "다른 Path2D 나 'M10 10 L90 10 Z' 같은 SVG 경로 글자. 안 주면 빈 모양"]], ret: '모양을 담는 Path2D 객체',
    html: `<canvas id="map" width="240" height="110"></canvas>
<p id="out">지도를 눌러 보세요.</p>`,
    css: `#map {
  background: #dbe1ff;
  border-radius: 8px;
}`,
    code: `const canvas = document.querySelector('#map');
const ctx = canvas.getContext('2d');

// SVG 의 d 속성 글자를 그대로 쓸 수 있어요
const island = new Path2D('M20 80 Q60 20 120 50 T220 70 L200 100 L40 100 Z');
const sun = new Path2D();
sun.arc(190, 30, 18, 0, Math.PI * 2);

ctx.fillStyle = '#7fb77e';
ctx.fill(island);
ctx.fillStyle = '#ffd65a';
ctx.fill(sun);

console.log('해 안:', ctx.isPointInPath(sun, 190, 30));
console.log('섬 안:', ctx.isPointInPath(island, 10, 10));
ctx.lineWidth = 6;
console.log('해의 테두리 위:', ctx.isPointInStroke(sun, 208, 30));

const places = [['해', sun], ['섬', island]];
canvas.addEventListener('click', (event) => {
  const { offsetX: x, offsetY: y } = event;
  const hit = places.find(([, path]) => ctx.isPointInPath(path, x, y));
  const name = hit ? hit[0] : '바다';
  document.querySelector('#out').textContent = \`누른 곳: \${name}\`;
  console.log(x, y, name);
});`,
    see: ['canvas-2d', 'canvas-image-data', 'event-click', 'event-mouse', 'html:svg', 'html:canvas', 'canvas-hit-test'],
    kw: '패스 경로 Path2D 캔버스 모양 클릭 판정 isPointInPath 충돌 판정 SVG path 캔버스 지도 누른 곳 찾기 히트 테스트',
    mdn: 'Web/API/Path2D',
  },
  {
    id: 'canvas-image-data', name: 'getImageData() · putImageData()', ko: '캔버스 픽셀 다루기', cat: 'web', lv: 3, kind: 'method', tok: ['getImageData', 'putImageData', 'createImageData', 'ImageData'],
    easy: '캔버스의 점(픽셀) 하나하나의 색을 숫자로 읽고 바꿔요. 사진을 흑백으로 바꾸거나 색을 뽑아내는 필터를 만들 때 써요.',
    pro: "ctx.getImageData(x, y, 너비, 높이) 는 그 영역의 ImageData 를 줘요. data 는 Uint8ClampedArray 로, 점마다 빨강, 초록, 파랑, 투명도(0~255) 네 칸이 줄줄이 이어져 있어서 (y * 너비 + x) * 4 번째부터가 한 점이에요. 값을 고친 뒤 ctx.putImageData(imageData, x, y) 로 다시 넣어요. putImageData 는 globalAlpha 나 겹치기 설정을 따르지 않고 그대로 덮어써요. 픽셀을 자주 읽는다면 getContext('2d', { willReadFrequently: true }) 로 알려 줘서 빠르게 해요. 다른 출처의 그림을 그린 캔버스에서 읽으면 SecurityError 가 나요.",
    tips: [
      'Uint8ClampedArray 라서 300 을 넣으면 255, -5 를 넣으면 0 이 돼요.',
      '점을 하나씩 따로 읽으면 느려요. 한 번에 받아서 다 고친 뒤 한 번에 putImageData 해요.',
      '빈 픽셀 판은 ctx.createImageData(너비, 높이) 나 new ImageData(너비, 높이) 로 만들어요.',
    ],
    sig: 'ctx.getImageData(x, y, width, height)', params: [['x, y', '읽기 시작할 왼쪽 위 점'], ['width, height', '읽을 너비와 높이']], ret: 'width, height, data 를 가진 ImageData',
    html: `<canvas id="photo" width="200" height="90"></canvas>
<p><button id="gray">흑백으로</button></p>`,
    code: `const canvas = document.querySelector('#photo');
const ctx = canvas.getContext('2d', { willReadFrequently: true });
ctx.fillStyle = '#7fb7ff';
ctx.fillRect(0, 0, 200, 90);
ctx.fillStyle = '#ffd65a';
ctx.fillRect(100, 10, 40, 40);
ctx.fillStyle = '#4f7a5a';
ctx.fillRect(0, 60, 200, 30);

// 점 하나는 [빨강, 초록, 파랑, 투명도] 네 칸이에요
const [r, g, b, a] = ctx.getImageData(120, 20, 1, 1).data;
console.log('해의 색:', r, g, b, a);

document.querySelector('#gray').addEventListener('click', () => {
  const image = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const d = image.data;
  for (let i = 0; i < d.length; i += 4) {
    const avg = (d[i] + d[i + 1] + d[i + 2]) / 3;
    d[i] = avg;
    d[i + 1] = avg;
    d[i + 2] = avg;
  }
  ctx.putImageData(image, 0, 0);
  console.log('흑백으로 바꾼 점:', d.length / 4);
});`,
    see: ['canvas-2d', 'path2d', 'typed-array', 'canvas-to-blob', 'offscreen-canvas', 'html:canvas'],
    kw: '픽셀 이미지 데이터 getImageData putImageData 흑백 필터 사진 필터 색 뽑기 스포이드 Uint8ClampedArray 픽셀 조작 RGBA',
    mdn: 'Web/API/CanvasRenderingContext2D/getImageData',
  },
  {
    id: 'performance-mark', name: 'performance.mark() · measure()', ko: '구간에 이름 붙여 재기', cat: 'web', lv: 3, kind: 'method', tok: ['mark', 'measure', 'getEntriesByName', 'getEntriesByType', 'clearMarks', 'clearMeasures'],
    easy: '코드의 시작과 끝에 이름 붙인 표시를 남기고, 그 사이가 얼마나 걸렸는지 재요. 잰 기록은 나중에 이름으로 다시 꺼내 볼 수 있어요.',
    pro: "performance.mark('이름') 은 지금 시각에 이름표를 남기고 PerformanceMark 를 돌려줘요. performance.measure('이름', '시작 표시', '끝 표시') 는 두 표시 사이를 재서 duration(밀리초)을 담은 PerformanceMeasure 를 줘요. 끝 표시를 빼면 지금까지, 둘 다 빼면 페이지를 연 때부터 재요. 남긴 기록은 getEntriesByName, getEntriesByType('measure') 로 모아 보고 clearMarks, clearMeasures 로 지워요. 둘째 인수에 { detail } 을 주면 기록에 값을 함께 담는데, 파이어폭스는 2022년부터 돼요.",
    tips: [
      '크롬 개발자 도구의 Performance 탭에서 기록하면 mark 와 measure 가 Timings 줄에 그려져요.',
      '기록은 지우기 전까지 쌓여요. 같은 곳을 여러 번 잰다면 다 본 뒤 clearMarks 와 clearMeasures 로 비워요.',
      '값만 빨리 보려면 console.time 이, 나중에 모아 보거나 PerformanceObserver 로 받으려면 mark 가 알맞아요.',
    ],
    sig: 'performance.measure(name, startMark, endMark)', params: [['name', '잰 기록의 이름'], ['startMark', '시작 표시의 이름. 빼면 페이지를 연 때부터'], ['endMark', '끝 표시의 이름. 빼면 지금까지']], ret: 'name, startTime, duration 을 담은 PerformanceMeasure',
    code: `const temps = Array.from({ length: 100000 }, () => Math.random() * 40 - 10);

performance.mark('정렬 시작');
const sorted = temps.toSorted((a, b) => a - b);
performance.mark('정렬 끝', { detail: { count: sorted.length } });

const m = performance.measure('정렬', '정렬 시작', '정렬 끝');
console.log(m.name, m.duration.toFixed(1) + 'ms');

// 남긴 기록은 이름이나 종류로 다시 꺼내요
const [end] = performance.getEntriesByName('정렬 끝');
console.log(end.entryType, end.detail);
console.log('measure 기록:', performance.getEntriesByType('measure').length);

// 다 본 기록은 지워요
performance.clearMarks();
performance.clearMeasures();
console.log('남은 mark:', performance.getEntriesByType('mark').length);`,
    see: ['performance-now', 'console-time', 'performance-observer', 'array-to-sorted', 'request-idle-callback'],
    kw: '성능 측정 시간 재기 mark measure 사용자 타이밍 User Timing 구간 측정 벤치마크 성능 탭 프로파일링 걸린 시간',
    mdn: 'Web/API/Performance/mark',
  },
  {
    id: 'performance-observer', name: 'PerformanceObserver', ko: '성능 기록 받기', cat: 'web', lv: 3, kind: 'class', tok: ['PerformanceObserver', 'supportedEntryTypes'],
    easy: '브라우저가 성능 기록을 남길 때마다 알려 줘요. 페이지의 가장 큰 그림이나 글이 언제 그려졌는지, 잰 구간이 얼마나 걸렸는지 모을 때 써요.',
    pro: "new PerformanceObserver(콜백) 을 만들고 observe({ type: 'measure', buffered: true }) 처럼 받을 종류를 정해요. buffered 를 주면 observe 를 부르기 전에 남은 기록도 함께 와요. 콜백은 list.getEntries() 로 새로 남은 기록을 받아요. 가장 큰 그림이나 글이 그려진 때(largest-contentful-paint, 줄여서 LCP)는 파이어폭스 122(2024년)와 사파리 26.2(2025년)에 들어왔어요. 화면이 밀린 정도(layout-shift)와 화면을 오래 붙잡은 일(longtask)은 크롬만 알려 줘요. 그래서 PerformanceObserver.supportedEntryTypes 로 받을 수 있는 종류를 먼저 확인해요.",
    tips: [
      '받을 수 없는 종류를 observe 하면 오류 없이 아무것도 오지 않아요. supportedEntryTypes 로 먼저 확인해요.',
      'entryTypes 로 여러 종류를 한꺼번에 받을 수도 있지만, 그때는 buffered 를 줘도 앞서 남은 기록이 오지 않아요.',
      '모은 기록을 서버로 보낼 때는 페이지를 떠나는 visibilitychange 에서 sendBeacon 으로 보내요.',
    ],
    sig: 'new PerformanceObserver(callback)', params: [['callback', '기록이 남을 때마다 부를 함수. list.getEntries() 로 새 기록을 받아요']], ret: 'observe() 와 disconnect() 를 가진 PerformanceObserver 객체',
    html: `<h1>제주 여행 사흘째</h1>
<button id="work">기온 정렬하기</button>`,
    code: `const types = PerformanceObserver.supportedEntryTypes;
const canSeeLcp = types.includes('largest-contentful-paint');
console.log('LCP 를 받을 수 있나요?', canSeeLcp);

// 가장 큰 그림이나 글이 그려진 때. 이 미리보기 창에서는 안 오는 브라우저도 있어요
if (canSeeLcp) {
  const lcp = new PerformanceObserver((list) => {
    const last = list.getEntries().at(-1);
    console.log('LCP:', Math.round(last.startTime) + 'ms', last.element);
  });
  lcp.observe({ type: 'largest-contentful-paint', buffered: true });
}

// performance.measure 로 잰 구간이 남을 때마다 받아요
const watcher = new PerformanceObserver((list) => {
  for (const entry of list.getEntries()) {
    console.log(entry.name, entry.duration.toFixed(1) + 'ms');
  }
});
watcher.observe({ type: 'measure', buffered: true });

document.querySelector('#work').addEventListener('click', () => {
  performance.mark('시작');
  const temps = Array.from({ length: 200000 }, () => Math.random());
  temps.sort((a, b) => a - b);
  performance.measure('정렬', '시작');
});`,
    see: ['performance-mark', 'performance-now', 'intersection-observer', 'resize-observer', 'send-beacon', 'event-visibility', 'html:attr-elementtiming'],
    kw: '성능 관찰 웹 바이탈 Core Web Vitals LCP 가장 큰 콘텐츠 CLS INP 성능 모니터링 성능 모으기 longtask 성능 옵저버 퍼포먼스 옵저버',
    mdn: 'Web/API/PerformanceObserver',
  },
  {
    id: 'report-error', name: 'reportError()', ko: '오류 알리고 계속하기', cat: 'web', lv: 3, kind: 'func', tok: ['reportError'],
    easy: "잡은 오류를 '놓친 오류'처럼 널리 알려요. 여러 일을 차례로 하다가 하나가 실패해도, 오류는 남기면서 나머지는 계속할 때 써요.",
    pro: "reportError(오류) 를 부르면 잡지 않은 오류와 똑같이 window 에서 error 이벤트가 일어나고 콘솔에도 오류로 찍혀요. 하지만 던진 것은 아니라서 다음 코드는 그대로 이어져요. 그래서 window.addEventListener('error', …) 로 오류를 모으는 곳에서 try...catch 로 잡은 오류도 함께 받을 수 있어요. 이벤트에서 preventDefault() 를 부르면 콘솔에는 찍히지 않아요. 워커 안에서도 쓸 수 있어요.",
    tips: [
      'console.error(e) 로 찍기만 하면 error 이벤트가 일어나지 않아서, 오류를 모으는 코드가 놓쳐요.',
      '오류를 알린 뒤에도 사용자에게는 무엇이 안 됐는지 화면에 보여 줘요.',
      'catch 안에서 쓸 때는 무엇을 하다가 났는지 알 수 있게 새 Error 로 감싸 cause 를 붙여도 좋아요.',
    ],
    sig: 'reportError(error)', params: [['error', '알릴 오류 값. Error 객체를 주는 게 좋아요']], ret: '없음 (undefined)',
    html: `<button id="run">사진 네 장 밝게 하기</button>
<ul id="list"></ul>`,
    code: `const photos = ['바다', '산', '밤', '시장'];

function brighten(name) {
  if (name === '밤') throw new Error(name + ' 사진이 깨졌어요');
  return name + ' 사진을 밝게 했어요';
}

window.addEventListener('error', (event) => {
  console.log('모은 오류:', event.message);
});

document.querySelector('#run').addEventListener('click', () => {
  const list = document.querySelector('#list');
  list.textContent = '';
  for (const name of photos) {
    const li = document.createElement('li');
    try {
      li.textContent = brighten(name);
    } catch (e) {
      li.textContent = name + ' 사진은 건너뛰었어요';
      // 던지지 않고 알리기만 해서 다음 사진으로 넘어가요
      reportError(e);
    }
    list.append(li);
  }
  console.log('네 장을 모두 봤어요');
});`,
    see: ['global-error', 'try-catch', 'event-error', 'error-cause', 'console-error', 'error-object'],
    kw: '오류 알리기 오류 보고 에러 리포트 오류 모으기 잡은 오류 알리기 reportError 오류 로깅 오류 기록 error 이벤트 계속 실행',
    since: 2022,
    mdn: 'Web/API/Window/reportError',
  },
  {
    id: 'message-channel', name: 'MessageChannel', ko: '둘만의 통로 만들기', cat: 'web', lv: 3, kind: 'class', tok: ['MessageChannel', 'MessagePort', 'port1', 'port2'],
    easy: '두 곳이 둘만 쓰는 통로를 만들어 메시지를 주고받아요. 워커에 물어보고 그 답만 따로 받을 때처럼, 여러 이야기가 섞이지 않게 해요.',
    pro: "new MessageChannel() 은 서로 이어진 MessagePort 둘(port1, port2)을 줘요. 한쪽에서 postMessage 로 보내면 다른 쪽에서 message 이벤트로 받아요. 포트 하나를 worker.postMessage(값, [port2]) 처럼 옮겨 보내면 받은 쪽이 그 통로로 바로 답할 수 있어요. onmessage 에 함수를 넣으면 바로 받기 시작하지만, addEventListener('message', …) 를 쓰면 port.start() 를 불러야 받기 시작해요. 다 쓴 통로는 close() 로 닫아요.",
    tips: [
      '옮겨 보낸 포트는 보낸 쪽에서 더 쓸 수 없어요. 둘 중 하나만 보내고 하나는 남겨 둬요.',
      '부탁마다 새 통로를 만들면, 답이 어느 부탁의 것인지 번호로 짝지을 필요가 없어요.',
      '여러 탭에 한꺼번에 알릴 때는 BroadcastChannel 이 더 간단해요.',
    ],
    sig: 'new MessageChannel()', ret: '서로 이어진 port1 과 port2 를 가진 객체',
    html: `<button id="ask">제주와 부산 날씨 묻기</button>
<p id="out"></p>`,
    code: `const source = \`
  const weather = { 제주: '비 18도', 부산: '맑음 15도' };
  self.onmessage = (event) => {
    const [port] = event.ports;
    // 받은 통로로만 답해요
    port.postMessage(weather[event.data] ?? '모르는 도시');
  };
\`;
const worker = new Worker(URL.createObjectURL(new Blob([source])));

// 부탁할 때마다 새 통로를 만들어서 답이 섞이지 않아요
function ask(city) {
  return new Promise((resolve) => {
    const { port1, port2 } = new MessageChannel();
    port1.onmessage = (event) => {
      resolve(event.data);
      port1.close();
    };
    worker.postMessage(city, [port2]);
  });
}

document.querySelector('#ask').addEventListener('click', async () => {
  const answers = await Promise.all([ask('제주'), ask('부산')]);
  document.querySelector('#out').textContent = answers.join(', ');
  console.log(answers);
});`,
    see: ['post-message', 'web-worker', 'broadcast-channel', 'event-message', 'promise-all', 'structured-clone'],
    kw: '메시지 채널 포트 통로 워커에 묻고 답하기 요청 응답 MessagePort port1 port2 iframe 통신 양방향 통신 둘만의 채널',
    mdn: 'Web/API/MessageChannel',
  },
  {
    id: 'navigation-api', name: 'navigation', ko: '페이지 이동 가로채기', cat: 'web', lv: 3, kind: 'api', norun: true, tok: ['navigation', 'navigate', 'intercept', 'NavigateEvent'],
    easy: '링크를 누르거나 뒤로 가기를 할 때 일어나는 이동을 한곳에서 받아, 페이지를 새로 열지 않고 화면만 바꿔요. 화면이 여러 개인 웹 앱(SPA)을 만들 때 써요.',
    pro: "링크, 폼, 뒤로 가기, 주소 바꾸기로 일어나는 이동을 navigation 의 navigate 이벤트 하나로 받아요. event.intercept({ handler }) 를 부르면 페이지를 새로 받지 않고 handler 가 화면을 그리고, 주소와 방문 기록은 브라우저가 맞춰 줘요. navigation.navigate(주소, { state }) 로 옮겨 가면 committed 와 finished 프로미스를 담은 객체를 줘요. entries() 는 방문 기록 목록이고, 기록마다 getState() 로 넣어 둔 값을 꺼내요. 크롬은 2022년부터 있었고 사파리 26.2(2025년 12월)와 파이어폭스 147(2026년 1월)에 들어왔어요.",
    tips: [
      '다른 출처로 가는 이동은 canIntercept 가 false 라서 가로챌 수 없어요. 그대로 보내요.',
      'history.pushState 와 popstate 로 만들던 이동을 대신해요. 옛 브라우저도 챙기려면 기능이 있는지 먼저 확인해요.',
      '크롬에서는 페이지를 다 열기 전에 부른 navigate() 가 기록을 더하지 않고 지금 기록을 바꿔요. 누른 때처럼 다 연 뒤에 불러요.',
    ],
    code: `// 이 실행 창은 출처가 없어서 navigate 이벤트가 꺼져 있어요. 직접 만든 페이지에서 돌려요
if (!('navigation' in window)) {
  console.log('이 브라우저에는 Navigation API 가 없어요');
} else {
  navigation.addEventListener('navigate', (event) => {
    // 다른 출처로 가거나 # 만 바뀌거나 내려받는 이동은 그대로 둬요
    if (!event.canIntercept || event.hashChange) return;
    if (event.downloadRequest !== null) return;
    const url = new URL(event.destination.url);
    event.intercept({
      async handler() {
        // 보통은 여기서 그 화면의 자료를 받아 와 그려요
        const day = url.searchParams.get('day') ?? 1;
        document.title = \`여행 \${day}일째\`;
        console.log(event.navigationType, document.title);
      },
    });
  });

  // 화면을 누르면 다음 날로 옮겨 가요. 뒤로 가기를 하면 앞 날로 돌아와요
  document.addEventListener('click', async () => {
    const { day = 1 } = navigation.currentEntry.getState() ?? {};
    const state = { day: day + 1 };
    await navigation.navigate('?day=' + state.day, { state }).finished;
    console.log('방문 기록:', navigation.entries().length);
  });
}`,
    see: ['history', 'event-popstate', 'event-hashchange', 'location', 'view-transition', 'url-pattern'],
    kw: '내비게이션 네비게이션 SPA 라우팅 라우터 페이지 이동 가로채기 뒤로 가기 앞으로 가기 navigate intercept 방문 기록 주소 바꾸기',
    since: 2026,
    mdn: 'Web/API/Navigation_API',
  },
  {
    id: 'request-idle-callback', name: 'requestIdleCallback()', ko: '한가할 때 하기', cat: 'web', lv: 3, kind: 'func', tok: ['requestIdleCallback', 'cancelIdleCallback', 'timeRemaining'],
    easy: '브라우저가 바쁘지 않은 틈에 급하지 않은 일을 해요. 통계를 보내거나 다음 화면의 자료를 미리 준비하는 일을, 화면이 버벅이지 않게 조금씩 할 때 써요.',
    pro: 'requestIdleCallback(콜백, { timeout }) 은 화면을 그리고 남은 틈에 콜백을 불러요. 콜백이 받는 deadline 의 timeRemaining() 은 지금 쓸 수 있는 남은 밀리초(길어도 50)예요. 그 안에서 할 만큼만 하고, 남은 일은 다시 requestIdleCallback 으로 이어 가요. 브라우저가 계속 바쁘더라도 { timeout: 2000 } 이면 2초 뒤에는 불러 주고, 이때 didTimeout 이 true 예요. 돌려받은 번호를 cancelIdleCallback 에 넣으면 취소해요. 사파리에는 없어서 setTimeout 으로 대신할 길을 함께 둬요.',
    tips: [
      '콜백 안에서 DOM 을 크게 바꾸지 않아요. 화면을 바꾸는 일은 requestAnimationFrame 에 맡겨요.',
      '꼭 해야 하는 일이면 timeout 을 줘요. 안 주면 브라우저가 바쁜 동안 계속 미뤄질 수 있어요.',
      '큰 일은 작은 조각으로 나눠요. 남은 시간을 넘기는 조각 하나가 화면을 멈추게 해요.',
    ],
    sig: 'requestIdleCallback(callback, options)', params: [['callback', '한가할 때 부를 함수. deadline 을 받아요'], ['options', '{ timeout: 2000 } 처럼 늦어도 이때까지는 부를 밀리초. 안 줘도 돼요']], ret: '취소할 때 쓰는 번호. cancelIdleCallback 에 넣어요',
    html: '',
    code: `// 사파리에는 requestIdleCallback 이 없어서 setTimeout 으로 대신해요
const whenIdle = (callback) => {
  if ('requestIdleCallback' in window) {
    return requestIdleCallback(callback, { timeout: 2000 });
  }
  return setTimeout(() => {
    const start = performance.now();
    const timeRemaining = () => 50 - (performance.now() - start);
    callback({ didTimeout: false, timeRemaining });
  }, 1);
};

const photos = ['바다', '산', '시장', '항구', '숲', '야경'];

function sortPhotos(deadline) {
  // 남은 시간이 있는 만큼만 하고, 나머지는 다음 틈으로 미뤄요
  while (photos.length && deadline.timeRemaining() > 1) {
    console.log('정리했어요:', photos.shift());
  }
  if (photos.length) whenIdle(sortPhotos);
  else console.log('남은 사진이 없어요');
}

whenIdle(sortPhotos);
console.log('급한 일을 먼저 해요');`,
    see: ['request-animation-frame', 'set-timeout', 'queue-microtask', 'event-loop', 'performance-now', 'send-beacon', 'scheduler'],
    kw: '한가할 때 실행 유휴 시간 idle 백그라운드 작업 미루기 나중에 하기 requestIdleCallback timeRemaining 작업 나누기 버벅임 줄이기',
    mdn: 'Web/API/Window/requestIdleCallback',
  },
  {
    id: 'navigator-language', name: 'navigator.language', ko: '사용자의 언어', cat: 'web', lv: 2, kind: 'prop', tok: ['language', 'languages', 'languagechange'],
    easy: '사용자가 브라우저에 정해 둔 언어를 알려 줘요. 날짜와 숫자를 그 언어의 꼴로 보여 주거나, 준비한 번역 가운데 알맞은 것을 고를 때 써요.',
    pro: "navigator.language 는 가장 먼저 고른 언어 태그('ko-KR', 'en' 등)이고, navigator.languages 는 고른 차례대로 담은 배열이에요. 이 배열을 new Intl.DateTimeFormat(navigator.languages) 처럼 Intl 에 그대로 넘기면 사용자에게 맞는 꼴이 돼요. 태그에는 지역이 붙기도 하니, 준비한 언어와 견줄 때는 new Intl.Locale(태그).language 로 언어만 꺼내요. 사용자가 설정을 바꾸면 window 에서 languagechange 가 일어나요.",
    tips: [
      "'ko' 와 'ko-KR' 은 다른 글자예요. 언어를 견줄 때 === 로만 견주지 않아요.",
      '언어로 나라나 시간대를 짐작하지 않아요. 시간대는 Intl.DateTimeFormat().resolvedOptions().timeZone 으로 알아요.',
      'html 요소의 lang 은 페이지가 어떤 언어인지, navigator.language 는 사용자가 원하는 언어가 무엇인지예요.',
    ],
    html: '<p id="today"></p>',
    code: `console.log(navigator.language);
console.log(navigator.languages);

// 준비한 언어 가운데 사용자가 먼저 고른 것을 찾아요
const ready = ['ko', 'en', 'ja'];
const found = navigator.languages
  .map((tag) => new Intl.Locale(tag).language)
  .find((language) => ready.includes(language));
console.log('보여 줄 언어:', found ?? 'en');

// 날짜는 사용자의 언어 꼴로 바로 보여 줄 수 있어요
const format = new Intl.DateTimeFormat(navigator.languages, {
  dateStyle: 'full',
});
const today = document.querySelector('#today');
today.textContent = format.format(new Date());
console.log(today.textContent);

window.addEventListener('languagechange', () => {
  console.log('언어가 바뀌었어요:', navigator.language);
});`,
    see: ['navigator', 'intl-locale', 'intl-date-time-format', 'to-locale-string', 'html:attr-lang', 'html:idea-i18n'],
    kw: '언어 설정 사용자 언어 브라우저 언어 국제화 다국어 로케일 locale language languages languagechange ko-KR 언어 감지 번역 고르기',
    mdn: 'Web/API/Navigator/language',
  },
] satisfies JsEntry[]

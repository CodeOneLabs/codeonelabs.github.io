import { catalog, defaultLook, loadArt, drawAvatar, drawBalloon, drawEffect, normalizeColor } from './avatar.js';

const fields = ['character', 'color', 'garment', 'costume', 'balloon', 'effect', 'level'];
const TITLE = '크아 키우기 · 나의 붐힐 캐릭터';
const FONT = '"Gmarket Sans", "GmarketSans", "Apple SD Gothic Neo", sans-serif';
const memories = [
  '빌리지 시계탑에서 만나자!',
  '그때 그 방, 아직 한 자리 비었어.',
  '한 판만 더 하고 가자던 우리.',
  '물방울에 갇히면 네가 구해 줬잖아.',
  '접속하자마자 네 닉네임부터 찾았어.',
  '레디 눌렀어. 이번에도 같은 팀이지?',
];
let lastMemory = -1;
function nextMemory() {
  // Draw once per photo. Skip the last line if the player takes another shot.
  const count = memories.length;
  const offset = lastMemory < 0 ? 0 : lastMemory + 1;
  const choices = lastMemory < 0 ? count : count - 1;
  lastMemory = (offset + Math.floor(Math.random() * choices)) % count;
  return memories[lastMemory];
}
const cardImages = new Map();
function cardImage(path) {
  if (!cardImages.has(path)) {
    const loading = new Promise((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = () => reject(new Error('카드 이미지를 불러오지 못했어요.'));
      image.src = new URL(path, import.meta.url).href;
    }).catch(error => { cardImages.delete(path); throw error; });
    cardImages.set(path, loading);
  }
  return cardImages.get(path);
}

function cleanNickname(value) {
  const nickname = typeof value === 'string' ? value.normalize('NFC') : '';
  return Array.from(nickname.replace(/[\u0000-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069]/g, '').trim())
    .slice(0, 12).join('') || defaultLook.nickname || '붐힐친구';
}

export function cleanLook(value) {
  const look = { ...defaultLook, nickname: cleanNickname(value?.nickname) };
  for (const field of fields) {
    const options = catalog[field] || [];
    const raw = String(value?.[field]);
    // The first preview offered Lv.999 as the maximum.
    let id = raw;
    if (field === 'level' && raw === '999') id = '450';
    if (field === 'color') id = normalizeColor(raw, look.character);
    const selected = options.find(option => String(option.id) === id);
    if (selected && (!selected.characters || selected.characters.includes(look.character))) look[field] = selected.id;
  }
  return look;
}

export function readSharedLook() {
  try {
    const hash = window.location.hash.slice(1);
    if (hash.length > 2000) return null;
    const raw = new URLSearchParams(hash).get('look');
    if (!raw) return null;
    const value = JSON.parse(raw);
    if (!value || typeof value !== 'object' || Array.isArray(value) || value.v !== 1) return null;
    return cleanLook(value);
  } catch {
    return null;
  }
}

export function getLookURL(value) {
  const look = cleanLook(value);
  const payload = { v: 1, nickname: look.nickname };
  for (const field of fields) payload[field] = look[field];
  const url = new URL(window.location.href);
  url.hash = new URLSearchParams({ look: JSON.stringify(payload) }).toString();
  return url.href;
}

function writeText(ctx, value, x, y, maxWidth, size, color, align = 'left', weight = 700) {
  ctx.textAlign = align;
  ctx.font = weight + ' ' + size + 'px ' + FONT;
  if (ctx.measureText(value).width > maxWidth) {
    size = Math.floor(size * maxWidth / ctx.measureText(value).width);
    ctx.font = weight + ' ' + size + 'px ' + FONT;
  }
  ctx.fillStyle = color;
  ctx.fillText(value, x, y);
}

function freezeScene(source) {
  if (!source?.width || !source?.height || typeof source.getContext !== 'function') return null;
  const snapshot = document.createElement('canvas');
  snapshot.width = source.width;
  snapshot.height = source.height;
  const context = snapshot.getContext('2d');
  if (!context) throw new Error('광장 사진을 만들 수 없는 브라우저예요.');
  context.drawImage(source, 0, 0);
  return snapshot;
}

export async function buildCard(value, stageCanvas) {
  // Copy before loading art or fonts so movement and explosions cannot change the shared frame.
  const scene = freezeScene(stageCanvas);
  const look = cleanLook(value);
  const [replay, logo] = await Promise.all([
    cardImage('./assets/share/replay.png'), cardImage('./assets/ui/logo.webp?v=2'),
    scene ? null : loadArt(),
  ]);
  if (document.fonts?.ready) await document.fonts.ready;
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1920;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('이미지를 만들 수 없는 브라우저예요.');

  const backdrop = ctx.createLinearGradient(0, 0, 0, canvas.height);
  backdrop.addColorStop(0, '#214d83');
  backdrop.addColorStop(1, '#112e58');
  ctx.fillStyle = backdrop;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const logoWidth = 486;
  const logoHeight = logoWidth * logo.height / logo.width;
  ctx.drawImage(logo, (canvas.width - logoWidth) / 2, 154 - logoHeight / 2, logoWidth, logoHeight);

  // Keep the caption, square exposure and signature in separate bands of the print.
  ctx.beginPath();
  ctx.roundRect(44, 307, 992, 1310, 32);
  ctx.fillStyle = '#fffdf6';
  ctx.fill();
  writeText(ctx, nextMemory(), 540, 414, 892, 44, '#294b67', 'center');

  const photo = { x: 76, y: 478, size: 928 };
  ctx.save();
  ctx.beginPath();
  ctx.rect(photo.x, photo.y, photo.size, photo.size);
  ctx.clip();
  ctx.imageSmoothingEnabled = false;
  if (scene) {
    const side = Math.min(scene.width, scene.height);
    ctx.drawImage(scene, (scene.width - side) / 2, (scene.height - side) / 2, side, side,
      photo.x, photo.y, photo.size, photo.size);
  } else {
    ctx.fillStyle = '#d8f3f9';
    ctx.fillRect(photo.x, photo.y, photo.size, photo.size);
    drawEffect(ctx, look, 472, 1228, 480, .86);
    drawAvatar(ctx, look, 472, 1228, 480);
    drawBalloon(ctx, look, 795, 1240, 180, .36);
  }
  ctx.restore();
  writeText(ctx, look.nickname, 540, 1544, 880, 73, '#183b59', 'center', 800);

  const replayWidth = 221;
  ctx.drawImage(replay, (1080 - replayWidth) / 2, 1680, replayWidth, replayWidth * replay.height / replay.width);
  writeText(ctx, 'REPLAY No. RL-26G-BH-PD9KZ-X', 540, 1768, 940, 23, '#eaf6ff', 'center');
  writeText(ctx, '본 콘텐츠는 ㈜넥슨코리아의 IP를 활용하여 제작된 2차 창작물이며,', 540, 1820, 948, 23, '#e4f1f8', 'center', 500);
  writeText(ctx, '㈜넥슨코리아의 공식적인 입장을 대변하지 않습니다.', 540, 1855, 948, 23, '#e4f1f8', 'center', 500);
  writeText(ctx, '© NEXON Korea Corp. & MeMe Games.', 540, 1899, 948, 22, '#e4f1f8', 'center', 500);
  return canvas;
}

async function getCardFile(value, stageCanvas) {
  const look = cleanLook(value);
  const canvas = await buildCard(look, stageCanvas);
  const blob = await new Promise((resolve, reject) => {
    canvas.toBlob(result => result ? resolve(result) : reject(new Error('이미지를 저장하지 못했어요.')), 'image/png');
  });
  const filename = `${look.nickname.replace(/[\\/:*?"<>|]/g, '') || 'boomhill'}-boomhill.png`;
  const file = new File([blob], filename, { type: 'image/png' });
  return file;
}

function download(file) {
  const url = URL.createObjectURL(file);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = file.name;
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60_000);
}

export async function copyLookLink(value) {
  const url = getLookURL(value);
  try {
    await navigator.clipboard.writeText(url);
    return '내 캐릭터 링크를 복사했어요.';
  } catch {
    const input = document.createElement('textarea');
    const previousFocus = document.activeElement;
    input.value = url;
    input.setAttribute('readonly', '');
    input.style.cssText = 'position:fixed;left:-9999px;top:0;';
    document.body.append(input);
    input.select();
    let copied = false;
    try { copied = document.execCommand('copy'); } catch { /* Browser may deny clipboard access. */ }
    input.remove();
    previousFocus?.focus({ preventScroll: true });
    return copied ? '내 캐릭터 링크를 복사했어요.' : '링크 복사가 허용되지 않았어요. 브라우저의 공유 메뉴를 이용해 주세요.';
  }
}

export async function saveCard(value, stageCanvas) {
  try {
    download(await getCardFile(value, stageCanvas));
    return '캐릭터 이미지를 저장했어요. 인스타그램 스토리에 올려보세요!';
  } catch {
    return '이미지를 만들지 못했어요. 잠시 후 다시 시도해 주세요.';
  }
}

// Prepare the PNG before the send click so the native share sheet retains its user gesture.
export async function prepareKakaoCard(look, stageCanvas) {
  const file = await getCardFile(look, stageCanvas);
  const files = [file];
  const canShare = Boolean(navigator.share && navigator.canShare?.({ files }));
  return {
    file,
    canShare,
    async send() {
      if (canShare) {
        try {
          await navigator.share({ files });
          return '';
        } catch (error) {
          if (error.name === 'AbortError') return '';
        }
      }
      download(file);
      return '저장한 PNG를 카카오톡 대화방에 첨부해 주세요.';
    },
    save() { download(file); },
  };
}

export async function shareKakaoLink(value) {
  const look = cleanLook(value);
  if (typeof navigator.share === 'function') {
    try {
      await navigator.share({ title: TITLE, text: `${look.nickname}의 크아 캐릭터를 만나봐!`, url: getLookURL(look) });
      return '공유창에서 캐릭터 링크를 전달했어요.';
    } catch (error) {
      if (error.name === 'AbortError') return '';
    }
  }
  const status = await copyLookLink(look);
  return status === '내 캐릭터 링크를 복사했어요.' ? '링크를 복사했어요. 카카오톡 대화창에 붙여넣어 주세요.' : status;
}

export async function shareInstagram(value, stageCanvas) {
  try {
    const file = await getCardFile(value, stageCanvas);
    if (typeof navigator.share === 'function' && typeof navigator.canShare === 'function' && navigator.canShare({ files: [file] })) {
      try {
        await navigator.share({ files: [file], title: TITLE });
        return '공유창에서 인스타그램을 선택해 스토리에 올려보세요.';
      } catch (error) {
        if (error.name === 'AbortError') return '';
      }
    }
    download(file);
    return '스토리 이미지를 저장했어요. 인스타그램에서 이 이미지를 선택해 주세요.';
  } catch {
    return '이미지를 만들지 못했어요. 잠시 후 다시 시도해 주세요.';
  }
}

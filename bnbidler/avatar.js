import { garments, loadGarments, drawGarment } from './garments.js';

const assetRoot = new URL('./assets/avatar/', import.meta.url);

export const catalog = {
  character: [
    { id: 'bazzi', name: '배찌' },
    { id: 'dao', name: '다오' },
    { id: 'marid', name: '마리드' },
    { id: 'dizni', name: '디지니' },
    { id: 'uni', name: '우니' },
    { id: 'mos', name: '모스' },
    { id: 'ethi', name: '에띠' },
    { id: 'kephi', name: '케피' },
  ],
  // Team A–H order and center colors from the original lobby selector.
  color: [
    { id: 'p1', name: '1P', hex: '#fc0000', hue: 0 },
    { id: 'p2', name: '2P', hex: '#ffc70f', hue: 46 },
    { id: 'p3', name: '3P', hex: '#ff9500', hue: 35.0588 },
    { id: 'p4', name: '4P', hex: '#7ac608', hue: 84 },
    { id: 'p5', name: '5P', hex: '#00c4cc', hue: 182.3529 },
    { id: 'p6', name: '6P', hex: '#006eed', hue: 212.1519 },
    { id: 'p7', name: '7P', hex: '#781ee6', hue: 267 },
    { id: 'p8', name: '8P', hex: '#fb00a8', hue: 319.8406 },
  ],
  garment: garments,
  costume: [
    {"id": "none", "name": "기본 코디"},
    {"id": "crown", "name": "만렙 왕관", "layers": ["CharDeco_A0222"]},
    {"id": "frog", "name": "개구리 모자", "layers": ["CharDeco_A0193"]},
    {"id": "cat", "name": "검은 고양이", "layers": ["CharDeco_A0109"]},
    {"id": "duck", "name": "아기오리 모자", "layers": ["CharDeco_A0320"]},
    {"id": "CharDeco_A0154", "name": "토끼방울모자", "layers": ["CharDeco_A0154"]},
    {"id": "CharDeco_A0322", "name": "고양이 스냅백", "layers": ["CharDeco_A0322"]},
    {"id": "CharDeco_A0055", "name": "나비 더듬이", "layers": ["CharDeco_A0055"]},
    {"id": "CharDeco_A0067", "name": "럭셔리 헌팅캡", "layers": ["CharDeco_A0067"]},
    {"id": "CharDeco_A0164", "name": "상어모자", "layers": ["CharDeco_A0164"]},
    {"id": "CharDeco_A0077", "name": "러브 키세스", "layers": ["CharDeco_A0077"]},
    {"id": "CharDeco_A0267", "name": "여우귀 모자", "layers": ["CharDeco_A0267"]},
    {"id": "CharDeco_A0386", "name": "키세쓰 모자", "layers": ["CharDeco_A0386"]},
    {"id": "CharDeco_D0106", "name": "아기오리가방", "layers": ["CharDeco_D0106"]},
    {"id": "CharDeco_D0105", "name": "와팬 가방", "layers": ["CharDeco_D0105"]},
    {"id": "CharDeco_D0016", "name": "럭셔리 바바리", "layers": ["CharDeco_D0016"]},
    {"id": "CharDeco_D3021", "name": "핑크토끼 가방", "layers": ["CharDeco_D3021"]},
    {"id": "CharDeco_D3007", "name": "갬성집시 통기타", "layers": ["CharDeco_D3007"]},
    {"id": "CharDeco_D0042", "name": "블루밍 백팩", "layers": ["CharDeco_D0042"]},
    {"id": "CharDeco_D3008", "name": "호랑이 망토", "layers": ["CharDeco_D3008"]},
    {"id": "CharDeco_D0026", "name": "고대영웅의 망토", "layers": ["CharDeco_D0026"]},
    {"id": "CharDeco_D0111", "name": "브랜드 스트랩 가방", "layers": ["CharDeco_D0111"]},
    {"id": "CharDeco_D0039", "name": "만렙망또", "layers": ["CharDeco_D0039"]},
    {"id": "CharDeco_D0101", "name": "도깨비검", "layers": ["CharDeco_D0101"]},
    {"id": "CharDeco_D0018", "name": "전투배낭", "layers": ["CharDeco_D0018"]},
    {"id": "set-A0154-D0106", "name": "토끼방울모자 + 아기오리가방", "layers": ["CharDeco_A0154", "CharDeco_D0106"]},
    {"id": "set-A0322-D0105", "name": "고양이 스냅백 + 와팬 가방", "layers": ["CharDeco_A0322", "CharDeco_D0105"]},
    {"id": "set-A0055-D0016", "name": "나비 더듬이 + 럭셔리 바바리", "layers": ["CharDeco_A0055", "CharDeco_D0016"]},
    {"id": "set-A0193-D3021", "name": "개구리 모자 + 핑크토끼 가방", "layers": ["CharDeco_A0193", "CharDeco_D3021"]},
    {"id": "set-A0067-D3007", "name": "럭셔리 헌팅캡 + 갬성집시 통기타", "layers": ["CharDeco_A0067", "CharDeco_D3007"]},
    {"id": "set-A0164-D0042", "name": "상어모자 + 블루밍 백팩", "layers": ["CharDeco_A0164", "CharDeco_D0042"]},
    {"id": "set-A0077-D3008", "name": "러브 키세스 + 호랑이 망토", "layers": ["CharDeco_A0077", "CharDeco_D3008"]},
    {"id": "set-A0109-D0026", "name": "검은 고양이 + 고대영웅의 망토", "layers": ["CharDeco_A0109", "CharDeco_D0026"]},
    {"id": "set-A0267-D0111", "name": "여우귀 모자 + 브랜드 스트랩 가방", "layers": ["CharDeco_A0267", "CharDeco_D0111"]},
    {"id": "set-A0320-D0039", "name": "아기오리모자 + 만렙망또", "layers": ["CharDeco_A0320", "CharDeco_D0039"]},
    {"id": "set-A0386-D0101", "name": "키세쓰 모자 + 도깨비검", "layers": ["CharDeco_A0386", "CharDeco_D0101"]},
    {"id": "set-A0222-D0018", "name": "만렙왕관 + 전투배낭", "layers": ["CharDeco_A0222", "CharDeco_D0018"]},
  ],
  effect: [
    { id: 'none', name: '기본' },
    { id: 'swoosh', name: '샤샤샥' },
    { id: 'star', name: '별빛 반짝' },
    { id: 'heart', name: '하트 둥둥' },
    { id: 'bubble', name: '보글보글' },
  ],
  level: Array.from({ length: 450 }, (_, index) => {
    const value = index + 1;
    return { id: String(value), name: `Lv.${value}`, value };
  }),
};

export const defaultLook = {
  character: 'bazzi', color: 'p1', costume: 'none', garment: 'none',
  effect: 'none', level: '1', nickname: '붐힐새내기',
};

const images = new Map();
const paintedSheets = new Map();
let metadata;
let loading;

function imageFile(name, root = assetRoot) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => { images.set(name, image); resolve(image); };
    image.onerror = () => reject(new Error(`캐릭터 이미지를 불러오지 못했어요: ${name}`));
    image.src = new URL(`${name}.png`, root).href;
  });
}

export function loadArt() {
  if (!loading) {
    loading = Promise.all([
      loadGarments(),
      fetch(new URL('sprites.json', assetRoot)).then(response => {
        if (!response.ok) throw new Error('캐릭터 정보를 불러오지 못했어요.');
        return response.json();
      }).then(data => { metadata = data; }),
      ...['costumes', ...catalog.character.map(item => item.id), 'classic'].map(name => imageFile(name)),
      imageFile('medals', new URL('./assets/ranks/', import.meta.url)),
    ]).catch(error => { loading = null; throw error; });
  }
  return loading;
}

function selected(category, id) {
  return catalog[category].find(item => item.id === String(id)) || catalog[category][0];
}

// Preserve links and saved outfits created before the lobby slot colors were added.
export function normalizeColor(color, character) {
  if (color === 'original') return character === 'dao' ? 'p6' : 'p1';
  const legacy = { ocean: 'p6', mint: 'p5', violet: 'p7', sunshine: 'p2', rose: 'p8' };
  const id = legacy[color] || color;
  return catalog.color.some(option => option.id === id) ? id : 'p1';
}

// The original actor sheets encode the dyeable clothing in a red palette.
// Keep warm skin, brown hair, black outlines and low-saturation highlights intact.
function dyedSheet(source, color, character, assetId = character) {
  const slot = normalizeColor(color, character);
  const hue = selected('color', slot).hue;
  if (slot === 'p1') return source;
  const key = `${assetId}:${hue}`;
  if (paintedSheets.has(key)) return paintedSheets.get(key);
  const canvas = document.createElement('canvas');
  canvas.width = source.width;
  canvas.height = source.height;
  const context = canvas.getContext('2d', { willReadFrequently: true });
  context.drawImage(source, 0, 0);
  const bitmap = context.getImageData(0, 0, canvas.width, canvas.height);
  const h = hue / 60;
  for (let index = 0; index < bitmap.data.length; index += 4) {
    const red = bitmap.data[index] / 255;
    const green = bitmap.data[index + 1] / 255;
    const blue = bitmap.data[index + 2] / 255;
    const maximum = Math.max(red, green, blue);
    const minimum = Math.min(red, green, blue);
    const chroma = maximum - minimum;
    if (!bitmap.data[index + 3] || red < green * 1.32 || red < blue * 1.32 || chroma < .14) continue;
    const originalHue = (green - blue) / chroma;
    if (originalHue > .34 || originalHue < -.34) continue;
    const cross = chroma * (1 - Math.abs(h % 2 - 1));
    const ramp = [[chroma, cross, 0], [cross, chroma, 0], [0, chroma, cross],
      [0, cross, chroma], [cross, 0, chroma], [chroma, 0, cross]][Math.floor(h) % 6];
    for (let channel = 0; channel < 3; channel++) bitmap.data[index + channel] = Math.round((ramp[channel] + minimum) * 255);
  }
  context.putImageData(bitmap, 0, 0);
  if (paintedSheets.size >= 48) paintedSheets.delete(paintedSheets.keys().next().value);
  paintedSheets.set(key, canvas);
  return canvas;
}

function costumePoses(look, direction, frame) {
  const layers = selected('costume', look.costume).layers || [];
  return layers.map(id => metadata.costumes[id]?.[direction * 5 + frame]).filter(Boolean);
}

/** Draw a character with feet at (x,y). size is its visible native body height. */
export function drawAvatar(ctx, look, x, y, size, { direction = 'down', walk = 0, time = 0 } = {}) {
  if (!metadata) return;
  const character = selected('character', look.character).id;
  const row = Math.max(0, ['down', 'left', 'right', 'up'].indexOf(direction));
  const frame = walk ? ((Math.floor(time * 9) % 5) + 5) % 5 : 0;
  const scale = size / metadata.characters[character].height;
  const left = x - 32 * scale;
  const top = y - 74 * scale;
  const poses = costumePoses(look, row, frame);
  const drawCostume = pose => {
    ctx.drawImage(images.get('costumes'), pose.x, pose.y, pose.w, pose.h,
      left + pose.left * scale, top + pose.top * scale, pose.w * scale, pose.h * scale);
  };
  ctx.save();
  ctx.imageSmoothingEnabled = false;
  for (const pose of poses) if (pose.behindBody) drawCostume(pose);
  ctx.drawImage(dyedSheet(images.get(character), look.color, character), frame * 64, row * 80, 64, 80,
    left, top, 64 * scale, 80 * scale);
  drawGarment(ctx, look, left, top, scale, row, frame, dyedSheet);
  for (const pose of poses) if (!pose.behindBody) drawCostume(pose);
  ctx.restore();
}

/** Draw the basic animated water balloon, bottom centered at (x,y). */
export function drawBalloon(ctx, x, y, size, time = 0) {
  if (!metadata) return;
  const id = 'classic';
  const animation = metadata.balloons[id];
  const duration = animation.durationsMs.reduce((sum, ms) => sum + ms, 0);
  let elapsed = ((time * 1000) % duration + duration) % duration;
  let index = 0;
  while (index < animation.frames - 1 && elapsed >= animation.durationsMs[index]) {
    elapsed -= animation.durationsMs[index++];
  }
  const rect = animation.visibleFrames[index];
  // Keep one scale for the whole cycle, so native squash frames never inflate in width.
  const scale = size / animation.visibleWidth;
  ctx.save();
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(images.get(id), rect.x, rect.y, rect.w, rect.h,
    x + (rect.left - rect.centerX) * scale,
    y + (rect.top - rect.baseY) * scale, rect.w * scale, rect.h * scale);
  ctx.restore();
}

// World and preview trails use the same spacing and fade.
export const trailInterval = .065;
export const trailLifetime = .24;

export function drawAfterimage(ctx, look, x, y, size, direction, poseTime, age) {
  if (age < 0 || age >= trailLifetime) return;
  ctx.save();
  ctx.globalAlpha *= .45 * (1 - age / trailLifetime);
  drawAvatar(ctx, look, x, y, size, { direction, walk: true, time: poseTime });
  ctx.restore();
}

function previewPose(x, size, time) {
  // Walk across the preview, then pause briefly before turning back.
  const leg = 1.2;
  const cycle = (time % (2 * leg) + 2 * leg) % (2 * leg);
  const right = cycle < leg;
  const progress = Math.min(1, (cycle % leg) / .8);
  return { x: x + (right ? 1 : -1) * (progress - .5) * size * .7,
    direction: right ? 'right' : 'left', walk: progress < 1, time };
}

export function drawPreviewAvatar(ctx, look, x, y, size, time) {
  if (look.effect === 'swoosh') {
    for (let i = Math.floor(trailLifetime / trailInterval); i >= 1; i--) {
      const age = i * trailInterval;
      const pose = previewPose(x, size, time - age);
      if (pose.walk) drawAfterimage(ctx, look, pose.x, y, size, pose.direction, pose.time, age);
    }
    const pose = previewPose(x, size, time);
    drawAvatar(ctx, look, pose.x, y, size, pose);
  } else {
    drawEffect(ctx, look, x, y, size, time);
    drawAvatar(ctx, look, x, y, size);
  }
}

/** Ambient cosmetics. Coordinates match drawAvatar's feet and body height. */
export function drawEffect(ctx, look, x, y, size, time = 0) {
  const effect = selected('effect', look.effect).id;
  if (effect === 'none' || effect === 'swoosh') return;
  ctx.save();
  for (let index = 0; index < 7; index++) {
    const phase = ((time * .3 + index / 7) % 1 + 1) % 1;
    const px = x + Math.sin(index * 2.4 + time * .8) * size * .7;
    const py = y - size * (.08 + phase * 1.12);
    const radius = size * (.047 + .012 * Math.sin(index + time));
    ctx.globalAlpha = .55 + Math.sin(phase * Math.PI) * .45;
    ctx.beginPath();
    if (effect === 'bubble') {
      ctx.strokeStyle = '#6fe9ff';
      ctx.lineWidth = Math.max(1.5, size / 55);
      ctx.arc(px, py, radius * 1.9, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(px - radius * .55, py - radius * .6, radius * .36, 0, Math.PI * 2);
      ctx.fill();
    } else if (effect === 'heart') {
      ctx.fillStyle = '#ff74ad';
      ctx.moveTo(px, py + radius);
      ctx.bezierCurveTo(px - radius * 3, py - radius, px - radius, py - radius * 2.5, px, py - radius);
      ctx.bezierCurveTo(px + radius, py - radius * 2.5, px + radius * 3, py - radius, px, py + radius);
      ctx.fill();
    } else {
      ctx.fillStyle = '#ffe88c';
      for (let point = 0; point < 8; point++) {
        const angle = point * Math.PI / 4;
        const arm = point % 2 ? radius * .35 : radius * 1.8;
        ctx.lineTo(px + Math.cos(angle) * arm, py + Math.sin(angle) * arm);
      }
      ctx.closePath();
      ctx.fill();
    }
  }
  ctx.restore();
}

/** Draw the original level badge centered at (x,y), with a square native aspect. */
export function drawRank(ctx, look, x, y, size) {
  const image = images.get('medals');
  if (!image) return;
  // Previously saved web outfits used level 999 for the top rank.
  const level = String(look.level) === '999' ? 450 : selected('level', look.level).value;
  const index = level - 1;
  ctx.save();
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(image, (index % 15) * 16, Math.floor(index / 15) * 16, 16, 16,
    x - size / 2, y - size / 2, size, size);
  ctx.restore();
}

export function drawOption(ctx, category, optionId, look = defaultLook, time = 0) {
  const width = ctx.canvas.width;
  const height = ctx.canvas.height;
  const choice = { ...defaultLook, ...look, [category]: optionId };
  ctx.clearRect(0, 0, width, height);
  if (!metadata) return;
  if (category === 'level') {
    drawRank(ctx, choice, width / 2, height / 2, Math.min(width, height) * .68);
    return;
  }
  if (category === 'color') {
    const size = Math.min(width, height) * .72;
    drawAvatar(ctx, choice, width / 2, height * .88, size);
    return;
  }
  const size = Math.min(width, height) * (category === 'effect' ? .59 : .63);
  if (category === 'effect') {
    drawPreviewAvatar(ctx, choice, width / 2, height * .88, size, time);
  } else {
    drawEffect(ctx, choice, width / 2, height * .88, size, time);
    drawAvatar(ctx, choice, width / 2, height * .88, size);
  }
}

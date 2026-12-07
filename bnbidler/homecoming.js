import { defaultLook, drawAvatar, loadArt } from './avatar.js?v=2';

// The camera follows Bazzi down one continuous street, ending at Dao's fountain.
const height = 244;
const worldWidth = 1590;
const duration = 13;
const memories = [
  '학교 끝나면 제일 먼저 접속하던 그곳.',
  '골목을 돌 때마다 친구 닉네임부터 찾았지.',
  '분수대 앞에서 만나자던 그 친구, 기억나?',
];
const scenery = ['HouseRed', 'HouseBlue', 'HouseYellow', 'VillageTree', 'VillageLamp', 'VillageHerb'];
const houses = [
  [70, 106, 'Blue'], [133, 104, 'Red'], [215, 92, 'Yellow'], [300, 99, 'Blue'],
  [391, 106, 'Red'], [555, 96, 'Yellow'], [630, 105, 'Blue'], [703, 91, 'Red'],
  [893, 95, 'Red'], [1270, 96, 'Blue'], [1343, 105, 'Yellow'], [1450, 90, 'Red'],
];

function loadSprite(folder, name) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve([name, image]);
    image.onerror = reject;
    image.src = new URL('./assets/' + folder + '/' + name + '.png', import.meta.url).href;
  });
}

function villageBackdrop(art) {
  const map = document.createElement('canvas');
  map.width = worldWidth;
  map.height = height;
  const ctx = map.getContext('2d');
  ctx.imageSmoothingEnabled = false;
  function rect(x, y, w, h, color) {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, w, h);
  }
  function oval(x, y, rx, ry, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  function sprite(name, x, feet, width) {
    const img = art[name];
    const h = Math.round(width * img.height / img.width);
    oval(x + 3, feet - 2, width * .43, Math.max(3, width * .09), '#75a758');
    ctx.drawImage(img, Math.round(x - width / 2), feet - h, width, h);
  }
  function fence(start, end, y) {
    rect(start, y - 10, end - start, 4, '#9d7650');
    rect(start, y - 11, end - start, 2, '#ffe3a1');
    for (let x = start; x <= end; x += 14) {
      rect(x, y - 16, 5, 17, '#a47c50');
      rect(x, y - 16, 3, 15, '#fff0b8');
      rect(x + 1, y - 18, 3, 2, '#ffefbd');
    }
  }
  function flowers(start, end, y) {
    const colors = ['#fff1a6', '#fff9e4', '#f5a996'];
    for (let x = start, i = 0; x < end; x += 11, i++) {
      const top = y + (i % 3) * 2;
      rect(x, top, 2, 5, '#50804c');
      rect(x - 1, top - 1, 4, 3, colors[i % 3]);
      rect(x, top, 2, 1, '#e9b448');
    }
  }

  rect(0, 0, worldWidth, height, '#a4cf78');
  for (let y = 0; y < height; y += 9) for (let x = 0; x < worldWidth; x += 13) {
    const offset = ((x * 7 + y * 13) % 11);
    rect(x + offset, y, 3, 1, '#91bf68');
    if (offset < 4) rect(x + 2, y + 4, 3, 1, '#bddf8a');
  }
  rect(0, 109, worldWidth, 74, '#9f926f');
  rect(0, 111, worldWidth, 69, '#ead5ac');
  for (const x of [460, 803, 1185]) rect(x, 0, 49, height, '#e6cea3');
  for (let y = 114; y < 179; y += 13) {
    rect(0, y, worldWidth, 1, '#d6bd96');
    for (let x = (y % 2) * 15; x < worldWidth; x += 30) rect(x, y, 1, 13, '#d8c29d');
  }
  for (let x = 0; x < worldWidth; x += 19) {
    rect(x, 106, 18, 4, '#f4e4bc'); rect(x, 181, 18, 4, '#f4e4bc');
  }
  oval(1090, 115, 125, 55, '#b99e7a');
  oval(1090, 113, 123, 54, '#eee1bf');
  oval(1090, 110, 89, 33, '#d5bd9b');
  oval(1090, 109, 85, 30, '#f4e5bf');

  for (let x = -10; x < worldWidth; x += 38) {
    sprite('VillageTree', x, 26 + (x % 3) * 4, 39);
  }
  for (const [x, y, color] of houses) {
    rect(x - 8, y - 3, 16, 109 - y + 4, '#dbc9a1');
    sprite('House' + color, x, y, 54);
    if (color !== 'Yellow') flowers(x + 29, x + 53, 100);
  }
  sprite('Windmill', 805, 98, 72);
  sprite('Fountain', 1090, 124, 103);
  for (const x of [38, 344, 517, 751, 946, 1241, 1398, 1546]) sprite('VillageTree', x, 104, 39);
  for (const x of [179, 431, 662, 970, 1208, 1486]) sprite('VillageLamp', x, 115, 19);
  for (const x of [14, 246, 364, 538, 858, 922, 1222, 1420]) sprite('VillageHerb', x, 104, 19);
  for (const x of [46, 324, 558, 871, 1256, 1470]) {
    fence(x, x + 70, 204);
    flowers(x + 4, x + 66, 207);
  }
  for (const x of [2, 155, 213, 397, 522, 673, 739, 905, 988, 1164, 1320, 1400, 1550]) {
    sprite('VillageTree', x, 246 - x % 13, 49);
    sprite('VillageHerb', x + 28, 241, 25);
  }
  return map;
}

export function startVillageWalk(canvas, caption) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return () => {};
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let stopped = false;
  let map, frame, previous;
  let elapsed = 0;
  const cast = {
    bazzi: { ...defaultLook, character: 'bazzi' },
    dao: { ...defaultLook, character: 'dao', color: 'p6' },
    dizni: { ...defaultLook, character: 'dizni', color: 'p8' },
  };
  function actor(name, x, y, direction, phase, camera) {
    ctx.fillStyle = 'rgba(70,65,43,.20)';
    ctx.beginPath();
    ctx.ellipse(x - camera, y - 2, 14, 4, 0, 0, Math.PI * 2);
    ctx.fill();
    drawAvatar(ctx, cast[name], x - camera, y, 40, { direction, walk: phase > 0, time: phase });
  }
  function paint() {
    if (!map) return;
    const width = Math.max(1, Math.round(height * canvas.clientWidth / (canvas.clientHeight || 1)));
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
      ctx.imageSmoothingEnabled = false;
    }
    const t = motion.matches ? duration : elapsed;
    const progress = Math.min(1, t / (duration - 1));
    const bazziX = Math.round(290 + 761 * progress);
    const camera = Math.round(Math.max(0, Math.min(worldWidth - width, bazziX - width * .43)));
    ctx.drawImage(map, -camera, 0);
    actor('dizni', 605, 120, 'down', 0, camera);
    actor('dao', 1100, 151, progress === 1 ? 'left' : 'down', 0, camera);
    actor('bazzi', bazziX, 154, 'right', progress < 1 ? t : 0, camera);
    const line = memories[progress < .34 ? 0 : progress < .77 ? 1 : 2];
    if (caption.textContent !== line) caption.textContent = line;
  }
  function tick(now) {
    if (previous !== undefined) elapsed = Math.min(duration, elapsed + (now - previous) / 1000);
    previous = now;
    paint();
    if (elapsed < duration) frame = requestAnimationFrame(tick);
  }
  function sync() {
    cancelAnimationFrame(frame);
    previous = undefined;
    if (stopped || !map || document.hidden) return;
    paint();
    if (!motion.matches && elapsed < duration) frame = requestAnimationFrame(tick);
  }
  const observer = new ResizeObserver(paint);
  observer.observe(canvas);
  document.addEventListener('visibilitychange', sync);
  motion.addEventListener('change', sync);
  Promise.all([
    ...scenery.map(name => loadSprite('stage', name)),
    ...['Windmill', 'Fountain'].map(name => loadSprite('homecoming', name)),
  ]).then(async entries => {
    await loadArt();
    if (stopped) return;
    map = villageBackdrop(Object.fromEntries(entries));
    sync();
  }).catch(() => { /* The illustrated poster and entry button remain available. */ });
  return () => {
    stopped = true;
    cancelAnimationFrame(frame);
    observer.disconnect();
    motion.removeEventListener('change', sync);
    document.removeEventListener('visibilitychange', sync);
  };
}

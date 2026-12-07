import { drawAvatar, drawBalloon, drawEffect, drawRank, drawAfterimage, trailInterval, trailLifetime } from './avatar.js?v=2';

const TILE = 48;
const COLUMNS = 15;
const ROWS = 11;
const WIDTH = COLUMNS * TILE;
const HEIGHT = ROWS * TILE;
const artNames = [
  'Grass00', 'Grass01', 'VillageRoad', 'VillageCross', 'HouseRed', 'HouseBlue',
  'HouseYellow', 'VillageTree', 'VillageHerb', 'BoxOrange', 'BoxRed', 'BoxGray',
  'VillageLamp', 'SplashCenter', 'SplashUp', 'SplashRight', 'SplashDown', 'SplashLeft',
];
const pictures = {};
const artReady = Promise.all(artNames.map(name => new Promise(resolve => {
  const picture = new Image();
  picture.onload = () => { pictures[name] = picture; resolve(); };
  picture.onerror = resolve;
  picture.src = new URL(`./assets/stage/${name}.png`, import.meta.url).href;
})));
const directions = [[1, 0], [-1, 0], [0, 1], [0, -1]];
const keyDirections = {
  KeyW: [0, -1],
  KeyS: [0, 1],
  KeyA: [-1, 0],
  KeyD: [1, 0],
};
const cellKey = (x, y) => `${x},${y}`;
const cellCenter = (x, y) => ({ x: (x + .5) * TILE, y: (y + .5) * TILE });

export function createStage(canvas, getLook, onAction = () => {}) {
  const context = canvas.getContext('2d');
  const controller = new AbortController();
  const keys = new Set();
  const props = new Map();
  const crates = new Map();
  let player;
  let bombs = [];
  let bursts = [];
  let face = 'down';
  let trail = [];
  let lastTrail = -Infinity;
  let lastDrop = -Infinity;
  let lastFrame = 0;
  let elapsed = 0;
  let frameId;
  let destroyed = false;
  let screen = { width: 720, height: 480, scale: 1, left: 0, top: 0 };
  let ready = false;
  let floor;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  if (!canvas.hasAttribute('tabindex')) canvas.tabIndex = 0;
  canvas.setAttribute('role', 'application');
  canvas.setAttribute('aria-label', '붐힐마을 체험. W, A, S, D 키로 이동하고 스페이스바로 물풍선을 놓으세요.');

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const width = Math.max(1, rect.width);
    const height = Math.max(1, rect.height || width * .7);
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    // Camera follows the hero on narrower screens without shrinking the sprite away.
    screen = { width, height, ratio, scale: Math.max(width / WIDTH, height / HEIGHT, .72), left: 0, top: 0 };
  }

  function reset() {
    props.clear();
    crates.clear();
    const fixed = [
      [1, 1, 'HouseRed'], [3, 1, 'HouseBlue'], [5, 1, 'HouseYellow'],
      [9, 1, 'HouseRed'], [11, 1, 'HouseBlue'], [13, 1, 'HouseYellow'],
      [1, 8, 'HouseYellow'], [3, 8, 'HouseRed'], [11, 8, 'HouseYellow'], [13, 8, 'HouseBlue'],
      [1, 3, 'VillageTree'], [3, 3, 'VillageTree'], [11, 3, 'VillageTree'], [13, 3, 'VillageTree'],
      [1, 6, 'VillageTree'], [3, 6, 'VillageTree'], [11, 6, 'VillageTree'], [13, 6, 'VillageTree'],
      [5, 7, 'VillageTree'], [9, 7, 'VillageTree'], [5, 9, 'VillageTree'], [9, 9, 'VillageTree'],
    ];
    fixed.forEach(([x, y, image]) => props.set(cellKey(x, y), { x, y, image }));
    [[4, 4], [10, 4], [7, 2], [7, 8], [5, 5], [9, 5], [2, 5], [12, 5]].forEach(([x, y], i) => {
      crates.set(cellKey(x, y), { x, y, image: ['BoxOrange', 'BoxRed', 'BoxGray'][i % 3] });
    });
    player = cellCenter(7, 5);
    face = 'down';
    trail = [];
    lastTrail = -Infinity;
    bombs = [];
    bursts = [];
    lastDrop = -Infinity;
    onAction({ type: 'reset' });
  }

  function blocked(x, y) {
    return x < 0 || x >= COLUMNS || y < 0 || y >= ROWS || props.has(cellKey(x, y)) || crates.has(cellKey(x, y));
  }

  function walkable(x, y) {
    const radius = 11;
    return ![[x - radius, y - radius], [x + radius, y - radius], [x - radius, y + radius], [x + radius, y + radius]]
      .some(([px, py]) => blocked(Math.floor(px / TILE), Math.floor(py / TILE)));
  }

  function drop() {
    if (!ready || destroyed || elapsed - lastDrop < .35 || bombs.length >= 4) return false;
    const x = Math.floor(player.x / TILE);
    const y = Math.floor(player.y / TILE);
    if (blocked(x, y) || bombs.some(bomb => bomb.x === x && bomb.y === y)) return false;
    bombs.push({ x, y, planted: elapsed });
    lastDrop = elapsed;
    onAction({ type: 'drop' });
    return true;
  }

  function explode(bomb) {
    if (!bombs.includes(bomb)) return;
    bombs = bombs.filter(item => item !== bomb);
    const cells = [{ x: bomb.x, y: bomb.y, direction: 'Center' }];
    let broken = 0;
    const chains = [];
    for (const [dx, dy] of directions) {
      for (let distance = 1; distance <= 3; distance++) {
        const x = bomb.x + dx * distance;
        const y = bomb.y + dy * distance;
        if (x < 0 || x >= COLUMNS || y < 0 || y >= ROWS || props.has(cellKey(x, y))) break;
        const crate = crates.get(cellKey(x, y));
        const direction = dx > 0 ? 'Right' : dx < 0 ? 'Left' : dy > 0 ? 'Down' : 'Up';
        cells.push({ x, y, direction });
        if (crate) {
          crates.delete(cellKey(x, y));
          broken++;
          break;
        }
        const neighbor = bombs.find(item => item.x === x && item.y === y);
        if (neighbor) chains.push(neighbor);
      }
    }
    bursts.push({ cells, born: elapsed });
    chains.forEach(explode);
    onAction({ type: 'pop', count: broken });
  }

  function move(dt) {
    let dx = 0;
    let dy = 0;
    for (const key of keys) {
      const vector = keyDirections[key];
      if (vector) { dx += vector[0]; dy += vector[1]; }
    }
    const distance = Math.hypot(dx, dy);
    const startX = player.x;
    const startY = player.y;
    if (distance) {
      face = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up');
      const vx = dx / distance * 135 * dt;
      const vy = dy / distance * 135 * dt;
      if (walkable(player.x + vx, player.y)) player.x += vx;
      if (walkable(player.x, player.y + vy)) player.y += vy;
    }
    return startX !== player.x || startY !== player.y;
  }

  function sprite(name, x, y, width = TILE, height = width * (pictures[name]?.height || 40) / (pictures[name]?.width || 40)) {
    if (pictures[name]) context.drawImage(pictures[name], x - width / 2, y - height, width, height);
  }

  function drawFloor() {
    if (!floor) {
      // Compose opaque tiles once before camera scaling, so fractional zoom cannot
      // blend their edges with the green underlay and reveal a grid on the roads.
      floor = document.createElement('canvas');
      floor.width = WIDTH;
      floor.height = HEIGHT;
      const ground = floor.getContext('2d');
      ground.imageSmoothingEnabled = false;
      ground.fillStyle = '#8cce3c';
      ground.fillRect(0, 0, WIDTH, HEIGHT);
      for (let y = 0; y < ROWS; y++) {
        for (let x = 0; x < COLUMNS; x++) {
          const road = y === 4 || y === 5 || x === 7 || (y === 2 && x > 0 && x < 14) || (y === 9 && x > 1 && x < 13);
          const name = road ? (x === 7 && (y === 4 || y === 5) ? 'VillageCross' : 'VillageRoad') : ((x + y) % 2 ? 'Grass01' : 'Grass00');
          if (pictures[name]) ground.drawImage(pictures[name], x * TILE, y * TILE, TILE, TILE);
          const herb = pictures.VillageHerb;
          if (herb && (y === 0 || y === 10) && x % 3 === 0) {
            const height = 28 * herb.height / herb.width;
            ground.drawImage(herb, (x + .5) * TILE - 14, (y + .8) * TILE - height, 28, height);
          }
        }
      }
    }
    context.drawImage(floor, 0, 0);
  }

  function drawScene(moving) {
    const { width, height, ratio, scale } = screen;
    screen.left = Math.max(0, Math.min(WIDTH - width / scale, player.x - width / scale / 2));
    screen.top = Math.max(0, Math.min(HEIGHT - height / scale, player.y - height / scale / 2));
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    context.clearRect(0, 0, width, height);
    context.scale(scale, scale);
    context.translate(-screen.left, -screen.top);
    context.imageSmoothingEnabled = false;
    drawFloor();
    for (const burst of bursts) {
      const age = elapsed - burst.born;
      context.globalAlpha = Math.min(1, (0.65 - age) * 5);
      for (const cell of burst.cells) {
        const at = cellCenter(cell.x, cell.y);
        const wave = reducedMotion.matches ? 1 : 1 + Math.sin(age * 35) * .045;
        sprite(`Splash${cell.direction}`, at.x, at.y + TILE / 2, TILE * wave, TILE * wave);
      }
      context.globalAlpha = 1;
    }
    const objects = [...props.values(), ...crates.values()].map(item => ({ ...item, depth: (item.y + 1) * TILE }));
    for (const bomb of bombs) objects.push({ bomb, depth: (bomb.y + 1) * TILE });
    objects.push({ hero: true, depth: player.y + TILE / 2 });
    objects.sort((a, b) => a.depth - b.depth);
    const look = getLook();
    for (const object of objects) {
      if (object.hero) {
        const feet = player.y + 17;
        context.fillStyle = 'rgba(22,66,39,.23)';
        context.beginPath();
        context.ellipse(player.x, feet - 3, 20, 7, 0, 0, Math.PI * 2);
        context.fill();
        for (const pose of trail) {
          drawAfterimage(context, look, pose.x, pose.y + 17, 67, pose.direction, pose.time, elapsed - pose.time);
        }
        drawEffect(context, look, player.x, feet, 67, elapsed);
        drawAvatar(context, look, player.x, feet, 67, { direction: face, walk: moving, time: elapsed });
      } else if (object.bomb) {
        const bomb = object.bomb;
        const at = cellCenter(bomb.x, bomb.y);
        drawBalloon(context, at.x, at.y + 12, 37, elapsed);
      } else {
        const at = cellCenter(object.x, object.y);
        sprite(object.image, at.x, at.y + 23, TILE);
      }
    }
    // Render the nickname after world objects so nearby roofs cannot hide it.
    const nickname = Array.from(String(look.nickname || '붐힐새싹')).slice(0, 12).join('');
    context.font = 'bold 12px "Gmarket Sans", "Apple SD Gothic Neo", sans-serif';
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    const nameWidth = context.measureText(nickname).width + 40;
    const labelY = player.y - 68;
    context.fillStyle = 'rgba(20,55,40,.82)';
    context.beginPath();
    context.roundRect(player.x - nameWidth / 2, labelY - 10, nameWidth, 22, 7);
    context.fill();
    context.fillStyle = '#ffffff';
    context.fillText(nickname, player.x + 10, labelY + 1);
    drawRank(context, look, player.x - nameWidth / 2 + 14, labelY + 1, 18);
    context.setTransform(1, 0, 0, 1, 0, 0);
  }

  function frame(now) {
    if (destroyed) return;
    const dt = Math.min(.04, lastFrame ? (now - lastFrame) / 1000 : 0);
    lastFrame = now;
    elapsed += dt;
    const moving = move(dt);
    trail = trail.filter(pose => elapsed - pose.time < trailLifetime);
    if (moving && getLook().effect === 'swoosh' && elapsed - lastTrail >= trailInterval) {
      trail.push({ x: player.x, y: player.y, direction: face, time: elapsed });
      lastTrail = elapsed;
    }
    for (const bomb of [...bombs]) if (elapsed - bomb.planted >= 1.7) explode(bomb);
    bursts = bursts.filter(burst => elapsed - burst.born < .65);
    drawScene(moving);
    frameId = requestAnimationFrame(frame);
  }

  function editing(target) {
    return target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement ||
      target instanceof HTMLSelectElement || target.isContentEditable;
  }

  function keyDown(event) {
    if (editing(event.target) || event.target.closest?.('dialog[open]') || event.ctrlKey || event.altKey || event.metaKey) return;
    if (event.code === 'Space' && event.target.closest?.('button, a[href]')) return;
    if (!keyDirections[event.code] && event.code !== 'Space') return;
    event.preventDefault();
    canvas.focus({ preventScroll: true });
    if (event.code === 'Space') {
      if (!event.repeat) drop();
    } else {
      keys.add(event.code);
    }
  }

  window.addEventListener('keydown', keyDown, { signal: controller.signal });
  window.addEventListener('keyup', event => keys.delete(event.code), { signal: controller.signal });
  window.addEventListener('blur', () => keys.clear(), { signal: controller.signal });
  window.addEventListener('focusin', event => {
    if (editing(event.target)) keys.clear();
  }, { signal: controller.signal });
  canvas.addEventListener('pointerdown', () => {
    canvas.focus({ preventScroll: true });
  }, { signal: controller.signal });
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  resize();
  reset();
  artReady.then(() => {
    if (destroyed) return;
    ready = true;
    drawScene(false);
    onAction({type:'ready'});
    frameId = requestAnimationFrame(frame);
  });

  function photo() {
    if (!ready) return null;
    // Keep the player's current position, badge and nearby balloons legible on a phone.
    const pixelsPerUnit = screen.ratio * screen.scale;
    const side = Math.round(Math.min(canvas.width, canvas.height, TILE * 6 * pixelsPerUnit));
    const left = Math.max(0, Math.min(canvas.width - side, (player.x - screen.left) * pixelsPerUnit - side / 2));
    const top = Math.max(0, Math.min(canvas.height - side, (player.y - 18 - screen.top) * pixelsPerUnit - side / 2));
    const snapshot = document.createElement('canvas');
    snapshot.width = snapshot.height = side;
    snapshot.getContext('2d').drawImage(canvas, Math.round(left), Math.round(top), side, side, 0, 0, side, side);
    return snapshot;
  }

  return {
    photo,
    drop,
    reset,
    destroy() {
      destroyed = true;
      cancelAnimationFrame(frameId);
      controller.abort();
      observer.disconnect();
      keys.clear();
    },
  };
}

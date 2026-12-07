// Native character-specific body clothing from the pinned NEXON REPLAY source.
export const garments = [
  {
    "id": "none",
    "name": "기본 의상"
  },
  {
    "id": "A06_21_0002",
    "name": "검은 도복",
    "characters": [
      "bazzi"
    ],
    "index": 0
  },
  {
    "id": "A06_21_0003",
    "name": "빨강 줄무늬",
    "characters": [
      "bazzi"
    ],
    "index": 1
  },
  {
    "id": "A06_21_0009",
    "name": "천사 의상",
    "characters": [
      "bazzi"
    ],
    "index": 2
  },
  {
    "id": "A06_21_0015",
    "name": "나비넥타이 정장",
    "characters": [
      "bazzi"
    ],
    "index": 3
  },
  {
    "id": "A06_21_0018",
    "name": "한복",
    "characters": [
      "bazzi"
    ],
    "index": 4
  },
  {
    "id": "A06_21_0028",
    "name": "초록 망토",
    "characters": [
      "bazzi"
    ],
    "index": 5
  },
  {
    "id": "A06_21_0030",
    "name": "빨강 제복",
    "characters": [
      "bazzi"
    ],
    "index": 6
  },
  {
    "id": "A06_21_0041",
    "name": "훌라 의상",
    "characters": [
      "bazzi"
    ],
    "index": 7
  },
  {
    "id": "A08_21_0001",
    "name": "하트 한복",
    "characters": [
      "dao"
    ],
    "index": 8
  },
  {
    "id": "A08_21_0002",
    "name": "하트 멜빵",
    "characters": [
      "dao"
    ],
    "index": 9
  },
  {
    "id": "A08_21_0003",
    "name": "검은 도복",
    "characters": [
      "dao"
    ],
    "index": 10
  },
  {
    "id": "A08_21_0004",
    "name": "용무늬 한복",
    "characters": [
      "dao"
    ],
    "index": 11
  },
  {
    "id": "A08_21_0006",
    "name": "검은 한복",
    "characters": [
      "dao"
    ],
    "index": 12
  },
  {
    "id": "A08_21_0007",
    "name": "토끼 멜빵",
    "characters": [
      "dao"
    ],
    "index": 13
  },
  {
    "id": "A08_21_0011",
    "name": "무대 의상",
    "characters": [
      "dao"
    ],
    "index": 14
  },
  {
    "id": "A08_21_0014",
    "name": "행운 의상",
    "characters": [
      "dao"
    ],
    "index": 15
  },
  {
    "id": "A09_21_0001",
    "name": "금빛 한복",
    "characters": [
      "marid"
    ],
    "index": 16
  },
  {
    "id": "A09_21_0002",
    "name": "검은 정장",
    "characters": [
      "marid"
    ],
    "index": 17
  },
  {
    "id": "A09_21_0003",
    "name": "초록 한복",
    "characters": [
      "marid"
    ],
    "index": 18
  },
  {
    "id": "A09_21_0009",
    "name": "겨울 드레스",
    "characters": [
      "marid"
    ],
    "index": 19
  },
  {
    "id": "A09_21_0014",
    "name": "호박 의상",
    "characters": [
      "marid"
    ],
    "index": 20
  },
  {
    "id": "A09_21_0015",
    "name": "갈색 재킷",
    "characters": [
      "marid"
    ],
    "index": 21
  },
  {
    "id": "A09_21_0019",
    "name": "바람 의상",
    "characters": [
      "marid"
    ],
    "index": 22
  },
  {
    "id": "A09_21_0021",
    "name": "파란 원피스",
    "characters": [
      "marid"
    ],
    "index": 23
  },
  {
    "id": "A10_21_0002",
    "name": "파란 리본 드레스",
    "characters": [
      "dizni"
    ],
    "index": 24
  },
  {
    "id": "A10_21_0004",
    "name": "검은 망토",
    "characters": [
      "dizni"
    ],
    "index": 25
  },
  {
    "id": "A10_21_0026",
    "name": "봄꽃 드레스",
    "characters": [
      "dizni"
    ],
    "index": 26
  },
  {
    "id": "A10_21_0029",
    "name": "물방울 드레스",
    "characters": [
      "dizni"
    ],
    "index": 27
  },
  {
    "id": "A10_21_0031",
    "name": "검은 제복",
    "characters": [
      "dizni"
    ],
    "index": 28
  },
  {
    "id": "A10_21_0032",
    "name": "노랑 한복",
    "characters": [
      "dizni"
    ],
    "index": 29
  },
  {
    "id": "A10_21_0033",
    "name": "검은 패딩",
    "characters": [
      "dizni"
    ],
    "index": 30
  },
  {
    "id": "A10_21_0034",
    "name": "파란 멜빵",
    "characters": [
      "dizni"
    ],
    "index": 31
  }
];

const root = new URL('./assets/garments/', import.meta.url);
const sheets = {};
const adjustableRows = new Map();
let loading;
export function loadGarments() {
  if (!loading) {
    loading = Promise.all(['static', 'adjust'].map(name => new Promise((resolve, reject) => {
      const image = new Image();
      image.onload = () => { sheets[name] = image; resolve(); };
      image.onerror = () => reject(new Error('의상 이미지를 불러오지 못했어요.'));
      image.src = new URL(name + '.png', root).href;
    }))).catch(error => { loading = null; throw error; });
  }
  return loading;
}

/** Draw over the base body, before foreground hats and accessories. */
export function drawGarment(ctx, look, left, top, scale, row, frame, colorize) {
  const item = garments.find(option => option.id === look.garment);
  if (!sheets.static || !item?.characters?.includes(look.character)) return;
  const x = (row * 5 + frame) * 64;
  const y = item.index * 80;
  ctx.save();
  ctx.imageSmoothingEnabled = false;
  let adjusted = sheets.adjust;
  let adjustedY = y;
  if (colorize) {
    if (!adjustableRows.has(item.id)) {
      const rowCanvas = document.createElement('canvas');
      rowCanvas.width = 64 * 20;
      rowCanvas.height = 80;
      rowCanvas.getContext('2d').drawImage(sheets.adjust, 0, y, 64 * 20, 80, 0, 0, 64 * 20, 80);
      adjustableRows.set(item.id, rowCanvas);
    }
    adjusted = colorize(adjustableRows.get(item.id), look.color, look.character, item.id);
    adjustedY = 0;
  }
  ctx.drawImage(adjusted, x, adjustedY, 64, 80, left, top, 64 * scale, 80 * scale);
  ctx.drawImage(sheets.static, x, y, 64, 80, left, top, 64 * scale, 80 * scale);
  ctx.restore();
}

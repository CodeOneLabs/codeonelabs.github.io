import { startVillageWalk } from './homecoming.js?v=1';
import { catalog, defaultLook, loadArt, drawOption, drawPreviewAvatar, drawRank } from './avatar.js?v=2';
import { createStage } from './stage.js?v=2';
import { cleanLook, readSharedLook, prepareKakaoCard, shareKakaoLink, shareInstagram, copyLookLink, saveCard } from './share.js?v=2';

const steps = [
  { id:'character', label:'캐릭터', question:'어떤 캐릭터였나요?' },
  { id:'color', label:'색깔', question:'몇 P 색깔이었나요?' },
  { id:'costume', label:'코스튬', question:'어떤 옷을 입을까요?' },
  { id:'effect', label:'이펙트', question:'어떤 이펙트를 달까요?' },
  { id:'nickname', label:'닉네임', question:'그때 닉네임은 무엇이었나요?' },
  { id:'level', label:'레벨', question:'레벨은 몇인가요?' },
];
const shareActions = { instagram:shareInstagram, link:copyLookLink, save:saveCard };
const byId = id => document.getElementById(id);
const nickname = byId('nickname');
const level = byId('level-number');
const storageKey = 'memegames.bnb.look.v1';
let stored;
try { stored = JSON.parse(localStorage.getItem(storageKey)); } catch { /* Private browsing. */ }
const shared = readSharedLook();
let look = shared || cleanLook(stored);
let step = 0;
let page = 0;
let costumeTab = 'garment';
let stage;
let ready = false;
let noticeTimer;
let animation;
const preview = byId('dressed').getContext('2d');
const rankPreview = byId('preview-rank').getContext('2d');
const liveRank = byId('live-rank').getContext('2d');
function pageSize() {
  return field() === 'garment' ? 9 : 8;
}
const cardCanvas = () => byId('village');
const stepId = () => steps[step].id;
function field() {
  return stepId() === 'costume' && catalog.garment ? costumeTab : stepId();
}
function availableItems() {
  return (catalog[field()] || []).filter(item => !item.characters || item.characters.includes(look.character));
}
function notice(message) {
  clearTimeout(noticeTimer);
  byId('notice').textContent = message;
  if (message) noticeTimer = setTimeout(() => { byId('notice').textContent = ''; }, 5500);
}
function remember() {
  if (new URLSearchParams(location.hash.slice(1)).has('look')) history.replaceState(null, '', location.pathname + location.search);
  try { localStorage.setItem(storageKey, JSON.stringify(look)); } catch { /* Session remains usable. */ }
}
function showPreview(time) {
  preview.clearRect(0, 0, 360, 246);
  drawPreviewAvatar(preview, look, 180, 216, 145, time);
}
function animate(time) {
  if (byId('wizard').hidden || document.hidden) return;
  showPreview(time / 1000);
  const category = field();
  if (category === 'effect') {
    for (const button of byId('options').children) {
      drawOption(button.querySelector('canvas').getContext('2d'), category, button.dataset.id, look, time / 1000);
    }
  }
  animation = requestAnimationFrame(animate);
}
function startAnimation() {
  cancelAnimationFrame(animation);
  if (ready && !byId('wizard').hidden && !document.hidden) animation = requestAnimationFrame(animate);
}
document.addEventListener('visibilitychange', startAnimation);

function updatePortrait() {
  byId('preview-nick').textContent = look.nickname;
  byId('model-name').textContent = catalog.character.find(item => item.id === look.character).name;
  rankPreview.clearRect(0, 0, 32, 32);
  liveRank.clearRect(0, 0, 48, 48);
  if (stepId() !== 'level' || (level.value && level.validity.valid)) {
    drawRank(rankPreview, look, 16, 16, 28);
    drawRank(liveRank, look, 24, 24, 42);
  }
}
function renderChoices() {
  const id = field();
  const list = byId('options');
  list.replaceChildren();
  const choosing = !['nickname','level'].includes(id);
  list.hidden = !choosing;
  list.classList.toggle('garments', id === 'garment');
  const items = choosing ? availableItems() : [];
  const begin = page * pageSize();
  byId('option-pages').hidden = items.length <= pageSize();
  byId('option-prev').disabled = page === 0;
  byId('option-next').disabled = begin + pageSize() >= items.length;
  byId('option-range').textContent = (page + 1) + ' / ' + Math.ceil(items.length / pageSize());
  for (const item of items.slice(begin, begin + pageSize())) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'option';
    button.dataset.id = item.id;
    button.setAttribute('aria-pressed', String(look[id] === item.id));
    const icon = document.createElement('canvas');
    icon.width = icon.height = 84;
    icon.setAttribute('aria-hidden', 'true');
    button.append(icon, document.createTextNode(item.name));
    list.append(button);
    drawOption(icon.getContext('2d'), id, item.id, look, performance.now()/1000);
  }
}
function showStep(focus = true) {
  const current = steps[step];
  byId('step-title').textContent = current.question;
  byId('step-label').textContent = current.label;
  byId('step-count').textContent = (step + 1) + ' / ' + steps.length;
  byId('progress-fill').style.width = (100 * (step + 1) / steps.length) + '%';
  byId('back').hidden = step === 0;
  byId('next').textContent = step === steps.length - 1 ? '빌리지 입장 →' : '다음 →';
  byId('next').disabled = !ready;
  byId('text-step').hidden = !['level','nickname'].includes(current.id);
  byId('nick-field').hidden = current.id !== 'nickname';
  byId('level-field').hidden = current.id !== 'level';
  nickname.value = look.nickname;
  level.value = look.level;
  const outfitTypes = byId('outfit-types');
  const hasClothes = catalog.garment.some(item => item.characters?.includes(look.character));
  outfitTypes.hidden = current.id !== 'costume' || !hasClothes;
  if (current.id === 'costume' && !hasClothes) costumeTab = 'costume';
  for (const button of outfitTypes.children) button.setAttribute('aria-pressed', String(button.dataset.type === costumeTab));
  page = Math.max(0, Math.floor(availableItems().findIndex(item => item.id === look[field()])/pageSize()));
  renderChoices();
  updatePortrait();
  if (focus) {
    const target = current.id === 'nickname' ? nickname : current.id === 'level' ? level : byId('step-title');
    target.focus({preventScroll:true});
    if (target === nickname || target === level) target.select();
  }
}
let stopWalk;
function leaveHomecoming() {
  stopWalk?.();
  stopWalk = undefined;
  byId('homecoming').hidden = true;
  byId('studio-heading').hidden = false;
}

byId('enter-studio').addEventListener('click', () => {
  leaveHomecoming();
  byId('wizard').hidden = false;
  if (ready) {
    showStep();
    startAnimation();
  } else {
    byId('step-title').focus({preventScroll:true});
  }
});

function showResult() {
  leaveHomecoming();
  byId('wizard').hidden = true;
  byId('result').hidden = false;
  byId('hero-title').textContent = look.nickname + '의 빌리지';
  byId('hero-title').classList.add('result-title');
  byId('hero-subtitle').textContent = '물풍선을 놓고, 친구에게 지금의 모습을 보내보세요.';
  cancelAnimationFrame(animation);
  stage?.destroy();
  const photoButtons = document.querySelectorAll('#share button');
  for (const button of photoButtons) button.disabled = true;
  stage = createStage(cardCanvas(), () => look, action => {
    if (action.type === 'ready') for (const button of photoButtons) button.disabled = false;
  });
  cardCanvas().focus({preventScroll:true});
  window.scrollTo(0, 0);
}
function advance() {
  if (!ready) return;
  if (stepId() === 'level' && !level.reportValidity()) return;
  if (stepId() === 'nickname') {
    nickname.value = nickname.value.trim() || defaultLook.nickname;
    look.nickname = nickname.value;
  }
  remember();
  if (step < steps.length - 1) { step++; showStep(); }
  else showResult();
}
byId('next').addEventListener('click', advance);
byId('back').addEventListener('click', () => { if (step) { step--; showStep(); } });
byId('text-step').addEventListener('submit', event => { event.preventDefault(); advance(); });
byId('option-prev').addEventListener('click', () => { page--; renderChoices(); });
byId('option-next').addEventListener('click', () => { page++; renderChoices(); });
byId('options').addEventListener('click', event => {
  const choice = event.target.closest('button[data-id]');
  if (!choice) return;
  look[field()] = choice.dataset.id;
  if (field() === 'character') {
    look = cleanLook(look);
    costumeTab = 'garment';
  }
  remember();
  for (const button of byId('options').children) button.setAttribute('aria-pressed', String(button === choice));
  updatePortrait();
});
byId('outfit-types').addEventListener('click', event => {
  if (!event.target.dataset.type) return;
  costumeTab = event.target.dataset.type;
  showStep(false);
});
function updateNickname() {
  nickname.value = Array.from(nickname.value.normalize('NFC')).slice(0,12).join('');
  look.nickname = nickname.value.trim() || defaultLook.nickname;
  updatePortrait();
}
nickname.addEventListener('input', event => { if (!event.isComposing) updateNickname(); });
nickname.addEventListener('compositionend', updateNickname);
level.addEventListener('input', () => {
  byId('next').disabled = !level.validity.valid;
  if (level.validity.valid) look.level = String(level.valueAsNumber);
  updatePortrait();
});
byId('edit-look').addEventListener('click', () => {
  stage?.destroy();
  stage = null;
  step = 0;
  byId('result').hidden = true;
  byId('wizard').hidden = false;
  byId('hero-title').classList.remove('result-title');
  byId('hero-title').textContent = '추억의 캐릭터를 찾아보세요!';
  byId('hero-subtitle').textContent = '그때 그 닉네임으로, 빌리지에서 다시 만나!';
  showStep();
  startAnimation();
  window.scrollTo(0, 0);
});
byId('reset').addEventListener('click', () => { stage?.reset(); cardCanvas().focus({preventScroll:true}); });

const kakao = byId('kakao-dialog');
const sendCard = byId('kakao-send');
const saveKakaoCard = byId('kakao-save');
const cardPreview = byId('kakao-preview');
const guide = byId('kakao-guide');
let preparedCard;
let generation = 0;

byId('kakao-open').addEventListener('click', async () => {
  const request = ++generation;
  sendCard.disabled = true;
  sendCard.textContent = '준비 중…';
  guide.textContent = '내 코디로 카드를 만들고 있어요.';
  kakao.showModal();
  try {
    const card = await prepareKakaoCard({ ...look }, stage.photo());
    if (request !== generation) return;
    preparedCard = card;
    cardPreview.src = URL.createObjectURL(card.file);
    cardPreview.hidden = false;
    sendCard.disabled = false;
    saveKakaoCard.hidden = !card.canShare;
    sendCard.textContent = card.canShare ? '공유창 열기' : '코디 이미지 저장';
    guide.textContent = card.canShare
      ? '공유창에서 카카오톡과 대화방을 선택하세요. 카카오톡이 보이지 않으면 이미지를 저장해 대화방에 첨부하세요.'
      : '코디 이미지를 저장한 뒤, 카카오톡 대화방에 사진으로 첨부하세요.';
  } catch {
    if (request !== generation) return;
    sendCard.textContent = '이미지 준비 실패';
    guide.textContent = '카드를 만들지 못했어요. 창을 닫고 다시 시도해 주세요.';
  }
});
kakao.addEventListener('close', () => {
  generation++;
  if (cardPreview.hasAttribute('src')) URL.revokeObjectURL(cardPreview.src);
  cardPreview.removeAttribute('src');
  cardPreview.hidden = true;
  saveKakaoCard.hidden = true;
  preparedCard = null;
});
sendCard.addEventListener('click', async () => {
  if (!preparedCard) return;
  sendCard.disabled = true;
  try {
    const message = await preparedCard.send();
    if (message) guide.textContent = message;
  } finally { sendCard.disabled = false; }
});
saveKakaoCard.addEventListener('click', () => {
  preparedCard?.save();
  guide.textContent = '저장한 PNG를 카카오톡 대화방에 첨부해 주세요.';
});
const kakaoLink = byId('kakao-link');
kakaoLink.hidden = ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname);
kakaoLink.addEventListener('click', async () => {
  const message = await shareKakaoLink(look);
  if (message) guide.textContent = message;
});

for (const button of document.querySelectorAll('[data-share]')) {
  button.addEventListener('click', async () => {
    button.disabled = true;
    try { notice(await shareActions[button.dataset.share]({ ...look }, button.dataset.share === 'link' ? null : stage.photo())); }
    catch { notice('공유를 준비하지 못했어요. 다시 시도해 주세요.'); }
    finally { button.disabled = false; }
  });
}
window.addEventListener('hashchange', () => {
  const visit = readSharedLook();
  if (ready && visit) { look = visit; showResult(); }
});
if (shared) {
  byId('homecoming').hidden = true;
} else {
  stopWalk = startVillageWalk(byId('village-walk'), byId('walk-memory'));
}
try {
  await loadArt();
  ready = true;
  if (readSharedLook()) { look = readSharedLook(); showResult(); }
  else if (!byId('wizard').hidden) { showStep(false); startAnimation(); }
  else if (byId('homecoming').hidden) { byId('homecoming').hidden = false; stopWalk = startVillageWalk(byId('village-walk'), byId('walk-memory')); }
} catch (error) {
  console.error(error);
  if (byId('homecoming').hidden) { leaveHomecoming(); byId('wizard').hidden = false; }
  byId('wizard-error').hidden = false;
  byId('wizard-error').textContent = '캐릭터 이미지를 불러오지 못했어요. 새로고침해 주세요.';
}

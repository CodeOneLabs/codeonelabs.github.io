const all = selector => [...document.querySelectorAll(selector)];
const features = all('.feature');
const galleries = all('.shots');
const controls = document.querySelector('.controls');
const tabs = all('.tabs button');
const viewer = document.querySelector('dialog');
let game = 0, shot = 0;

function selectGame(index) {
  if (!controls) return;
  game = (index + features.length) % features.length;
  features.forEach((item, i) => {
    item.hidden = galleries[i].hidden = i !== game;
    tabs[i].setAttribute('aria-pressed', String(i === game));
  });
  controls.querySelector('strong').textContent = '0' + (game + 1);
  controls.style.setProperty('--current', game);
}
function showShot(index) {
  const images = galleries[game].querySelectorAll('img');
  shot = (index + images.length) % images.length;
  const image = viewer.querySelector('img');
  viewer.classList.toggle('replay-view', galleries[game].classList.contains('replay-shots'));
  image.src = images[shot].src;
  image.alt = images[shot].alt;
  viewer.querySelector('span').textContent = (shot + 1) + ' / ' + images.length;
  if (!viewer.open) viewer.showModal();
}
tabs.forEach((button,i) => button.onclick = () => selectGame(i));
all('.controls button').forEach((button,i) => button.onclick = () => selectGame(game + (i ? 1 : -1)));
galleries.forEach(group => [...group.children].forEach((button,i) => button.onclick = () => showShot(i)));
all('dialog div button').forEach((button,i) => button.onclick = () => showShot(shot + (i ? 1 : -1)));
if (viewer) {
  viewer.querySelector('.close').onclick = () => viewer.close();
  viewer.onclick = e => { if (e.target === viewer) viewer.close(); };
  function move(step) {
    if (viewer.open) showShot(shot + step);
    else selectGame(game + step);
  }
  document.addEventListener('keydown', e => {
    if (e.altKey || e.metaKey || e.ctrlKey) return;
    if (!viewer.open && document.querySelector('.hero').getBoundingClientRect().bottom < 0) return;
    if (e.key === 'ArrowLeft') move(-1);
    if (e.key === 'ArrowRight') move(1);
  });
  all('.art,dialog img').forEach(el => {
    let start;
    el.ontouchstart = e => { start = e.touches[0]; };
    el.ontouchend = e => {
      const end = e.changedTouches[0];
      const dx = start.clientX - end.clientX;
      if (Math.abs(dx) > Math.max(45, Math.abs(start.clientY - end.clientY))) move(Math.sign(dx));
    };
  });
}

// Pan across the wide Steam artwork with the pointer.
if (matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) {
  all('.art:not(.phones) img').forEach(image => {
    image.onpointermove = event => {
      image.style.objectPosition = (18 + 64 * event.offsetX / image.clientWidth) + '% center';
    };
    image.onpointerleave = () => image.style.removeProperty('object-position');
  });
}

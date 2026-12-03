'use strict';

const find = id => document.getElementById(id);
const languageKey = 'arctic.pages.language';
const scenes = window.ARCTIC_PRACTICE_SCENES || [];
const animalCategories = ['whale', 'seal', 'walrus'];
const christmasCategories = ['tuttu', 'santa'];
const zoomLevels = [1, 1.6, 2.4, 3.2];
const copy = {
  da: {
    brand: 'Arktisdetektiver', heading: 'Øv dig i at finde dyr', language: 'English',
    scene: 'Billede', hint: 'Vis hint', hide: 'Skjul hint',
    next: 'Næste billede', previous: 'Forrige billede', real: 'Prøv rigtige flyfotos',
    skip: 'Gå til rigtige flyfotos', doneSearching: 'Færdig med at lede',
    noAnimals: 'Jeg kan ikke se nogen dyr', choose: 'Vælg et dyr. Træk fra hjørne til hjørne, så firkanten lige dækker hele dyret.',
    chooseChristmas: 'Vælg Tuttu eller Julemanden. Tegn én firkant tæt rundt om hver figur.',
    chooseFirst: 'Vælg først en type ovenfor, og tegn så din firkant.',
    wrongClass: 'Firkanten er det rigtige sted. Vælg en anden type, og tegn den igen.',
    miss: 'Prøv igen. Tegn firkanten rundt om det, du har spottet.', hit: 'Godt! Du fik hele dyret med i firkanten.',
    repeat: 'Det sted har du allerede markeret.',
    complete: 'Du har fundet alle dyrene på billedet!',
    finaleComplete: 'Du fandt Julemanden og alle hans rensdyr!',
    empty: 'Der var ingen dyr gemt i dette udsnit.',
    incomplete: left => 'Du kan stadig finde ' + left + ' på billedet.',
    hintLocation: 'Kig omkring ringen, og tegn en firkant, når du har fundet det.',
    hintSearch: 'Søg roligt fra kant til kant. Zoom ind, hvis du er i tvivl om en form.',
    found: (count, total) => total === undefined ? count + ' fundet' : count + ' af ' + total + ' fundet',
    category: 'Dyretype', christmasCategory: 'Tuttu eller Julemanden', whale: 'Hval', seal: 'Sæl', walrus: 'Hvalros', tuttu: 'Tuttu', santa: 'Julemanden',
    navigate: 'Øvebilleder', full: 'Hele udsnittet', zoom: 'Billedzoom',
    zoomIn: 'Zoom ind', zoomOut: 'Zoom ud',
    aim: 'Flyt sigtet med piletasterne. Tryk Enter ved hvert af firkantens to hjørner. Escape annullerer.',
    tooSmall: 'Træk fra ét hjørne til det modsatte for at tegne en firkant.',
    tooTight: 'Firkanten klipper noget af. Prøv at få hele dyret med.',
    tooLoose: 'Prøv at tegne tættere rundt om dyret, så der er mindre vand i firkanten.',
    several: 'Tegn én firkant om hvert dyr.',
    move: 'Flyt billede', undo: 'Fortryd firkant',
    unavailable: 'Øvebillederne kunne ikke indlæses.',
  },
  en: {
    brand: 'Arctic Detectives', heading: 'Practice spotting animals', language: 'Dansk',
    scene: 'Picture', hint: 'Show hint', hide: 'Hide hint',
    next: 'Next picture', previous: 'Previous picture', real: 'Try real aerial photos',
    skip: 'Go to real aerial photos', doneSearching: 'Done searching',
    noAnimals: 'I see no animals', choose: 'Choose an animal. Drag from one corner to the other to draw a snug box around the whole animal.',
    chooseChristmas: 'Choose Tuttu or Santa Claus. Draw one snug box around each figure you find.',
    chooseFirst: 'Choose a category above, then draw your box.',
    wrongClass: 'Your box is in the right place. Choose a different category and draw it again.',
    miss: 'Try again. Draw your box around what you spotted.', hit: 'Nice box! You got the whole animal inside.',
    repeat: 'You’ve already marked that spot.',
    complete: 'You found every animal in the picture!',
    finaleComplete: 'You found Santa and all his reindeer!',
    empty: 'There were no hidden animals in this crop.',
    incomplete: left => 'There are still ' + left + ' to find in this picture.',
    hintLocation: 'Look around the ring and draw a box when you find it.',
    hintSearch: 'Scan slowly from edge to edge. Zoom in if you are unsure about a shape.',
    found: (count, total) => total === undefined ? count + ' found' : count + ' of ' + total + ' found',
    category: 'Animal category', christmasCategory: 'Tuttu or Santa Claus', whale: 'Whale', seal: 'Seal', walrus: 'Walrus', tuttu: 'Tuttu', santa: 'Santa Claus',
    navigate: 'Practice pictures', full: 'Fit image', zoom: 'Image zoom',
    zoomIn: 'Zoom in', zoomOut: 'Zoom out',
    aim: 'Move the crosshair with the arrow keys. Press Enter at each of the box’s two corners. Escape cancels.',
    tooSmall: 'Drag from one corner to the opposite corner to make a box.',
    tooTight: 'The box cuts off part of the animal. Try to fit the whole animal inside.',
    tooLoose: 'Draw closer to the animal’s edges so there’s less water in the box.',
    several: 'Draw one box around each animal.',
    move: 'Move image', undo: 'Undo box',
    unavailable: 'The practice pictures could not be loaded.',
  },
  // Only directly matching terms from Else's supplied translations. All other
  // practice instructions remain in Danish until reviewed translations arrive.
  kl: {
    whale: 'Arfeq', seal: 'Puisi', walrus: 'Aaveq',
    full: 'Tamakkerlugu',
    several: 'uumasut ataasiakkaarlugit kipparissuliorfigikkit',
  },
};

const supported = ['da', 'en', 'kl'];
let language = 'da';
try {
  const stored = JSON.parse(localStorage.getItem(languageKey));
  if (supported.includes(stored)) language = stored;
} catch {}
const requestedLanguage = new URLSearchParams(location.search).get('lang');
if (supported.includes(requestedLanguage)) {
  language = requestedLanguage;
  try { localStorage.setItem(languageKey, JSON.stringify(language)); } catch {}
}
let index = 0;
let paintedScene = null;
let focusPoint;
let keyboardStart;
let pointer;
const records = scenes.map(() => ({
  hits: new Map(), checked: false, category: null, clue: false, feedback: '', zoom: 0, panning: false, rejected: null,
}));
const displayedLanguage = () => language === 'kl' ? 'da' : language;
const words = () => ({...copy[displayedLanguage()], ...copy[language]});
const textLang = key => language === 'kl' && Object.hasOwn(copy.kl, key) ? 'kl' : displayedLanguage();
const current = () => scenes[index];
const record = () => records[index];
const finale = scene => scene.targets.some(target => christmasCategories.includes(target.type));
const nextTarget = () => current().targets.findIndex((_, target) => !record().hits.has(target));
const local = value => value?.[language] || value?.[displayedLanguage()] || '';

function reposition(element, x, y) {
  element.style.left = x + '%';
  element.style.top = y + '%';
}

function paintArt() {
  const scene = current();
  if (paintedScene === scene.id) return;
  paintedScene = scene.id;
  const art = find('art');
  art.src = scene.image;
  const sprites = find('sprites');
  sprites.replaceChildren();
  scene.targets.forEach((target, number) => {
    if (!target.sprite) return;
    const sprite = document.createElement('img');
    sprite.src = target.sprite;
    sprite.alt = '';
    sprite.draggable = false;
    sprite.className = 'practice-sprite';
    sprite.dataset.target = number;
    reposition(sprite, target.x, target.y);
    sprite.style.width = (target.size ?? 8) + '%';
    sprite.style.opacity = target.opacity ?? 1;
    sprite.style.setProperty('--sprite-angle', (target.angle ?? 0) + 'deg');
    sprites.append(sprite);
  });
}

function toBox(start, end) {
  return [
    Math.min(start.x, end.x), Math.min(start.y, end.y),
    Math.max(start.x, end.x), Math.max(start.y, end.y),
  ];
}

function boxOverlay(rect, kind) {
  const box = document.createElement('span');
  box.className = 'practice-box ' + kind;
  reposition(box, rect[0], rect[1]);
  box.style.width = (rect[2] - rect[0]) + '%';
  box.style.height = (rect[3] - rect[1]) + '%';
  return box;
}

function paintMarkers() {
  const markers = find('markers');
  const state = record();
  const clue = state.clue ? current().targets[nextTarget()] : null;
  markers.replaceChildren();
  if (clue) {
    const marker = document.createElement('span');
    marker.className = 'hit-marker clue';
    reposition(marker, clue.x, clue.y);
    markers.append(marker);
  }
  for (const rect of state.hits.values()) markers.append(boxOverlay(rect, 'accepted'));
  if (state.rejected) markers.append(boxOverlay(state.rejected, 'retry-box'));
  if (pointer?.start) markers.append(boxOverlay(toBox(pointer.start, pointer.end), 'drawing'));
  if (keyboardStart && focusPoint) markers.append(boxOverlay(toBox(keyboardStart, focusPoint), 'drawing'));
  if (focusPoint) {
    const aim = document.createElement('span');
    aim.className = 'practice-aim';
    reposition(aim, focusPoint.x, focusPoint.y);
    markers.append(aim);
  }
}

function updateCategories() {
  const categories = finale(current()) ? christmasCategories : animalCategories;
  const palette = find('categories');
  if (palette.dataset.group !== categories[0]) {
    palette.dataset.group = categories[0];
    palette.replaceChildren(...categories.map(category => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'secondary';
      button.dataset.category = category;
      button.addEventListener('click', () => {
        record().category = category;
        record().rejected = null;
        if (record().feedback === 'wrongClass' || record().feedback === 'chooseFirst') record().feedback = '';
        render();
      });
      return button;
    }));
  }
  for (const button of palette.children) {
    const category = button.dataset.category;
    button.textContent = words()[category];
    button.lang = textLang(category);
    button.setAttribute('aria-pressed', String(record().category === category));
  }
}

function updateZoom() {
  const level = record().zoom;
  const percent = Math.round(zoomLevels[level] * 100);
  const viewport = find('viewport');
  const art = find('art');
  const aspect = art.naturalWidth / art.naturalHeight;
  const maximumHeight = parseFloat(getComputedStyle(viewport).maxHeight);
  const availableWidth = viewport.getBoundingClientRect().width;
  const fittedWidth = Math.min(availableWidth, maximumHeight * aspect);
  find('artwork').style.width = fittedWidth > 0 ? Math.floor(fittedWidth * zoomLevels[level]) + 'px' : percent + '%';
  find('zoom-level').textContent = percent + '%';
  find('fit').disabled = level === 0;
  find('zoom-out').disabled = level === 0;
  find('zoom-in').disabled = level === zoomLevels.length - 1;
  find('pan').disabled = level === 0;
  find('pan').setAttribute('aria-pressed', String(record().panning));
  find('artwork').classList.toggle('panning', record().panning);
}

function render() {
  const dictionary = words();
  // The surrounding page is still Danish when the partial translation is active.
  document.documentElement.lang = displayedLanguage();
  document.title = dictionary.heading + ' · ' + dictionary.brand;
  find('language').value = language;
  find('language-note').hidden = language !== 'kl';
  for (const [element, key] of [
    ['brand','brand'],['heading','heading'],['next','next'],
    ['previous','previous'],['real','real'],['skip-practice','skip'],['fit','full'],['pan','move'],['undo','undo'],
  ]) {
    find(element).textContent = dictionary[key];
    find(element).lang = textLang(key);
  }
  if (!scenes.length) {
    find('exercise').hidden = true;
    find('navigation').hidden = true;
    find('error').textContent = dictionary.unavailable;
    find('error').hidden = false;
    return;
  }
  paintArt();
  updateCategories();
  updateZoom();
  const scene = current();
  const state = record();
  const n = state.hits.size;
  const total = scene.targets.length;
  const christmas = finale(scene);
  find('task').textContent = local(scene.title);
  find('guide').textContent = local(scene.guide);
  find('instruction').textContent = dictionary[christmas ? 'chooseChristmas' : 'choose'];
  find('categories').setAttribute('aria-label', dictionary[christmas ? 'christmasCategory' : 'category']);
  find('zoom-controls').setAttribute('aria-label', dictionary.zoom);
  find('zoom-out').setAttribute('aria-label', dictionary.zoomOut);
  find('zoom-in').setAttribute('aria-label', dictionary.zoomIn);
  find('navigation').setAttribute('aria-label', dictionary.navigate);
  find('artwork').setAttribute('aria-label', dictionary.aim);
  find('progress').textContent = dictionary.scene + ' ' + (index + 1) + ' / ' + scenes.length;
  find('count').textContent = dictionary.found(n, state.checked ? total : undefined);
  find('check').textContent = dictionary[n || christmas ? 'doneSearching' : 'noAnimals'];
  const status = state.feedback;
  find('feedback').textContent = status === 'incomplete' ? dictionary.incomplete(total - n) : (dictionary[status] || '');
  find('feedback').lang = textLang(status);
  find('hint').textContent = dictionary[state.clue ? 'hide' : 'hint'];
  find('hint').setAttribute('aria-pressed', String(state.clue));
  find('previous').disabled = index === 0;
  find('undo').disabled = n === 0;
  find('next').hidden = index === scenes.length - 1;
  find('real').hidden = !find('next').hidden;
  paintMarkers();
}

function assessBox(rect) {
  const state = record();
  const [left, top, right, bottom] = rect;
  const width = right - left;
  const height = bottom - top;
  if (width < 0.8 || height < 0.8) return 'tooSmall';
  if (!state.category) return 'chooseFirst';

  const targets = current().targets;
  const enclosed = targets.map((target, i) => ({target, i})).filter(({target}) =>
    left <= target.x && target.x <= right && top <= target.y && target.y <= bottom);
  if (enclosed.length > 1) return 'several';
  if (!enclosed.length) return 'miss';

  const [{target, i}] = enclosed;
  if (state.hits.has(i)) return 'repeat';
  if (target.type !== state.category) return 'wrongClass';
  const [x1, y1, x2, y2] = target.bounds;
  const expectedWidth = x2 - x1;
  const expectedHeight = y2 - y1;
  const coveredWidth = Math.min(right, x2) - Math.max(left, x1);
  const coveredHeight = Math.min(bottom, y2) - Math.max(top, y1);
  if (coveredWidth < expectedWidth * .77 || coveredHeight < expectedHeight * .77) return 'tooTight';
  if (width > expectedWidth * 1.8 || height > expectedHeight * 1.8 ||
      width * height > expectedWidth * expectedHeight * 2.5) return 'tooLoose';

  state.hits.set(i, rect);
  state.clue = false;
  const sprite = find('sprites').querySelector('[data-target="' + i + '"]');
  if (sprite) sprite.classList.add('practice-bob');
  if (state.hits.size < targets.length) return 'hit';
  state.checked = true;
  return finale(current()) ? 'finaleComplete' : 'complete';
}

function submitBox(rect) {
  const state = record();
  const result = assessBox(rect);
  state.feedback = result;
  state.rejected = ['tooTight', 'tooLoose', 'several', 'miss', 'wrongClass'].includes(result) ? rect : null;
  render();
}

function changeZoom(level) {
  const state = record();
  const viewport = find('viewport');
  const width = viewport.scrollWidth;
  const height = viewport.scrollHeight;
  const centerX = (viewport.scrollLeft + viewport.clientWidth / 2) / width;
  const centerY = (viewport.scrollTop + viewport.clientHeight / 2) / height;
  state.zoom = Math.max(0, Math.min(zoomLevels.length - 1, level));
  if (!state.zoom) state.panning = false;
  updateZoom();
  viewport.scrollLeft = centerX * viewport.scrollWidth - viewport.clientWidth / 2;
  viewport.scrollTop = centerY * viewport.scrollHeight - viewport.clientHeight / 2;
}

function move(delta) {
  const nextIndex = index + delta;
  if (nextIndex < 0 || nextIndex >= scenes.length) return;
  index = nextIndex;
  focusPoint = null;
  keyboardStart = null;
  pointer = null;
  render();
  const viewport = find('viewport');
  viewport.scrollTop = 0;
  viewport.scrollLeft = 0;
  find('task').focus({preventScroll: true});
}

find('task').tabIndex = -1;
find('art').addEventListener('load', () => { if (scenes.length) updateZoom(); });
window.addEventListener('resize', () => { if (scenes.length) updateZoom(); });
const artwork = find('artwork');
const viewport = find('viewport');
const bound = value => Math.max(0, Math.min(100, value));
function imagePoint(event) {
  const rect = find('art').getBoundingClientRect();
  return {
    x: bound(100 * (event.clientX - rect.left) / rect.width),
    y: bound(100 * (event.clientY - rect.top) / rect.height),
  };
}

artwork.addEventListener('pointerdown', event => {
  if (!scenes.length || pointer || !event.isPrimary || event.button !== 0 || !find('art').naturalWidth) return;
  event.preventDefault();
  if (event.pointerType !== 'touch') artwork.focus({preventScroll: true});
  focusPoint = null;
  keyboardStart = null;
  artwork.setPointerCapture(event.pointerId);
  if (record().panning) {
    pointer = {id: event.pointerId, x: event.clientX, y: event.clientY, left: viewport.scrollLeft, top: viewport.scrollTop};
  } else {
    const start = imagePoint(event);
    pointer = {id: event.pointerId, start, end: start};
    record().rejected = null;
  }
  paintMarkers();
});

artwork.addEventListener('pointermove', event => {
  if (pointer?.id !== event.pointerId) return;
  if (pointer.start) {
    pointer.end = imagePoint(event);
    paintMarkers();
  } else {
    viewport.scrollLeft = pointer.left + pointer.x - event.clientX;
    viewport.scrollTop = pointer.top + pointer.y - event.clientY;
  }
});

artwork.addEventListener('pointerup', event => {
  if (pointer?.id !== event.pointerId) return;
  const start = pointer.start;
  pointer = null;
  if (start) submitBox(toBox(start, imagePoint(event)));
});

function cancelPointer(event) {
  if (pointer?.id !== event.pointerId) return;
  pointer = null;
  paintMarkers();
}
artwork.addEventListener('pointercancel', cancelPointer);
artwork.addEventListener('lostpointercapture', cancelPointer);

const movement = {ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1]};
artwork.addEventListener('keydown', event => {
  if (!scenes.length || pointer || !(event.key === 'Enter' || event.key === 'Escape' || movement[event.key])) return;
  event.preventDefault();
  if (event.key === 'Escape') {
    keyboardStart = null;
    paintMarkers();
    return;
  }
  focusPoint ??= {x: 50, y: 50};
  if (event.key === 'Enter') {
    if (event.repeat) return;
    if (keyboardStart) {
      const start = keyboardStart;
      keyboardStart = null;
      submitBox(toBox(start, focusPoint));
    } else {
      keyboardStart = {...focusPoint};
      record().rejected = null;
      paintMarkers();
    }
    return;
  }
  const [dx, dy] = movement[event.key];
  const step = event.shiftKey ? .5 : 2;
  focusPoint.x = bound(focusPoint.x + dx * step);
  focusPoint.y = bound(focusPoint.y + dy * step);
  paintMarkers();
  find('markers').lastElementChild?.scrollIntoView({block: 'nearest', inline: 'nearest'});
});
find('previous').addEventListener('click', () => move(-1));
find('next').addEventListener('click', () => move(1));
find('fit').addEventListener('click', () => changeZoom(0));
find('zoom-in').addEventListener('click', () => changeZoom(record().zoom + 1));
find('zoom-out').addEventListener('click', () => changeZoom(record().zoom - 1));
find('pan').addEventListener('click', () => {
  record().panning = !record().panning;
  updateZoom();
});
find('undo').addEventListener('click', () => {
  const state = record();
  const last = [...state.hits.keys()].pop();
  if (last === undefined) return;
  state.hits.delete(last);
  state.rejected = null;
  state.feedback = '';
  render();
});
find('hint').addEventListener('click', () => {
  const state = record();
  state.clue = !state.clue;
  state.feedback = state.clue ? (nextTarget() < 0 ? 'hintSearch' : 'hintLocation') : '';
  render();
  if (state.clue && nextTarget() >= 0) find('markers').querySelector('.clue')?.scrollIntoView({block: 'nearest', inline: 'nearest'});
});
find('check').addEventListener('click', () => {
  const scene = current();
  const state = record();
  state.checked = true;
  state.clue = false;
  const total = scene.targets.length;
  state.feedback = total === 0 ? 'empty'
    : state.hits.size === total ? (finale(scene) ? 'finaleComplete' : 'complete')
    : 'incomplete';
  render();
});
find('language').addEventListener('change', () => {
  if (!supported.includes(find('language').value)) return;
  language = find('language').value;
  try { localStorage.setItem(languageKey, JSON.stringify(language)); } catch {}
  const url = new URL(location.href);
  if (url.searchParams.has('lang')) {
    url.searchParams.set('lang', language);
    history.replaceState(null, '', url);
  }
  render();
});
render();

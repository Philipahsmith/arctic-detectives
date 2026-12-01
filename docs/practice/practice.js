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
    noAnimals: 'Jeg kan ikke se nogen dyr', choose: 'Vælg en type, og tryk så på dyrets krop.',
    chooseChristmas: 'Vælg Tuttu eller Julemanden, og tryk på den figur, du har fundet.',
    chooseFirst: 'Vælg først en type ovenfor, og prøv så på billedet igen.',
    wrongClass: 'Placeringen passer. Prøv at vælge en anden type, og tryk samme sted igen.',
    miss: 'Prøv igen. Kig efter dyrets krop.', hit: 'Godt spottet!',
    repeat: 'Det sted har du allerede markeret.',
    complete: 'Du har fundet alle dyrene på billedet!',
    finaleComplete: 'Du fandt Julemanden og alle hans rensdyr!',
    empty: 'Der var ingen dyr gemt i dette udsnit.',
    incomplete: left => 'Du kan stadig finde ' + left + ' på billedet.',
    hintLocation: 'Se godt efter omkring ringen i billedet.',
    hintSearch: 'Søg roligt fra kant til kant. Zoom ind, hvis du er i tvivl om en form.',
    found: (count, total) => total === undefined ? count + ' fundet' : count + ' af ' + total + ' fundet',
    category: 'Dyretype', christmasCategory: 'Tuttu eller Julemanden', whale: 'Hval', seal: 'Sæl', walrus: 'Hvalros', tuttu: 'Tuttu', santa: 'Julemanden',
    navigate: 'Øvebilleder', full: 'Hele udsnittet', zoom: 'Billedzoom',
    zoomIn: 'Zoom ind', zoomOut: 'Zoom ud',
    aim: 'Søg i billedet. Flyt sigtet med piletasterne, og tryk Enter for at markere.',
    unavailable: 'Øvebillederne kunne ikke indlæses.',
  },
  en: {
    brand: 'Arctic Detectives', heading: 'Practice spotting animals', language: 'Dansk',
    scene: 'Picture', hint: 'Show hint', hide: 'Hide hint',
    next: 'Next picture', previous: 'Previous picture', real: 'Try real aerial photos',
    skip: 'Go to real aerial photos', doneSearching: 'Done searching',
    noAnimals: 'I see no animals', choose: 'Choose a category, then click or tap the animal’s body.',
    chooseChristmas: 'Choose Tuttu or Santa Claus, then tap the figure you found.',
    chooseFirst: 'Choose a category above, then try the picture again.',
    wrongClass: 'You found the right spot. Try a different category and click there again.',
    miss: 'Try again. Look for the animal’s body.', hit: 'Good spot!',
    repeat: 'You’ve already marked that spot.',
    complete: 'You found every animal in the picture!',
    finaleComplete: 'You found Santa and all his reindeer!',
    empty: 'There were no hidden animals in this crop.',
    incomplete: left => 'There are still ' + left + ' to find in this picture.',
    hintLocation: 'Look closely around the ring in the picture.',
    hintSearch: 'Scan slowly from edge to edge. Zoom in if you are unsure about a shape.',
    found: (count, total) => total === undefined ? count + ' found' : count + ' of ' + total + ' found',
    category: 'Animal category', christmasCategory: 'Tuttu or Santa Claus', whale: 'Whale', seal: 'Seal', walrus: 'Walrus', tuttu: 'Tuttu', santa: 'Santa Claus',
    navigate: 'Practice pictures', full: 'Fit image', zoom: 'Image zoom',
    zoomIn: 'Zoom in', zoomOut: 'Zoom out',
    aim: 'Search the picture. Move the aim with the arrow keys and press Enter to mark.',
    unavailable: 'The practice pictures could not be loaded.',
  },
};

let language = 'da';
try { language = JSON.parse(localStorage.getItem(languageKey)) === 'en' ? 'en' : 'da'; } catch {}
let index = 0;
let paintedScene = null;
let focusPoint;
const records = scenes.map(() => ({hits: new Set(), checked: false, category: null, clue: false, feedback: '', zoom: 0}));
const words = () => copy[language];
const current = () => scenes[index];
const record = () => records[index];
const finale = scene => scene.targets.some(target => christmasCategories.includes(target.type));
const nextTarget = () => current().targets.findIndex((_, target) => !record().hits.has(target));
const local = value => value?.[language] || '';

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

function paintMarkers() {
  const markers = find('markers');
  const state = record();
  const targets = current().targets;
  const clue = state.clue ? nextTarget() : -1;
  markers.replaceChildren();
  targets.forEach((target, number) => {
    const found = state.hits.has(number);
    if (!found && number !== clue) return;
    const marker = document.createElement('span');
    marker.className = 'hit-marker' + (found ? '' : ' clue');
    reposition(marker, target.x, target.y);
    if (found) marker.textContent = '✓';
    markers.append(marker);
  });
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
        if (record().feedback === 'wrongClass' || record().feedback === 'chooseFirst') record().feedback = '';
        render();
      });
      return button;
    }));
  }
  for (const button of palette.children) {
    const category = button.dataset.category;
    button.textContent = words()[category];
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
}

function render() {
  const dictionary = words();
  document.documentElement.lang = language;
  document.title = dictionary.heading + ' · ' + dictionary.brand;
  for (const [element, key] of [
    ['brand','brand'],['heading','heading'],['language','language'],['next','next'],
    ['previous','previous'],['real','real'],['skip-practice','skip'],['fit','full'],
  ]) find(element).textContent = dictionary[key];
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
  find('hint').textContent = dictionary[state.clue ? 'hide' : 'hint'];
  find('hint').setAttribute('aria-pressed', String(state.clue));
  find('previous').disabled = index === 0;
  find('next').hidden = index === scenes.length - 1;
  find('real').hidden = !find('next').hidden;
  paintMarkers();
}

function mark(x, y) {
  const scene = current();
  const state = record();
  if (!state.category) {
    state.feedback = 'chooseFirst';
    render();
    return;
  }
  const matches = scene.targets.flatMap((target, number) => {
    const distance = Math.hypot(target.x - x, target.y - y);
    return distance <= target.r ? [{target, number, distance}] : [];
  }).sort((left, right) => left.distance - right.distance);
  const nearest = matches[0];
  if (!nearest) state.feedback = 'miss';
  else if (state.hits.has(nearest.number)) state.feedback = 'repeat';
  else if (nearest.target.type !== state.category) state.feedback = 'wrongClass';
  else {
    state.hits.add(nearest.number);
    state.clue = false;
    const complete = state.hits.size === scene.targets.length;
    state.checked ||= complete;
    state.feedback = complete ? (finale(scene) ? 'finaleComplete' : 'complete') : 'hit';
    const sprite = find('sprites').querySelector('[data-target="' + nearest.number + '"]');
    if (sprite) sprite.classList.add('practice-bob');
  }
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
  updateZoom();
  viewport.scrollLeft = centerX * viewport.scrollWidth - viewport.clientWidth / 2;
  viewport.scrollTop = centerY * viewport.scrollHeight - viewport.clientHeight / 2;
}

function move(delta) {
  const nextIndex = index + delta;
  if (nextIndex < 0 || nextIndex >= scenes.length) return;
  index = nextIndex;
  focusPoint = null;
  render();
  const viewport = find('viewport');
  viewport.scrollTop = 0;
  viewport.scrollLeft = 0;
  find('task').focus({preventScroll: true});
}

find('task').tabIndex = -1;
find('art').addEventListener('load', () => { if (scenes.length) updateZoom(); });
window.addEventListener('resize', () => { if (scenes.length) updateZoom(); });
find('artwork').addEventListener('click', event => {
  if (!scenes.length) return;
  const box = find('art').getBoundingClientRect();
  if (!box.width || !box.height) return;
  focusPoint = null;
  mark((event.clientX - box.left) * 100 / box.width, (event.clientY - box.top) * 100 / box.height);
});
find('artwork').addEventListener('keydown', event => {
  const movement = {ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1]};
  if (!scenes.length || !(event.key === 'Enter' || movement[event.key])) return;
  event.preventDefault();
  focusPoint ??= {x: 50, y: 50};
  if (event.key === 'Enter') return mark(focusPoint.x, focusPoint.y);
  const [dx, dy] = movement[event.key];
  const step = event.shiftKey ? 1 : 4;
  focusPoint.x = Math.max(1, Math.min(99, focusPoint.x + dx * step));
  focusPoint.y = Math.max(1, Math.min(99, focusPoint.y + dy * step));
  paintMarkers();
  find('markers').lastElementChild?.scrollIntoView({block: 'nearest', inline: 'nearest'});
});
find('previous').addEventListener('click', () => move(-1));
find('next').addEventListener('click', () => move(1));
find('fit').addEventListener('click', () => changeZoom(0));
find('zoom-in').addEventListener('click', () => changeZoom(record().zoom + 1));
find('zoom-out').addEventListener('click', () => changeZoom(record().zoom - 1));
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
find('language').addEventListener('click', () => {
  language = language === 'da' ? 'en' : 'da';
  try { localStorage.setItem(languageKey, JSON.stringify(language)); } catch {}
  render();
});
render();

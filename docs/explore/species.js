/* Optional finer labels for boxes in the real-photo Explore activity. */
(() => {
  'use strict';

  const details = {
    narwhal: {family: 'whale', en: 'Narwhal', da: 'Narhval'},
    beluga: {family: 'whale', en: 'Beluga', da: 'Hvidhval'},
    bowhead: {family: 'whale', en: 'Bowhead whale', da: 'Grønlandshval'},
    cetacean_unspecified: {family: 'whale', en: 'Whale, species unknown', da: 'Hval, art ukendt'},
    harp_seal: {family: 'seal', en: 'Harp seal', da: 'Grønlandssæl'},
    ringed_seal: {family: 'seal', en: 'Ringed seal', da: 'Ringsæl'},
    bearded_seal: {family: 'seal', en: 'Bearded seal', da: 'Remmesæl'},
    seal_unspecified: {family: 'seal', en: 'Seal, species unknown', da: 'Sæl, art ukendt'},
    walrus: {family: 'walrus', en: 'Walrus', da: 'Hvalros'},
    unknown: {family: null, en: 'Unsure about species', da: 'Usikker på arten'},
  };

  const copy = {
    en: {
      open: 'Name the species',
      close: 'Hide species choices',
      nudge: 'Ready to try a more specific identification?',
      target: number => 'Species for box ' + number,
      explanation: 'Choose a species only if the photo shows enough detail. These are possible labels.',
      placeholder: 'Choose a species',
      whale: 'Whales',
      seal: 'Seals',
      additional: 'Possible additional sighting',
      additionalHelp: number => 'Flag box ' + number + ' for review if you think it shows another animal.',
    },
    da: {
      open: 'Hvilken art er det?',
      close: 'Skjul artsvalg',
      nudge: 'Klar til at prøve at vælge en art?',
      target: number => 'Art for firkant ' + number,
      explanation: 'Vælg kun en art, hvis billedet viser nok detaljer. Listen viser mulige valg.',
      placeholder: 'Vælg en art',
      whale: 'Hvaler',
      seal: 'Sæler',
      additional: 'Mulig ekstra observation',
      additionalHelp: number => 'Markér firkant ' + number + ' til gennemgang, hvis du tror, den viser et ekstra dyr.',
    },
  };

  const root = document.getElementById('species-detail');
  const toggle = document.getElementById('species-detail-toggle');
  const panel = document.getElementById('species-detail-panel');
  const targetLabel = document.getElementById('species-detail-target');
  const explanation = document.getElementById('species-detail-help');
  const nudge = document.getElementById('species-detail-nudge');
  const select = document.getElementById('species-detail-choice');
  const additional = document.getElementById('species-detail-additional');
  const additionalLabel = document.getElementById('species-detail-additional-label');
  const additionalHelp = document.getElementById('species-detail-additional-help');

  let state;
  let open = false;
  let introduced = false;
  let optionLanguage;

  function label(detail, lang) {
    return details[detail]?.[lang === 'da' ? 'da' : 'en'] || '';
  }

  function option(detail, text) {
    const element = document.createElement('option');
    element.value = detail;
    element.textContent = text;
    return element;
  }

  function updateOptions(lang, words) {
    if (optionLanguage === lang) return;
    optionLanguage = lang;
    select.replaceChildren(option('', words.placeholder));
    for (const family of ['whale', 'seal']) {
      const group = document.createElement('optgroup');
      group.label = words[family];
      for (const [detail, item] of Object.entries(details)) {
        if (item.family === family) group.append(option(detail, label(detail, lang)));
      }
      select.append(group);
    }
    for (const detail of ['walrus', 'unknown']) select.append(option(detail, label(detail, lang)));
  }

  function render(options) {
    if (!root) return;
    if (!options.enabled || options.caseId !== state?.caseId) open = false;
    const index = options.selected >= 0 ? options.selected : options.boxes.length - 1;
    const box = options.boxes[index];
    state = {...options, index};
    if (!box) open = false;
    root.hidden = !options.enabled || !box;
    if (root.hidden) return;

    const lang = options.lang === 'da' ? 'da' : 'en';
    const words = copy[lang];
    toggle.disabled = Boolean(options.saving);
    toggle.textContent = open ? words.close : words.open;
    toggle.setAttribute('aria-expanded', String(open));
    nudge.hidden = open || introduced || (options.started ?? 0) < 3;
    nudge.textContent = words.nudge;
    additional.disabled = Boolean(options.saving);
    additional.checked = Boolean(box.possible_additional_sighting);
    additionalLabel.textContent = words.additional;
    additionalHelp.textContent = words.additionalHelp(index + 1);
    panel.hidden = !open;
    if (!open) return;

    targetLabel.textContent = words.target(index + 1);
    explanation.textContent = words.explanation;
    updateOptions(lang, words);
    select.disabled = Boolean(options.saving);
    select.value = label(box.species_detail, lang) ? box.species_detail : '';
  }

  if (toggle && select) {
    toggle.addEventListener('click', () => {
      if (!state?.enabled || state.saving || state.index < 0) return;
      open = !open;
      if (open) introduced = true;
      render(state);
      if (open) select.focus();
    });
    select.addEventListener('change', () => {
      if (!open || state.saving || state.index < 0) return;
      const detail = select.value;
      state.onChange(state.index, detail, details[detail]?.family ?? null);
    });
    additional.addEventListener('change', () => {
      if (!state?.enabled || state.saving || state.index < 0) return;
      state.onAdditionalChange(state.index, additional.checked);
    });
  }

  window.ArcticSpecies = {render, label};
})();

/* The private key is shared separately. This is a local UI gate on a static site. */
(() => {
  'use strict';

  const ownerDigest = '4903bfae094b70b8e8dff703d0125f26281bc0843e1c2f4cad418b2edf89f055';
  let requested = new URLSearchParams(location.search).get('teacher') === '1';
  if (!requested) return;

  const copy = {
    da: {
      title: 'Underviser · denne browser',
      about: 'Download de observationer, der blev gemt i denne browser på denne enhed.',
      scope: 'Nøglen viser knappen her på siden. En bruger med adgang til browseren kan stadig læse dens lokale data. Siden indsamler ingen svar fra andre enheder.',
      key: 'Underviserens nøgle',
      unlock: 'Vis download',
      close: 'Luk',
      download: 'Download observationer',
      badKey: 'Nøglen passer ikke. Prøv igen.',
      unavailable: 'Brug webstedet via HTTPS eller en lokal forhåndsvisning.',
      unconfigured: 'Underviserens nøgle er endnu ikke konfigureret for denne side.',
      empty: 'Der er ingen gemte observationer i denne browser.',
      count: n => n + ' gemte billedsvar i denne browser.',
    },
    en: {
      title: 'Teacher view · this browser',
      about: 'Download the observations saved in this browser on this device.',
      scope: 'The key reveals the button on this page. People with access to this browser can still inspect its local data. The site collects no answers from other devices.',
      key: 'Teacher key',
      unlock: 'Show download',
      close: 'Close',
      download: 'Download observations',
      badKey: 'That key does not match. Try again.',
      unavailable: 'Open the site over HTTPS or use a local preview.',
      unconfigured: 'The teacher key has yet to be configured for this site.',
      empty: 'There are no saved observations in this browser.',
      count: n => n + ' saved photo responses in this browser.',
    },
  };

  const field = id => document.getElementById('teacher-export-' + id);
  const dialog = field('dialog');
  const form = field('form');
  const input = field('key');
  const unlock = field('unlock');
  const download = field('download');

  let active;
  let unlocked = false;
  let attempt = 0;
  let words = copy.da;

  function renderResult() {
    if (!unlocked) return;
    const saved = active?.getExport();
    const count = saved?.responses.length || 0;
    download.disabled = count === 0;
    field('count').textContent = count ? words.count(count) : words.empty;
  }

  function update(options) {
    if (!requested || !options.enabled) return;
    active = options;
    words = copy[options.lang] || copy.da;
    for (const name of ['title', 'about', 'scope', 'close', 'unlock', 'download']) {
      field(name).textContent = words[name];
    }
    field('key-label').textContent = words.key;
    if (!dialog.open) dialog.showModal();
    renderResult();
  }

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (!dialog.open || unlocked || unlock.disabled) return;
    const bytes = new TextEncoder().encode(input.value.trim());
    input.value = '';
    field('feedback').textContent = '';
    unlock.disabled = true;
    const current = ++attempt;
    try {
      if (!/^[0-9a-f]{64}$/.test(ownerDigest)) {
        field('feedback').textContent = words.unconfigured;
        return;
      }
      if (!globalThis.crypto?.subtle) {
        field('feedback').textContent = words.unavailable;
        return;
      }
      const digest = await crypto.subtle.digest('SHA-256', bytes);
      if (!dialog.open || current !== attempt) return;
      const enteredDigest = Array.from(new Uint8Array(digest), value => value.toString(16).padStart(2, '0')).join('');
      if (enteredDigest !== ownerDigest) {
        field('feedback').textContent = words.badKey;
        input.focus();
        return;
      }
      unlocked = true;
      form.hidden = true;
      field('result').hidden = false;
      renderResult();
      if (!download.disabled) download.focus();
      else field('close').focus();
    } catch {
      if (dialog.open && current === attempt) field('feedback').textContent = words.unavailable;
    } finally {
      bytes.fill(0);
      if (current === attempt) unlock.disabled = false;
    }
  });

  download.addEventListener('click', () => {
    if (!dialog.open || !unlocked) return;
    const data = active?.getExport();
    if (!data?.responses.length) {
      renderResult();
      return;
    }
    const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], {type: 'application/json'}));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'arctic-explore-observations-' + data.pack_id.slice(0, 8) + '.json';
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });

  field('close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => {
    ++attempt;
    requested = false;
    input.value = '';
    unlocked = false;
    unlock.disabled = false;
    active = null;
    form.hidden = false;
    field('result').hidden = true;
    field('feedback').textContent = '';
    const url = new URL(location.href);
    url.searchParams.delete('teacher');
    history.replaceState(history.state, '', url);
  });

  window.ArcticTeacherExport = {update};
})();

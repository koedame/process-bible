(() => {
  const start = () => {
    const dialog = document.querySelector('[data-search]');
    const input = dialog.querySelector('input');
    const status = dialog.querySelector('[role="status"]');
    const results = dialog.querySelector('.search-results');
    let index = null;

    const normal = (value) => value.normalize('NFKD').toLowerCase().replace(/[\u0300-\u036f]/g, '');

    const score = (entry, words) => {
      const title = normal(entry.t);
      const aliases = entry.a.map(normal);
      const symptoms = normal(entry.s.join(' '));
      const description = normal(entry.d);
      let total = title === words.join(' ') ? 100 : 0;
      for (const word of words) {
        let best = 0;
        if (title === word || aliases.includes(word)) best = 100;
        else if (title.startsWith(word) || aliases.some((alias) => alias.startsWith(word))) best = 60;
        else if (title.includes(word) || aliases.some((alias) => alias.includes(word))) best = 40;
        else if (symptoms.includes(word)) best = 20;
        else if (description.includes(word)) best = 10;
        if (!best) return 0;
        total += best;
      }
      return total;
    };

    const show = () => {
      const words = normal(input.value).split(/\s+/).filter(Boolean);
      results.replaceChildren();
      if (!words.length || !index) {
        status.textContent = '';
        return;
      }
      const found = index
        .map((entry) => ({ entry, rank: score(entry, words) }))
        .filter(({ rank }) => rank > 0)
        .sort((a, b) => b.rank - a.rank || a.entry.t.localeCompare(b.entry.t))
        .slice(0, 20);
      status.textContent = found.length ? `${found.length} ${found.length === 1 ? 'result' : 'results'}` : 'Nothing matches. Try a symptom, such as "late" or "release".';
      for (const { entry } of found) {
        const item = document.createElement('li');
        const link = document.createElement('a');
        link.href = entry.u;
        const title = document.createElement('strong');
        title.textContent = entry.t;
        const kind = document.createElement('small');
        kind.textContent = entry.k;
        const detail = document.createElement('span');
        detail.textContent = entry.d;
        link.append(title, ' ', kind, detail);
        item.append(link);
        results.append(item);
      }
    };

    const open = async () => {
      if (dialog.open) return;
      dialog.showModal();
      input.focus();
      if (index) return;
      status.textContent = 'Loading the index…';
      try {
        const response = await fetch('/search-index.json');
        if (!response.ok) throw new Error(String(response.status));
        index = await response.json();
        show();
      } catch {
        status.textContent = 'The search index did not load. Check your connection and open search again.';
      }
    };

    for (const button of document.querySelectorAll('[data-search-open]')) {
      button.hidden = false;
      button.addEventListener('click', open);
    }
    dialog.querySelector('[data-search-close]').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) dialog.close();
    });
    input.addEventListener('input', show);
    document.addEventListener('keydown', (event) => {
      const typing = event.target.closest('input, select, textarea, [contenteditable]');
      if (event.key === '/' && !typing && !event.ctrlKey && !event.metaKey && !event.altKey) {
        event.preventDefault();
        open();
      }
    });
  };
  start();
})();

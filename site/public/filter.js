(() => {
  const form = document.querySelector('[data-filters]');
  if (!form) return;
  const names = ['layer', 'kind', 'ai'];
  const items = [...document.querySelectorAll('[data-item]')];
  const groups = [...document.querySelectorAll('[data-group]')];
  const count = document.querySelector('[data-count]');
  const empty = document.querySelector('[data-empty]');

  const apply = () => {
    const wanted = names.map((name) => [name, form.elements[name].value]).filter(([, value]) => value);
    let shown = 0;
    for (const item of items) {
      item.hidden = !wanted.every(([name, value]) => item.dataset[name] === value);
      if (!item.hidden) shown += 1;
    }
    for (const group of groups) group.hidden = !group.querySelector('[data-item]:not([hidden])');
    count.textContent = `${shown} ${shown === 1 ? 'process' : 'processes'}`;
    empty.hidden = shown > 0;
    const query = new URLSearchParams(wanted).toString();
    history.replaceState(null, '', `${location.pathname}${query ? `?${query}` : ''}${location.hash}`);
  };

  const params = new URLSearchParams(location.search);
  for (const name of names) {
    const select = form.elements[name];
    const value = params.get(name);
    if ([...select.options].some((option) => option.value === value)) select.value = value;
  }
  form.addEventListener('change', apply);
  form.addEventListener('submit', (event) => event.preventDefault());
  form.addEventListener('reset', () => setTimeout(apply));
  apply();
})();

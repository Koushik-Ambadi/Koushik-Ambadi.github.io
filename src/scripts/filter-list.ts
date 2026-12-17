function initFilterRoot(root: HTMLElement) {
  const primaryAttr = root.dataset.filterPrimary || 'status';
  const items = Array.from(root.querySelectorAll<HTMLElement>('[data-filter-item]'));
  const buttons = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-filter-group]'));
  const search = root.querySelector<HTMLInputElement>('[data-filter-search]');
  const countEl = root.querySelector<HTMLElement>('[data-filter-count]');
  const emptyEl = root.querySelector<HTMLElement>('[data-filter-empty]');
  const barReset = root.querySelector<HTMLButtonElement>('.filter-reset[data-filter-reset]');
  const resets = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-filter-reset]'));

  const params = new URLSearchParams(window.location.search);
  const validPrimary = new Set(
    buttons.filter((b) => b.dataset.filterGroup === primaryAttr).map((b) => b.dataset.filterValue ?? '')
  );
  const validTags = new Set(
    buttons.filter((b) => b.dataset.filterGroup === 'tag').map((b) => b.dataset.filterValue ?? '')
  );

  const rawPrimary = params.get(primaryAttr) ?? '';
  const rawTag = params.get('tag') ?? '';
  const state = {
    primary: validPrimary.has(rawPrimary) ? rawPrimary : '',
    tag: validTags.has(rawTag) ? rawTag : '',
    query: params.get('q') ?? ''
  };

  if (search && state.query) search.value = state.query;

  const apply = () => {
    const q = state.query.trim().toLowerCase();
    let visible = 0;

    for (const item of items) {
      const itemPrimary = item.dataset[primaryAttr] ?? '';
      const itemTags = (item.dataset.tags ?? '').split('|');
      const itemSearch = item.dataset.search ?? '';
      const show =
        (!state.primary || itemPrimary === state.primary) &&
        (!state.tag || itemTags.includes(state.tag)) &&
        (!q || itemSearch.includes(q));
      item.hidden = !show;
      if (show) visible += 1;
    }

    for (const btn of buttons) {
      const activeVal = btn.dataset.filterGroup === 'tag' ? state.tag : state.primary;
      btn.setAttribute('aria-pressed', String((btn.dataset.filterValue ?? '') === activeVal));
    }

    const hasFilter = Boolean(state.primary || state.tag || q);
    if (countEl) {
      const total = countEl.dataset.total ?? String(items.length);
      const label = countEl.dataset.itemLabel ?? 'items';
      countEl.textContent = hasFilter
        ? `Showing ${visible} of ${total} ${label}`
        : `Showing ${total} evidence-bounded ${label}`;
    }

    if (emptyEl) emptyEl.hidden = visible > 0;
    if (barReset) barReset.hidden = !hasFilter;

    const nextParams = new URLSearchParams();
    if (state.primary) nextParams.set(primaryAttr, state.primary);
    if (state.tag) nextParams.set('tag', state.tag);
    if (state.query.trim()) nextParams.set('q', state.query.trim());
    const qs = nextParams.toString();
    const nextUrl = `${window.location.pathname}${qs ? `?${qs}` : ''}`;
    if (nextUrl !== `${window.location.pathname}${window.location.search}`) {
      window.history.replaceState(null, '', nextUrl);
    }
  };

  for (const btn of buttons) {
    btn.addEventListener('click', () => {
      const value = btn.dataset.filterValue ?? '';
      if (btn.dataset.filterGroup === 'tag') state.tag = value;
      else state.primary = value;
      apply();
    });
  }

  search?.addEventListener('input', () => {
    state.query = search.value;
    apply();
  });

  for (const btn of resets) {
    btn.addEventListener('click', () => {
      state.primary = '';
      state.tag = '';
      state.query = '';
      if (search) search.value = '';
      apply();
      search?.focus();
    });
  }

  apply();
}

document.querySelectorAll<HTMLElement>('[data-filter-root]').forEach(initFilterRoot);

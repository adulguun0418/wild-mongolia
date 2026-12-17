/**
 * Species directory filters: status × category × habitat, combined with AND.
 * State is mirrored in the URL query string (?status=EN&category=mammal&habitat=gobi).
 */
const form = document.querySelector<HTMLFormElement>('[data-filters]');
const list = document.querySelector<HTMLElement>('[data-dir-list]');

if (form && list) {
  const items = [...list.querySelectorAll<HTMLElement>('[data-item]')];
  const count = form.querySelector<HTMLElement>('[data-count]')!;
  const empty = document.querySelector<HTMLElement>('[data-empty]');
  const clearButtons = document.querySelectorAll<HTMLButtonElement>('[data-clear]');
  const keys = ['status', 'category', 'habitat'] as const;
  type State = Record<(typeof keys)[number], string>;

  const read = (): State => {
    const fd = new FormData(form);
    return {
      status: String(fd.get('status') ?? ''),
      category: String(fd.get('category') ?? ''),
      habitat: String(fd.get('habitat') ?? ''),
    };
  };

  const set = (state: Partial<State>) => {
    for (const k of keys) {
      const v = state[k] ?? '';
      const input =
        form.querySelector<HTMLInputElement>(`input[name="${k}"][value="${CSS.escape(v)}"]`) ??
        form.querySelector<HTMLInputElement>(`input[name="${k}"][value=""]`);
      if (input) input.checked = true;
    }
  };

  const apply = (pushUrl = true) => {
    const s = read();
    let shown = 0;
    for (const el of items) {
      const ok =
        (!s.status || el.dataset.status === s.status) &&
        (!s.category || el.dataset.category === s.category) &&
        (!s.habitat || (el.dataset.habitats ?? '').split(' ').includes(s.habitat));
      el.hidden = !ok;
      if (ok) shown++;
    }
    const tpl = shown === 1 ? form.dataset.resultsOne! : form.dataset.results!;
    count.textContent = tpl.replace('{count}', String(shown));
    if (empty) empty.hidden = shown !== 0;
    const active = keys.some((k) => s[k]);
    clearButtons.forEach((b) => {
      if (b.type === 'reset') b.disabled = !active;
    });

    if (pushUrl) {
      const url = new URL(location.href);
      for (const k of keys) {
        if (s[k]) url.searchParams.set(k, s[k]);
        else url.searchParams.delete(k);
      }
      history.replaceState(history.state, '', url.pathname + url.search + url.hash);
      window.dispatchEvent(new Event('wm:urlchange'));
    }
  };

  // Initial state from URL
  const params = new URLSearchParams(location.search);
  set({
    status: params.get('status') ?? '',
    category: params.get('category') ?? '',
    habitat: params.get('habitat') ?? '',
  });
  apply(false);

  form.addEventListener('change', () => apply());
  form.addEventListener('submit', (e) => e.preventDefault());
  form.addEventListener('reset', (e) => {
    e.preventDefault();
    set({});
    apply();
  });
  clearButtons.forEach((b) => {
    if (b.type !== 'reset')
      b.addEventListener('click', () => {
        set({});
        apply();
        form.querySelector<HTMLInputElement>('input[name="status"]')?.focus();
      });
  });
}

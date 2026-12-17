/**
 * Habitat map interactions: species chips (radio group), clickable ranges and
 * reintroduction-site markers all drive one info panel.
 */
const app = document.querySelector<HTMLElement>('[data-map]');

if (app) {
  const svg = app.querySelector<SVGSVGElement>('.map-svg')!;
  const ranges = [...app.querySelectorAll<SVGPathElement>('[data-range]')];
  const markers = [...app.querySelectorAll<HTMLButtonElement>('[data-site]')];
  const panels = [...app.querySelectorAll<HTMLElement>('[data-panel]')];
  const radios = [...app.querySelectorAll<HTMLInputElement>('input[name="map-species"]')];

  const show = (key: string) => {
    for (const p of panels) {
      const on = p.dataset.panel === key;
      p.hidden = !on;
      p.classList.toggle('is-shown', on);
    }
  };

  const selectSpecies = (slug: string) => {
    svg.dataset.active = slug;
    ranges.forEach((r) => r.classList.toggle('is-active', r.dataset.range === slug));
    markers.forEach((m) => m.setAttribute('aria-pressed', 'false'));
    show(slug);
  };

  const selectSite = (key: string, btn: HTMLButtonElement) => {
    // Sites belong to the takhi
    const takhi = radios.find((r) => r.value === 'takhi');
    if (takhi) takhi.checked = true;
    svg.dataset.active = 'takhi';
    ranges.forEach((r) => r.classList.toggle('is-active', r.dataset.range === 'takhi'));
    markers.forEach((m) => m.setAttribute('aria-pressed', String(m === btn)));
    show(`site:${key}`);
  };

  radios.forEach((r) => r.addEventListener('change', () => r.checked && selectSpecies(r.value)));

  ranges.forEach((path) =>
    path.addEventListener('click', () => {
      const slug = path.dataset.range!;
      const radio = radios.find((r) => r.value === slug);
      if (radio) {
        radio.checked = true;
        selectSpecies(slug);
      }
    }),
  );

  markers.forEach((m) => m.addEventListener('click', () => selectSite(m.dataset.site!, m)));

  // Deep link from species pages: /?map=<slug>#habitats
  const initial = new URLSearchParams(location.search).get('map');
  const radio = initial ? radios.find((r) => r.value === initial) : undefined;
  if (radio) {
    radio.checked = true;
    selectSpecies(radio.value);
  }
}

const url = new URL(location.href);
const english = url.searchParams.get('lang') === 'en';

if (url.searchParams.has('model') || url.hash.startsWith('#cfg=')) {
  const builder = new URL('./builder.html', url);
  builder.search = url.search;
  builder.hash = url.hash;
  location.replace(builder);
} else if (english) {
  const copy = {
    title: 'Build your controller <span>in 3D.</span>',
    description: 'Choose your acrylic, artwork, buttons, switches, and console support. Inspect the build from every angle.',
    order: 'Download a PNG build sheet to send with your order.',
    models: 'Choose your model',
    byoBadge: 'NEW · CUSTOM LAYOUT',
    byoTitle: 'Build Your Own',
    byoDesc: 'Place up to 38 buttons freely · Cherry MX or Choc V2 · Export SVG & preview in 3D',
    flatSize: 'Compact · 218 × 127 mm',
    xlSize: 'More room for your hands · 320 × 157 mm',
    wxlSize: 'Cross-shaped directional layout · 320 × 157 mm',
    wxlMxSize: 'WASD keys · 320 × 157 mm',
    xl14Size: '14 main buttons · 300 × 210 mm',
    platSize: '20 buttons · 355 × 160 mm',
    platAltSize: '21 buttons · 355 × 160 mm',
    shop: 'Store',
    source: 'Source code',
  };

  document.documentElement.lang = 'en';
  document.title = 'Ultra Arcade Builder · Customize your controller in 3D';
  document.querySelector('nav').setAttribute('aria-label', 'Main navigation');
  for (const element of document.querySelectorAll('[data-copy]')) {
    if (element.dataset.copy === 'title') element.innerHTML = copy.title;
    else element.textContent = copy[element.dataset.copy];
  }

  const language = document.getElementById('language-link');
  language.textContent = 'PT';
  language.href = './';
  language.lang = 'pt-BR';
  language.hreflang = 'pt-BR';
  language.setAttribute('aria-label', 'Português');

  for (const link of document.querySelectorAll('[data-model-link]')) {
    const target = new URL(link.href);
    target.searchParams.set('lang', 'en');
    link.href = target;
  }
}

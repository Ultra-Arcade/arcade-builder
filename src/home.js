const url = new URL(location.href);
const english = url.searchParams.get('lang') === 'en';

if (url.searchParams.has('model') || url.hash.startsWith('#cfg=')) {
  const builder = new URL('./builder.html', url);
  builder.search = url.search;
  builder.hash = url.hash;
  location.replace(builder);
} else {
  // Language toggle state & English copy
  const langPt = document.getElementById('lang-pt');
  const langEn = document.getElementById('lang-en');

  if (english) {
    const copy = {
      brandSub: 'BUILDER',
      storeBr: 'BR Store',
      storeEu: 'EU Store',
      title: 'Ultra Arcade <span>Builder</span>',
      description: 'Choose your acrylic, artwork, buttons, switches, and console support. Inspect every angle and download a PNG build sheet for your order.',
      step1: '1. Customize colors & art',
      step2: '2. View inside in 3D',
      step3: '3. Download PNG sheet',
      byoBadge: 'NEW · CUSTOM LAYOUT',
      byoTitle: 'Build Your Own',
      byoDesc: 'Place up to 38 buttons, 0.96" OLED, and analog stick freely. Mix Cherry MX & Choc V2, export 1:1 SVG, and customize in 3D.',
      byoCta: 'Open layout editor →',
      models: 'Ready-made models',
      modelsSub: 'Pick an official base layout to customize acrylic, colors, and artwork in 3D.',
      filterAll: 'All (12)',
      filterBig: 'Full-Size',
      filterLeverless: 'Leverless',
      filterWasd: 'WASD / Keys',
      filterSplit: 'Split',
      flatSize: 'Compact · 12 buttons + 6 aux',
      xlSize: 'Extra palm rest space',
      wxlSize: 'Cross-shaped directionals',
      wxlMxSize: 'Low-profile WASD keys',
      xl14Size: '14 main buttons',
      wmxSize: 'Cherry MX + XDA keycaps',
      platSize: '20 buttons · extended layout',
      platAltSize: '21 buttons · Choc V2',
      splitChip: 'Split · 2 modules',
      splitSize: 'Leverless + Vewlix',
      bigBasicSize: '9 layouts · Lever, Leverless & MX',
      bigMiniSize: '7 layouts · Compact full-size case',
      bigSlimSize: '8 layouts · Wide slim profile',
      bigByoChip: 'Custom layout · 5 cm border',
      bigByoTitle: 'Build Your Own · Full-Size',
      bigByoDesc: 'Basic, Mini & SLIM · Lever, 24/30 mm & MX',
      source: 'Source code',
    };

    document.documentElement.lang = 'en';
    document.title = 'Ultra Arcade Builder · Customize your controller in 3D';
    document.querySelector('nav')?.setAttribute('aria-label', 'Main navigation');

    for (const element of document.querySelectorAll('[data-copy]')) {
      const key = element.dataset.copy;
      if (!(key in copy)) continue;
      if (key === 'title') element.innerHTML = copy.title;
      else element.textContent = copy[key];
    }

    langPt?.classList.remove('active');
    langPt?.removeAttribute('aria-current');
    langEn?.classList.add('active');
    langEn?.setAttribute('aria-current', 'true');

    for (const link of document.querySelectorAll('[data-model-link]')) {
      const target = new URL(link.href);
      target.searchParams.set('lang', 'en');
      link.href = target;
    }
    for (const img of document.querySelectorAll('img[data-eu-src]')) {
      img.src = img.dataset.euSrc;
    }
  }

  // Category filter pills (built for easy catalog expansion)
  const filterButtons = [...document.querySelectorAll('.filter-pill')];
  const cards = [...document.querySelectorAll('.model-card')];
  const totalLabel = english ? `All (${cards.length})` : `Todos (${cards.length})`;
  const allBtn = filterButtons.find(b => b.dataset.filter === 'all');
  if (allBtn) allBtn.textContent = totalLabel;

  for (const btn of filterButtons) {
    btn.onclick = () => {
      const cat = btn.dataset.filter;
      for (const b of filterButtons) {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      }
      for (const card of cards) {
        card.hidden = cat !== 'all' && card.dataset.category !== cat;
      }
    };
  }
}

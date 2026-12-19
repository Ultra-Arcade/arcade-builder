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
      byoDesc: 'Place buttons, lever, OLED, and analog freely, export 1:1 SVG, and customize in 3D.',
      byoFlatCta: 'FLAT (Low-Profile) →',
      byoBigCta: 'Full-Size Arcade →',
      famFlatTitle: 'FLAT · Low-Profile',
      famFlatSub: 'Slim stacked acrylic · Leverless, WASD & Split',
      famFlatBadge: '9 models',
      famBigTitle: 'Full-Size · Arcade',
      famBigSub: 'Basic, Mini & SLIM · Sanwa Lever, Leverless & MX',
      famBigBadge: '3 cases · 24 layouts',
      models: 'FLAT · Ready-made models',
      modelsBig: 'Full-Size · Choose your enclosure',
      modelsSub: 'Pick an official base layout to customize acrylic, colors, and artwork in 3D.',
      filterAll: 'All (9)',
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
      bigByoChip: 'Custom layout · 5 cm L/R · 1.5 cm T/B',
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

  // Two-category Family Switcher (FLAT vs Full-Size) + FLAT sub-filters
  const familyButtons = [...document.querySelectorAll('.family-tab')];
  const filterButtons = [...document.querySelectorAll('.filter-pill')];
  const filterBar = document.getElementById('flat-filter-bar');
  const modelsTitle = document.getElementById('models-title');
  const cards = [...document.querySelectorAll('.model-card')];
  const flatCards = cards.filter(c => c.dataset.category !== 'big');

  let activeFamily = location.hash === '#big' ? 'big' : 'flat';
  let activeFlatFilter = 'all';

  const allBtn = filterButtons.find(b => b.dataset.filter === 'all');
  if (allBtn) allBtn.textContent = english ? `All (${flatCards.length})` : `Todos (${flatCards.length})`;

  function applyVisibility() {
    for (const fb of familyButtons) {
      const on = fb.dataset.family === activeFamily;
      fb.classList.toggle('active', on);
      fb.setAttribute('aria-selected', String(on));
    }
    if (filterBar) filterBar.hidden = activeFamily !== 'flat';
    if (modelsTitle) {
      modelsTitle.textContent = activeFamily === 'big'
        ? (english ? 'Full-Size · Choose your enclosure' : 'Controles Grandes · Escolha sua caixa')
        : (english ? 'FLAT · Ready-made models' : 'FLAT · Modelos prontos');
    }
    for (const card of cards) {
      const isBig = card.dataset.category === 'big';
      if (activeFamily === 'big') {
        card.hidden = !isBig;
      } else {
        card.hidden = isBig || (activeFlatFilter !== 'all' && card.dataset.category !== activeFlatFilter);
      }
    }
  }

  for (const fb of familyButtons) {
    fb.onclick = () => {
      activeFamily = fb.dataset.family;
      history.replaceState(null, '', activeFamily === 'big' ? '#big' : '#flat');
      applyVisibility();
    };
  }

  for (const btn of filterButtons) {
    btn.onclick = () => {
      activeFlatFilter = btn.dataset.filter;
      for (const b of filterButtons) {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      }
      applyVisibility();
    };
  }

  applyVisibility();
}

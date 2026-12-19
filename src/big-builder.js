import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const params = new URLSearchParams(location.search);
const LANG = params.get('lang') === 'en' ? 'en' : 'pt-BR';
const loc = obj => (LANG === 'en' ? obj.en : obj.pt);

const I18N = {
  'pt-BR': {
    pageTitle: 'Montador Ultra Arcade — Controles Grandes',
    loading: 'Carregando prévia 3D...',
    viewInside: 'Ver por dentro',
    assemble: 'Montar',
    downloadPng: 'Baixar PNG',
    share: 'Compartilhar',
    viewportHint: 'Arraste para girar · Clique em qualquer botão ou tecla no 3D',
    camFront: 'Frente', camTop: 'Topo', camRear: 'Traseira', camBottom: 'Fundo', camLeft: 'Esq.', camRight: 'Dir.',
    enclosureLabel: 'Caixa / Modelo',
    layoutLabel: 'Layout',
    stepCase: 'Caixa', stepArt: 'Arte', stepButtons: 'Botões', stepHardware: 'Alavanca', stepModules: 'Módulos', stepReview: 'Revisão',
    templatesTitle: 'Modelos Prontos',
    tplDefault: 'Padrão', tplBlack: 'Preto Matte', tplClear: 'Transparente', tplRedSmoke: 'Fumê + Vermelho',
    frameTitle: 'Estrutura Interna (BR / EU)', frameBr: 'BR · Cantoneiras Acrílico', frameEu: 'EU · Perfis Alumínio',
    acrylicTitle: 'Acrílico da Caixa (6 faces duplas 3 mm)',
    catMatte: 'Matte / Opaco', catTrans: 'Transparente', catSpecial: 'Especiais',
    selectedLabel: 'Selecionado:',
    artFaceTitle: 'Qual face personalizar?',
    faceTop: 'Topo', faceBottom: 'Fundo', faceFront: 'Frente', faceBack: 'Traseira', faceLeft: 'Esquerda', faceRight: 'Direita',
    artDefault: 'Arte Padrão', artNone: 'Sem Arte', artCustomShort: 'Personalizada',
    uploadFaceArt: 'Enviar Arte (PNG / JPG)',
    downloadFaceTemplate: 'Baixar gabarito desta face (SVG 1:1 mm)',
    faceStatusLabel: 'Status:',
    artDims300: 'Tamanho real: {w} × {h} mm · 300 DPI: {pw} × {ph} px',
    whichButton: 'Qual botão / tecla personalizar?',
    grpAll: 'Todos', grpDir: 'Direcionais', grpTop: 'Linha Sup.', grpBot: 'Linha Inf.',
    btnTip: 'Dica: clique em qualquer botão ou tecla direto no 3D para pintar individualmente.',
    btnPartTitle: 'Parte do Botão',
    btnPartKeycap: 'Cor da Keycap (Cherry MX + XDA)',
    partPlunger: 'Miolo / Keycap', partRim: 'Aro (Rim)',
    selectedColor: 'Selecionado:', mixed: 'Cores diferentes',
    leverTitle: 'Alavanca · Sanwa JLF',
    leverTopStyle: 'Formato do Topo',
    styleBalltop: 'Balltop (Esfera)', styleBattop: 'Battop (Bastão)',
    partBalltop: 'Topo', partDust: 'Dustwasher', partShaft: 'Haste',
    modulesTitle: 'Módulos & USB',
    boltsTitle: 'Parafusos (Allen M4 / M3)', boltsTitleBr: 'Parafusos (Allen M4 + Porcas)',
    feetTitle: 'Pés da Caixa (M4)', feetOn: 'Com pés (4×)', feetOff: 'Sem pés',
    neutrikLabel: 'Saída USB (Neutrik / Furo)', neutrikFinishLabel: 'Acabamento Neutrik',
    usbHoleOnly: 'Apenas furo (10×8)', usbPosLabel: 'Posição USB (evita perfis)',
    rockersLabel: 'Chaves Gangorra Redondas (20 mm)', rockerTypeLabel: 'Tipo da Chave',
    rockerSideLabel: 'Face das Chaves', rockerPosLabel: 'Posição das Chaves',
    posLeft: 'Esquerda', posCenter: 'Centro', posRight: 'Direita',
    rocker2Way: '2 vias (ON/OFF)', rocker3Way: '3 vias (ON/OFF/ON)',
    sideBtnsTitle: 'Botões Laterais (24 mm)', sideBtnsColorLabel: 'Cor dos Botões Laterais',
    colorBlack: 'Preto', colorSilver: 'Prata', optNone: 'Nenhum',
    reviewBuild: 'Revise sua configuração',
    sheetOrderHelp: 'Baixe a ficha em PNG com a vista 3D e todas as cores selecionadas.',
    prevStep: '← Anterior', nextStep: 'Próximo →', downloadBuild: 'Baixar ficha (PNG)',
    toastPreset: 'Modelo aplicado!', toastPng: 'Prévia PNG salva!', toastSheet: 'Ficha PNG gerada!',
    toastShareCopied: 'Link da montagem copiado!', toastShareUrl: 'Montagem salva na URL!',
    toastTemplate: 'Gabarito SVG (1:1 mm) salvo!', toastInvalidArt: 'Escolha um arquivo PNG ou JPG.',
    sumModel: 'Modelo', sumCase: 'Caixa', sumFrame: 'Estrutura', sumFrameVal: '6× MakerBeam XL 15×15×50 mm (EU)', sumFrameValBr: '8× Cantoneiras Acrílico + Porcas M4 (BR)',
    sumControls: 'Controles', sumLever: 'Alavanca (Sanwa JLF)', sumModules: 'Módulos & Laterais', sumArt: 'Artes (6 faces)',
    usbPosLabels: ['Esq. Ext.', 'Esquerda', 'Centro-Esq.', 'Centro-Dir.', 'Direita', 'Dir. Ext.'],
  },
  'en': {
    pageTitle: 'Ultra Arcade Builder — Full-Size Controllers',
    loading: 'Loading 3D preview...',
    viewInside: 'View inside',
    assemble: 'Assemble',
    downloadPng: 'Download PNG',
    share: 'Share',
    viewportHint: 'Drag to orbit · Click any button or key in 3D',
    camFront: 'Front', camTop: 'Top', camRear: 'Rear', camBottom: 'Bottom', camLeft: 'Left', camRight: 'Right',
    enclosureLabel: 'Enclosure',
    layoutLabel: 'Layout',
    stepCase: 'Case', stepArt: 'Artwork', stepButtons: 'Buttons', stepHardware: 'Lever', stepModules: 'Modules', stepReview: 'Review',
    templatesTitle: 'Starter Templates',
    tplDefault: 'Default', tplBlack: 'Matte Black', tplClear: 'Clear', tplRedSmoke: 'Smoke + Red',
    frameTitle: 'Internal Frame (BR / EU)', frameBr: 'BR · Acrylic Corners', frameEu: 'EU · Aluminum Extrusions',
    acrylicTitle: 'Case Acrylic (6 double 3 mm faces)',
    catMatte: 'Matte / Opaque', catTrans: 'Transparent', catSpecial: 'Special',
    selectedLabel: 'Selected:',
    artFaceTitle: 'Which face to customize?',
    faceTop: 'Top', faceBottom: 'Bottom', faceFront: 'Front', faceBack: 'Rear', faceLeft: 'Left', faceRight: 'Right',
    artDefault: 'Default Art', artNone: 'No Artwork', artCustomShort: 'Custom',
    uploadFaceArt: 'Upload Artwork (PNG / JPG)',
    downloadFaceTemplate: 'Download face template (SVG 1:1 mm)',
    faceStatusLabel: 'Status:',
    artDims300: 'Actual size: {w} × {h} mm · 300 DPI: {pw} × {ph} px',
    whichButton: 'Which button / key to customize?',
    grpAll: 'All', grpDir: 'Directions', grpTop: 'Top Row', grpBot: 'Bottom Row',
    btnTip: 'Tip: click any button or key directly on the 3D model to paint it individually.',
    btnPartTitle: 'Button Part',
    btnPartKeycap: 'Keycap Color (Cherry MX + XDA)',
    partPlunger: 'Plunger / Cap', partRim: 'Rim',
    selectedColor: 'Selected:', mixed: 'Mixed colors',
    leverTitle: 'Lever · Sanwa JLF',
    leverTopStyle: 'Top Style',
    styleBalltop: 'Balltop', styleBattop: 'Battop',
    partBalltop: 'Top', partDust: 'Dustwasher', partShaft: 'Shaft Cover',
    modulesTitle: 'Modules & USB',
    boltsTitle: 'Bolts (Allen M4 / M3)', boltsTitleBr: 'Bolts (Allen M4 + Captive Nuts)',
    feetTitle: 'Enclosure Feet (M4)', feetOn: 'With feet (4×)', feetOff: 'No feet',
    neutrikLabel: 'USB Output (Neutrik / Hole)', neutrikFinishLabel: 'Neutrik Finish',
    usbHoleOnly: 'Hole only (10×8)', usbPosLabel: 'USB Position (clears extrusions)',
    rockersLabel: 'Round Rocker Switches (20 mm)', rockerTypeLabel: 'Switch Type',
    rockerSideLabel: 'Switch Wall', rockerPosLabel: 'Switch Position',
    posLeft: 'Left', posCenter: 'Center', posRight: 'Right',
    rocker2Way: '2-way (ON/OFF)', rocker3Way: '3-way (ON/OFF/ON)',
    sideBtnsTitle: 'Side Buttons (24 mm)', sideBtnsColorLabel: 'Side Buttons Color',
    colorBlack: 'Black', colorSilver: 'Silver', optNone: 'None',
    reviewBuild: 'Review your configuration',
    sheetOrderHelp: 'Download a PNG build sheet with the 3D view and all selected colors.',
    prevStep: '← Back', nextStep: 'Next →', downloadBuild: 'Download build sheet (PNG)',
    toastPreset: 'Template applied!', toastPng: 'PNG preview saved!', toastSheet: 'Build sheet PNG generated!',
    toastShareCopied: 'Build link copied!', toastShareUrl: 'Build saved to URL!',
    toastTemplate: 'SVG template (1:1 mm) downloaded!', toastInvalidArt: 'Choose a PNG or JPG file.',
    sumModel: 'Model', sumCase: 'Case', sumFrame: 'Frame', sumFrameVal: '6× MakerBeam XL 15×15×50 mm (EU)', sumFrameValBr: '8× Acrylic Corner Brackets + M4 Nuts (BR)',
    sumControls: 'Controls', sumLever: 'Lever (Sanwa JLF)', sumModules: 'Modules & Side', sumArt: 'Artwork (6 faces)',
    usbPosLabels: ['Far Left', 'Left', 'Mid-Left', 'Mid-Right', 'Right', 'Far Right'],
  },
};
const t = k => I18N[LANG]?.[k] ?? I18N['pt-BR'][k] ?? k;

const ACRYLIC_ITEMS = [
  { code: 'UA-BM502', pt: 'Preto (Matte)',  en: 'Black (Matte)',  hex: '#16171b', type: 'matte',  cat: 'matte_opaque' },
  { code: 'UA-WM431', pt: 'Branco (Matte)', en: 'White (Matte)',  hex: '#f4f5f7', type: 'matte',  cat: 'matte_opaque' },
  { code: 'UA-R202',  pt: 'Vermelho (Opaco)', en: 'Red (Opaque)', hex: '#d61c24', type: 'opaque', cat: 'matte_opaque' },
  { code: 'UA-O8206', pt: 'Laranja (Opaco)', en: 'Orange (Opaque)', hex: '#f9780a', type: 'opaque', cat: 'matte_opaque' },
  { code: 'UA-B01',   pt: 'Azul (Opaco)',   en: 'Blue (Opaque)',  hex: '#1955ad', type: 'opaque', cat: 'matte_opaque' },
  { code: 'UA-G01',   pt: 'Verde (Opaco)',  en: 'Green (Opaque)', hex: '#168243', type: 'opaque', cat: 'matte_opaque' },
  { code: 'UA-000',   pt: 'Transparente',   en: 'Clear',          hex: '#dce8f5', type: 'clear',       cat: 'transparent', css: 'clear-swatch' },
  { code: 'UA-FS400', pt: 'Jateado',        en: 'Frosted',        hex: '#d6dbe0', type: 'frosted',     cat: 'transparent' },
  { code: 'UA-314',   pt: 'Fumê (Transp.)', en: 'Smoke (Transp.)', hex: '#49505e', type: 'smoke',      cat: 'transparent' },
  { code: 'UA-R138',  pt: 'Vermelho (Tr.)', en: 'Red (Transp.)',  hex: '#c80815', type: 'transparent', cat: 'transparent' },
  { code: 'UA-Y2158', pt: 'Amarelo (Tr.)',  en: 'Yellow (Transp.)', hex: '#f7e600', type: 'transparent', cat: 'transparent' },
  { code: 'UA-B836',  pt: 'Azul (Transp.)', en: 'Blue (Transp.)', hex: '#0b6ad4', type: 'transparent', cat: 'transparent' },
  { code: 'UA-G362',  pt: 'Verde (Tr.)',    en: 'Green (Transp.)', hex: '#0d8a06', type: 'transparent', cat: 'transparent' },
  { code: 'UA-P373',  pt: 'Roxo (Transp.)', en: 'Purple (Transp.)', hex: '#88189c', type: 'transparent', cat: 'transparent' },
  { code: 'UA-O2668', pt: 'Laranja Neon',   en: 'Neon Orange',    hex: '#ff730a', type: 'neon',        cat: 'special' },
  { code: 'UA-G635',  pt: 'Verde Neon',     en: 'Neon Green',     hex: '#38f512', type: 'neon',        cat: 'special' },
  { code: 'UA-500',   pt: 'Prata (Met.)',   en: 'Silver (Met.)',  hex: '#c4c8ce', type: 'metallic',    cat: 'special' },
  { code: 'UA-LG5600', pt: 'Ouro (Met.)',   en: 'Gold (Met.)',    hex: '#d5b86e', type: 'metallic',    cat: 'special' },
];

const BR_ACRYLIC_ITEMS = [
  { code: 'MDF-BLK',   pt: 'MDF Preto',      en: 'Black MDF',     hex: '#1c1e24', type: 'mdf',         cat: 'br' },
  { code: 'UA-000',    pt: 'Transparente',   en: 'Clear',         hex: '#dce8f5', type: 'clear',       cat: 'br', css: 'clear-swatch' },
  { code: 'UA-BM502',  pt: 'Preto Opaco',    en: 'Opaque Black',  hex: '#16171b', type: 'opaque',      cat: 'br' },
  { code: 'UA-WM431',  pt: 'Branco Opaco',   en: 'Opaque White',  hex: '#f4f5f7', type: 'opaque',      cat: 'br' },
  { code: 'UA-R202',   pt: 'Vermelho Opaco', en: 'Opaque Red',    hex: '#d61c24', type: 'opaque',      cat: 'br' },
  { code: 'UA-B01',    pt: 'Azul Opaco',     en: 'Opaque Blue',   hex: '#1955ad', type: 'opaque',      cat: 'br' },
  { code: 'UA-LG5600', pt: 'Dourado',        en: 'Gold',          hex: '#d5b86e', type: 'metallic',    cat: 'br' },
  { code: 'UA-500',    pt: 'Prateado',       en: 'Silver',        hex: '#c4c8ce', type: 'metallic',    cat: 'br' },
];

function getCasePalette() {
  return state.frame === 'br' ? BR_ACRYLIC_ITEMS : ACRYLIC_ITEMS;
}

function findCaseMaterial(code) {
  return getCasePalette().find(x => x.code === code)
    ?? ACRYLIC_ITEMS.find(x => x.code === code)
    ?? BR_ACRYLIC_ITEMS.find(x => x.code === code);
}

function ensureValidCaseMaterialForFrame() {
  const pal = getCasePalette();
  const match = pal.find(x => x.code === state.acrylic?.code);
  if (match) {
    state.acrylic = match;
    if (state.frame === 'eu') state.acrylicCat = match.cat;
    return;
  }
  if (state.frame === 'br') {
    state.acrylic = BR_ACRYLIC_ITEMS[0]; // MDF Preto
  } else {
    state.acrylic = ACRYLIC_ITEMS.find(x => x.code === (state.acrylic?.code === 'MDF-BLK' ? 'UA-BM502' : 'UA-000')) ?? ACRYLIC_ITEMS[0];
    state.acrylicCat = state.acrylic.cat;
  }
}

const ARCADE_COLORS = [
  { id: 'red',        pt: 'Vermelho',    en: 'Red',        hex: '#c91f28' },
  { id: 'orange',     pt: 'Laranja',     en: 'Orange',     hex: '#f45b18' },
  { id: 'yellow',     pt: 'Amarelo',     en: 'Yellow',     hex: '#f7c51e' },
  { id: 'green',      pt: 'Verde',       en: 'Green',      hex: '#1ad135' },
  { id: 'light_blue', pt: 'Azul Claro',  en: 'Light Blue', hex: '#2fa0ea' },
  { id: 'dark_blue',  pt: 'Azul Escuro', en: 'Dark Blue',  hex: '#4f74df' },
  { id: 'royal_blue', pt: 'Azul Royal',  en: 'Royal Blue', hex: '#1753c9' },
  { id: 'violet',     pt: 'Violeta',     en: 'Violet',     hex: '#c842cf' },
  { id: 'pink',       pt: 'Rosa',        en: 'Pink',       hex: '#ff6896' },
  { id: 'white',      pt: 'Branco',      en: 'White',      hex: '#f2f3f6' },
  { id: 'black',      pt: 'Preto',       en: 'Black',      hex: '#1b1d22' },
];

const FACES = ['top', 'bottom', 'front', 'back', 'left', 'right'];
const SIDE_WALLS = ['back', 'front', 'left', 'right'];
const FACE_CAM = { top: 'top', bottom: 'bottom', front: 'hero', back: 'back', left: 'left', right: 'right' };
const FACE_KEY = { top: 'faceTop', bottom: 'faceBottom', front: 'faceFront', back: 'faceBack', left: 'faceLeft', right: 'faceRight' };

function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove('show'), 2300);
}

// --- Load Catalog ---
const catalog = await (await fetch('./assets/big_controllers.json')).json();
const enclosuresList = [];
const seenEnc = new Set();
for (const item of catalog) {
  if (!seenEnc.has(item.enclosure)) {
    seenEnc.add(item.enclosure);
    enclosuresList.push({
      id: item.enclosure,
      name: item.enclosureShort,
      fullName: item.enclosureName,
      dimensions: item.dimensions,
    });
  }
}

const layoutCache = new Map();
async function fetchLayout(item) {
  if (layoutCache.has(item.id)) return layoutCache.get(item.id);
  const data = await (await fetch(`./assets/${item.layout}`)).json();
  layoutCache.set(item.id, data);
  return data;
}

// --- Optional Big BYO Custom Layout Loader ---
function loadBigByoCustomConfig() {
  if (params.get('byo') !== '1' && !location.hash.startsWith('#bigbyo=')) return null;
  const swRev = ['choc', 'cherry', 'tact', 'oled', 'analog', 'lever'];
  const stRev = ['circle', 'low-profile', 'xda', 'tact', 'oled', 'analog', 'lever'];
  if (location.hash.startsWith('#bigbyo=')) {
    try {
      const bin = atob(location.hash.slice(8));
      const bytes = Uint8Array.from(bin, ch => ch.charCodeAt(0));
      const d = JSON.parse(new TextDecoder().decode(bytes));
      if (d && Array.isArray(d.b)) {
        return {
          enclosureId: d.e || 'basic',
          buttons: d.b.map((r, i) => ({
            id: r[0] || `b${i + 1}`, label: r[1] || `B${i + 1}`,
            switchType: swRev[r[2]] ?? 'choc', capStyle: stRev[r[3]] ?? 'circle',
            capSize: r[4] || '24', x: Number(r[5]) || 0, y: Number(r[6]) || 0, rot: Number(r[7]) || 0,
          })),
        };
      }
    } catch {}
  }
  try {
    const raw = localStorage.getItem('ultra-arcade-big-byo-v1');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.buttons)) return parsed;
    }
  } catch {}
  return null;
}

const byoCustom = loadBigByoCustomConfig();

// Resolve initial model from ?byo=1, ?model=, ?enclosure=, or hash
function resolveInitialModel() {
  if (byoCustom) {
    const base = catalog.find(m => m.enclosure === byoCustom.enclosureId && m.layoutId === 'vewlix')
      ?? catalog.find(m => m.enclosure === byoCustom.enclosureId)
      ?? catalog[0];
    return {
      ...base,
      id: `${base.enclosure}-custom-byo`,
      isCustomByo: true,
      layoutName: { pt: 'Monte o Seu (Custom)', en: 'Build Your Own (Custom)' },
      description: {
        pt: `${base.dimensions} · Layout personalizado (${byoCustom.buttons.length} itens)`,
        en: `${base.dimensions} · Custom layout (${byoCustom.buttons.length} items)`,
      },
    };
  }
  let reqModel = params.get('model');
  if (!reqModel && location.hash.startsWith('#big=')) {
    try { reqModel = JSON.parse(atob(location.hash.slice(5))).m; } catch {}
  }
  if (reqModel) {
    const found = catalog.find(m => m.id === reqModel);
    if (found) return found;
  }
  const reqEnc = params.get('enclosure');
  if (reqEnc) {
    const found = catalog.find(m => m.enclosure === reqEnc && m.layoutId === 'vewlix')
      ?? catalog.find(m => m.enclosure === reqEnc);
    if (found) return found;
  }
  return catalog.find(m => m.id === 'slim-vewlix') ?? catalog[0];
}

let model = resolveInitialModel();
let layout = await fetchLayout(model);

if (byoCustom) {
  layout = structuredClone(layout);
  const leverItem = byoCustom.buttons.find(b => b.switchType === 'lever');
  layout.lever = leverItem ? {
    id: 'JLF', type: 'sanwa-jlf', default_top: 'balltop',
    x: leverItem.x, z: leverItem.y, shaft_hole_mm: 24.0,
    mount_holes: [
      { x: leverItem.x - 19.8, z: leverItem.y - 40.4, diam: 5.5 },
      { x: leverItem.x + 19.8, z: leverItem.y - 40.4, diam: 5.5 },
      { x: leverItem.x - 19.8, z: leverItem.y + 41.6, diam: 5.5 },
      { x: leverItem.x + 19.8, z: leverItem.y + 41.6, diam: 5.5 },
    ],
  } : null;
  layout.modules = byoCustom.buttons
    .filter(b => b.switchType === 'oled' || b.switchType === 'analog')
    .map((b, idx) => ({
      id: b.label || (b.switchType === 'oled' ? `OLED_${idx + 1}` : `Analog_${idx + 1}`),
      type: b.switchType,
      x: b.x,
      z: b.y,
      rot: b.rot || 0,
    }));
  layout.buttons = byoCustom.buttons
    .filter(b => b.switchType !== 'lever' && b.switchType !== 'oled' && b.switchType !== 'analog')
    .map((b, idx) => {
      const isMx = b.capStyle === 'xda' || b.capStyle === 'low-profile';
      if (isMx) {
        return {
          id: b.label || `K${idx + 1}`, group: b.x < 0 ? 'directions' : 'top_row',
          kind: 'mx', size_mm: 18, inner_hole_mm: 14.0, outer_hole_mm: 14.0,
          x: b.x, z: b.y, rot: b.rot || 0,
        };
      }
      const sz = b.capSize === '30' ? 30 : 24;
      return {
        id: b.label || `B${idx + 1}`, group: b.y < 0 ? 'top_row' : 'bottom_row',
        kind: 'arcade', size_mm: sz, inner_hole_mm: sz + 2, outer_hole_mm: sz,
        x: b.x, z: b.y, rot: 0,
      };
    });
  // Add "← Edit layout" button in HUD
  const hudActions = document.querySelector('.hud-actions');
  if (hudActions) {
    const editBtn = document.createElement('a');
    editBtn.className = 'hud-btn';
    editBtn.href = LANG === 'en' ? './big-byo.html?lang=en' : './big-byo.html';
    editBtn.textContent = LANG === 'en' ? '← Edit layout' : '← Editar layout';
    editBtn.style.textDecoration = 'none';
    hudActions.prepend(editBtn);
  }
}

// Apply static i18n
document.documentElement.lang = LANG;
document.getElementById('big-home').href = LANG === 'en' ? './?lang=en' : './';
document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });

const encSelect = document.getElementById('big-enclosure-select');
const laySelect = document.getElementById('big-layout-select');
encSelect.replaceChildren(...enclosuresList.map(e => new Option(`${e.name} (${e.dimensions.replace(' × 63 mm', '')})`, e.id)));

function populateLayoutDropdown(enclosureId, selectedLayoutId) {
  const options = catalog.filter(m => m.enclosure === enclosureId);
  const items = options.map(m => new Option(loc(m.layoutName), m.layoutId));
  items.push(new Option(LANG === 'en' ? '✦ Build Your Own (Custom)' : '✦ Monte o Seu (Layout Livre)', '__byo__'));
  laySelect.replaceChildren(...items);
  if (model.isCustomByo) {
    laySelect.value = '__byo__';
    return model;
  }
  const pick = options.find(m => m.layoutId === selectedLayoutId)
    ?? options.find(m => m.layoutId === 'vewlix')
    ?? options[0];
  laySelect.value = pick.layoutId;
  return pick;
}

// --- State ---
// BR storefront (pt-BR) = acrylic corners only, bolts always silver; EU storefront (en) = aluminum extrusions only
const initFrame = LANG === 'en' ? 'eu' : 'br';
const state = {
  step: 1,
  frame: initFrame,
  acrylicCat: 'transparent',
  acrylic: initFrame === 'br' ? BR_ACRYLIC_ITEMS[0] : ACRYLIC_ITEMS.find(a => a.code === 'UA-000'),
  activeFace: 'top',
  faces: Object.fromEntries(FACES.map(f => [f, { mode: f === 'top' ? 'default' : (f === 'bottom' && initFrame === 'eu' ? 'default' : 'none'), customImg: null, fileName: null }])),
  btnTarget: 'all',
  btnPart: 'plunger',
  defaultBtnColors: { rim: 'white', plunger: 'white' },
  buttons: {},
  leverPart: 'balltop',
  lever: { topType: 'balltop', topOverridden: false, balltop: 'yellow', dustwasher: 'black', shaft: 'black' },
  bolts: 'silver',
  feet: true,
  neutrikType: 'usbc',
  neutrikFinish: 'black',
  usbPos: layout.usb_default_x ?? -85,
  rockers: 1,
  rockerType: '2way',
  rockerSide: 'back',
  rockerPos: 'right',
  sideButtons: { back: 0, left: 0, right: 0, front: 0 },
  sideBtnColor: 'black',
};

function syncButtonsStateForLayout(preserveExisting = true) {
  const next = {};
  for (const b of layout.buttons) {
    if (preserveExisting && state.buttons[b.id]) {
      next[b.id] = { ...state.buttons[b.id] };
    } else {
      next[b.id] = { ...state.defaultBtnColors };
    }
  }
  state.buttons = next;
}
syncButtonsStateForLayout(false);

// --- Three.js Scene ---
const canvas = document.getElementById('viewport');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const scene = new THREE.Scene();
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.85;

const camera = new THREE.PerspectiveCamera(35, 1, 0.005, 6);
const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true;
controls.dampingFactor = 0.07;
controls.minDistance = 0.16;
controls.maxDistance = 1.6;
controls.target.set(0, 0.032, 0);

const keyLight = new THREE.DirectionalLight(0xffffff, 1.5);
keyLight.position.set(0.35, 0.65, 0.45);
keyLight.castShadow = true;
keyLight.shadow.mapSize.set(1024, 1024);
scene.add(keyLight);
scene.add(new THREE.AmbientLight(0xdce4f5, 0.45));

const shadowPlane = new THREE.Mesh(
  new THREE.PlaneGeometry(1.6, 1.6),
  new THREE.ShadowMaterial({ opacity: 0.28 })
);
shadowPlane.rotation.x = -Math.PI / 2;
shadowPlane.position.y = -0.001;
shadowPlane.receiveShadow = true;
scene.add(shadowPlane);

// Dynamic geometry dimensions (updated on model load or frame switch)
const MM = 0.001;
let D, TH, W, DEP, OW, ODEP, SH, FBW, LRW, CR;

function getActiveFrame() {
  if (state.frame === 'br' && layout.br_frame) {
    return {
      isBr: true,
      side_height: layout.br_frame.side_height,
      total_height: layout.br_frame.total_height,
      top_bolts: layout.br_frame.top_bolts,
      side_bolt_xs_front_back: layout.br_frame.side_bolt_xs_front_back,
      side_bolt_xs_left_right: layout.br_frame.side_bolt_xs_left_right,
      side_bolt_y_offsets_mm: layout.br_frame.side_bolt_y_offsets_mm,
      side_bolt_size: 'm4',
      corner_block_size: layout.br_frame.corner_block_size ?? 30.0,
      corner_inner_x: layout.br_frame.corner_inner_x,
      corner_inner_z: layout.br_frame.corner_inner_z,
    };
  }
  return {
    isBr: false,
    side_height: layout.dimensions_mm.side_height,
    total_height: layout.dimensions_mm.total_height,
    top_bolts: layout.posts,
    side_bolt_xs_front_back: layout.side_bolt_xs_front_back ?? [-170.5, 0, 170.5],
    side_bolt_xs_left_right: layout.side_bolt_xs_left_right ?? [-66.5, 66.5],
    side_bolt_y_offsets_mm: layout.side_bolt_y_offsets_mm ?? [-15.0, 15.0],
    side_bolt_size: 'm3',
  };
}

function updateDimensionGlobals() {
  const fr = getActiveFrame();
  D = layout.dimensions_mm;
  TH = layout.layer_thickness_mm * MM;
  W = D.width * MM;
  DEP = D.depth * MM;
  OW = (D.outer_top_width ?? D.width) * MM;
  ODEP = (D.outer_top_depth ?? D.depth) * MM;
  SH = fr.side_height * MM;
  FBW = D.front_back_width * MM;
  LRW = D.left_right_width * MM;
  CR = layout.corner_radius_mm * MM;
}
updateDimensionGlobals();

function getCamPreset(name) {
  const scale = Math.max(0.78, Math.min(1.18, Math.max(W, DEP * 1.6) / 0.400));
  const base = {
    hero:   { pos: [0.0, 0.38, 0.50],   target: [0, 0.035, 0] },
    inside: { pos: [0.28, 0.36, 0.56],  target: [0, 0.045, 0] },
    top:    { pos: [0.0, 0.60, 0.04],   target: [0, 0.032, 0] },
    back:   { pos: [0.0, 0.18, -0.52],  target: [0, 0.032, 0] },
    bottom: { pos: [0.0, -0.56, -0.06], target: [0, 0.03, 0] },
    left:   { pos: [-0.52, 0.15, 0.02], target: [0, 0.032, 0] },
    right:  { pos: [0.52, 0.15, 0.02],  target: [0, 0.032, 0] },
  }[name] ?? { pos: [0.0, 0.38, 0.50], target: [0, 0.035, 0] };
  return {
    pos: [base.pos[0] * scale, base.pos[1] * scale, base.pos[2] * scale],
    target: base.target,
  };
}

let camAnim = null;
const orbit = new THREE.Spherical();
const camOff = new THREE.Vector3();
function glideCamera(name, instant = false) {
  const p = getCamPreset(name);
  document.querySelectorAll('.cam-btn').forEach(b => b.classList.toggle('active', b.dataset.cam === name));
  const toTarget = new THREE.Vector3(...p.target);
  const toSph = new THREE.Spherical().setFromVector3(new THREE.Vector3(...p.pos).sub(toTarget));
  if (instant) {
    controls.target.copy(toTarget);
    camera.position.set(...p.pos);
    controls.update();
    return;
  }
  const fromTarget = controls.target.clone();
  const fromSph = new THREE.Spherical().setFromVector3(camera.position.clone().sub(fromTarget));
  let turn = toSph.theta - fromSph.theta;
  while (turn > Math.PI) turn -= Math.PI * 2;
  while (turn < -Math.PI) turn += Math.PI * 2;
  camAnim = { from: fromSph, to: toSph, fromTarget, toTarget, turn, startedAt: performance.now() };
}
controls.addEventListener('start', () => { camAnim = null; });

// --- Procedural Geometry Helpers ---
function roundedRectShape(w, h, r) {
  const hw = w / 2, hh = h / 2;
  const rad = Math.min(r, hw, hh);
  const s = new THREE.Shape();
  if (rad <= 0.0001) {
    s.moveTo(-hw, -hh); s.lineTo(hw, -hh); s.lineTo(hw, hh); s.lineTo(-hw, hh); s.closePath();
    return s;
  }
  s.moveTo(-hw + rad, -hh);
  s.lineTo(hw - rad, -hh);
  s.quadraticCurveTo(hw, -hh, hw, -hh + rad);
  s.lineTo(hw, hh - rad);
  s.quadraticCurveTo(hw, hh, hw - rad, hh);
  s.lineTo(-hw + rad, hh);
  s.quadraticCurveTo(-hw, hh, -hw, hh - rad);
  s.lineTo(-hw, -hh + rad);
  s.quadraticCurveTo(-hw, -hh, -hw + rad, -hh);
  return s;
}

function punchCircle(shape, x, y, diam) {
  const h = new THREE.Path();
  h.absarc(x, y, diam / 2, 0, Math.PI * 2, true);
  shape.holes.push(h);
}

function punchRect(shape, x, y, w, h, rotDeg = 0) {
  const hw = w / 2, hh = h / 2;
  const rad = (rotDeg * Math.PI) / 180;
  const c = Math.cos(rad), s = Math.sin(rad);
  const corners = [[-hw, -hh], [hw, -hh], [hw, hh], [-hw, hh]];
  const p = new THREE.Path();
  corners.forEach(([lx, ly], idx) => {
    const rx = x + lx * c - ly * s;
    const ry = y + lx * s + ly * c;
    if (idx === 0) p.moveTo(rx, ry); else p.lineTo(rx, ry);
  });
  p.closePath();
  shape.holes.push(p);
}

function makePanelMesh(shape, depth = TH) {
  const geo = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false, curveSegments: 16 });
  geo.computeVertexNormals();
  const mesh = new THREE.Mesh(geo);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  mesh.userData.isAcrylicPanel = true;
  const edge = new THREE.LineSegments(
    new THREE.EdgesGeometry(geo, 35),
    new THREE.LineBasicMaterial({ color: 0xe6f0ff, transparent: true, opacity: 0.28 })
  );
  edge.userData.isAcrylicEdge = true;
  mesh.add(edge);
  return mesh;
}

function makeArtSheet(shape, w, h, flip180 = false) {
  const geo = new THREE.ShapeGeometry(shape, 16);
  const pos = geo.attributes.position;
  const uvs = new Float32Array(pos.count * 2);
  for (let i = 0; i < pos.count; i++) {
    const u = (pos.getX(i) + w / 2) / w;
    const v = (pos.getY(i) + h / 2) / h;
    uvs[i * 2] = flip180 ? 1 - u : u;
    uvs[i * 2 + 1] = flip180 ? 1 - v : v;
  }
  geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  const front = new THREE.Mesh(geo);
  const paper = new THREE.Mesh(geo.clone(), new THREE.MeshStandardMaterial({ color: 0xf0f0ec, roughness: 0.88, side: THREE.BackSide }));
  paper.position.z = -0.00008;
  const grp = new THREE.Group();
  grp.add(front, paper);
  return { group: grp, mesh: front, paper };
}

// --- MakerBeam XL 15x15x50 mm T-Slot Aluminum Extrusion ---
function buildMakerBeamXL(heightM) {
  const s = 0.0075;
  const slotW = 0.0017;
  const slotD = 0.0026;
  const shape = new THREE.Shape();
  shape.moveTo(-s, -s);
  shape.lineTo(-slotW, -s); shape.lineTo(-slotW, -s + slotD); shape.lineTo(slotW, -s + slotD); shape.lineTo(slotW, -s);
  shape.lineTo(s, -s);
  shape.lineTo(s, -slotW); shape.lineTo(s - slotD, -slotW); shape.lineTo(s - slotD, slotW); shape.lineTo(s, slotW);
  shape.lineTo(s, s);
  shape.lineTo(slotW, s); shape.lineTo(slotW, s - slotD); shape.lineTo(-slotW, s - slotD); shape.lineTo(-slotW, s);
  shape.lineTo(-s, s);
  shape.lineTo(-s, slotW); shape.lineTo(-s + slotD, slotW); shape.lineTo(-s + slotD, -slotW); shape.lineTo(-s, -slotW);
  shape.closePath();
  punchCircle(shape, 0, 0, 0.0032);
  const geo = new THREE.ExtrudeGeometry(shape, { depth: heightM, bevelEnabled: false });
  geo.rotateX(-Math.PI / 2);
  const mat = new THREE.MeshStandardMaterial({ color: 0xbac2cf, metalness: 0.86, roughness: 0.28 });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.castShadow = true; mesh.receiveShadow = true;
  return mesh;
}
const postProto = buildMakerBeamXL(0.050);

// --- BR Laser-Cut Acrylic Corner Bracket (Exact 28-vertex DXF outline + 2 Captive M4 Nut T-Slots) ---
const m4HexNutGeo = new THREE.CylinderGeometry(0.0040, 0.0040, 0.0032, 6);
const m4BoltShankGeo = new THREE.CylinderGeometry(0.0019, 0.0019, 0.015, 12);

function makeCornerBracketShape(sizeMm = 30.0) {
  const sc = (sizeMm / 30.0) * MM;
  // Exact DXF vertices (outer corner at (+15, -15), 45° chamfer at (-15, 0) -> (0, +15),
  // T-slot #1 along bottom edge y=-15 at x=-7, T-slot #2 along right edge x=+15 at y=+7)
  const pts = [
    [0.0, 15.0], [-15.0, 0.0], [-15.0, -15.0],
    [-9.0, -15.0], [-9.0, -10.0], [-10.6, -10.0], [-10.6, -7.0],
    [-9.0, -7.0], [-9.0, -3.0], [-5.0, -3.0], [-5.0, -7.0],
    [-3.4, -7.0], [-3.4, -10.0], [-5.0, -10.0], [-5.0, -15.0],
    [15.0, -15.0], [15.0, 5.0],
    [10.0, 5.0], [10.0, 3.4], [7.0, 3.4], [7.0, 5.0],
    [3.0, 5.0], [3.0, 9.0], [7.0, 9.0], [7.0, 10.6],
    [10.0, 10.6], [10.0, 9.0], [15.0, 9.0], [15.0, 15.0],
  ];
  const s = new THREE.Shape();
  s.moveTo(pts[0][0] * sc, pts[0][1] * sc);
  for (let i = 1; i < pts.length; i++) s.lineTo(pts[i][0] * sc, pts[i][1] * sc);
  s.closePath();
  // Vertical M4 hex pocket at (+9.0, -9.0) (6 mm from outer corner)
  punchCircle(s, 9.0 * sc, -9.0 * sc, 6.4 * sc);
  return s;
}

function buildAcrylicCornerBlock(sizeMm = 30.0) {
  const grp = new THREE.Group();
  const shape = makeCornerBracketShape(sizeMm);
  const layerGeo = new THREE.ExtrudeGeometry(shape, { depth: TH, bevelEnabled: false, curveSegments: 12 });
  layerGeo.rotateX(Math.PI / 2); // local +X stays +X, local -Y (shape) -> +Z (outer corner at +X, +Z)
  layerGeo.computeVertexNormals();
  const acrylicMeshes = [];

  // 3 stacked 3 mm laser-cut acrylic plates (total 9 mm height, centered on Y=0)
  for (let i = 0; i < 3; i++) {
    const m = new THREE.Mesh(layerGeo);
    m.position.y = (1.5 - i) * TH;
    m.castShadow = true;
    m.receiveShadow = true;
    m.userData.isAcrylicPanel = true;
    const edge = new THREE.LineSegments(
      new THREE.EdgesGeometry(layerGeo, 35),
      new THREE.LineBasicMaterial({ color: 0xe6f0ff, transparent: true, opacity: 0.28 })
    );
    edge.userData.isAcrylicEdge = true;
    m.add(edge);
    grp.add(m);
    acrylicMeshes.push(m);
  }

  // Captive M4 hex nuts seated inside the two T-slot gaps + vertical M4 hex nut
  // After layerGeo.rotateX(+PI/2): shape (u, v) -> 3D (u, 0, v), outer corner at (+15, -15)
  const sc = (sizeMm / 30.0) * MM;
  // Nut #1: Bottom-edge T-slot (u = -7, v = -8.5, bolt enters from -Z)
  const nut1 = new THREE.Mesh(m4HexNutGeo, boltSteelMat);
  nut1.rotation.x = Math.PI / 2;
  nut1.position.set(-7.0 * sc, 0, -8.5 * sc);
  grp.add(nut1);

  // Nut #2: Right-edge T-slot (u = +8.5, v = +7, bolt enters from +X)
  const nut2 = new THREE.Mesh(m4HexNutGeo, boltSteelMat);
  nut2.rotation.z = Math.PI / 2;
  nut2.position.set(8.5 * sc, 0, 7.0 * sc);
  grp.add(nut2);

  // Nut #3: Vertical top/bottom M4 hex nut (u = +9, v = -9, axis along Y)
  const nut3 = new THREE.Mesh(m4HexNutGeo, boltSteelMat);
  nut3.position.set(9.0 * sc, 0, -9.0 * sc);
  grp.add(nut3);

  return { group: grp, acrylicMeshes };
}

// --- Sanwa Arcade Button (30 mm or 24 mm, Separate Rim & Plunger, 18 mm barrel) ---
function buildArcadeButton(btnMeta) {
  const grp = new THREE.Group();
  const s = (btnMeta.size_mm === 24) ? 0.80 : 1.0;

  const barrel = new THREE.Mesh(
    new THREE.CylinderGeometry(0.0146 * s, 0.0142 * s, 0.018, 28),
    new THREE.MeshStandardMaterial({ color: 0x1a1c22, roughness: 0.55 })
  );
  barrel.position.y = -0.009;
  grp.add(barrel);

  const rimProfile = [
    new THREE.Vector2(0.0132 * s, 0.0000),
    new THREE.Vector2(0.0167 * s, 0.0000),
    new THREE.Vector2(0.0167 * s, 0.0018),
    new THREE.Vector2(0.0156 * s, 0.0032),
    new THREE.Vector2(0.0134 * s, 0.0032),
    new THREE.Vector2(0.0132 * s, 0.0002),
  ];
  const rim = new THREE.Mesh(new THREE.LatheGeometry(rimProfile, 36));
  rim.castShadow = true; rim.receiveShadow = true;
  rim.userData.pickType = 'button'; rim.userData.pickId = btnMeta.id; rim.userData.pickPart = 'rim';
  grp.add(rim);

  const plProfile = [
    new THREE.Vector2(0.0127 * s, 0.0005),
    new THREE.Vector2(0.0127 * s, 0.0046),
    new THREE.Vector2(0.0114 * s, 0.0056),
    new THREE.Vector2(0.0070 * s, 0.0061),
    new THREE.Vector2(0.0001,     0.0062),
  ];
  const plunger = new THREE.Mesh(new THREE.LatheGeometry(plProfile, 36));
  plunger.castShadow = true; plunger.receiveShadow = true;
  plunger.userData.pickType = 'button'; plunger.userData.pickId = btnMeta.id; plunger.userData.pickPart = 'plunger';
  grp.add(plunger);

  return { group: grp, rim, plunger, kind: 'arcade' };
}

// --- Cherry MX Switch + Blank XDA Uniform Keycap (18 x 18 x 9.1 mm) ---
function createXdaKeycapGeometry() {
  const botHalf = 0.0090; // 18.0 mm base
  const topHalf = 0.0071; // 14.2 mm top
  const height = 0.0091;  // 9.1 mm XDA height
  const segs = 12;
  const geo = new THREE.BoxGeometry(botHalf * 2, height, botHalf * 2, segs, 6, segs);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);
    const tY = (y + height / 2) / height; // 0 at bottom, 1 at top
    // Smooth taper from bottom to top
    const scale = 1 - (1 - topHalf / botHalf) * Math.pow(tY, 0.85);
    x *= scale;
    z *= scale;
    // Soft rounded corners in XZ
    const maxR = botHalf * scale;
    const cornerR = 0.0018;
    const inner = Math.max(0.0001, maxR - cornerR);
    const ax = Math.abs(x), az = Math.abs(z);
    if (ax > inner && az > inner) {
      const dx = ax - inner, dz = az - inner;
      const d = Math.hypot(dx, dz);
      if (d > cornerR) {
        const f = cornerR / d;
        x = Math.sign(x) * (inner + dx * f);
        z = Math.sign(z) * (inner + dz * f);
      }
    }
    // Subtle spherical XDA dish on top face
    if (tY > 0.92) {
      const rNorm = Math.min(1, Math.hypot(x, z) / topHalf);
      const dish = (1 - rNorm * rNorm) * 0.00075;
      y -= dish;
    }
    pos.setXYZ(i, x, y + height / 2, z);
  }
  geo.computeVertexNormals();
  return geo;
}
const xdaKeycapGeo = createXdaKeycapGeometry();
const mxBodyMat = new THREE.MeshStandardMaterial({ color: 0x181a20, roughness: 0.52 });
const mxStemMat = new THREE.MeshStandardMaterial({ color: 0xd61c24, roughness: 0.4 });

function buildCherryMxXdaKey(btnMeta) {
  const grp = new THREE.Group();

  // Lower MX housing below top plate (14 x 14 x 8.5 mm)
  const lower = new THREE.Mesh(new THREE.BoxGeometry(0.0138, 0.0085, 0.0138), mxBodyMat);
  lower.position.y = -0.00425;
  grp.add(lower);

  // Upper MX switch collar above plate (15 x 15 x 2.2 mm)
  const collar = new THREE.Mesh(new THREE.BoxGeometry(0.0152, 0.0022, 0.0152), mxBodyMat);
  collar.position.y = 0.0011;
  grp.add(collar);

  // MX Red cross stem
  const stemA = new THREE.Mesh(new THREE.BoxGeometry(0.0042, 0.0038, 0.0013), mxStemMat);
  const stemB = new THREE.Mesh(new THREE.BoxGeometry(0.0013, 0.0038, 0.0042), mxStemMat);
  stemA.position.y = 0.0035;
  stemB.position.y = 0.0035;
  grp.add(stemA, stemB);

  // Blank XDA uniform keycap
  const cap = new THREE.Mesh(xdaKeycapGeo);
  cap.position.y = 0.0026;
  cap.castShadow = true;
  cap.receiveShadow = true;
  cap.userData.pickType = 'button';
  cap.userData.pickId = btnMeta.id;
  cap.userData.pickPart = 'plunger';
  grp.add(cap);

  return { group: grp, rim: null, plunger: cap, kind: 'mx' };
}

// --- 0.96" OLED Screen (turned off) & Analog Stick Box for Custom Big BYO ---
function buildOledModule3D(mod, topOuterY) {
  const grp = new THREE.Group();
  const mountY = topOuterY - 0.0046;
  grp.position.set(mod.x * MM, mountY, mod.z * MM);
  if (mod.rot) grp.rotation.y = -(mod.rot * Math.PI) / 180;

  const pcb = new THREE.Mesh(
    new THREE.BoxGeometry(0.0273, 0.0016, 0.0273),
    new THREE.MeshStandardMaterial({ color: 0x10253f, roughness: 0.48, metalness: 0.15 })
  );
  pcb.castShadow = true; pcb.receiveShadow = true;
  grp.add(pcb);

  const goldMat = new THREE.MeshStandardMaterial({ color: 0xd9b355, roughness: 0.3, metalness: 0.85 });
  for (const [mx, mz] of [[-0.0112, -0.0112], [0.0112, -0.0112], [-0.0112, 0.0112], [0.0112, 0.0112]]) {
    const pad = new THREE.Mesh(new THREE.CylinderGeometry(0.0016, 0.0016, 0.0018, 16), goldMat);
    pad.position.set(mx, 0, mz);
    grp.add(pad);
  }

  const hdrPlastic = new THREE.Mesh(
    new THREE.BoxGeometry(0.0105, 0.0024, 0.0025),
    new THREE.MeshStandardMaterial({ color: 0x181a20, roughness: 0.6 })
  );
  hdrPlastic.position.set(0, -0.0018, -0.0114);
  grp.add(hdrPlastic);
  for (let i = -1.5; i <= 1.5; i += 1) {
    const pin = new THREE.Mesh(new THREE.BoxGeometry(0.0006, 0.004, 0.0006), goldMat);
    pin.position.set(i * 0.00254, 0.0005, -0.0114);
    grp.add(pin);
  }

  const glass = new THREE.Mesh(
    new THREE.BoxGeometry(0.0262, 0.0016, 0.0176),
    new THREE.MeshPhysicalMaterial({ color: 0x0b0e14, roughness: 0.14, metalness: 0.08, clearcoat: 1.0, clearcoatRoughness: 0.06 })
  );
  glass.position.set(0, 0.0016, 0.0012);
  grp.add(glass);

  const screenOff = new THREE.Mesh(
    new THREE.PlaneGeometry(0.0242, 0.0138),
    new THREE.MeshPhysicalMaterial({ color: 0x030508, roughness: 0.06, metalness: 0.15, clearcoat: 1.0, clearcoatRoughness: 0.04 })
  );
  screenOff.rotation.x = -Math.PI / 2;
  screenOff.position.set(0, 0.00244, 0.0012);
  grp.add(screenOff);
  return grp;
}

function buildAnalogStickBox3D(mod, topOuterY) {
  const grp = new THREE.Group();
  const mountY = topOuterY - 0.019;
  grp.position.set(mod.x * MM, mountY, mod.z * MM);
  if (mod.rot) grp.rotation.y = -(mod.rot * Math.PI) / 180;

  const pcb = new THREE.Mesh(
    new THREE.BoxGeometry(0.0255, 0.0016, 0.0255),
    new THREE.MeshStandardMaterial({ color: 0x16221c, roughness: 0.5, metalness: 0.15 })
  );
  pcb.position.y = 0.0008;
  grp.add(pcb);

  const metalMat = new THREE.MeshStandardMaterial({ color: 0x8f96a3, roughness: 0.34, metalness: 0.82 });
  const box = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.0115, 0.016), metalMat);
  box.position.y = 0.0016 + 0.00575;
  box.castShadow = true;
  grp.add(box);

  const rubberMat = new THREE.MeshStandardMaterial({ color: 0x1d2026, roughness: 0.72, metalness: 0.04 });
  const dome = new THREE.Mesh(
    new THREE.SphereGeometry(0.0106, 28, 16, 0, Math.PI * 2, 0, Math.PI * 0.52),
    new THREE.MeshStandardMaterial({ color: 0x262a33, roughness: 0.45, metalness: 0.08 })
  );
  dome.position.y = topOuterY - mountY - 0.0045;
  dome.castShadow = true;
  grp.add(dome);

  const capBaseY = topOuterY - mountY + 0.002;
  const stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.0026, 0.0034, 0.007, 20), rubberMat);
  stalk.position.y = capBaseY + 0.0015;
  grp.add(stalk);

  const profile = [
    new THREE.Vector2(0.0030, 0.0000),
    new THREE.Vector2(0.0078, 0.0010),
    new THREE.Vector2(0.0093, 0.0024),
    new THREE.Vector2(0.0092, 0.0038),
    new THREE.Vector2(0.0078, 0.0040),
    new THREE.Vector2(0.0050, 0.0030),
    new THREE.Vector2(0.0001, 0.0026),
  ];
  const cap = new THREE.Mesh(new THREE.LatheGeometry(profile, 36), rubberMat);
  cap.position.y = capBaseY + 0.0045;
  cap.castShadow = true;
  grp.add(cap);
  return grp;
}

// --- Sanwa JLF Lever Assembly (Balltop + Battop) ---
const batTopProfile = [
  new THREE.Vector2(0.0062, 0.000),
  new THREE.Vector2(0.0082, 0.006),
  new THREE.Vector2(0.0108, 0.016),
  new THREE.Vector2(0.0138, 0.028),
  new THREE.Vector2(0.0152, 0.038),
  new THREE.Vector2(0.0144, 0.045),
  new THREE.Vector2(0.0112, 0.050),
  new THREE.Vector2(0.0060, 0.0525),
  new THREE.Vector2(0.0001, 0.0532),
];
const batTopGeo = new THREE.LatheGeometry(batTopProfile, 36);

function buildSanwaJLF(leverMeta, topInnerBottomY, topOuterTopY) {
  const grp = new THREE.Group();
  grp.position.set(leverMeta.x * MM, 0, leverMeta.z * MM);

  const plate = new THREE.Mesh(
    new THREE.BoxGeometry(0.053, 0.0016, 0.095),
    new THREE.MeshStandardMaterial({ color: 0xc2c8d2, metalness: 0.88, roughness: 0.25 })
  );
  plate.position.y = topInnerBottomY - 0.0008;
  grp.add(plate);

  const body = new THREE.Mesh(
    new THREE.BoxGeometry(0.052, 0.022, 0.052),
    new THREE.MeshStandardMaterial({ color: 0x1a1d24, roughness: 0.6 })
  );
  body.position.y = topInnerBottomY - 0.0126;
  grp.add(body);

  const gate = new THREE.Mesh(
    new THREE.BoxGeometry(0.056, 0.004, 0.056),
    new THREE.MeshPhysicalMaterial({ color: 0xdce6f2, roughness: 0.25, transparent: true, opacity: 0.65 })
  );
  gate.position.y = topInnerBottomY - 0.0256;
  grp.add(gate);

  const steelShaft = new THREE.Mesh(
    new THREE.CylinderGeometry(0.0045, 0.0045, 0.044, 20),
    new THREE.MeshStandardMaterial({ color: 0xd0d6e0, metalness: 0.9, roughness: 0.2 })
  );
  steelShaft.position.y = topOuterTopY + 0.005;
  grp.add(steelShaft);

  const dust = new THREE.Mesh(new THREE.CylinderGeometry(0.020, 0.020, 0.0014, 40));
  dust.position.y = topOuterTopY + 0.0009;
  dust.castShadow = true; dust.receiveShadow = true;
  grp.add(dust);

  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.0058, 0.0058, 0.023, 24));
  shaft.position.y = topOuterTopY + 0.0125;
  shaft.castShadow = true;
  grp.add(shaft);

  // 35 mm Balltop
  const balltop = new THREE.Mesh(new THREE.SphereGeometry(0.0175, 36, 28));
  balltop.position.y = topOuterTopY + 0.036;
  balltop.castShadow = true; balltop.receiveShadow = true;
  grp.add(balltop);

  // Classic American Battop (~53 mm tall)
  const battop = new THREE.Mesh(batTopGeo);
  battop.position.y = topOuterTopY + 0.020;
  battop.castShadow = true; battop.receiveShadow = true;
  grp.add(battop);

  return { group: grp, balltop, battop, dustwasher: dust, shaft };
}

// --- Allen Pan Head Bolts (M4 Top/Bottom, M3 Sides) ---
const boltSteelMat = new THREE.MeshStandardMaterial({ color: 0xcfd6e0, metalness: 0.88, roughness: 0.24 });

function buildAllenPanHeadProto(headDiamM, headHeightM, hexAcrossFlatsM) {
  const grp = new THREE.Group();
  const r = headDiamM / 2;
  const h = headHeightM;
  const hexR = (hexAcrossFlatsM / 2) / Math.cos(Math.PI / 6);
  const prof = [
    new THREE.Vector2(hexR, h * 0.45),
    new THREE.Vector2(hexR, h),
    new THREE.Vector2(r * 0.62, h),
    new THREE.Vector2(r * 0.88, h * 0.78),
    new THREE.Vector2(r, h * 0.42),
    new THREE.Vector2(r, 0),
    new THREE.Vector2(0.0001, 0),
  ];
  const outProf = [...prof].reverse();
  const head = new THREE.Mesh(new THREE.LatheGeometry(outProf, 24), boltSteelMat);
  head.rotation.x = Math.PI / 2;
  grp.add(head);
  const floor = new THREE.Mesh(new THREE.CircleGeometry(hexR * 1.02, 6), boltSteelMat);
  floor.position.z = h * 0.48;
  grp.add(floor);
  return grp;
}
const m4PanHeadProto = buildAllenPanHeadProto(0.0076, 0.0022, 0.0025);
const m3PanHeadProto = buildAllenPanHeadProto(0.0057, 0.00165, 0.0020);

function applyBoltMaterial() {
  const isBlack = state.bolts === 'black';
  boltSteelMat.color.setHex(isBlack ? 0x1b1e24 : 0xd2d8e2);
  boltSteelMat.metalness = isBlack ? 0.35 : 0.88;
  boltSteelMat.roughness = isBlack ? 0.42 : 0.22;
  document.querySelectorAll('#bolts-row .seg-tab').forEach(b => b.classList.toggle('active', b.dataset.bolts === state.bolts));
}

// --- Wall-Mounted Modules ---
function buildNeutrikModule(portType, finish) {
  const grp = new THREE.Group();
  const isSilver = finish === 'silver';
  const col = isSilver ? 0xc8ced8 : 0x1d2026;
  const flangeMat = new THREE.MeshStandardMaterial({ color: col, metalness: isSilver ? 0.86 : 0.35, roughness: 0.30 });
  const darkBodyMat = new THREE.MeshStandardMaterial({ color: 0x14171d, roughness: 0.55, metalness: 0.25 });
  const metalShellMat = new THREE.MeshStandardMaterial({ color: 0xc8ced8, metalness: 0.88, roughness: 0.22 });

  const flange = new THREE.Mesh(new THREE.BoxGeometry(0.026, 0.031, 0.003), flangeMat);
  flange.position.z = 0.0015;
  grp.add(flange);

  for (const [sx, sy] of [[-0.0095, 0.012], [0.0095, -0.012]]) {
    const sc = new THREE.Mesh(new THREE.CylinderGeometry(0.0017, 0.0017, 0.0036, 12), metalShellMat);
    sc.rotation.x = Math.PI / 2;
    sc.position.set(sx, sy, 0.0016);
    grp.add(sc);
  }

  const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.0110, 0.0110, 0.004, 28), flangeMat);
  ring.rotation.x = Math.PI / 2;
  ring.position.z = 0.0025;
  grp.add(ring);

  const barrelLen = 0.032;
  const barrel = new THREE.Mesh(
    new THREE.CylinderGeometry(0.0118, 0.0118, barrelLen, 28),
    isSilver ? metalShellMat : darkBodyMat
  );
  barrel.rotation.x = Math.PI / 2;
  barrel.position.z = -barrelLen / 2;
  grp.add(barrel);

  const rearPlug = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.012, 0.006), darkBodyMat);
  rearPlug.position.z = -(barrelLen + 0.003);
  grp.add(rearPlug);

  const recess = new THREE.Mesh(
    new THREE.CylinderGeometry(0.0088, 0.0088, 0.0044, 24),
    new THREE.MeshStandardMaterial({ color: 0x0b0c10, roughness: 0.72 })
  );
  recess.rotation.x = Math.PI / 2;
  recess.position.z = 0.0026;
  grp.add(recess);

  if (portType === 'usbb') {
    const usbBShell = new THREE.Mesh(new THREE.BoxGeometry(0.0115, 0.0102, 0.0048), metalShellMat);
    usbBShell.position.z = 0.0027;
    grp.add(usbBShell);
    const usbBInner = new THREE.Mesh(
      new THREE.BoxGeometry(0.0082, 0.0070, 0.0052),
      new THREE.MeshStandardMaterial({ color: 0x161920, roughness: 0.6 })
    );
    usbBInner.position.z = 0.0028;
    grp.add(usbBInner);
    const usbBPost = new THREE.Mesh(
      new THREE.BoxGeometry(0.0042, 0.0030, 0.0054),
      new THREE.MeshStandardMaterial({ color: 0xe6e8ec, roughness: 0.5 })
    );
    usbBPost.position.z = 0.0029;
    grp.add(usbBPost);
  } else {
    const usbCShell = new THREE.Mesh(new THREE.BoxGeometry(0.0092, 0.0034, 0.0048), metalShellMat);
    usbCShell.position.z = 0.0027;
    grp.add(usbCShell);
    const usbCSlot = new THREE.Mesh(
      new THREE.BoxGeometry(0.0076, 0.0018, 0.0052),
      new THREE.MeshStandardMaterial({ color: 0x0a0b0e, roughness: 0.7 })
    );
    usbCSlot.position.z = 0.0028;
    grp.add(usbCSlot);
  }
  return grp;
}

function makeRockerCapTexture(ways) {
  const c = document.createElement('canvas');
  c.width = 128; c.height = 128;
  const g = c.getContext('2d');
  g.fillStyle = '#262b35';
  g.fillRect(0, 0, 128, 128);
  g.strokeStyle = '#eceff6';
  g.fillStyle = '#eceff6';
  g.lineWidth = 6;
  g.lineCap = 'round';
  if (ways === '3way') {
    g.beginPath(); g.moveTo(28, 46); g.lineTo(28, 82); g.stroke();
    g.beginPath(); g.arc(64, 64, 12, 0, Math.PI * 2); g.stroke();
    g.beginPath(); g.moveTo(94, 46); g.lineTo(94, 82); g.moveTo(106, 46); g.lineTo(106, 82); g.stroke();
  } else {
    g.beginPath(); g.moveTo(38, 44); g.lineTo(38, 84); g.stroke();
    g.beginPath(); g.arc(88, 64, 14, 0, Math.PI * 2); g.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
const rockerTex2Way = makeRockerCapTexture('2way');
const rockerTex3Way = makeRockerCapTexture('3way');

function buildRoundRockerSwitch(ways) {
  const grp = new THREE.Group();
  const bezelMat = new THREE.MeshStandardMaterial({ color: 0x181a20, roughness: 0.48 });
  const rockerSideMat = new THREE.MeshStandardMaterial({ color: 0x262b35, roughness: 0.38 });
  const capFaceMat = new THREE.MeshStandardMaterial({
    map: ways === '3way' ? rockerTex3Way : rockerTex2Way,
    roughness: 0.36,
  });
  const brassMat = new THREE.MeshStandardMaterial({ color: 0xd4af5a, metalness: 0.85, roughness: 0.28 });

  const bezel = new THREE.Mesh(new THREE.CylinderGeometry(0.0115, 0.0115, 0.0024, 32), bezelMat);
  bezel.rotation.x = Math.PI / 2;
  bezel.position.z = 0.0012;
  grp.add(bezel);

  const recess = new THREE.Mesh(
    new THREE.CylinderGeometry(0.0090, 0.0090, 0.0028, 28),
    new THREE.MeshStandardMaterial({ color: 0x0d0e12, roughness: 0.7 })
  );
  recess.rotation.x = Math.PI / 2;
  recess.position.z = 0.0014;
  grp.add(recess);

  const actHolder = new THREE.Group();
  actHolder.position.z = 0.0028;
  if (ways === '2way') actHolder.rotation.y = 0.16;
  const actuator = new THREE.Mesh(new THREE.CylinderGeometry(0.0078, 0.0078, 0.0038, 24), rockerSideMat);
  actuator.rotation.x = Math.PI / 2;
  actHolder.add(actuator);
  const capDisc = new THREE.Mesh(new THREE.CircleGeometry(0.0076, 24), capFaceMat);
  capDisc.position.z = 0.0020;
  actHolder.add(capDisc);
  grp.add(actHolder);

  const bodyLen = 0.018;
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.0098, 0.0095, bodyLen, 24), bezelMat);
  body.rotation.x = Math.PI / 2;
  body.position.z = -bodyLen / 2;
  grp.add(body);

  const pinXs = ways === '3way' ? [-0.0048, 0, 0.0048] : [-0.0036, 0.0036];
  for (const px of pinXs) {
    const pin = new THREE.Mesh(new THREE.BoxGeometry(0.0008, 0.0048, 0.0068), brassMat);
    pin.position.set(px, 0, -(bodyLen + 0.0034));
    grp.add(pin);
  }
  return grp;
}

function buildSideButton24(colorId) {
  const grp = new THREE.Group();
  const barrel = new THREE.Mesh(
    new THREE.CylinderGeometry(0.0117, 0.0113, 0.018, 24),
    new THREE.MeshStandardMaterial({ color: 0x1a1c22, roughness: 0.55 })
  );
  barrel.rotation.x = Math.PI / 2;
  barrel.position.z = -0.009;
  grp.add(barrel);

  const rimMat = makeArcadeMat(colorId, false);
  const plMat = makeArcadeMat(colorId, false);
  const rimProf = [
    new THREE.Vector2(0.0104, 0.0000),
    new THREE.Vector2(0.0135, 0.0000),
    new THREE.Vector2(0.0135, 0.0016),
    new THREE.Vector2(0.0124, 0.0028),
    new THREE.Vector2(0.0106, 0.0028),
    new THREE.Vector2(0.0104, 0.0002),
  ];
  const rim = new THREE.Mesh(new THREE.LatheGeometry(rimProf, 28), rimMat);
  rim.rotation.x = Math.PI / 2;
  grp.add(rim);

  const plProf = [
    new THREE.Vector2(0.0100, 0.0005),
    new THREE.Vector2(0.0100, 0.0042),
    new THREE.Vector2(0.0088, 0.0051),
    new THREE.Vector2(0.0052, 0.0055),
    new THREE.Vector2(0.0001, 0.0056),
  ];
  const plunger = new THREE.Mesh(new THREE.LatheGeometry(plProf, 28), plMat);
  plunger.rotation.x = Math.PI / 2;
  grp.add(plunger);
  return grp;
}

// --- Preload Shared Assets (PCB, Feet, Default Artworks) ---
function loadImage(url) {
  return new Promise((res, rej) => {
    const img = new Image(); img.crossOrigin = 'anonymous';
    img.onload = () => res(img); img.onerror = rej; img.src = url;
  });
}
const defaultArtFront = await loadImage('./assets/artworks/Artwork_Front.png').catch(() => null);
const defaultArtBack = await loadImage('./assets/artworks/Artwork_Back.png').catch(() => null);

let footGeoProto = null;
try {
  const feetData = await (await fetch('./assets/models/m4_feet.json')).json();
  footGeoProto = new THREE.BufferGeometry();
  const posArr = new Float32Array(feetData.positions.length);
  for (let i = 0; i < feetData.positions.length; i++) posArr[i] = feetData.positions[i] * MM;
  footGeoProto.setAttribute('position', new THREE.BufferAttribute(posArr, 3));
  footGeoProto.setIndex(feetData.indices);
  footGeoProto.computeVertexNormals();
} catch {}
const footMatProto = new THREE.MeshStandardMaterial({ color: 0x1b1e24, roughness: 0.78, metalness: 0.05 });

let pcbModelProto = null;
const gltfLoader = new GLTFLoader();
gltfLoader.load('./assets/models/pcb_abb56.glb', gltf => {
  pcbModelProto = gltf.scene;
  pcbModelProto.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  attachPcbMeshIfReady();
});

// --- Scene Root & Dynamic Assembly Containers ---
const root = new THREE.Group();
scene.add(root);

const selectionRings = new THREE.Group();
root.add(selectionRings);

const modelGroup = new THREE.Group();
root.add(modelGroup);

let faceAssemblies = {};
let buttonSlots = {};
let clickableTargets = [];
let cornerBlockMeshes = [];
let jlfRig = null;
let modulesGroup = new THREE.Group();
let pcbGroup = new THREE.Group();
let feetGroup = new THREE.Group();
let bottomCornerBolts = [];

function getWallFeatures(wall) {
  const fr = getActiveFrame();
  const usb = (wall === 'back' && state.neutrikType !== 'none')
    ? { type: state.neutrikType, finish: state.neutrikFinish, x: state.usbPos, y: state.neutrikType === 'hole' ? (fr.side_height / 2 - 4.0) : 0 }
    : null;

  const halfFB = (D.front_back_width / 2) - 24;
  const halfLR = (D.left_right_width / 2) - 24;
  const postFB = Math.abs(fr.side_bolt_xs_front_back?.[0] ?? 170.5);

  const rockers = [];
  if (wall === state.rockerSide && state.rockers > 0) {
    const isWide = wall === 'back' || wall === 'front';
    const midSpan = Math.min(halfFB - 20, Math.max(45, postFB * 0.5));
    const nearCenter = Math.max(28, postFB * 0.28);
    const mapWide = {
      left:   state.rockers === 1 ? [-midSpan] : [-midSpan - 18, -midSpan + 18],
      center: state.rockers === 1 ? [-nearCenter] : [-nearCenter, nearCenter],
      right:  state.rockers === 1 ? [midSpan]  : [midSpan - 18, midSpan + 18],
    };
    const sideOff = Math.min(34, Math.max(20, halfLR - 16));
    const mapSide = {
      left:   state.rockers === 1 ? [-sideOff] : [-sideOff - 6, -6],
      center: state.rockers === 1 ? [0]        : [-16, 16],
      right:  state.rockers === 1 ? [sideOff]  : [6, sideOff + 6],
    };
    const xs = (isWide ? mapWide : mapSide)[state.rockerPos] || [0];
    for (const x of xs) {
      if (usb && Math.abs(x - usb.x) < 26) continue;
      rockers.push({ x: Math.round(x), y: 0, ways: state.rockerType });
    }
  }

  const sideBtns = [];
  const wantBtns = state.sideButtons[wall] || 0;
  if (wantBtns > 0) {
    const isWide = wall === 'back' || wall === 'front';
    const wideStep = Math.min(35, Math.max(28, (postFB - 26) / 3));
    const candidates = isWide
      ? [-3 * wideStep, -2 * wideStep, -1 * wideStep, 1 * wideStep, 2 * wideStep, 3 * wideStep].map(Math.round)
      : [-(Math.min(36, Math.round(halfLR - 14))), 0, Math.min(36, Math.round(halfLR - 14))];
    for (const x of candidates) {
      if (sideBtns.length >= wantBtns) break;
      if (usb && Math.abs(x - usb.x) < 28) continue;
      if (rockers.some(r => Math.abs(x - r.x) < 26)) continue;
      sideBtns.push({ x, y: 0 });
    }
  }
  return { usb, rockers, sideBtns };
}

function createFaceShapes(face) {
  const fr = getActiveFrame();
  if (face === 'top') {
    const inner = roundedRectShape(W, DEP, CR);
    const outer = roundedRectShape(OW, ODEP, CR);
    const art = roundedRectShape(OW - 0.001, ODEP - 0.001, Math.max(0.001, CR - 0.0005));
    const boltHoleD = fr.isBr ? 0.0044 : 0.0032;
    for (const p of fr.top_bolts) {
      punchCircle(inner, p.x * MM, -p.z * MM, boltHoleD);
      punchCircle(outer, p.x * MM, -p.z * MM, boltHoleD);
      punchCircle(art, p.x * MM, -p.z * MM, boltHoleD + 0.0004);
    }
    for (const b of layout.buttons) {
      if (b.kind === 'mx') {
        punchRect(inner, b.x * MM, -b.z * MM, b.inner_hole_mm * MM, b.inner_hole_mm * MM, -(b.rot || 0));
        punchRect(outer, b.x * MM, -b.z * MM, b.outer_hole_mm * MM, b.outer_hole_mm * MM, -(b.rot || 0));
        punchRect(art,   b.x * MM, -b.z * MM, b.outer_hole_mm * MM, b.outer_hole_mm * MM, -(b.rot || 0));
      } else {
        punchCircle(inner, b.x * MM, -b.z * MM, b.inner_hole_mm * MM);
        punchCircle(outer, b.x * MM, -b.z * MM, b.outer_hole_mm * MM);
        punchCircle(art,   b.x * MM, -b.z * MM, b.outer_hole_mm * MM);
      }
    }
    for (const m of (layout.modules ?? [])) {
      const rDeg = -(m.rot || 0);
      if (m.type === 'oled') {
        punchRect(inner, m.x * MM, -m.z * MM, 0.0275, 0.0275, rDeg);
        // 25 x 15 mm viewing window offset slightly toward +Z (local -Y in top face coords)
        const rad = (rDeg * Math.PI) / 180;
        const wx = m.x * MM + Math.sin(rad) * 0.0012;
        const wy = -m.z * MM - Math.cos(rad) * 0.0012;
        punchRect(outer, wx, wy, 0.025, 0.015, rDeg);
        punchRect(art,   wx, wy, 0.025, 0.015, rDeg);
      } else if (m.type === 'analog') {
        punchRect(inner, m.x * MM, -m.z * MM, 0.022, 0.022, rDeg);
        punchCircle(outer, m.x * MM, -m.z * MM, 0.024);
        punchCircle(art,   m.x * MM, -m.z * MM, 0.024);
      }
    }
    if (layout.lever) {
      punchCircle(inner, layout.lever.x * MM, -layout.lever.z * MM, layout.lever.shaft_hole_mm * MM);
      punchCircle(outer, layout.lever.x * MM, -layout.lever.z * MM, layout.lever.shaft_hole_mm * MM);
      punchCircle(art,   layout.lever.x * MM, -layout.lever.z * MM, layout.lever.shaft_hole_mm * MM);
      for (const h of layout.lever.mount_holes) punchCircle(inner, h.x * MM, -h.z * MM, h.diam * MM);
    }
    if ((layout.pcb?.mount_surface ?? 'top') === 'top') {
      for (const h of (layout.pcb?.mount_holes ?? [])) punchCircle(inner, h.x * MM, -h.z * MM, h.diam * MM);
    }
    return { inner, outer, art, w: OW, h: ODEP };
  }
  if (face === 'bottom') {
    const inner = roundedRectShape(W, DEP, CR);
    const outer = roundedRectShape(W, DEP, CR);
    const art = roundedRectShape(W - 0.001, DEP - 0.001, Math.max(0.001, CR - 0.0005));
    const boltHoleD = fr.isBr ? 0.0044 : 0.0032;
    for (const p of fr.top_bolts) {
      punchCircle(inner, p.x * MM, -p.z * MM, boltHoleD);
      punchCircle(outer, p.x * MM, -p.z * MM, boltHoleD);
      punchCircle(art, p.x * MM, -p.z * MM, boltHoleD + 0.0004);
    }
    if (layout.pcb?.mount_surface === 'bottom') {
      for (const h of (layout.pcb?.mount_holes ?? [])) punchCircle(inner, h.x * MM, -h.z * MM, h.diam * MM);
    }
    return { inner, outer, art, w: W, h: DEP };
  }
  const isWide = face === 'front' || face === 'back';
  const pw = isWide ? FBW : LRW;
  const inner = roundedRectShape(pw, SH, 0);
  const outer = roundedRectShape(pw, SH, 0);
  const art = roundedRectShape(pw - 0.001, SH - 0.001, 0);
  const boltXs = isWide ? fr.side_bolt_xs_front_back : fr.side_bolt_xs_left_right;
  const sideHoleD = fr.side_bolt_size === 'm4' ? 0.0044 : 0.0032;
  for (const px of boltXs) {
    for (const py of fr.side_bolt_y_offsets_mm) {
      punchCircle(inner, px * MM, py * MM, sideHoleD);
      punchCircle(outer, px * MM, py * MM, sideHoleD);
      punchCircle(art, px * MM, py * MM, sideHoleD + 0.0004);
    }
  }
  const feats = getWallFeatures(face);
  if (feats.usb) {
    if (feats.usb.type === 'hole') {
      const hy = (fr.side_height / 2 - 4.25) * MM;
      punchRect(inner, feats.usb.x * MM, hy, 0.010, 0.008);
      punchRect(outer, feats.usb.x * MM, hy, 0.010, 0.008);
      punchRect(art,   feats.usb.x * MM, hy, 0.010, 0.008);
    } else {
      punchCircle(inner, feats.usb.x * MM, 0, 0.024);
      punchCircle(outer, feats.usb.x * MM, 0, 0.024);
      punchCircle(art,   feats.usb.x * MM, 0, 0.024);
    }
  }
  for (const r of feats.rockers) {
    punchCircle(inner, r.x * MM, r.y * MM, 0.020);
    punchCircle(outer, r.x * MM, r.y * MM, 0.020);
    punchCircle(art,   r.x * MM, r.y * MM, 0.020);
  }
  for (const sb of feats.sideBtns) {
    punchCircle(inner, sb.x * MM, sb.y * MM, 0.024);
    punchCircle(outer, sb.x * MM, sb.y * MM, 0.024);
    punchCircle(art,   sb.x * MM, sb.y * MM, 0.024);
  }
  return { inner, outer, art, w: pw, h: SH };
}

function buildFaceAssembly(face) {
  const { inner, outer, art, w, h } = createFaceShapes(face);
  const holder = new THREE.Group();
  const innerMesh = makePanelMesh(inner, TH);
  const outerMesh = makePanelMesh(outer, TH);
  const artObj = makeArtSheet(art, w, h, face === 'bottom');

  if (SIDE_WALLS.includes(face)) {
    const fr = getActiveFrame();
    const isWide = face === 'front' || face === 'back';
    const boltXs = isWide ? fr.side_bolt_xs_front_back : fr.side_bolt_xs_left_right;
    const sideBoltProto = fr.side_bolt_size === 'm4' ? m4PanHeadProto : m3PanHeadProto;
    for (const px of boltXs) {
      for (const py of fr.side_bolt_y_offsets_mm) {
        const b = sideBoltProto.clone();
        b.position.set(px * MM, py * MM, TH);
        outerMesh.add(b);
        if (fr.isBr) {
          // M4 bolt shank extending inward through the side wall into the captive nut
          const shank = new THREE.Mesh(m4BoltShankGeo, boltSteelMat);
          shank.rotation.x = Math.PI / 2;
          shank.position.set(px * MM, py * MM, TH - 0.0075);
          outerMesh.add(shank);
        }
      }
    }
    const feats = getWallFeatures(face);
    if (feats.usb && feats.usb.type !== 'hole') {
      const n = buildNeutrikModule(feats.usb.type, feats.usb.finish);
      n.position.set(feats.usb.x * MM, 0, TH);
      outerMesh.add(n);
    }
    for (const r of feats.rockers) {
      const sw = buildRoundRockerSwitch(r.ways);
      sw.position.set(r.x * MM, r.y * MM, TH);
      outerMesh.add(sw);
    }
    for (const sb of feats.sideBtns) {
      const btn = buildSideButton24(state.sideBtnColor);
      btn.position.set(sb.x * MM, sb.y * MM, TH);
      outerMesh.add(btn);
    }
  }

  innerMesh.position.z = 0;
  artObj.group.position.z = TH + 0.0001;
  outerMesh.position.z = TH;
  holder.add(innerMesh, artObj.group, outerMesh);

  const midY = TH * 2 + SH / 2;
  let explodeDir = new THREE.Vector3(0, 1, 0);
  if (face === 'top') {
    holder.rotation.x = -Math.PI / 2;
    holder.position.set(0, TH * 2 + SH, 0);
    explodeDir.set(0, 1, 0);
  } else if (face === 'bottom') {
    holder.rotation.x = Math.PI / 2;
    holder.position.set(0, TH * 2, 0);
    explodeDir.set(0, -1, 0);
  } else if (face === 'front') {
    holder.position.set(0, midY, LRW / 2);
    explodeDir.set(0, 0, 1);
  } else if (face === 'back') {
    holder.rotation.y = Math.PI;
    holder.position.set(0, midY, -LRW / 2);
    explodeDir.set(0, 0, -1);
  } else if (face === 'right') {
    holder.rotation.y = Math.PI / 2;
    holder.position.set(FBW / 2 - TH * 2, midY, 0);
    explodeDir.set(1, 0, 0);
  } else if (face === 'left') {
    holder.rotation.y = -Math.PI / 2;
    holder.position.set(-(FBW / 2 - TH * 2), midY, 0);
    explodeDir.set(-1, 0, 0);
  }

  return { face, holder, innerMesh, outerMesh, artObj, basePos: holder.position.clone(), explodeDir, wMm: Math.round(w * 1000), hMm: Math.round(h * 1000) };
}

function attachPcbMeshIfReady() {
  if (!pcbModelProto || !pcbGroup) return;
  const old = pcbGroup.getObjectByName('abb56-pcb-mesh');
  if (old) pcbGroup.remove(old);
  const holes = layout.pcb?.mount_holes ?? [];
  if (!holes.length) return;
  const cx = holes.reduce((s, h) => s + h.x, 0) / holes.length;
  const cz = holes.reduce((s, h) => s + h.z, 0) / holes.length;
  const pcbClone = pcbModelProto.clone(true);
  pcbClone.name = 'abb56-pcb-mesh';
  const topInnerBotY = TH * 2 + SH;
  if (layout.pcb?.mount_surface === 'bottom') {
    pcbClone.rotation.x = Math.PI;
    pcbClone.position.set(cx * MM, TH * 2 + 0.003, cz * MM);
  } else {
    pcbClone.position.set(cx * MM, topInnerBotY - 0.003, cz * MM);
  }
  pcbGroup.add(pcbClone);
}

function rebuildSideWallsAndModules() {
  for (const wall of SIDE_WALLS) {
    if (faceAssemblies[wall]) modelGroup.remove(faceAssemblies[wall].holder);
    faceAssemblies[wall] = buildFaceAssembly(wall);
    modelGroup.add(faceAssemblies[wall].holder);
  }
  applyCaseMaterials();
  for (const wall of SIDE_WALLS) applyFaceArtwork(wall);
  applyExplode(motion.explodeCurrent);
}

function rebuildEntireModel() {
  const fr = getActiveFrame();
  while (modelGroup.children.length) modelGroup.remove(modelGroup.children[0]);
  faceAssemblies = {};
  buttonSlots = {};
  clickableTargets = [];
  cornerBlockMeshes = [];
  jlfRig = null;
  bottomCornerBolts = [];

  // 6 Faces
  for (const face of FACES) {
    faceAssemblies[face] = buildFaceAssembly(face);
    modelGroup.add(faceAssemblies[face].holder);
  }

  // Internal Frame: EU = 6 MakerBeam XL posts | BR = 8 Laser-Cut Acrylic Corner Brackets + Captive M4 Nuts
  const frameGroup = new THREE.Group();
  if (fr.isBr) {
    const sz = fr.corner_block_size;
    const half = sz / 2;
    const cx = fr.corner_inner_x;
    const cz = fr.corner_inner_z;
    const midY = TH * 2 + SH / 2;
    const corners = [
      { x:  (cx - half), z:  (cz - half), rotY: -Math.PI / 2 }, // FR (+X, +Z)
      { x:  (cx - half), z: -(cz - half), rotY: 0 },            // BR (+X, -Z)
      { x: -(cx - half), z: -(cz - half), rotY: Math.PI / 2 },  // BL (-X, -Z)
      { x: -(cx - half), z:  (cz - half), rotY: Math.PI },      // FL (-X, +Z)
    ];
    for (const c of corners) {
      for (const yOff of fr.side_bolt_y_offsets_mm) {
        const blk = buildAcrylicCornerBlock(sz);
        blk.group.position.set(c.x * MM, midY + yOff * MM, c.z * MM);
        blk.group.rotation.y = c.rotY;
        frameGroup.add(blk.group);
        cornerBlockMeshes.push(...blk.acrylicMeshes);
      }
    }
  } else {
    for (const p of layout.posts) {
      const post = postProto.clone();
      post.position.set(p.x * MM, TH * 2, p.z * MM);
      frameGroup.add(post);
    }
  }
  modelGroup.add(frameGroup);

  // ABB 5.6 PCB on 4x 3mm brass hex standoffs
  pcbGroup = new THREE.Group();
  const standoffMat = new THREE.MeshStandardMaterial({ color: 0xd4af5a, metalness: 0.85, roughness: 0.28 });
  const standoffGeo = new THREE.CylinderGeometry(0.0028, 0.0028, 0.003, 6);
  const topInnerBotY = TH * 2 + SH;
  const isBottomPcb = layout.pcb?.mount_surface === 'bottom';
  for (const h of (layout.pcb?.mount_holes ?? [])) {
    const so = new THREE.Mesh(standoffGeo, standoffMat);
    so.position.set(h.x * MM, isBottomPcb ? (TH * 2 + 0.0015) : (topInnerBotY - 0.0015), h.z * MM);
    pcbGroup.add(so);
  }
  modelGroup.add(pcbGroup);
  attachPcbMeshIfReady();

  // M4 Pan Head Bolts on top & bottom
  for (const p of fr.top_bolts) {
    const topBolt = m4PanHeadProto.clone();
    topBolt.position.set(p.x * MM, -p.z * MM, TH);
    faceAssemblies.top.outerMesh.add(topBolt);

    const botBolt = m4PanHeadProto.clone();
    botBolt.position.set(p.x * MM, -p.z * MM, TH);
    faceAssemblies.bottom.outerMesh.add(botBolt);
    if (Math.abs(p.x) > 10) bottomCornerBolts.push(botBolt);
  }

  // M4 Feet
  feetGroup = new THREE.Group();
  faceAssemblies.bottom.outerMesh.add(feetGroup);
  if (footGeoProto) {
    for (const p of fr.top_bolts) {
      if (Math.abs(p.x) < 10) continue;
      const foot = new THREE.Mesh(footGeoProto, footMatProto);
      foot.position.set(p.x * MM, -p.z * MM, TH);
      foot.castShadow = true;
      foot.receiveShadow = true;
      feetGroup.add(foot);
    }
  }

  // Top Buttons & MX Keys
  const topOuterY = TH * 2 + SH + TH * 2;
  const buttonsGroup = new THREE.Group();
  for (const b of layout.buttons) {
    const rig = b.kind === 'mx' ? buildCherryMxXdaKey(b) : buildArcadeButton(b);
    rig.group.position.set(b.x * MM, topOuterY, b.z * MM);
    if (b.rot) rig.group.rotation.y = -(b.rot * Math.PI) / 180;
    rig.group.userData.baseY = topOuterY;
    buttonsGroup.add(rig.group);
    buttonSlots[b.id] = { ...rig, meta: b };
    if (rig.rim) clickableTargets.push(rig.rim);
    clickableTargets.push(rig.plunger);
  }
  modelGroup.add(buttonsGroup);

  // Optional Sanwa JLF Lever
  if (layout.lever) {
    jlfRig = buildSanwaJLF(layout.lever, topInnerBotY, topOuterY);
    modelGroup.add(jlfRig.group);
  }

  // Optional Custom BYO Hardware Modules (0.96" OLED & Analog Stick)
  modulesGroup = new THREE.Group();
  for (const m of (layout.modules ?? [])) {
    const obj = m.type === 'oled' ? buildOledModule3D(m, topOuterY) : buildAnalogStickBox3D(m, topOuterY);
    modulesGroup.add(obj);
  }
  modelGroup.add(modulesGroup);

  applyBoltMaterial();
  applyFeetVisibility();
  for (const f of FACES) applyFaceArtwork(f);
  applyAllButtonMaterials();
  applyLeverMaterials();
  applyExplode(motion.explodeCurrent);
}

// --- Materials & Artwork ---
function makeAcrylicMatSet(spec) {
  const col = new THREE.Color(spec.hex);
  if (spec.type === 'clear') {
    return {
      isTranslucent: true, showEdge: true,
      flat: new THREE.MeshPhysicalMaterial({ color: 0xdce8f5, roughness: 0.14, transparent: true, opacity: 0.28, clearcoat: 1.0, depthWrite: false }),
      edge: new THREE.MeshStandardMaterial({ color: 0xc8d4e3, roughness: 0.52, transparent: true, opacity: 0.82, depthWrite: false }),
    };
  }
  if (spec.type === 'frosted') {
    return {
      isTranslucent: true, showEdge: false,
      flat: new THREE.MeshPhysicalMaterial({ color: col, roughness: 0.58, transparent: true, opacity: 0.78, depthWrite: false }),
      edge: new THREE.MeshStandardMaterial({ color: col, roughness: 0.65, transparent: true, opacity: 0.9 }),
    };
  }
  if (spec.type === 'smoke') {
    return {
      isTranslucent: true, showEdge: false,
      flat: new THREE.MeshPhysicalMaterial({ color: col, roughness: 0.14, clearcoat: 1.0, transparent: true, opacity: 0.56, depthWrite: false }),
      edge: new THREE.MeshStandardMaterial({ color: col, roughness: 0.45, transparent: true, opacity: 0.88 }),
    };
  }
  if (spec.type === 'transparent' || spec.type === 'neon') {
    return {
      isTranslucent: true, showEdge: false,
      flat: new THREE.MeshPhysicalMaterial({ color: col, emissive: col, emissiveIntensity: spec.type === 'neon' ? 0.22 : 0.12, roughness: 0.14, clearcoat: 1.0, transparent: true, opacity: 0.72, depthWrite: false }),
      edge: new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: spec.type === 'neon' ? 0.55 : 0.16, roughness: 0.4, transparent: true, opacity: 0.92 }),
    };
  }
  if (spec.type === 'mdf') {
    const flat = new THREE.MeshPhysicalMaterial({ color: col, roughness: 0.86, metalness: 0.02, clearcoat: 0.0 });
    const edge = new THREE.MeshStandardMaterial({ color: 0x121317, roughness: 0.92, metalness: 0.0 });
    return { isTranslucent: false, showEdge: false, flat, edge };
  }
  if (spec.type === 'metallic') {
    const m = new THREE.MeshPhysicalMaterial({ color: col, roughness: 0.28, metalness: 0.82, clearcoat: 0.35 });
    return { isTranslucent: false, showEdge: false, flat: m, edge: m };
  }
  const m = new THREE.MeshPhysicalMaterial({ color: col, roughness: spec.type === 'matte' ? 0.58 : 0.14, clearcoat: spec.type === 'matte' ? 0.08 : 0.9 });
  return { isTranslucent: false, showEdge: false, flat: m, edge: m };
}

function makeClearCoverMatSet() {
  return {
    isTranslucent: true, showEdge: true,
    flat: new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.12, transparent: true, opacity: 0.06, depthWrite: false }),
    edge: new THREE.MeshStandardMaterial({ color: 0xc8d4e3, roughness: 0.55, transparent: true, opacity: 0.76, depthWrite: false }),
  };
}

function applyPanelMat(mesh, matSet, order) {
  mesh.material = [matSet.flat, matSet.edge];
  mesh.renderOrder = matSet.isTranslucent ? order : 0;
  mesh.traverse(o => { if (o.userData.isAcrylicEdge) o.visible = !!matSet.showEdge; });
}

function applyCaseMaterials() {
  const bodySet = makeAcrylicMatSet(state.acrylic);
  const coverSet = makeClearCoverMatSet();
  for (const face of FACES) {
    const fa = faceAssemblies[face];
    if (!fa) continue;
    const hasArt = state.faces[face].mode !== 'none' && (state.faces[face].mode === 'default' || !!state.faces[face].customImg);
    applyPanelMat(fa.innerMesh, bodySet, 10);
    applyPanelMat(fa.outerMesh, hasArt ? coverSet : bodySet, 14);
  }
  for (const cm of cornerBlockMeshes) applyPanelMat(cm, bodySet, 8);
  document.getElementById('acrylic-selected-code').textContent = state.acrylic.code;
  document.getElementById('acrylic-selected-info').lastElementChild.textContent = `${state.acrylic.code} · ${loc(state.acrylic)}`;
}

function applyFaceArtwork(face) {
  const fa = faceAssemblies[face];
  if (!fa) return;
  const fState = state.faces[face];
  let img = null;
  if (fState.mode === 'custom') img = fState.customImg;
  else if (fState.mode === 'default') img = (face === 'bottom' ? defaultArtBack : defaultArtFront);

  fa.artObj.group.visible = !!img;
  if (img) {
    const c = document.createElement('canvas');
    c.width = 1024;
    c.height = Math.max(128, Math.round(1024 * (fa.hMm / fa.wMm)));
    const g = c.getContext('2d');
    if (fState.mode === 'default') {
      // Match artwork's vertical orange-to-yellow gradient backdrop, then contain-fit with safe padding so the Ultra Arcade logo is never clipped
      const grad = g.createLinearGradient(0, 0, 0, c.height);
      grad.addColorStop(0, '#ef9c37');
      grad.addColorStop(1, '#fdc50d');
      g.fillStyle = grad;
      g.fillRect(0, 0, c.width, c.height);
      const scale = Math.min((c.width * 0.92) / img.width, (c.height * 0.88) / img.height);
      const dw = img.width * scale;
      const dh = img.height * scale;
      g.drawImage(img, (c.width - dw) / 2, (c.height - dh) / 2, dw, dh);
    } else {
      const ir = img.width / img.height, cr = c.width / c.height;
      let dw, dh;
      if (ir > cr) { dh = c.height; dw = dh * ir; } else { dw = c.width; dh = dw / ir; }
      g.drawImage(img, (c.width - dw) / 2, (c.height - dh) / 2, dw, dh);
    }
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    fa.artObj.mesh.material = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.85, metalness: 0.0, side: THREE.FrontSide });
  }
  applyCaseMaterials();
}

function makeArcadeMat(colorId, glossy = false) {
  const c = ARCADE_COLORS.find(x => x.id === colorId) ?? ARCADE_COLORS[0];
  if (c.clear) {
    return new THREE.MeshPhysicalMaterial({ color: c.hex, roughness: 0.14, clearcoat: 1.0, transparent: true, opacity: 0.58 });
  }
  return new THREE.MeshPhysicalMaterial({
    color: c.hex,
    roughness: glossy ? 0.14 : 0.34,
    metalness: 0.02,
    clearcoat: glossy ? 0.95 : 0.45,
    clearcoatRoughness: glossy ? 0.08 : 0.22,
  });
}

function applyAllButtonMaterials() {
  for (const b of layout.buttons) {
    const slot = buttonSlots[b.id];
    const st = state.buttons[b.id];
    if (!slot || !st) continue;
    if (slot.rim) slot.rim.material = makeArcadeMat(st.rim, false);
    slot.plunger.material = makeArcadeMat(st.plunger, false);
  }
}

function applyLeverMaterials() {
  if (!jlfRig) return;
  const topMat = makeArcadeMat(state.lever.balltop, true);
  jlfRig.balltop.material = topMat;
  jlfRig.battop.material = topMat;
  jlfRig.balltop.visible = state.lever.topType !== 'battop';
  jlfRig.battop.visible = state.lever.topType === 'battop';
  jlfRig.dustwasher.material = makeArcadeMat(state.lever.dustwasher, false);
  jlfRig.shaft.material = makeArcadeMat(state.lever.shaft, false);
  document.querySelectorAll('#lever-top-row .seg-tab').forEach(b => b.classList.toggle('active', b.dataset.ltop === state.lever.topType));
}

function applyFeetVisibility() {
  if (feetGroup) feetGroup.visible = !!state.feet;
  for (const b of bottomCornerBolts) b.position.z = state.feet ? TH + 0.0022 : TH;
  shadowPlane.position.y = state.feet ? -0.0072 : -0.001;
  document.querySelectorAll('#feet-row .seg-tab').forEach(b => b.classList.toggle('active', (b.dataset.feet === 'on') === !!state.feet));
}

// --- Exploded View ---
const motion = { exploded: false, explodeCurrent: 0, explodeTarget: 0 };
function applyExplode(e) {
  for (const face of FACES) {
    const fa = faceAssemblies[face];
    if (!fa) continue;
    const dist = (face === 'top' || face === 'bottom') ? 0.048 : 0.042;
    fa.holder.position.copy(fa.basePos).addScaledVector(fa.explodeDir, e * dist);
    fa.artObj.group.position.z = TH + 0.0001 + e * 0.016;
    fa.outerMesh.position.z = TH + e * 0.032;
  }
  for (const b of layout.buttons) {
    const slot = buttonSlots[b.id];
    if (slot) slot.group.position.y = slot.group.userData.baseY + e * 0.095;
  }
  if (jlfRig) jlfRig.group.position.y = e * 0.048;
  if (modulesGroup) modulesGroup.position.y = e * 0.048;
  if (pcbGroup) {
    const dir = layout.pcb?.mount_surface === 'bottom' ? -1 : 1;
    pcbGroup.position.y = e * 0.048 * dir;
  }
  updateSelectionRings();
}

function updateSelectionRings() {
  while (selectionRings.children.length) selectionRings.remove(selectionRings.children[0]);
  if (state.step !== 3) return;
  const ids = getTargetButtonIds();
  const mat = new THREE.MeshBasicMaterial({ color: 0xffd000, side: THREE.DoubleSide });
  for (const id of ids) {
    const slot = buttonSlots[id];
    if (!slot) continue;
    let ring;
    if (slot.meta.kind === 'mx') {
      const outer = roundedRectShape(0.0215, 0.0215, 0.002);
      punchRect(outer, 0, 0, 0.0185, 0.0185);
      ring = new THREE.Mesh(new THREE.ShapeGeometry(outer), mat);
    } else {
      const rIn = slot.meta.size_mm === 24 ? 0.0140 : 0.0175;
      const rOut = slot.meta.size_mm === 24 ? 0.0158 : 0.0195;
      ring = new THREE.Mesh(new THREE.RingGeometry(rIn, rOut, 36), mat);
    }
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(slot.meta.x * MM, slot.group.position.y + (slot.meta.kind === 'mx' ? 0.0125 : 0.004), slot.meta.z * MM);
    selectionRings.add(ring);
  }
}

function getTargetButtonIds() {
  if (state.btnTarget === 'all') return layout.buttons.map(b => b.id);
  if (state.btnTarget.startsWith('btn:')) {
    const id = state.btnTarget.slice(4);
    return buttonSlots[id] ? [id] : layout.buttons.map(b => b.id);
  }
  return layout.buttons.filter(b => b.group === state.btnTarget).map(b => b.id);
}

// --- UI Renderers ---
function renderUsbPresetButtons() {
  const wrap = document.getElementById('neutrik-pos-row');
  const presets = layout.usb_presets ?? [-125, -85, -45, 45, 85, 125];
  const labels = t('usbPosLabels');
  if (!presets.includes(state.usbPos)) {
    // Pick nearest preset to current usbPos
    state.usbPos = presets.reduce((best, x) => Math.abs(x - state.usbPos) < Math.abs(best - state.usbPos) ? x : best, presets[1] ?? presets[0]);
  }
  wrap.innerHTML = '';
  presets.forEach((pos, idx) => {
    const btn = document.createElement('button');
    btn.className = 'pill-btn' + (pos === state.usbPos ? ' active' : '');
    btn.dataset.npos = String(pos);
    btn.textContent = labels[idx] ?? `${pos} mm`;
    btn.onclick = () => {
      state.usbPos = pos;
      syncModuleControlsUI();
      rebuildSideWallsAndModules();
      glideCamera('back');
    };
    wrap.appendChild(btn);
  });
}

function syncLayoutSpecificUI() {
  const fr = getActiveFrame();
  document.getElementById('viewer-model').textContent = `${model.enclosureShort} · ${loc(model.layoutName)}`;
  document.title = `${t('pageTitle')} — ${model.enclosureShort} ${loc(model.layoutName)}`;
  encSelect.value = model.enclosure;
  populateLayoutDropdown(model.enclosure, model.layoutId);

  const boltsCard = document.getElementById('bolts-card');
  if (boltsCard) boltsCard.classList.toggle('hidden-block', fr.isBr);
  if (fr.isBr) state.bolts = 'silver';
  const boltsH = document.getElementById('bolts-heading');
  if (boltsH) boltsH.textContent = t('boltsTitle');

  // Lever card visibility + Step 4 label
  const hasLever = !!layout.lever;
  document.getElementById('lever-card').classList.toggle('hidden-block', !hasLever);
  document.getElementById('step-hardware-label').textContent = hasLever ? t('stepHardware') : t('stepModules');

  // Directions button visibility in Step 3
  const hasDirs = layout.buttons.some(b => b.group === 'directions');
  document.getElementById('btn-grp-dir').classList.toggle('hidden-block', !hasDirs);
  if (state.btnTarget === 'directions' && !hasDirs) state.btnTarget = 'all';
  if (state.btnTarget.startsWith('btn:') && !buttonSlots[state.btnTarget.slice(4)]) state.btnTarget = 'all';

  document.querySelectorAll('#btn-group-row .pill-btn').forEach(b => b.classList.toggle('active', b.dataset.target === state.btnTarget));
  updateButtonTargetHeader();
  renderUsbPresetButtons();
  syncModuleControlsUI();
  renderFaceArtUI();
  renderButtonSwatches();
  if (hasLever) renderLeverSwatches();
  if (state.step === 5) updateReview();
}

function updateButtonTargetHeader() {
  const ids = getTargetButtonIds();
  const labelEl = document.getElementById('btn-target-label');
  if (state.btnTarget === 'all') labelEl.textContent = `${t('grpAll')} (${ids.length})`;
  else if (state.btnTarget.startsWith('btn:')) labelEl.textContent = state.btnTarget.slice(4);
  else {
    const activeBtn = document.querySelector(`#btn-group-row .pill-btn[data-target="${state.btnTarget}"]`);
    labelEl.textContent = activeBtn ? `${activeBtn.textContent} (${ids.length})` : `${ids.length}`;
  }
  const allMx = ids.length > 0 && ids.every(id => buttonSlots[id]?.meta.kind === 'mx');
  document.getElementById('btn-part-tabs').classList.toggle('hidden-block', allMx);
  document.getElementById('btn-part-heading').textContent = allMx ? t('btnPartKeycap') : t('btnPartTitle');
  if (allMx) state.btnPart = 'plunger';
}

function renderAcrylicSwatches() {
  const catRow = document.getElementById('acrylic-cat-row');
  if (catRow) catRow.classList.toggle('hidden-block', state.frame === 'br');
  const wrap = document.getElementById('acrylic-swatches');
  wrap.innerHTML = '';
  const items = state.frame === 'br'
    ? BR_ACRYLIC_ITEMS
    : ACRYLIC_ITEMS.filter(a => a.cat === state.acrylicCat);
  for (const item of items) {
    const b = document.createElement('button');
    b.className = 'swatch' + (item.css ? ' ' + item.css : '') + (item.code === state.acrylic.code ? ' active' : '');
    if (!item.css) b.style.background = item.hex;
    b.title = state.frame === 'br' ? loc(item) : `${item.code} — ${loc(item)}`;
    b.onclick = () => {
      state.acrylic = item;
      renderAcrylicSwatches();
      applyCaseMaterials();
    };
    wrap.appendChild(b);
  }
}

function renderFaceArtUI() {
  const f = state.activeFace;
  const fa = faceAssemblies[f];
  if (!fa) return;
  const fState = state.faces[f];
  document.querySelectorAll('#art-face-grid .pill-btn').forEach(b => b.classList.toggle('active', b.dataset.face === f));
  document.getElementById('face-dims-tag').textContent = `${fa.wMm} × ${fa.hMm} mm`;
  document.getElementById('face-mode-heading').textContent = `${t('stepArt')} · ${t(FACE_KEY[f])}`;
  document.querySelectorAll('#face-art-mode-row .pill-btn').forEach(b => b.classList.toggle('active', b.dataset.artMode === fState.mode));
  document.getElementById('face-custom-wrap').classList.toggle('hidden-block', fState.mode !== 'custom');
  const pxW = Math.round((fa.wMm / 25.4) * 300);
  const pxH = Math.round((fa.hMm / 25.4) * 300);
  document.getElementById('face-dims-note').textContent = t('artDims300').replace('{w}', fa.wMm).replace('{h}', fa.hMm).replace('{pw}', pxW).replace('{ph}', pxH);
  const statusText = fState.mode === 'default' ? t('artDefault')
    : fState.mode === 'none' ? t('artNone')
    : fState.fileName ? `${t('artCustomShort')} · ${fState.fileName}` : t('artCustomShort');
  document.getElementById('face-art-status').lastElementChild.textContent = statusText;
}

function renderButtonSwatches() {
  updateButtonTargetHeader();
  const wrap = document.getElementById('btn-swatches');
  wrap.innerHTML = '';
  const ids = getTargetButtonIds();
  const vals = ids.map(id => state.buttons[id]?.[state.btnPart] ?? 'white');
  const same = vals.length && vals.every(v => v === vals[0]) ? vals[0] : null;
  for (const c of ARCADE_COLORS) {
    const b = document.createElement('button');
    b.className = 'swatch' + (c.clear ? ' clear-swatch' : '') + (same === c.id ? ' active' : '');
    if (!c.clear) b.style.background = c.hex;
    b.title = loc(c);
    b.onclick = () => {
      for (const id of ids) {
        if (state.buttons[id]) state.buttons[id][state.btnPart] = c.id;
      }
      if (state.btnTarget === 'all') state.defaultBtnColors[state.btnPart] = c.id;
      applyAllButtonMaterials();
      renderButtonSwatches();
    };
    wrap.appendChild(b);
  }
  const spec = ARCADE_COLORS.find(c => c.id === same);
  document.getElementById('btn-color-info').lastElementChild.textContent = spec ? loc(spec) : t('mixed');
}

function renderLeverSwatches() {
  const wrap = document.getElementById('lever-swatches');
  wrap.innerHTML = '';
  const cur = state.lever[state.leverPart];
  for (const c of ARCADE_COLORS) {
    const b = document.createElement('button');
    b.className = 'swatch' + (c.clear ? ' clear-swatch' : '') + (cur === c.id ? ' active' : '');
    if (!c.clear) b.style.background = c.hex;
    b.title = loc(c);
    b.onclick = () => {
      state.lever[state.leverPart] = c.id;
      applyLeverMaterials();
      renderLeverSwatches();
    };
    wrap.appendChild(b);
  }
  const spec = ARCADE_COLORS.find(c => c.id === cur);
  document.getElementById('lever-color-info').lastElementChild.textContent = spec ? loc(spec) : '';
}

function renderSideBtnSwatches() {
  const wrap = document.getElementById('side-btn-swatches');
  wrap.innerHTML = '';
  for (const c of ARCADE_COLORS) {
    const b = document.createElement('button');
    b.className = 'swatch' + (c.clear ? ' clear-swatch' : '') + (state.sideBtnColor === c.id ? ' active' : '');
    if (!c.clear) b.style.background = c.hex;
    b.title = loc(c);
    b.onclick = () => {
      state.sideBtnColor = c.id;
      renderSideBtnSwatches();
      rebuildSideWallsAndModules();
    };
    wrap.appendChild(b);
  }
}

function updateReview() {
  const cName = id => loc(ARCADE_COLORS.find(c => c.id === id) ?? ARCADE_COLORS[0]);
  const artFaces = FACES.filter(f => state.faces[f].mode !== 'none').map(f => `${t(FACE_KEY[f])}: ${state.faces[f].mode === 'custom' ? (state.faces[f].fileName || t('artCustomShort')) : t('artDefault')}`);
  const neutrikTxt = state.neutrikType === 'none'
    ? t('optNone')
    : state.neutrikType === 'hole'
    ? `${t('usbHoleOnly')} (x=${state.usbPos}mm)`
    : `${state.neutrikType === 'usbb' ? 'USB-B' : 'USB-C'} (${state.neutrikFinish === 'silver' ? t('colorSilver') : t('colorBlack')}, x=${state.usbPos}mm)`;
  const rockerTxt = state.rockers === 0
    ? '0'
    : `${state.rockers}× 20 mm (${state.rockerType === '3way' ? t('rocker3Way') : t('rocker2Way')} · ${t(FACE_KEY[state.rockerSide])})`;
  const totalSide = SIDE_WALLS.reduce((s, w) => s + (state.sideButtons[w] || 0), 0);
  const sideSummary = totalSide === 0
    ? '0'
    : `${totalSide}× 24 mm (${SIDE_WALLS.filter(w => state.sideButtons[w] > 0).map(w => `${t(FACE_KEY[w])}:${state.sideButtons[w]}`).join(', ')})`;

  const fr = getActiveFrame();
  const rows = [
    [t('sumModel'), `${model.enclosureName} · ${loc(model.layoutName)} (${D.width}×${D.depth}×${fr.total_height} mm)`],
    [t('sumControls'), loc(model.description)],
    [t('sumCase'), `${state.acrylic.code} · ${loc(state.acrylic)} · ${state.bolts === 'black' ? t('colorBlack') : t('colorSilver')} · ${state.feet ? t('feetOn') : t('feetOff')}`],
    [t('sumFrame'), fr.isBr ? t('sumFrameValBr') : t('sumFrameVal')],
  ];
  if (layout.lever) {
    const topLabel = state.lever.topType === 'battop' ? t('styleBattop') : t('styleBalltop');
    rows.push([t('sumLever'), `${topLabel}: ${cName(state.lever.balltop)} / ${cName(state.lever.dustwasher)} / ${cName(state.lever.shaft)}`]);
  }
  rows.push(
    [t('sumModules'), `USB: ${neutrikTxt} · Rockers: ${rockerTxt} · Lat.: ${sideSummary}`],
    [t('sumArt'), artFaces.length ? artFaces.join(' · ') : t('artNone')],
  );

  document.getElementById('build-summary').replaceChildren(...rows.flatMap(([k, v]) => {
    const dt = document.createElement('dt'); dt.textContent = k;
    const dd = document.createElement('dd'); dd.textContent = v;
    return [dt, dd];
  }));
}

function goToStep(stepNum) {
  state.step = Math.max(1, Math.min(5, stepNum));
  document.querySelectorAll('.step-tab').forEach(tab => tab.classList.toggle('active', Number(tab.dataset.step) === state.step));
  document.querySelectorAll('.step-pane').forEach(p => p.classList.toggle('active', Number(p.dataset.pane) === state.step));
  document.getElementById('btn-prev-step').style.visibility = state.step === 1 ? 'hidden' : 'visible';
  document.getElementById('btn-next-step').classList.toggle('hidden-block', state.step === 5);
  document.getElementById('download-build').classList.toggle('hidden-block', state.step !== 5);
  if (state.step === 3) glideCamera('top');
  else if (state.step === 4) glideCamera(layout.lever ? 'hero' : 'back');
  else if (state.step === 5) updateReview();
  updateSelectionRings();
}

// --- Live Switching Between Enclosures & Layouts ---
async function switchToModel(targetItem, instantCam = false) {
  if (!targetItem) return;
  model = targetItem;
  layout = await fetchLayout(model);
  updateDimensionGlobals();
  syncButtonsStateForLayout(true);

  if (layout.lever && !state.lever.topOverridden) {
    state.lever.topType = layout.lever.default_top || 'balltop';
  }
  if (!layout.usb_presets?.includes(state.usbPos)) {
    state.usbPos = layout.usb_default_x ?? layout.usb_presets?.[1] ?? -85;
  }

  rebuildEntireModel();
  syncLayoutSpecificUI();
  updateSelectionRings();

  // Keep URL synced without reloading
  const url = new URL(location.href);
  url.searchParams.set('model', model.id);
  url.searchParams.delete('enclosure');
  history.replaceState(null, '', url.href);

  if (instantCam) glideCamera('hero', true);
}

encSelect.onchange = async () => {
  const next = populateLayoutDropdown(encSelect.value, model.layoutId);
  await switchToModel(next, false);
};
laySelect.onchange = async () => {
  if (laySelect.value === '__byo__') {
    const target = new URL('./big-byo.html', location.href);
    if (LANG === 'en') target.searchParams.set('lang', 'en');
    location.href = target.href;
    return;
  }
  const next = catalog.find(m => m.enclosure === encSelect.value && m.layoutId === laySelect.value);
  await switchToModel(next, false);
};

// --- Face 1:1 mm SVG Template Export ---
function downloadFaceTemplateSVG() {
  const fr = getActiveFrame();
  const f = state.activeFace;
  const fa = faceAssemblies[f];
  const Wmm = fa.wMm, Hmm = fa.hMm;
  const cx = Wmm / 2, cy = Hmm / 2;
  const holes = [];
  const boltR = fr.isBr ? '2.20' : '1.60';
  if (f === 'top' || f === 'bottom') {
    for (const p of fr.top_bolts) holes.push(`<circle cx="${(cx + p.x).toFixed(2)}" cy="${(cy + p.z).toFixed(2)}" r="${boltR}" />`);
    if (f === 'top') {
      for (const b of layout.buttons) {
        if (b.kind === 'mx') {
          const s = b.outer_hole_mm;
          holes.push(`<rect x="${(cx + b.x - s / 2).toFixed(2)}" y="${(cy + b.z - s / 2).toFixed(2)}" width="${s.toFixed(2)}" height="${s.toFixed(2)}" />`);
        } else {
          holes.push(`<circle cx="${(cx + b.x).toFixed(2)}" cy="${(cy + b.z).toFixed(2)}" r="${(b.outer_hole_mm / 2).toFixed(2)}" />`);
        }
      }
      if (layout.lever) {
        holes.push(`<circle cx="${(cx + layout.lever.x).toFixed(2)}" cy="${(cy + layout.lever.z).toFixed(2)}" r="${(layout.lever.shaft_hole_mm / 2).toFixed(2)}" />`);
      }
    }
  } else {
    const isWide = f === 'front' || f === 'back';
    const boltXs = isWide ? fr.side_bolt_xs_front_back : fr.side_bolt_xs_left_right;
    for (const px of boltXs) {
      for (const py of fr.side_bolt_y_offsets_mm) {
        holes.push(`<circle cx="${(cx + px).toFixed(2)}" cy="${(cy + py).toFixed(2)}" r="${boltR}" />`);
      }
    }
  }
  const rx = (f === 'top' || f === 'bottom') ? layout.corner_radius_mm : 0;
  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${Wmm}mm" height="${Hmm}mm" viewBox="0 0 ${Wmm} ${Hmm}">
  <g fill="none" stroke="#ff0000" stroke-width="0.25"><rect x="0" y="0" width="${Wmm}" height="${Hmm}" rx="${rx}" ry="${rx}" /></g>
  <g fill="none" stroke="#0066ff" stroke-width="0.25">${holes.join('')}</g>
</svg>`;
  const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a'); a.download = `${model.id}-${f}-gabarito.svg`; a.href = url; a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  showToast(t('toastTemplate'));
}

// --- Presets ---
const PRESETS = {
  padrao:        { acrylic: 'UA-000',   topArt: 'default', botArt: 'default', rim: 'white', plunger: 'white',  ball: 'yellow', dust: 'black', shaft: 'black' },
  preto_matte:   { acrylic: 'UA-BM502', topArt: 'none',    botArt: 'none',    rim: 'black', plunger: 'black',  ball: 'black',  dust: 'black', shaft: 'black' },
  transparente:  { acrylic: 'UA-000',   topArt: 'none',    botArt: 'none',    rim: 'white', plunger: 'white',  ball: 'white',  dust: 'black', shaft: 'black' },
  vermelho_fume: { acrylic: 'UA-314',   topArt: 'none',    botArt: 'none',    rim: 'black', plunger: 'red',    ball: 'red',    dust: 'black', shaft: 'black' },
};
function applyPreset(name, silent = false) {
  const p = PRESETS[name];
  if (!p) return;
  const targetCode = (name === 'padrao' && state.frame === 'br') ? 'MDF-BLK'
    : (name === 'vermelho_fume' && state.frame === 'br') ? 'UA-BM502'
    : p.acrylic;
  state.acrylic = findCaseMaterial(targetCode) ?? getCasePalette()[0];
  ensureValidCaseMaterialForFrame();
  const botMode = (name === 'padrao' && state.frame === 'br') ? 'none' : p.botArt;
  for (const f of FACES) state.faces[f].mode = f === 'top' ? p.topArt : f === 'bottom' ? botMode : 'none';
  state.defaultBtnColors = { rim: p.rim, plunger: p.plunger };
  for (const b of layout.buttons) state.buttons[b.id] = { rim: p.rim, plunger: p.plunger };
  state.lever.balltop = p.ball;
  state.lever.dustwasher = p.dust;
  state.lever.shaft = p.shaft;
  document.querySelectorAll('#preset-grid .preset-btn').forEach(b => b.classList.toggle('active', b.dataset.preset === name));
  document.querySelectorAll('#acrylic-cat-row .pill-btn').forEach(b => b.classList.toggle('active', b.dataset.acat === state.acrylicCat));
  renderAcrylicSwatches();
  for (const f of FACES) applyFaceArtwork(f);
  renderFaceArtUI();
  applyAllButtonMaterials();
  renderButtonSwatches();
  applyLeverMaterials();
  renderLeverSwatches();
  if (!silent) showToast(t('toastPreset'));
}

// --- Raycasting (click any 3D button or MX keycap) ---
const raycaster = new THREE.Raycaster(), pointer = new THREE.Vector2();
let downPos = { x: 0, y: 0 };
canvas.addEventListener('pointerdown', e => { downPos = { x: e.clientX, y: e.clientY }; });
canvas.addEventListener('pointerup', e => {
  if (Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y) > 5) return;
  const rect = canvas.getBoundingClientRect();
  pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
  pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
  raycaster.setFromCamera(pointer, camera);
  const hits = raycaster.intersectObjects(clickableTargets, false);
  if (!hits.length) return;
  const hit = hits[0].object;
  if (hit.userData.pickType === 'button') {
    state.btnTarget = `btn:${hit.userData.pickId}`;
    state.btnPart = hit.userData.pickPart || state.btnPart;
    document.querySelectorAll('#btn-group-row .pill-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('#btn-part-tabs .seg-tab').forEach(b => b.classList.toggle('active', b.dataset.part === state.btnPart));
    renderButtonSwatches();
    if (state.step !== 3) goToStep(3); else updateSelectionRings();
  }
});

// --- Event Wiring ---
document.querySelectorAll('.step-tab').forEach(tab => tab.onclick = () => goToStep(Number(tab.dataset.step)));
document.getElementById('btn-prev-step').onclick = () => goToStep(state.step - 1);
document.getElementById('btn-next-step').onclick = () => goToStep(state.step + 1);
document.querySelectorAll('.cam-btn').forEach(b => b.onclick = () => glideCamera(b.dataset.cam));
document.querySelectorAll('#preset-grid .preset-btn').forEach(b => b.onclick = () => applyPreset(b.dataset.preset));
document.querySelectorAll('#acrylic-cat-row .pill-btn').forEach(b => {
  b.onclick = () => {
    state.acrylicCat = b.dataset.acat;
    document.querySelectorAll('#acrylic-cat-row .pill-btn').forEach(x => x.classList.toggle('active', x === b));
    renderAcrylicSwatches();
  };
});

document.querySelectorAll('#art-face-grid .pill-btn').forEach(b => {
  b.onclick = () => {
    state.activeFace = b.dataset.face;
    renderFaceArtUI();
    glideCamera(FACE_CAM[state.activeFace]);
  };
});
document.querySelectorAll('#face-art-mode-row .pill-btn').forEach(b => {
  b.onclick = () => {
    state.faces[state.activeFace].mode = b.dataset.artMode;
    applyFaceArtwork(state.activeFace);
    renderFaceArtUI();
  };
});
document.getElementById('upload-face-art').onchange = async e => {
  const file = e.target.files?.[0]; e.target.value = '';
  if (!file) return;
  const url = URL.createObjectURL(file);
  try {
    const img = await loadImage(url);
    state.faces[state.activeFace].customImg = img;
    state.faces[state.activeFace].fileName = file.name;
    state.faces[state.activeFace].mode = 'custom';
    applyFaceArtwork(state.activeFace);
    renderFaceArtUI();
  } catch { showToast(t('toastInvalidArt')); }
  finally { URL.revokeObjectURL(url); }
};
document.getElementById('btn-face-template').onclick = downloadFaceTemplateSVG;

document.querySelectorAll('#btn-group-row .pill-btn').forEach(b => {
  b.onclick = () => {
    state.btnTarget = b.dataset.target;
    document.querySelectorAll('#btn-group-row .pill-btn').forEach(x => x.classList.toggle('active', x === b));
    renderButtonSwatches();
    updateSelectionRings();
  };
});
document.querySelectorAll('#btn-part-tabs .seg-tab').forEach(b => {
  b.onclick = () => {
    state.btnPart = b.dataset.part;
    document.querySelectorAll('#btn-part-tabs .seg-tab').forEach(x => x.classList.toggle('active', x === b));
    renderButtonSwatches();
  };
});
document.querySelectorAll('#lever-top-row .seg-tab').forEach(b => {
  b.onclick = () => {
    state.lever.topType = b.dataset.ltop;
    state.lever.topOverridden = true;
    applyLeverMaterials();
  };
});
document.querySelectorAll('#lever-part-tabs .seg-tab').forEach(b => {
  b.onclick = () => {
    state.leverPart = b.dataset.lpart;
    document.querySelectorAll('#lever-part-tabs .seg-tab').forEach(x => x.classList.toggle('active', x === b));
    renderLeverSwatches();
  };
});

function syncModuleControlsUI() {
  document.querySelectorAll('#neutrik-type-row .pill-btn').forEach(x => x.classList.toggle('active', x.dataset.ntype === state.neutrikType));
  document.querySelectorAll('#neutrik-finish-row .seg-tab').forEach(x => x.classList.toggle('active', x.dataset.nfinish === state.neutrikFinish));
  document.querySelectorAll('#neutrik-pos-row .pill-btn').forEach(x => x.classList.toggle('active', Number(x.dataset.npos) === state.usbPos));
  document.getElementById('neutrik-finish-wrap').classList.toggle('hidden-block', state.neutrikType === 'none' || state.neutrikType === 'hole');
  document.getElementById('neutrik-pos-wrap').classList.toggle('hidden-block', state.neutrikType === 'none');
  document.querySelectorAll('#rocker-row .pill-btn').forEach(x => x.classList.toggle('active', Number(x.dataset.rockers) === state.rockers));
  document.querySelectorAll('#rocker-type-row .seg-tab').forEach(x => x.classList.toggle('active', x.dataset.rtype === state.rockerType));
  document.querySelectorAll('#rocker-side-row .pill-btn').forEach(x => x.classList.toggle('active', x.dataset.rside === state.rockerSide));
  document.querySelectorAll('#rocker-pos-row .pill-btn').forEach(x => x.classList.toggle('active', x.dataset.rpos === state.rockerPos));
  document.getElementById('rocker-opts-wrap').classList.toggle('hidden-block', state.rockers === 0);

  const totalSide = SIDE_WALLS.reduce((s, w) => s + (state.sideButtons[w] || 0), 0);
  document.getElementById('side-btns-count').textContent = `${totalSide} / 6`;
  for (const w of SIDE_WALLS) {
    const el = document.querySelector(`[data-scount="${w}"]`);
    if (el) el.textContent = String(state.sideButtons[w] || 0);
  }
}

document.querySelectorAll('#bolts-row .seg-tab').forEach(b => {
  b.onclick = () => { if (state.frame === 'br') return; state.bolts = b.dataset.bolts; applyBoltMaterial(); };
});
document.querySelectorAll('#feet-row .seg-tab').forEach(b => {
  b.onclick = () => { state.feet = b.dataset.feet === 'on'; applyFeetVisibility(); };
});
document.querySelectorAll('#neutrik-type-row .pill-btn').forEach(b => {
  b.onclick = () => { state.neutrikType = b.dataset.ntype; syncModuleControlsUI(); rebuildSideWallsAndModules(); glideCamera('back'); };
});
document.querySelectorAll('#neutrik-finish-row .seg-tab').forEach(b => {
  b.onclick = () => { state.neutrikFinish = b.dataset.nfinish; syncModuleControlsUI(); rebuildSideWallsAndModules(); glideCamera('back'); };
});
document.querySelectorAll('#rocker-row .pill-btn').forEach(b => {
  b.onclick = () => { state.rockers = Number(b.dataset.rockers); syncModuleControlsUI(); rebuildSideWallsAndModules(); glideCamera(FACE_CAM[state.rockerSide] || 'back'); };
});
document.querySelectorAll('#rocker-type-row .seg-tab').forEach(b => {
  b.onclick = () => { state.rockerType = b.dataset.rtype; syncModuleControlsUI(); rebuildSideWallsAndModules(); glideCamera(FACE_CAM[state.rockerSide] || 'back'); };
});
document.querySelectorAll('#rocker-side-row .pill-btn').forEach(b => {
  b.onclick = () => { state.rockerSide = b.dataset.rside; syncModuleControlsUI(); rebuildSideWallsAndModules(); glideCamera(FACE_CAM[state.rockerSide] || 'back'); };
});
document.querySelectorAll('#rocker-pos-row .pill-btn').forEach(b => {
  b.onclick = () => { state.rockerPos = b.dataset.rpos; syncModuleControlsUI(); rebuildSideWallsAndModules(); glideCamera(FACE_CAM[state.rockerSide] || 'back'); };
});
document.querySelectorAll('.step-minus').forEach(b => {
  b.onclick = () => {
    const w = b.dataset.swall;
    if ((state.sideButtons[w] || 0) <= 0) return;
    state.sideButtons[w]--;
    syncModuleControlsUI();
    rebuildSideWallsAndModules();
    glideCamera(FACE_CAM[w] || 'back');
  };
});
document.querySelectorAll('.step-plus').forEach(b => {
  b.onclick = () => {
    const w = b.dataset.swall;
    const total = SIDE_WALLS.reduce((s, k) => s + (state.sideButtons[k] || 0), 0);
    const maxWall = (w === 'left' || w === 'right') ? 3 : 6;
    if (total >= 6 || (state.sideButtons[w] || 0) >= maxWall) return;
    state.sideButtons[w]++;
    syncModuleControlsUI();
    rebuildSideWallsAndModules();
    glideCamera(FACE_CAM[w] || 'back');
  };
});

document.getElementById('btn-inside').onclick = () => {
  motion.exploded = !motion.exploded;
  motion.explodeTarget = motion.exploded ? 0.8 : 0.0;
  document.getElementById('btn-inside').classList.toggle('active', motion.exploded);
  document.getElementById('btn-inside').textContent = motion.exploded ? t('assemble') : t('viewInside');
  glideCamera(motion.exploded ? 'inside' : 'hero');
};

document.getElementById('btn-snapshot').onclick = () => {
  selectionRings.visible = false;
  renderer.render(scene, camera);
  const a = document.createElement('a');
  a.download = `ultra-arcade-${model.id}.png`;
  a.href = canvas.toDataURL('image/png');
  a.click();
  selectionRings.visible = true;
  showToast(t('toastPng'));
};

document.getElementById('download-build').onclick = () => {
  selectionRings.visible = false;
  renderer.render(scene, camera);
  const a = document.createElement('a');
  a.download = `ultra-arcade-${model.id}-ficha.png`;
  a.href = canvas.toDataURL('image/png');
  a.click();
  selectionRings.visible = true;
  showToast(t('toastSheet'));
};

document.getElementById('btn-share').onclick = async () => {
  const payload = {
    m: model.id, fr: state.frame, a: state.acrylic.code, bl: state.bolts, ft: state.feet ? 1 : 0, b: state.buttons, l: state.lever,
    nt: state.neutrikType, nf: state.neutrikFinish, up: state.usbPos,
    r: state.rockers, rt: state.rockerType, rs: state.rockerSide, rp: state.rockerPos,
    sb: state.sideButtons, sc: state.sideBtnColor,
    f: Object.fromEntries(FACES.map(k => [k, state.faces[k].mode === 'custom' ? 'none' : state.faces[k].mode])),
  };
  const url = new URL(location.href);
  url.searchParams.set('model', model.id);
  url.hash = '#big=' + btoa(JSON.stringify(payload));
  history.replaceState(null, '', url.href);
  try { await navigator.clipboard.writeText(location.href); showToast(t('toastShareCopied')); }
  catch { showToast(t('toastShareUrl')); }
};

// --- Resize & Render Loop ---
function resize() {
  const wrap = document.getElementById('viewport-wrap');
  const w = wrap.clientWidth, h = wrap.clientHeight;
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  renderer.setSize(w, h, false);
}
window.addEventListener('resize', resize);
resize();

renderer.setAnimationLoop(() => {
  if (camAnim) {
    const p = Math.min(1, (performance.now() - camAnim.startedAt) / 720);
    const e = p * p * (3 - 2 * p);
    orbit.set(
      THREE.MathUtils.lerp(camAnim.from.radius, camAnim.to.radius, e),
      THREE.MathUtils.lerp(camAnim.from.phi, camAnim.to.phi, e),
      camAnim.from.theta + camAnim.turn * e
    );
    controls.target.lerpVectors(camAnim.fromTarget, camAnim.toTarget, e);
    camera.position.copy(controls.target).add(camOff.setFromSpherical(orbit));
    if (p === 1) camAnim = null;
  }
  if (Math.abs(motion.explodeCurrent - motion.explodeTarget) > 0.002) {
    motion.explodeCurrent = THREE.MathUtils.lerp(motion.explodeCurrent, motion.explodeTarget, 0.08);
    applyExplode(motion.explodeCurrent);
  }
  controls.update();
  renderer.render(scene, camera);
});

function applyShareConfigIfPresent() {
  if (!location.hash.startsWith('#big=')) return false;
  try {
    const p = JSON.parse(atob(location.hash.slice(5)));
    if (p.a) {
      const found = findCaseMaterial(p.a);
      if (found) { state.acrylic = found; ensureValidCaseMaterialForFrame(); }
    }
    if (p.b && typeof p.b === 'object') {
      for (const b of layout.buttons) {
        if (p.b[b.id]) {
          state.buttons[b.id] = {
            rim: p.b[b.id].rim || 'black',
            plunger: p.b[b.id].plunger || 'white',
          };
        }
      }
    }
    if (p.l && typeof p.l === 'object') {
      state.lever = {
        topType: p.l.topType === 'battop' ? 'battop' : (layout.lever?.default_top || 'balltop'),
        topOverridden: !!p.l.topOverridden,
        balltop: p.l.balltop || 'yellow',
        dustwasher: p.l.dustwasher || 'black',
        shaft: p.l.shaft || 'black',
      };
    }
    if (state.frame !== 'br' && (p.bl === 'black' || p.bl === 'silver')) state.bolts = p.bl;
    if (typeof p.ft === 'number') state.feet = !!p.ft;
    if (typeof p.nt === 'string' && ['usbc', 'usbb', 'hole', 'none'].includes(p.nt)) state.neutrikType = p.nt;
    if (typeof p.nf === 'string' && ['black', 'silver'].includes(p.nf)) state.neutrikFinish = p.nf;
    if (typeof p.up === 'number') state.usbPos = p.up;
    if (typeof p.r === 'number' && [0, 1, 2].includes(p.r)) state.rockers = p.r;
    if (typeof p.rt === 'string' && ['2way', '3way'].includes(p.rt)) state.rockerType = p.rt;
    if (typeof p.rs === 'string' && SIDE_WALLS.includes(p.rs)) state.rockerSide = p.rs;
    if (typeof p.rp === 'string' && ['left', 'center', 'right'].includes(p.rp)) state.rockerPos = p.rp;
    if (p.sb && typeof p.sb === 'object') {
      for (const w of SIDE_WALLS) state.sideButtons[w] = Number(p.sb[w]) || 0;
    }
    if (typeof p.sc === 'string') state.sideBtnColor = p.sc;
    if (p.f && typeof p.f === 'object') {
      for (const f of FACES) {
        if (p.f[f] === 'default' || p.f[f] === 'none') state.faces[f].mode = p.f[f];
      }
    }
    document.querySelectorAll('#preset-grid .preset-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('#acrylic-cat-row .pill-btn').forEach(b => b.classList.toggle('active', b.dataset.acat === state.acrylicCat));
    rebuildEntireModel();
    syncLayoutSpecificUI();
    renderAcrylicSwatches();
    renderSideBtnSwatches();
    return true;
  } catch {
    return false;
  }
}

// Boot
if (layout.lever) state.lever.topType = layout.lever.default_top || 'balltop';
rebuildEntireModel();
syncLayoutSpecificUI();
renderSideBtnSwatches();
if (!applyShareConfigIfPresent()) {
  applyPreset('padrao', true);
}
glideCamera('hero', true);
document.getElementById('loading-overlay').classList.add('hidden');

// Expose tiny debug hook for automated preview capture / testing
window.__BIG_BUILDER__ = {
  getState: () => ({ model: model.id, enclosure: model.enclosure, layoutId: model.layoutId, frame: state.frame, totalHeight: getActiveFrame().total_height, cornerBlocks: cornerBlockMeshes.length / 3, buttons: layout.buttons.length, hasLever: !!layout.lever, topType: state.lever.topType }),
  setFrame: fr => {
    if (fr === 'br' || fr === 'eu') {
      state.frame = fr;
      updateDimensionGlobals();
      rebuildEntireModel();
      syncLayoutSpecificUI();
    }
  },
  switchTo: async id => {
    const item = catalog.find(m => m.id === id);
    if (item) await switchToModel(item, true);
  },
  glideCamera,
  setExploded: on => {
    motion.exploded = !!on;
    motion.explodeTarget = on ? 0.8 : 0.0;
    motion.explodeCurrent = motion.explodeTarget;
    applyExplode(motion.explodeCurrent);
    glideCamera(on ? 'inside' : 'hero', true);
  },
  snapshotDataUrl: () => {
    selectionRings.visible = false;
    renderer.render(scene, camera);
    const url = canvas.toDataURL('image/jpeg', 0.90);
    selectionRings.visible = true;
    return url;
  },
};

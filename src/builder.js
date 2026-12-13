import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import {
  buildCustomLayoutFor3D,
  loadByoConfig,
  saveByoConfig,
  encodeByoCompact,
  decodeByoCompact,
  encodeBase64Json,
  decodeBase64Json,
  generateCutoutSVG,
  getEnclosureById,
  getButtonGeometry,
} from './byo-core.js';

// =========================================================================
// 1. I18N DICTIONARY (Switch LANG to 'en' for Ultra Arcade Europe later!)
// =========================================================================
const catalogUrl = new URL('../assets/controllers.json', import.meta.url);
const catalogResponse = await fetch(catalogUrl);
if (!catalogResponse.ok) {
  document.getElementById('loading-overlay').textContent = 'Não foi possível carregar os modelos.';
  throw new Error(`Controller catalog returned ${catalogResponse.status}`);
}
const catalog = await catalogResponse.json();
const pageParams = new URLSearchParams(location.search);
const urlLang = pageParams.get('lang');
const LANG = (urlLang === 'en') ? 'en' : 'pt-BR';

function resolveByoConfig() {
  if (location.hash.startsWith('#byo=')) {
    try {
      const decoded = decodeByoCompact(decodeBase64Json(location.hash.slice(5)));
      if (decoded) {
        saveByoConfig(decoded);
        return decoded;
      }
    } catch (e) { console.warn('Invalid #byo hash', e); }
  }
  if (location.hash.startsWith('#cfg=')) {
    try {
      const cfg = decodeBase64Json(location.hash.slice(5));
      if (cfg?.byo) {
        const decoded = decodeByoCompact(cfg.byo);
        if (decoded) {
          saveByoConfig(decoded);
          return decoded;
        }
      }
    } catch (e) { console.warn('Invalid #cfg byo hash', e); }
  }
  return loadByoConfig();
}

const isCustomByo = pageParams.get('model') === 'custom';
const byoConfig = isCustomByo ? resolveByoConfig() : null;
const byoEnclosure = byoConfig ? getEnclosureById(byoConfig.enclosureId) : null;
const model = isCustomByo ? {
  id: 'custom',
  name: LANG === 'en'
    ? `Build Your Own (${byoEnclosure.name.en})`
    : `Monte o Seu (${byoEnclosure.name.pt})`,
  customByo: true,
  byoConfig,
  rgbButtons: false,
  cropRearArtwork: true,
  artwork: {
    default: { front: 'Artwork_Front.png', back: 'Artwork_Back.png' },
    alternate: { front: 'Artwork_Alternate_Front.png', back: 'Artwork_Alternate_Back.png' },
  },
} : (catalog.find(entry => entry.id === pageParams.get('model')) ?? catalog[0]);

const I18N = {
  'pt-BR': {
    downloadBuild: 'Baixar ficha (PNG)',
    sheetTitle: 'Ficha de personalização',
    sheetOrderHelp: 'Baixe a ficha e anexe o PNG na página do produto. Para arte personalizada, envie também os arquivos originais.',
    sheetProductLink: 'Abrir página do produto',
    sheetDetails: 'Configuração',
    sheetCaps: 'Botões principais',
    sheetAux: 'Botões auxiliares',
    sheetArtwork: 'Arte e arquivos',
    sheetOriginals: 'Para produção, envie os arquivos de arte originais junto com esta ficha.',
    sheetCrop: 'Recorte frontal (zoom, deslocamento X/Y)',
    sheetSuccess: 'Ficha PNG gerada.',
    sheetError: 'Não foi possível gerar a ficha PNG.',
    sheetChicago: 'Porcas inferiores',
    sheetAuxWithout: 'Sem capas',
    stepReview: 'Revisão',
    hardware: 'Switches e compatibilidade',
    nativeCompatibility: 'PS3 / PS4 / PS5 Legacy / Switch / PC',
    switchType: 'Switch',
    switchBlue: 'Blue (Clique)',
    switchBrown: 'Brown (Tátil)',
    switchRed: 'Red (Silencioso)',
    rgbButtons: 'Botões LED RGB',
    nativePs5: 'Suporte a PS5 Nativo',
    nativeXbox: 'Suporte a Xbox Series Nativo',
    optionNo: 'Não',
    optionYes: 'Sim',
    buttonNotes: 'Observações',
    reviewBuild: 'Revise sua configuração',
    quantity: 'Quantidade',
    artCustom: 'Arte Customizada',
    material: 'Material da caixa',
    acrylicMaterial: 'Acrílico',
    matteAcrylic: 'Matte',
    opaqueAcrylic: 'Opaco',
    transparentAcrylic: 'Transparente',
    reviewSwitchNeeded: 'Selecione um switch em Detalhes.',
    reviewQuantityNeeded: 'Informe uma quantidade entre 1 e 99.',
    loading: 'Carregando prévia 3D...',
    pageTitle: 'Prévia 3D · Ultra Arcade',
    controllerModel: 'Modelo do controle',
    closeCrop: 'Fechar ajuste da arte',
    loadError: 'Não foi possível carregar a prévia 3D. Recarregue a página.',
    toastInvalidArt: 'Não foi possível abrir a imagem. Escolha um arquivo PNG ou JPG.',
    preview3d: 'Prévia 3D',
    viewInside: 'Ver por dentro',
    assemble: 'Montar',
    downloadPng: 'Baixar PNG',
    share: 'Compartilhar',
    viewportHint: 'Arraste para girar · Clique em qualquer botão ou auxiliar no 3D',
    camFront: 'Frente',
    camTop: 'Topo',
    camBack: 'Traseira',
    camUsb: 'USB',
    camSide: 'Perfil',
    stepCase: 'Caixa',
    stepArt: 'Arte',
    stepButtons: 'Botões',
    stepDetails: 'Detalhes',
    templatesTitle: 'Modelos Prontos',
    tplDefault: 'Padrão',
    tplAlt: 'Alternativo',
    tplBlack: 'Preto Matte',
    tplClear: 'Transparente',
    acrylicTitle: 'Acrílico da Caixa',
    catMatte: 'Matte / Opaco',
    catTrans: 'Transparente',
    catSpecial: 'Especiais',
    selectedLabel: 'Selecionado:',
    frontArtTitle: 'Arte Frontal',
    backArtTitle: 'Arte Traseira',
    artDefault: 'Arte Padrão',
    artAlternate: 'Arte Alternativa',
    artNone: 'Sem Arte',
    artCustomShort: 'Personalizada',
    downloadArtTemplate: 'Baixar gabarito da arte (SVG 1:1 mm)',
    artDims300: 'Tamanho real: {w} × {h} mm · 300 DPI: {pw} × {ph} px',
    toastArtTemplateSaved: 'Gabarito da arte (SVG 1:1 mm) salvo!',
    toastLoadingArt: 'Carregando imagem...',
    uploadFront: 'Enviar Arte Frontal (PNG / JPG)',
    uploadBack: 'Enviar Arte Traseira (PNG / JPG)',
    adjustCrop: 'Ajustar Recorte e Posição (2D)',
    whichButton: 'Qual botão personalizar?',
    grpDir: 'Direcionais',
    grpTop: 'Ação Sup.',
    grpBot: 'Ação Inf.',
    grpAll: 'Todos',
    grpRound: 'Redondos',
    grpWasd: 'WASD',
    capProfile: 'XVX / Womier · perfil baixo',
    btnTip: 'Dica: clique em qualquer botão direto no 3D para pintar individualmente.',
    capTypeColor: 'Tipo e Cor dos Botões',
    modeStd: 'Padrão',
    modeArt: 'Arte Interna',
    modePla: 'Impressão 3D (PLA)',
    uploadBtnArt: 'Enviar Arte p/ Botão Selecionado (PNG / JPG)',
    cropFromFront: 'Recortar da Arte Frontal',
    removeArt: 'Remover Arte',
    mixedButtons: 'Cores ou artes diferentes',
    toastShareCustom: 'Para compartilhar uma montagem com arte personalizada, baixe a prévia em PNG.',
    toastShareLocal: 'Nesta versão local, compartilhe a prévia em PNG.',
    innerArtLabel: 'Arte interna:',
    innerArtFrontCrop: 'Recorte da Arte Frontal',
    boltsTitle: 'Parafusos Superiores (M4 Allen)',
    boltSilver: 'Prata',
    boltBlack: 'Preto',
    boltsNote: 'A porca inferior (Chicago) é sempre prata.',
    tactTitle: 'Capas dos Botões Auxiliares',
    tactOn: 'Com capas',
    tactOff: 'Sem capas',
    tactAllBtn: 'Todos os {count} auxiliares',
    tactAllTag: 'Todos ({count})',
    tactTip: 'Clique em qualquer auxiliar no 3D ou nos botões A1–A6 acima para escolher cor individual.',
    colorBlack: 'Preto',
    colorClear: 'Transparente',
    colorWhite: 'Branco',
    colorRed: 'Vermelho',
    prevStep: '← Anterior',
    nextStep: 'Próximo →',
    backToStart: 'Início ↺',
    cropTitle: 'Ajustar Arte Frontal (arraste para mover)',
    zoom: 'Zoom',
    center: 'Centralizar',
    apply3d: 'Aplicar na Prévia 3D',
    toastPreset: 'Modelo aplicado!',
    toastPng: 'Prévia PNG salva!',
    toastShareCopied: 'Link da montagem copiado!',
    toastShareUrl: 'Montagem salva na URL!',
    buttonPrefix: 'Botão',
    auxPrefix: 'Auxiliar',
    badgeMatte: 'MT',
    badgeClear: 'TR',
    badgePla: 'PLA',
    badgeTrans: 'TR',
    badgeNeon: 'NEON',
    badgeMet: 'MET',
    badgeFrs: 'FS',
    badgeGlt: 'GLT',
    badgeSmk: 'FM',
    badgeOpq: 'OP',
    editByo: '← Editar layout (2D)',
    downloadByoSvg: 'Baixar recortes (SVG 1:1 mm)',
    downloadByoJson: 'Salvar layout (.json)',
    byoSvgSaved: 'SVG de recortes salvo!',
    byoJsonSaved: 'Layout salvo (.json)!',
    byoOptionLabel: 'Monte o Seu',
    grpKeycaps: 'Teclas',
    byoEnclosureSize: 'Caixa personalizada',
    byoSwitchMix: 'Switches no layout',
    mirrorCase: 'Espelhar',
    orientationLabel: 'Orientação',
    orientationNormal: 'Padrão',
    orientationMirrored: 'Espelhada (Invertida)',
    toastMirrored: 'Orientação espelhada!',
    toastNormalOrientation: 'Orientação padrão restaurada.',
  },
  'en': {
    downloadBuild: 'Download build sheet (PNG)',
    sheetTitle: 'Controller build sheet',
    sheetOrderHelp: 'Download the sheet and attach it on the product page. For custom artwork, also submit the original files.',
    sheetProductLink: 'Open product page',
    sheetDetails: 'Configuration',
    sheetCaps: 'Main buttons',
    sheetAux: 'Auxiliary buttons',
    sheetArtwork: 'Artwork and files',
    sheetOriginals: 'For production, submit the original artwork files alongside this sheet.',
    sheetCrop: 'Front crop (zoom, X/Y offset)',
    sheetSuccess: 'Build sheet PNG generated.',
    sheetError: 'Could not create the PNG build sheet.',
    sheetChicago: 'Bottom nuts',
    sheetAuxWithout: 'Without caps',
    stepReview: 'Review',
    hardware: 'Switches and compatibility',
    nativeCompatibility: 'PS3 / PS4 / PS5 Legacy / Switch / PC',
    switchType: 'Switch',
    switchBlue: 'Blue (Clicky)',
    switchBrown: 'Brown (Tactile)',
    switchRed: 'Red (Silent)',
    rgbButtons: 'RGB LED buttons',
    nativePs5: 'Native PS5 support',
    nativeXbox: 'Native Xbox Series support',
    optionNo: 'No',
    optionYes: 'Yes',
    buttonNotes: 'Notes',
    reviewBuild: 'Review your configuration',
    quantity: 'Quantity',
    artCustom: 'Custom artwork',
    material: 'Case material',
    acrylicMaterial: 'Acrylic',
    matteAcrylic: 'Matte',
    opaqueAcrylic: 'Opaque',
    transparentAcrylic: 'Transparent',
    reviewSwitchNeeded: 'Choose a switch in Details.',
    reviewQuantityNeeded: 'Enter a quantity from 1 to 99.',
    loading: 'Loading 3D preview...',
    pageTitle: '3D preview · Ultra Arcade',
    controllerModel: 'Controller model',
    closeCrop: 'Close artwork editor',
    loadError: 'Could not load the 3D preview. Reload the page.',
    toastInvalidArt: 'Could not open the image. Choose a PNG or JPG file.',
    preview3d: '3D Preview',
    viewInside: 'View inside',
    assemble: 'Assemble',
    downloadPng: 'Download PNG',
    share: 'Share',
    viewportHint: 'Drag to orbit · Click any button or aux cap in 3D',
    camFront: 'Front',
    camTop: 'Top',
    camBack: 'Back',
    camUsb: 'USB',
    camSide: 'Side',
    stepCase: 'Case',
    stepArt: 'Artwork',
    stepButtons: 'Buttons',
    stepDetails: 'Details',
    templatesTitle: 'Starter Templates',
    tplDefault: 'Default',
    tplAlt: 'Alternative',
    tplBlack: 'Matte Black',
    tplClear: 'Clear',
    acrylicTitle: 'Enclosure Acrylic',
    catMatte: 'Matte / Opaque',
    catTrans: 'Transparent',
    catSpecial: 'Special',
    selectedLabel: 'Selected:',
    frontArtTitle: 'Front Artwork',
    backArtTitle: 'Back Artwork',
    artDefault: 'Default Art',
    artAlternate: 'Alternative Art',
    artNone: 'No Artwork',
    artCustomShort: 'Custom',
    downloadArtTemplate: 'Download artwork template (SVG 1:1 mm)',
    artDims300: 'Actual size: {w} × {h} mm · 300 DPI: {pw} × {ph} px',
    toastArtTemplateSaved: 'Artwork template (SVG 1:1 mm) saved!',
    toastLoadingArt: 'Loading image...',
    uploadFront: 'Upload Front Artwork (PNG / JPG)',
    uploadBack: 'Upload Back Artwork (PNG / JPG)',
    adjustCrop: 'Adjust Crop & Position (2D)',
    whichButton: 'Which button to customize?',
    grpDir: 'Directionals',
    grpTop: 'Top Row',
    grpBot: 'Bottom Row',
    grpAll: 'All',
    grpRound: 'Round buttons',
    grpWasd: 'WASD',
    capProfile: 'XVX / Womier · low profile',
    btnTip: 'Tip: click any button directly on the 3D model to color it individually.',
    capTypeColor: 'Button Type & Color',
    modeStd: 'Standard',
    modeArt: 'Inner Artwork',
    modePla: '3D Printed (PLA)',
    uploadBtnArt: 'Upload Art for Selected Button (PNG / JPG)',
    cropFromFront: 'Crop from Front Art',
    removeArt: 'Remove Art',
    mixedButtons: 'Mixed colors or artwork',
    toastShareCustom: 'Download a PNG to share a build with custom artwork.',
    toastShareLocal: 'Share the PNG preview when using this local version.',
    innerArtLabel: 'Inner artwork:',
    innerArtFrontCrop: 'Front Art Crop',
    boltsTitle: 'Top Bolts (M4 Allen)',
    boltSilver: 'Silver',
    boltBlack: 'Black',
    boltsNote: 'Bottom Chicago barrel nuts are always silver.',
    tactTitle: 'Auxiliary Tact Switch Caps',
    tactOn: 'With Caps',
    tactOff: 'No Caps',
    tactAllBtn: 'All {count} aux buttons',
    tactAllTag: 'All ({count})',
    tactTip: 'Click any aux cap in 3D or A1–A6 above to color individually.',
    colorBlack: 'Black',
    colorClear: 'Clear',
    colorWhite: 'White',
    colorRed: 'Red',
    prevStep: '← Back',
    nextStep: 'Next →',
    backToStart: 'Start ↺',
    cropTitle: 'Adjust Front Artwork (drag to move)',
    zoom: 'Zoom',
    center: 'Center',
    apply3d: 'Apply to 3D Preview',
    toastPreset: 'Template applied!',
    toastPng: 'PNG preview saved!',
    toastShareCopied: 'Build link copied!',
    toastShareUrl: 'Build saved to URL!',
    buttonPrefix: 'Button',
    auxPrefix: 'Aux',
    badgeMatte: 'MT',
    badgeClear: 'CLR',
    badgePla: 'PLA',
    badgeTrans: 'TR',
    badgeNeon: 'NEON',
    badgeMet: 'MET',
    badgeFrs: 'FRS',
    badgeGlt: 'GLT',
    badgeSmk: 'SMK',
    badgeOpq: 'OPQ',
    editByo: '← Edit layout (2D)',
    downloadByoSvg: 'Download cutouts (SVG 1:1 mm)',
    downloadByoJson: 'Save layout (.json)',
    byoSvgSaved: 'Cutout SVG saved!',
    byoJsonSaved: 'Layout saved (.json)!',
    byoOptionLabel: 'Build Your Own (Custom)',
    grpKeycaps: 'Keycaps',
    byoEnclosureSize: 'Custom enclosure',
    byoSwitchMix: 'Switches in layout',
    mirrorCase: 'Mirror',
    orientationLabel: 'Orientation',
    orientationNormal: 'Standard',
    orientationMirrored: 'Mirrored (Reversed)',
    toastMirrored: 'Controller orientation mirrored!',
    toastNormalOrientation: 'Standard orientation restored.',
  }
};
const t = k => (I18N[LANG] && I18N[LANG][k]) || I18N['pt-BR'][k] || k;
const loc = obj => (LANG === 'en' ? obj.en : obj.pt);

function applyStaticI18N() {
  document.documentElement.lang = LANG;
  const home = document.getElementById('builder-home');
  const homeLabel = LANG === 'en' ? 'Back to model selection' : 'Voltar à escolha de modelo';
  home.href = LANG === 'en' ? './?lang=en' : './';
  home.setAttribute('aria-label', homeLabel);
  home.title = homeLabel;
  document.title = `${model.name} · ${t('pageTitle')}`;
  const picker = document.getElementById('controller-model');
  picker.setAttribute('aria-label', t('controllerModel'));
  picker.replaceChildren(
    ...catalog.map(entry => new Option(entry.name, entry.id)),
    new Option(t('byoOptionLabel'), 'custom')
  );
  picker.value = model.id;
  document.getElementById('viewer-model').textContent = model.name;
  document.getElementById('rgb-option').hidden = model.rgbButtons === false;
  const editByoBtn = document.getElementById('btn-edit-byo');
  if (editByoBtn) {
    editByoBtn.hidden = !model.customByo;
    if (model.customByo) {
      const byoUrl = new URL('./byo.html', location.href);
      if (LANG === 'en') byoUrl.searchParams.set('lang', 'en');
      try { byoUrl.hash = '#byo=' + encodeBase64Json(encodeByoCompact(model.byoConfig)); } catch { /* ignore */ }
      editByoBtn.href = byoUrl.href;
    }
  }
  const mirrorBtn = document.getElementById('btn-mirror-case');
  if (mirrorBtn) mirrorBtn.hidden = !!model.customByo;
  const productLink = document.getElementById('build-product-link');
  productLink.hidden = !model.productUrl;
  if (model.productUrl) productLink.href = model.productUrl;
  picker.onchange = () => {
    if (picker.value === 'custom') {
      const byoUrl = new URL('./byo.html', location.href);
      if (LANG === 'en') byoUrl.searchParams.set('lang', 'en');
      location.assign(byoUrl);
      return;
    }
    const url = new URL(location.href);
    url.searchParams.set('model', picker.value);
    url.hash = '';
    location.assign(url);
  };
  document.getElementById('crop-close').setAttribute('aria-label', t('closeCrop'));
  document.querySelectorAll('[data-i18n]').forEach(el => {
    el.textContent = t(el.dataset.i18n);
  });
}

// =========================================================================
// 2. ULTRA ARCADE CATALOGS (BILINGUAL PT-BR / EN)
// =========================================================================
const KEYCAP_STANDARD = [
  { id: 'black',  pt: 'Preto (Matte)',  en: 'Black (Matte)', hex: '#1a1b1f', finish: 'matte' },
  { id: 'white',  pt: 'Branco (Matte)', en: 'White (Matte)', hex: '#f2f3f5', finish: 'matte' },
  { id: 'red',    pt: 'Vermelho',       en: 'Red',           hex: '#d60e1c', finish: 'swirl', opacity: 0.96 },
  { id: 'orange', pt: 'Laranja',        en: 'Orange',        hex: '#f74d0a', finish: 'swirl', opacity: 0.96 },
  { id: 'yellow', pt: 'Amarelo',        en: 'Yellow',        hex: '#f2d60a', finish: 'swirl', opacity: 0.96 },
  { id: 'green',  pt: 'Verde',          en: 'Green',         hex: '#0f9d45', finish: 'swirl', opacity: 0.96 },
  { id: 'blue',   pt: 'Azul',           en: 'Blue',          hex: '#1360d4', finish: 'swirl', opacity: 0.96 },
  { id: 'purple', pt: 'Roxo',           en: 'Purple',        hex: '#74169c', finish: 'swirl', opacity: 0.96 },
  { id: 'pink',   pt: 'Rosa',           en: 'Pink',          hex: '#f22e73', finish: 'swirl', opacity: 0.96 },
  { id: 'clear',  pt: 'Transparente',   en: 'Clear',         hex: '#eef3f8', finish: 'swirl', opacity: 0.87 },
  { id: 'smoke',  pt: 'Fumê',           en: 'Smoke',         hex: '#3b3f47', finish: 'swirl', opacity: 0.95 },
];

const KEYCAP_PLA = [
  { id: 'pla_red',    pt: 'Vermelho (PLA)', en: 'Red (PLA)',    hex: '#d82b33', finish: 'pla' },
  { id: 'pla_blue',   pt: 'Azul (PLA)',     en: 'Blue (PLA)',   hex: '#1e66cc', finish: 'pla' },
  { id: 'pla_green',  pt: 'Verde (PLA)',    en: 'Green (PLA)',  hex: '#22a055', finish: 'pla' },
  { id: 'pla_yellow', pt: 'Amarelo (PLA)',  en: 'Yellow (PLA)', hex: '#f2d321', finish: 'pla' },
  { id: 'pla_orange', pt: 'Laranja (PLA)',  en: 'Orange (PLA)', hex: '#f36d21', finish: 'pla' },
  { id: 'pla_pink',   pt: 'Rosa (PLA)',     en: 'Pink (PLA)',   hex: '#e8458a', finish: 'pla' },
  { id: 'pla_purple', pt: 'Roxo (PLA)',     en: 'Purple (PLA)', hex: '#7636a8', finish: 'pla' },
  { id: 'pla_black',  pt: 'Preto (PLA)',    en: 'Black (PLA)',  hex: '#1d1e22', finish: 'pla' },
  { id: 'pla_white',  pt: 'Branco (PLA)',   en: 'White (PLA)',  hex: '#eceef0', finish: 'pla' },
];
const ALL_KEYCAPS = [...KEYCAP_STANDARD, ...KEYCAP_PLA];
const SQUARE_COLORS = KEYCAP_STANDARD.filter(spec => spec.id === 'black' || spec.id === 'white');
const isSquareCap = button => ['xvx-low-profile', 'xda'].includes(button?.cap_profile);

// 3 Categories: matte_opaque | transparent | special (Neon moved to Special!)
const ACRYLIC_ITEMS = [
  // Matte / Opaco
  { code: 'UA-BM502', pt: 'Preto (Matte)',                en: 'Black (Matte)',               hex: '#16171b', type: 'matte',  cat: 'matte_opaque' },
  { code: 'UA-WM431', pt: 'Branco (Matte)',               en: 'White (Matte)',               hex: '#f4f5f7', type: 'matte',  cat: 'matte_opaque' },
  { code: 'UA-R202',  pt: 'Vermelho Alaranjado (Opaco)',  en: 'Orange Red (Opaque)',         hex: '#f23818', type: 'opaque', cat: 'matte_opaque' },
  { code: 'UA-O8206', pt: 'Laranja (Opaco)',              en: 'Orange (Opaque)',             hex: '#f9780a', type: 'opaque', cat: 'matte_opaque' },
  { code: 'store-matte-purple', pt: 'Roxo (Matte)', en: 'Matte Purple', hex: '#63167e', type: 'matte', cat: 'matte_opaque' },
  { code: 'store-opaque-black', pt: 'Preto (Opaco)', en: 'Opaque Black', hex: '#16171b', type: 'opaque', cat: 'matte_opaque' },
  { code: 'store-opaque-white', pt: 'Branco (Opaco)', en: 'Opaque White', hex: '#f4f5f7', type: 'opaque', cat: 'matte_opaque' },
  { code: 'store-opaque-red', pt: 'Vermelho (Opaco)', en: 'Opaque Red', hex: '#bd1823', type: 'opaque', cat: 'matte_opaque' },
  { code: 'store-opaque-green', pt: 'Verde (Opaco)', en: 'Opaque Green', hex: '#168243', type: 'opaque', cat: 'matte_opaque' },
  { code: 'store-opaque-blue', pt: 'Azul (Opaco)', en: 'Opaque Blue', hex: '#1955ad', type: 'opaque', cat: 'matte_opaque' },
  // Transparente
  { code: 'UA-000',   pt: 'Transparente',         en: 'Clear',                       hex: '#dce8f5', type: 'clear',       cat: 'transparent', css: 'clear-swatch' },
  { code: 'store-clear-black', pt: 'Preto (Transparente)', en: 'Transparent Black', hex: '#24262a', type: 'transparent', cat: 'transparent' },
  { code: 'UA-FS400', pt: 'Jateado',              en: 'Frosted',                     hex: '#d6dbe0', type: 'frosted',     cat: 'transparent' },
  { code: 'UA-314',   pt: 'Fumê Claro (Transparente)',    en: 'Light Smoke (Transparent)',   hex: '#aebbb9', type: 'smoke',       cat: 'transparent' },
  { code: 'UA-R138',  pt: 'Vermelho (Transparente)',      en: 'Red (Transparent)',           hex: '#c80815', type: 'transparent', cat: 'transparent' },
  { code: 'UA-R102',  pt: 'Vermelho Escuro (Transp.)',    en: 'Dark Red (Transparent)',      hex: '#8a0612', type: 'transparent', cat: 'transparent' },
  { code: 'UA-Y2158', pt: 'Amarelo (Transparente)',       en: 'Yellow (Transparent)',        hex: '#f7e600', type: 'transparent', cat: 'transparent' },
  { code: 'UA-Y212',  pt: 'Amarelo Dourado (Transp.)',    en: 'Golden Yellow (Transparent)', hex: '#d4a000', type: 'transparent', cat: 'transparent' },
  { code: 'UA-B835',  pt: 'Azul Celeste (Transparente)',  en: 'Sky Blue (Transparent)',      hex: '#29a8ff', type: 'transparent', cat: 'transparent' },
  { code: 'UA-B836',  pt: 'Azul (Transparente)',          en: 'Blue (Transparent)',          hex: '#0b6ad4', type: 'transparent', cat: 'transparent' },
  { code: 'UA-B3228', pt: 'Azul Escuro (Transparente)',   en: 'Dark Blue (Transparent)',     hex: '#0814c8', type: 'transparent', cat: 'transparent' },
  { code: 'UA-G362',  pt: 'Verde (Transparente)',         en: 'Green (Transparent)',         hex: '#0d8a06', type: 'transparent', cat: 'transparent' },
  { code: 'UA-G617',  pt: 'Verde Grama (Transparente)',   en: 'Grass Green (Transparent)',   hex: '#0db235', type: 'transparent', cat: 'transparent' },
  { code: 'UA-G347',  pt: 'Verde Escuro (Transparente)',  en: 'Dark Green (Transparent)',    hex: '#084a18', type: 'transparent', cat: 'transparent' },
  { code: 'UA-P373',  pt: 'Roxo (Transparente)',          en: 'Purple (Transparent)',        hex: '#a6087a', type: 'transparent', cat: 'transparent' },
  { code: 'UA-P377',  pt: 'Roxo Escuro (Transparente)',   en: 'Dark Purple (Transparent)',   hex: '#50087a', type: 'transparent', cat: 'transparent' },
  { code: 'UA-B814',  pt: 'Marrom (Transparente)',        en: 'Brown (Transparent)',         hex: '#7a310a', type: 'transparent', cat: 'transparent' },
  { code: 'UA-B8814', pt: 'Marrom Escuro (Transparente)', en: 'Dark Brown (Transparent)',    hex: '#461c0b', type: 'transparent', cat: 'transparent' },
  // Especiais (Neon + Glitter + Metálicos)
  { code: 'UA-P991',   pt: 'Rosa Neon',                en: 'Neon Pink',             hex: '#ff1a9c', type: 'neon',     cat: 'special' },
  { code: 'UA-O2668',  pt: 'Laranja Neon',             en: 'Neon Orange',           hex: '#ff730a', type: 'neon',     cat: 'special' },
  { code: 'UA-G635',   pt: 'Verde Neon',               en: 'Neon Green',            hex: '#38f512', type: 'neon',     cat: 'special' },
  { code: 'UA-SR3009', pt: 'Glitter Vermelho',         en: 'Red Glitter',           hex: '#b30c1a', type: 'glitter',  glitter: 'red',  css: 'glitter-red',  cat: 'special' },
  { code: 'UA-ST2001', pt: 'Glitter Dourado',          en: 'Gold Glitter',          hex: '#d4a11c', type: 'glitter',  glitter: 'gold', css: 'glitter-gold', cat: 'special' },
  { code: 'UA-500',    pt: 'Prata (Metálico)',         en: 'Silver',                hex: '#c4c8ce', type: 'metallic', rough: 0.20, metal: 0.78, cat: 'special' },
  { code: 'UA-SM500',  pt: 'Prata (Matte)',            en: 'Silver (Matte)',        hex: '#9ea3aa', type: 'metallic', rough: 0.48, metal: 0.65, cat: 'special' },
  { code: 'UA-LG5600', pt: 'Ouro Claro (Metálico)',    en: 'Light Gold (Metallic)', hex: '#d5b86e', type: 'metallic', rough: 0.26, metal: 0.85, cat: 'special' },
  { code: 'UA-LG5320', pt: 'Cobre (Metálico)',         en: 'Copper (Metallic)',     hex: '#c87d5b', type: 'metallic', rough: 0.28, metal: 0.82, cat: 'special' },
];

// Top bolt: silver or black only; bottom Chicago barrel nut is ALWAYS silver!
const BOLT_PRESETS = {
  silver: { pt: 'Prata', en: 'Silver', hex: '#c9ced6', metal: 0.90, rough: 0.22 },
  black:  { pt: 'Preto', en: 'Black',  hex: '#1b1d22', metal: 0.55, rough: 0.42 },
};

const TACT_PRESETS = {
  black: { pt: 'Preto',        en: 'Black', hex: '#1c1d22', clear: false },
  clear: { pt: 'Transparente', en: 'Clear', hex: '#e8eff7', clear: true  },
  white: { pt: 'Branco',       en: 'White', hex: '#f2f3f5', clear: false },
  red:   { pt: 'Vermelho',     en: 'Red',   hex: '#d92638', clear: false },
};

function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove('show'), 2400);
}

// =========================================================================
// 3. THREE.JS SCENE & SMOOTH EASED CAMERA GLIDE
// =========================================================================
const canvas = document.getElementById('viewport');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.02;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const scene = new THREE.Scene();
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.82;

const camera = new THREE.PerspectiveCamera(36, 1, 0.005, 5);
camera.position.set(0.0, 0.20, 0.21);

const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true;
controls.dampingFactor = 0.07;
controls.minDistance = 0.12;
controls.maxDistance = 1.0;
controls.target.set(0, 0.008, 0);

let camAnim = null;
let cameraPreset = 'hero';
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const cameraOffset = new THREE.Vector3();
const orbit = new THREE.Spherical();
controls.addEventListener('start', () => {
  camAnim = null;
  cameraPreset = null;
  document.querySelectorAll('.cam-btn').forEach(button => button.classList.remove('active'));
});

// Back camera positioned at -Z looking down-under so the top/USB edge stays at the TOP of the screen (right-side-up!)
// Inside camera positioned at front 3/4 so exploded layers show clearly from the front!
const CAM_PRESETS = {
  hero:   { pos: [0.0, 0.20, 0.21],   target: [0, 0.008, 0] },
  inside: { pos: [0.0, 0.13, 0.31],   target: [0, 0.014, 0] },
  top:    { pos: [0.0, 0.29, 0.02],   target: [0, 0.008, 0] },
  back:   { pos: [0.0, -0.25, -0.09], target: [0, 0.004, 0] },
  usb:    { pos: [0.04, 0.09, -0.23], target: [0, 0.008, 0] },
  side:   { pos: [0.27, 0.06, 0.04],  target: [0, 0.008, 0] },
};

function glideCamera(presetKey, immediate = false) {
  const inspectPort = model.id.startsWith('flat-plat') && presetKey === 'usb';
  const preset = inspectPort
    ? { pos: [0.009, 0.023, -0.202], target: [0, 0.0106, -0.08] }
    : CAM_PRESETS[presetKey];
  if (!preset) return;
  cameraPreset = presetKey;
  document.querySelectorAll('.cam-btn').forEach(b => b.classList.toggle('active', b.dataset.cam === presetKey));
  const fromTarget = controls.target.clone();
  const toTarget = new THREE.Vector3(...preset.target);
  if (presetKey === 'inside' && viewLayout?.exploded_offsets_m) {
    toTarget.y += (viewLayout.exploded_offsets_m.cap - 0.072) * 0.325;
  }
  const from = new THREE.Spherical().setFromVector3(camera.position.clone().sub(fromTarget));
  const to = new THREE.Spherical().setFromVector3(new THREE.Vector3(...preset.pos).sub(toTarget));
  const halfWidth = (viewLayout?.dimensions_mm.width ?? 218) * 0.0005;
  const halfDepth = (viewLayout?.dimensions_mm.depth ?? 127) * 0.0005;
  const projectedHalfWidth = Math.abs(Math.cos(to.theta)) * halfWidth + Math.abs(Math.sin(to.theta)) * halfDepth;
  const horizontalTangent = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.aspect;
  if (!inspectPort) {
    to.radius = Math.max(to.radius, projectedHalfWidth / (horizontalTangent * 0.83) + halfDepth * 0.45);
  }
  if (immediate || reducedMotion.matches) {
    camAnim = null;
    controls.target.copy(toTarget);
    camera.position.copy(toTarget).add(cameraOffset.setFromSpherical(to));
    controls.update();
    return;
  }
  const turn = THREE.MathUtils.euclideanModulo(to.theta - from.theta + Math.PI, Math.PI * 2) - Math.PI;
  camAnim = { from, to, fromTarget, toTarget, turn, startedAt: performance.now() };
}

const keyLight = new THREE.DirectionalLight(0xffffff, 1.28);
keyLight.position.set(0.25, 0.45, 0.25);
keyLight.castShadow = true;
keyLight.shadow.mapSize.set(1024, 1024);
keyLight.shadow.bias = -0.0004;
scene.add(keyLight);

const fillLight = new THREE.DirectionalLight(0xdce8ff, 0.50);
fillLight.position.set(-0.3, 0.25, -0.25);
scene.add(fillLight);

// Subtle underside bounce light so Back Artwork looks bright and crisp when viewing the rear!
const bottomLight = new THREE.DirectionalLight(0xffffff, 0.85);
bottomLight.position.set(0.0, -0.4, -0.15);
scene.add(bottomLight);

const shadowPlane = new THREE.Mesh(
  new THREE.PlaneGeometry(1.2, 1.2),
  new THREE.ShadowMaterial({ opacity: 0.28, depthWrite: false })
);
shadowPlane.rotation.x = -Math.PI / 2;
shadowPlane.position.y = -0.0015;
shadowPlane.receiveShadow = true;
shadowPlane.renderOrder = -1;
scene.add(shadowPlane);

// --- Asset Loading ---
const loader = new GLTFLoader();
const assetCache = {};
async function loadGLB(relPath) {
  if (assetCache[relPath]) return assetCache[relPath];
  const gltf = await loader.loadAsync(`./assets/${relPath}`);
  assetCache[relPath] = gltf.scene;
  return gltf.scene;
}

// --- Procedural Textures ---
function createSwirlCapTextures() {
  const size = 512;
  const bumpCan = document.createElement('canvas'), roughCan = document.createElement('canvas'), colorCan = document.createElement('canvas');
  bumpCan.width = bumpCan.height = roughCan.width = roughCan.height = colorCan.width = colorCan.height = size;
  const bCtx = bumpCan.getContext('2d'), bImg = bCtx.createImageData(size, size);
  const rCtx = roughCan.getContext('2d'), rImg = rCtx.createImageData(size, size);
  const cCtx = colorCan.getContext('2d'), cImg = cCtx.createImageData(size, size);
  const half = size / 2, rings = 9.0;
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const nx = (x - half) / half, ny = (y - half) / half;
      const r = Math.hypot(nx, ny), theta = Math.atan2(ny, nx);
      const ridge = 0.5 + 0.5 * Math.cos(r * rings * Math.PI * 2.0 + theta);
      const mask = Math.min(1, Math.max(0, (r - 0.12) / 0.08)) * Math.min(1, Math.max(0, (0.90 - r) / 0.10));
      const grain = Math.abs((Math.sin(x * 12.9898 + y * 78.233) * 43758.5453) % 1);
      const hVal = Math.max(0, Math.min(255, Math.round((0.5 + (ridge - 0.5) * 0.95 * mask + (grain - 0.5) * 0.05) * 255)));
      const cVal = Math.max(0, Math.min(255, Math.round((0.78 + ridge * 0.22 * mask + (1.0 - mask) * 0.14) * 255)));
      const rVal = Math.max(0, Math.min(255, Math.round((0.20 + (1.0 - ridge) * 0.34 * mask + grain * 0.08) * 255)));
      const idx = (y * size + x) * 4;
      bImg.data[idx] = bImg.data[idx+1] = bImg.data[idx+2] = hVal; bImg.data[idx+3] = 255;
      cImg.data[idx] = cImg.data[idx+1] = cImg.data[idx+2] = cVal; cImg.data[idx+3] = 255;
      rImg.data[idx] = rImg.data[idx+1] = rImg.data[idx+2] = rVal; rImg.data[idx+3] = 255;
    }
  }
  bCtx.putImageData(bImg, 0, 0); cCtx.putImageData(cImg, 0, 0); rCtx.putImageData(rImg, 0, 0);
  const bumpTex = new THREE.CanvasTexture(bumpCan); bumpTex.anisotropy = 8;
  const colorTex = new THREE.CanvasTexture(colorCan); colorTex.colorSpace = THREE.SRGBColorSpace; colorTex.anisotropy = 8;
  const roughTex = new THREE.CanvasTexture(roughCan); roughTex.anisotropy = 8;
  return { bumpTex, colorTex, roughTex };
}

function createPLABumpTexture() {
  const size = 256, can = document.createElement('canvas');
  can.width = can.height = size;
  const ctx = can.getContext('2d'), img = ctx.createImageData(size, size);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const line = 0.5 + 0.5 * Math.sin((x + y) * 0.65 * Math.PI * 0.5);
      const v = Math.round((0.35 + line * 0.55) * 255);
      const idx = (y * size + x) * 4;
      img.data[idx] = img.data[idx+1] = img.data[idx+2] = v; img.data[idx+3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(can);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

function createGlitterTextures(variant) {
  const size = 512, colCan = document.createElement('canvas'), roughCan = document.createElement('canvas');
  colCan.width = colCan.height = roughCan.width = roughCan.height = size;
  const cCtx = colCan.getContext('2d'), rCtx = roughCan.getContext('2d');
  cCtx.fillStyle = variant === 'red' ? '#8c0814' : '#a87d14';
  cCtx.fillRect(0, 0, size, size);
  rCtx.fillStyle = '#555555'; rCtx.fillRect(0, 0, size, size);
  const flakes = variant === 'red'
    ? ['#ff1f38', '#ff6e7e', '#ffffff', '#b80a1c', '#ff99a5']
    : ['#ffd740', '#fff1a8', '#ffffff', '#d49e15', '#ffea80'];
  let seed = variant === 'red' ? 1337 : 4242;
  const rand = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
  for (let i = 0; i < 3800; i++) {
    const x = rand() * size, y = rand() * size, r = 1.2 + rand() * 3.2;
    cCtx.fillStyle = flakes[Math.floor(rand() * flakes.length)];
    cCtx.beginPath(); cCtx.arc(x, y, r, 0, Math.PI * 2); cCtx.fill();
    rCtx.fillStyle = rand() > 0.4 ? '#151515' : '#404040';
    rCtx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  const map = new THREE.CanvasTexture(colCan);
  map.colorSpace = THREE.SRGBColorSpace; map.wrapS = map.wrapT = THREE.RepeatWrapping; map.repeat.set(4.5, 2.6); map.anisotropy = 8;
  const rough = new THREE.CanvasTexture(roughCan);
  rough.wrapS = rough.wrapT = THREE.RepeatWrapping; rough.repeat.set(4.5, 2.6);
  return { map, rough };
}

const swirlTex = createSwirlCapTextures();
const plaBumpTex = createPLABumpTexture();
const glitterTex = { red: createGlitterTextures('red'), gold: createGlitterTextures('gold') };


const editors = [];
let activeIndex = 0;
let viewLayout;
const motion = { exploded: false, explodeCurrent: 0, explodeTarget: 0, mirrored: false };

function activateModule(index) {
  if (index === activeIndex || !viewLayout) return;
  const previous = editors[activeIndex];
  const keepFocus = document.activeElement?.id === 'module-picker';
  const next = editors[index];
  previous.rings.visible = false;
  previous.panel.replaceWith(next.panel);
  previous.cropModal.replaceWith(next.cropModal);
  activeIndex = index;
  next.rings.visible = true;
  next.panel.querySelector('#module-picker').value = next.part.moduleId;
  next.goToStep(previous.state.step);
  if (keepFocus) next.panel.querySelector('#module-picker').focus();
}

function createEditor(part, index, panel, cropModal, label) {
  // Detached panels retain their own file inputs, textures and editing state.
  const byId = id => panel.querySelector('#' + id) ?? cropModal.querySelector('#' + id);
  const state = {
    step: 1,
    acrylicCat: 'transparent',
    acrylic: ACRYLIC_ITEMS.find(a => a.code === 'UA-000'),
    target: 'directional',
    capMode: 'standard',
    boltFinish: 'silver',      // Padrão: parafusos cinza/prata
    tactCapsEnabled: true,
    tactTarget: 'all',
    tactColors: {},
    frontArtMode: 'default',
    backArtMode: 'default',
    artScale: 1.0,
    artOx: 0.0,
    artOy: 0.0,
    buttons: {},
  };

  const rootGroup = new THREE.Group();
  scene.add(rootGroup);

  const selectionRingGroup = new THREE.Group();
  rootGroup.add(selectionRingGroup);

  let layout = null;
  let layerCount = 5;
  let layerOffsets = [];
  let topBoltLift = 0;
  let frontArtOffset = 0.046;
  let explodedOffsets;
  const encLayers = {}, encEdges = {};
  let artFrontMesh = null, artFrontPaperMesh = null, artBackMesh = null, artBackPaperMesh = null;
  let pcbGroup = null;
  const switchInstances = [], boltInstances = [];
  const tactSlots = {}, capSlots = {};
  let clickableTargets = [];

  const artCanvas = document.createElement('canvas');
  artCanvas.width = 1920; artCanvas.height = 1118;
  const artCtx = artCanvas.getContext('2d');
  const frontArtTex = new THREE.CanvasTexture(artCanvas);
  frontArtTex.flipY = true; frontArtTex.colorSpace = THREE.SRGBColorSpace; frontArtTex.anisotropy = 8;

  let frontSourceImg = null, backSourceTex = null;

  function drawArtOntoContext(ctx, cw, ch, img, scale, ox, oy) {
    ctx.fillStyle = '#111';
    ctx.fillRect(0, 0, cw, ch);
    if (!img) return;
    const imgRatio = img.width / img.height, canRatio = cw / ch;
    let drawW, drawH;
    if (imgRatio > canRatio) { drawH = ch * scale; drawW = drawH * imgRatio; }
    else { drawW = cw * scale; drawH = drawW / imgRatio; }
    ctx.drawImage(img, (cw - drawW) / 2 + ox * cw, (ch - drawH) / 2 + oy * ch, drawW, drawH);
  }

  let backSourceImg = null;
  function redrawBackArtwork() {
    backSourceTex?.dispose();
    backSourceTex = null;
    if (!backSourceImg) return;
    if (model.cropRearArtwork || motion.mirrored) {
      const rearCanvas = document.createElement('canvas');
      rearCanvas.width = artCanvas.width;
      rearCanvas.height = artCanvas.height;
      const rCtx = rearCanvas.getContext('2d');
      if (motion.mirrored) {
        rCtx.save();
        rCtx.translate(rearCanvas.width, 0);
        rCtx.scale(-1, 1);
      }
      drawArtOntoContext(rCtx, rearCanvas.width, rearCanvas.height, backSourceImg, 1, 0, 0);
      if (motion.mirrored) rCtx.restore();
      backSourceTex = new THREE.CanvasTexture(rearCanvas);
    } else {
      backSourceTex = new THREE.Texture(backSourceImg);
    }
    backSourceTex.colorSpace = THREE.SRGBColorSpace;
    backSourceTex.needsUpdate = true;
  }

  function redrawFrontArtwork() {
    artCtx.save();
    if (motion.mirrored) {
      artCtx.translate(artCanvas.width, 0);
      artCtx.scale(-1, 1);
    }
    drawArtOntoContext(artCtx, artCanvas.width, artCanvas.height, frontSourceImg, state.artScale, state.artOx, state.artOy);
    artCtx.restore();
    frontArtTex.needsUpdate = true;
    for (const btn of (layout?.buttons ?? [])) {
      const cap = state.buttons[btn.id];
      if (!cap?.frontCrop) continue;
      cap.artTex.dispose();
      cap.artTex = frontSourceImg ? cropFrontArtForButton(btn) : null;
      if (!cap.artTex) {
        cap.frontCrop = false;
        cap.artLabel = null;
      }
      updateButtonVisual(btn.id);
    }
  }

  function loadImage(url) {
    return new Promise((res, rej) => {
      const img = new Image(); img.crossOrigin = 'anonymous';
      img.onload = () => res(img); img.onerror = rej; img.src = url;
    });
  }

  const BUILT_IN_ART = model.artwork ?? {};
  const builtinImages = {};
  const artworkRevision = { front: 0, back: 0 };
  const artworkFiles = { front: null, back: null };

  async function preloadArtwork() {
    const files = Object.values(BUILT_IN_ART).flatMap(art => Object.values(art));
    await Promise.all(files.map(async file => {
      builtinImages[file] = await loadImage(`./assets/artworks/${file}`);
    }));
  }

  function setArtwork(side, mode, customImage = null, file = null) {
    artworkRevision[side]++;
    artworkFiles[side] = file;
    if (mode !== 'none' && !customImage && !BUILT_IN_ART[mode]?.[side]) mode = 'none';
    let img = customImage || builtinImages[BUILT_IN_ART[mode]?.[side]] || null;
    // Fit the stock logo inside the lower-left margin, keeping its aspect ratio.
    // Extend only the background beyond the logo to fill wider enclosures.
    if (img && mode === 'default' && !customImage && side === 'front') {
      const fitted = document.createElement('canvas');
      const width = fitted.width = artCanvas.width * (model.modules ? 2 : 1);
      const height = fitted.height = artCanvas.height;
      const ctx = fitted.getContext('2d');
      const scale = Math.min(width / img.width, height / img.height) * 0.96;
      const cutX = Math.round(img.width * 0.4), cutY = Math.round(img.height * 0.55);
      const bottom = Math.round(height * 0.98);
      const x = Math.round(cutX * scale), y = bottom - Math.round((img.height - cutY) * scale);
      for (const [sx, sw, dx, dw] of [[0, cutX, 0, x], [cutX, img.width - cutX, x, width - x]]) {
        ctx.drawImage(img, sx, 0, sw, cutY, dx, 0, dw, y);
        ctx.drawImage(img, sx, cutY, sw, img.height - cutY, dx, y, dw, bottom - y);
      }
      ctx.drawImage(img, 0, img.height - 1, img.width, 1, 0, bottom, width, height - bottom);
      img = fitted;
    }
    // Keep uploaded images local to their module. The stock designs span the pair.
    if (model.modules && img && !customImage) {
      const half = document.createElement('canvas');
      half.width = Math.floor(img.width / 2);
      half.height = img.height;
      const column = side === 'front' ? index : 1 - index;
      half.getContext('2d').drawImage(img, -column * half.width, 0);
      img = half;
    }
    if (side === 'front') {
      state.frontArtMode = mode;
      frontSourceImg = img;
      state.artScale = 1; state.artOx = 0; state.artOy = 0;
      redrawFrontArtwork();
    } else {
      state.backArtMode = mode;
      backSourceImg = img;
      redrawBackArtwork();
    }
  }

  function refreshArtwork() {
    for (const side of ['front', 'back']) {
      const mode = state[`${side}ArtMode`];
      panel.querySelectorAll(`[data-${side}]`).forEach(button => {
        const key = button.dataset[side];
        button.hidden = !['none', 'custom'].includes(key) && !BUILT_IN_ART[key]?.[side];
        const active = key === mode;
        button.classList.toggle('active', active);
        button.setAttribute('aria-pressed', active);
      });
      const wrap = byId(`${side}-custom-wrap`);
      if (wrap) wrap.classList.toggle('hidden-block', mode !== 'custom');
    }
    applyArtworkMaterials();
    byId('btn-art-from-front').disabled = !frontSourceImg;
  }

  function buildRoundedRectShape(w_m, d_m, r_m) {
    const hw = w_m / 2, hd = d_m / 2;
    const r = Math.min(r_m, hw, hd);
    const s = new THREE.Shape();
    s.moveTo(-hw + r, -hd);
    s.lineTo(hw - r, -hd);
    s.quadraticCurveTo(hw, -hd, hw, -hd + r);
    s.lineTo(hw, hd - r);
    s.quadraticCurveTo(hw, hd, hw - r, hd);
    s.lineTo(-hw + r, hd);
    s.quadraticCurveTo(-hw, hd, -hw, hd - r);
    s.lineTo(-hw, -hd + r);
    s.quadraticCurveTo(-hw, -hd, -hw + r, -hd);
    return s;
  }

  function addCutoutHolesToShape(shape, customLayout, mode) {
    // mode: 'switch' (14x14mm for keycaps, full hole for round/aux) | 'top' (cap clearance for keycaps, full hole for round/aux)
    for (const btn of customLayout.buttons) {
      const g = getButtonGeometry(btn.byo);
      const bx = btn.byo.x;
      const by = btn.byo.y;
      if (g.cutoutShape === 'circle') {
        const hole = new THREE.Path();
        hole.absarc(bx / 1000, -by / 1000, g.cutoutRadius / 1000, 0, Math.PI * 2, true);
        shape.holes.push(hole);
      } else {
        const hw = mode === 'top' ? g.capHalfW + 0.25 : g.cutoutHalfW;
        const hh = mode === 'top' ? g.capHalfH + 0.25 : g.cutoutHalfH;
        const rad = ((btn.byo.rot || 0) * Math.PI) / 180;
        const c = Math.cos(rad), s = Math.sin(rad);
        const corners = [[-hw, -hh], [hw, -hh], [hw, hh], [-hw, hh]].map(([lx, ly]) => {
          const wx = bx + lx * c - ly * s;
          const wy = by + lx * s + ly * c;
          return [wx / 1000, -wy / 1000];
        });
        const hole = new THREE.Path();
        hole.moveTo(corners[0][0], corners[0][1]);
        for (let k = 1; k < 4; k++) hole.lineTo(corners[k][0], corners[k][1]);
        hole.closePath();
        shape.holes.push(hole);
      }
    }
    for (const aux of (customLayout.aux || [])) {
      const hole = new THREE.Path();
      hole.absarc(aux.position_m[0], -aux.position_m[2], (aux.hole_diameter_mm || 3.7) / 2000, 0, Math.PI * 2, true);
      shape.holes.push(hole);
    }
    for (const mod of (customLayout.modules || [])) {
      const g = getButtonGeometry(mod.byo);
      const bx = mod.byo.x;
      const by = mod.byo.y;
      if (mode === 'top' && g.topCutoutShape === 'circle') {
        const hole = new THREE.Path();
        hole.absarc(bx / 1000, -by / 1000, g.topCutoutRadius / 1000, 0, Math.PI * 2, true);
        shape.holes.push(hole);
      } else {
        const hw = mode === 'top' ? g.topCutoutHalfW : g.cutoutHalfW;
        const hh = mode === 'top' ? g.topCutoutHalfH : g.cutoutHalfH;
        const rad = ((mod.byo.rot || 0) * Math.PI) / 180;
        const c = Math.cos(rad), s = Math.sin(rad);
        const corners = [[-hw, -hh], [hw, -hh], [hw, hh], [-hw, hh]].map(([lx, ly]) => {
          const wx = bx + lx * c - ly * s;
          const wy = by + lx * s + ly * c;
          return [wx / 1000, -wy / 1000];
        });
        const hole = new THREE.Path();
        hole.moveTo(corners[0][0], corners[0][1]);
        for (let k = 1; k < 4; k++) hole.lineTo(corners[k][0], corners[k][1]);
        hole.closePath();
        shape.holes.push(hole);
      }
    }
  }

  function buildProceduralEnclosure(customLayout) {
    const group = new THREE.Group();
    const w_m = customLayout.dimensions_mm.width / 1000;
    const d_m = customLayout.dimensions_mm.depth / 1000;
    const r_m = (customLayout.corner_radius_mm ?? 6) / 1000;
    const thickness = (customLayout.layer_thickness_mm ?? 3) / 1000;
    const count = customLayout.layer_count ?? 5;

    for (let i = 1; i <= count; i++) {
      const shape = buildRoundedRectShape(w_m, d_m, r_m);
      if (i === count) {
        addCutoutHolesToShape(shape, customLayout, 'top');
      } else if (i >= 3) {
        addCutoutHolesToShape(shape, customLayout, 'switch');
      }
      const geo = new THREE.ExtrudeGeometry(shape, { depth: thickness, bevelEnabled: false, curveSegments: 16 });
      geo.rotateX(-Math.PI / 2);
      geo.translate(0, (i - 1) * thickness, 0);
      geo.computeVertexNormals();
      const mesh = new THREE.Mesh(geo);
      mesh.name = `ENC_Layer${i}`;
      mesh.userData.proceduralAcrylic = true;
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      group.add(mesh);
    }

    // Front artwork sheet (punched with top cutouts, positioned just beneath top clear acrylic cover)
    const frontShape = buildRoundedRectShape(w_m - 0.001, d_m - 0.001, Math.max(0.001, r_m - 0.0005));
    addCutoutHolesToShape(frontShape, customLayout, 'top');
    const frontGeo = new THREE.ShapeGeometry(frontShape, 16);
    const pos = frontGeo.attributes.position;
    const uvs = new Float32Array(pos.count * 2);
    for (let k = 0; k < pos.count; k++) {
      uvs[k * 2] = (pos.getX(k) + w_m / 2) / w_m;
      uvs[k * 2 + 1] = (pos.getY(k) + d_m / 2) / d_m;
    }
    frontGeo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
    frontGeo.rotateX(-Math.PI / 2);
    const frontY = (count - 1) * thickness + 0.00012;
    const frontPaperGeo = frontGeo.clone();
    frontGeo.translate(0, frontY, 0);
    frontPaperGeo.translate(0, frontY - 0.00006, 0);
    const artFront = new THREE.Mesh(frontGeo);
    artFront.name = 'ArtworkFront';
    group.add(artFront);

    const artFrontPaper = new THREE.Mesh(frontPaperGeo);
    artFrontPaper.name = 'ArtworkFront_Paper';
    group.add(artFrontPaper);

    // Back artwork sheet (above bottom clear cover)
    const backShape = buildRoundedRectShape(w_m - 0.001, d_m - 0.001, Math.max(0.001, r_m - 0.0005));
    const backGeo = new THREE.ShapeGeometry(backShape, 16);
    const bPos = backGeo.attributes.position;
    const bUvs = new Float32Array(bPos.count * 2);
    for (let k = 0; k < bPos.count; k++) {
      bUvs[k * 2] = 1 - (bPos.getX(k) + w_m / 2) / w_m;
      bUvs[k * 2 + 1] = 1 - (bPos.getY(k) + d_m / 2) / d_m;
    }
    backGeo.setAttribute('uv', new THREE.BufferAttribute(bUvs, 2));
    backGeo.rotateX(Math.PI / 2);
    const backPaperGeo = backGeo.clone();
    backGeo.translate(0, thickness - 0.00012, 0);
    backPaperGeo.translate(0, thickness - 0.00006, 0);
    const artBack = new THREE.Mesh(backGeo);
    artBack.name = 'ArtworkBack';
    group.add(artBack);

    const artBackPaper = new THREE.Mesh(backPaperGeo);
    artBackPaper.name = 'ArtworkBack_Paper';
    group.add(artBackPaper);

    return group;
  }

  function buildOledModule3D(mod, topY) {
    const grp = new THREE.Group();
    const mountY = topY - 0.0046;
    grp.position.set(mod.position_m[0], mountY, mod.position_m[2]);
    if (mod.rotation_deg) grp.rotation.y = -THREE.MathUtils.degToRad(mod.rotation_deg);
    grp.userData.mountY = mountY;

    // 27.3 x 27.3 x 1.6 mm matte blue-black OLED PCB
    const pcbMat = new THREE.MeshStandardMaterial({ color: 0x10253f, roughness: 0.48, metalness: 0.15 });
    const pcb = new THREE.Mesh(new THREE.BoxGeometry(0.0273, 0.0016, 0.0273), pcbMat);
    pcb.castShadow = true; pcb.receiveShadow = true;
    grp.add(pcb);

    // 4 gold M2 corner mounting pads
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xd9b355, roughness: 0.3, metalness: 0.85 });
    for (const [mx, mz] of [[-0.0112, -0.0112], [0.0112, -0.0112], [-0.0112, 0.0112], [0.0112, 0.0112]]) {
      const pad = new THREE.Mesh(new THREE.CylinderGeometry(0.0016, 0.0016, 0.0018, 16), goldMat);
      pad.position.set(mx, 0, mz);
      grp.add(pad);
    }

    // 4-pin I2C header along rear edge (-Z)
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

    // Glossy glass bezel + turned-off dark OLED panel (no text)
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

  function buildAnalogStickBox3D(mod, topY) {
    const grp = new THREE.Group();
    const mountY = 0.0062;
    grp.position.set(mod.position_m[0], mountY, mod.position_m[2]);
    if (mod.rotation_deg) grp.rotation.y = -THREE.MathUtils.degToRad(mod.rotation_deg);
    grp.userData.mountY = mountY;

    // 25.5 x 25.5 x 1.6 mm breakout PCB
    const pcb = new THREE.Mesh(
      new THREE.BoxGeometry(0.0255, 0.0016, 0.0255),
      new THREE.MeshStandardMaterial({ color: 0x16221c, roughness: 0.5, metalness: 0.15 })
    );
    pcb.position.y = 0.0008;
    grp.add(pcb);

    // Metallic Alps/Hall gimbal box (16 x 16 x 11.5 mm)
    const metalMat = new THREE.MeshStandardMaterial({ color: 0x8f96a3, roughness: 0.34, metalness: 0.82 });
    const box = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.0115, 0.016), metalMat);
    box.position.y = 0.0016 + 0.00575;
    box.castShadow = true;
    grp.add(box);

    // Two side potentiometer / Hall sensor pods
    const potMat = new THREE.MeshStandardMaterial({ color: 0x1e8a5c, roughness: 0.45, metalness: 0.1 });
    const potX = new THREE.Mesh(new THREE.BoxGeometry(0.0032, 0.0095, 0.011), potMat);
    potX.position.set(0.0096, 0.0016 + 0.005, 0);
    grp.add(potX);
    const potZ = new THREE.Mesh(new THREE.BoxGeometry(0.011, 0.0095, 0.0032), potMat);
    potZ.position.set(0, 0.0016 + 0.005, -0.0096);
    grp.add(potZ);

    // Smooth dark dome skirt sitting inside the 24mm circular gate
    const rubberMat = new THREE.MeshStandardMaterial({ color: 0x1d2026, roughness: 0.72, metalness: 0.04 });
    const domeY = topY - mountY - 0.0045;
    const dome = new THREE.Mesh(
      new THREE.SphereGeometry(0.0106, 28, 16, 0, Math.PI * 2, 0, Math.PI * 0.52),
      new THREE.MeshStandardMaterial({ color: 0x262a33, roughness: 0.45, metalness: 0.08 })
    );
    dome.position.y = domeY;
    dome.castShadow = true;
    grp.add(dome);

    // Tapered stalk + concave thumbstick cap (Ø 18.5 mm) above top acrylic
    const capBaseY = topY - mountY + 0.002;
    const stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.0026, 0.0034, 0.007, 20), rubberMat);
    stalk.position.y = capBaseY + 0.0015;
    grp.add(stalk);

    // Bottom-to-top LatheGeometry profile so outward normals face up & out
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
    cap.position.y = capBaseY + 0.0042;
    cap.castShadow = true; cap.receiveShadow = true;
    grp.add(cap);

    return grp;
  }

  function buildProceduralPcb(customLayout) {
    const grp = new THREE.Group();
    const w_m = Math.max(0.06, (customLayout.dimensions_mm.width - 12) / 1000);
    const d_m = Math.max(0.06, (customLayout.dimensions_mm.depth - 12) / 1000);
    const shape = buildRoundedRectShape(w_m, d_m, 0.003);
    const geo = new THREE.ExtrudeGeometry(shape, { depth: 0.0016, bevelEnabled: false, curveSegments: 8 });
    geo.rotateX(-Math.PI / 2);
    const board = new THREE.Mesh(
      geo,
      new THREE.MeshStandardMaterial({ color: 0x15221c, roughness: 0.45, metalness: 0.15, side: THREE.DoubleSide })
    );
    board.position.y = 0.0046;
    board.castShadow = true;
    board.receiveShadow = true;
    grp.add(board);
    return grp;
  }

  // =========================================================================
  // 4. SELECTION RINGS & MATERIALS
  // =========================================================================
  function updateSelectionRings() {
    while (selectionRingGroup.children.length) selectionRingGroup.remove(selectionRingGroup.children[0]);
    if (!layout) return;
    const e = motion.explodeCurrent;
    if (state.step === 3) {
      for (const id of getTargetButtonIds()) {
        const btn = layout.buttons.find(b => b.id === id);
        if (!btn) continue;
        const square = isSquareCap(btn);
        const r = square ? 0.013 : btn.size_mm === 30 ? 0.0140 : 0.0114;
        const ring = new THREE.Mesh(
          new THREE.RingGeometry(r, r + (square ? 0.0007 : 0.0012), square ? 4 : 36, 1, square ? Math.PI / 4 : 0),
          new THREE.MeshBasicMaterial({ color: 0xf5c518, side: THREE.DoubleSide })
        );
        ring.rotation.x = -Math.PI / 2;
        if (square && btn.width_mm && btn.width_mm !== 18) {
          ring.scale.x = btn.width_mm / 18;
        }
        if (btn.rotation_deg) {
          ring.rotation.z = -THREE.MathUtils.degToRad(btn.rotation_deg);
        }
        const capOffset = btn.cap_profile === 'xda' ? 0.0093 : square ? 0.0046 : 0.0035;
        const selectionY = Math.max(btn.position_m[1] + capOffset, layout.dimensions_mm.height / 1000 + 0.0005);
        ring.position.set(btn.position_m[0], selectionY + e * explodedOffsets.cap, btn.position_m[2]);
        selectionRingGroup.add(ring);
      }
    } else if (state.step === 4 && state.tactCapsEnabled) {
      for (const id of getTargetTactIds()) {
        const aux = layout.aux.find(a => a.id === id);
        if (!aux) continue;
        const ring = new THREE.Mesh(
          new THREE.RingGeometry(0.0033, 0.0041, 24),
          new THREE.MeshBasicMaterial({ color: 0xf5c518, side: THREE.DoubleSide })
        );
        ring.rotation.x = -Math.PI / 2;
        ring.position.set(aux.position_m[0], aux.position_m[1] + 0.0004 + e * explodedOffsets.cap, aux.position_m[2]);
        selectionRingGroup.add(ring);
      }
    }
  }

  function makeCapMaterialForButton(btnState) {
    if (btnState.artTex) {
      return new THREE.MeshPhysicalMaterial({
        color: new THREE.Color('#eef4fa'), roughness: 0.14, metalness: 0.0,
        clearcoat: 1.0, clearcoatRoughness: 0.08, transparent: true, opacity: 0.34, depthWrite: false,
      });
    }
    const spec = btnState.spec;
    if (spec.finish === 'swirl') {
      return new THREE.MeshPhysicalMaterial({
        color: new THREE.Color(spec.hex), map: swirlTex.colorTex,
        roughness: spec.id === 'clear' ? 0.30 : 0.34, roughnessMap: swirlTex.roughTex,
        bumpMap: swirlTex.bumpTex, bumpScale: 0.0028, metalness: 0.0,
        clearcoat: 0.65, clearcoatRoughness: 0.18, transparent: true, opacity: spec.opacity || 0.96, depthWrite: true,
      });
    }
    if (spec.finish === 'pla') {
      return new THREE.MeshStandardMaterial({
        color: new THREE.Color(spec.hex), roughness: 0.68, metalness: 0.0, bumpMap: plaBumpTex, bumpScale: 0.00075,
      });
    }
    return new THREE.MeshStandardMaterial({ color: new THREE.Color(spec.hex), roughness: 0.54, metalness: 0.02 });
  }

  function updateButtonVisual(btnId) {
    const slot = capSlots[btnId], bState = state.buttons[btnId];
    if (!slot || !bState) return;
    if (slot.mesh) {
      slot.mesh.material = makeCapMaterialForButton(bState);
      slot.mesh.renderOrder = (bState.artTex || bState.spec.finish === 'swirl') ? 20 : 0;
    }
    if (slot.artDisc) {
      slot.artDisc.visible = !!bState.artTex;
      if (bState.artTex) slot.artDisc.material = new THREE.MeshStandardMaterial({ map: bState.artTex, roughness: 0.42, metalness: 0.0 });
    }
  }

  async function rebuildCaps() {
    const roundButtons = layout.buttons.filter(button => !isSquareCap(button));
    const needXda = layout.buttons.some(button => button.cap_profile === 'xda');
    const needLp = layout.buttons.some(button => button.cap_profile === 'xvx-low-profile');
    const [cap20, cap26, capXda, capLp] = await Promise.all([
      roundButtons.some(button => button.size_mm !== 30) ? loadGLB('lib/cap_20_9.glb') : null,
      roundButtons.some(button => button.size_mm === 30) ? loadGLB('lib/cap_26_15.glb') : null,
      needXda ? loadGLB('lib/cap_xda.glb') : null,
      needLp ? loadGLB(part.squareCap ?? 'lib/cap_xvx_low_profile.glb') : null,
    ]);
    for (const btn of layout.buttons) {
      const slot = capSlots[btn.id];
      while (slot.group.children.length) slot.group.remove(slot.group.children[0]);
      const proto = btn.cap_profile === 'xda'
        ? capXda
        : btn.cap_profile === 'xvx-low-profile'
          ? capLp
          : btn.size_mm === 30 ? cap26 : cap20;
      const cap = proto.clone(true);
      if (isSquareCap(btn) && btn.width_mm && btn.width_mm !== 18) {
        cap.scale.x = btn.width_mm / 18;
      }
      if (btn.rotation_deg) {
        cap.rotation.y = -THREE.MathUtils.degToRad(btn.rotation_deg);
      }
      cap.traverse(o => {
        if (o.isMesh) {
          o.castShadow = true; o.receiveShadow = true;
          o.userData.pickType = 'button'; o.userData.pickId = btn.id;
          clickableTargets.push(o); slot.mesh = o;
        }
      });
      slot.group.add(cap);
      if (isSquareCap(btn)) {
        updateButtonVisual(btn.id);
        continue;
      }
      const discGeo = new THREE.CircleGeometry(btn.size_mm === 30 ? 0.0112 : 0.0089, 36);
      discGeo.rotateX(-Math.PI / 2);
      const disc = new THREE.Mesh(discGeo, new THREE.MeshStandardMaterial({ color: 0xffffff }));
      disc.position.y = 0.00565; disc.visible = false;
      slot.group.add(disc); slot.artDisc = disc;
      updateButtonVisual(btn.id);
    }
  }

  function makeAcrylicMaterials(spec) {
    const col = new THREE.Color(spec.hex);
    if (spec.type === 'clear') {
      return {
        isTranslucent: true, showEdgeLine: true,
        flat: new THREE.MeshPhysicalMaterial({ color: new THREE.Color(0xdce8f5), roughness: 0.14, metalness: 0.0, transparent: true, opacity: 0.28, ior: 1.49, clearcoat: 1.0, clearcoatRoughness: 0.08, depthWrite: false }),
        edge: new THREE.MeshStandardMaterial({ color: new THREE.Color(0xc8d4e3), emissive: new THREE.Color(0x6d8299), emissiveIntensity: 0.06, roughness: 0.56, metalness: 0.04, transparent: true, opacity: 0.80, depthWrite: false }),
      };
    }
    if (spec.type === 'frosted') {
      return {
        isTranslucent: true, showEdgeLine: false,
        flat: new THREE.MeshPhysicalMaterial({ color: col, roughness: 0.58, metalness: 0.0, transparent: true, opacity: 0.78, depthWrite: false, side: THREE.DoubleSide }),
        edge: new THREE.MeshStandardMaterial({ color: col, roughness: 0.65, metalness: 0.0, transparent: true, opacity: 0.90, depthWrite: true }),
      };
    }
    if (spec.type === 'smoke') {
      return {
        isTranslucent: true, showEdgeLine: false,
        flat: new THREE.MeshPhysicalMaterial({ color: col, roughness: 0.14, metalness: 0.0, clearcoat: 1.0, clearcoatRoughness: 0.08, transparent: true, opacity: 0.52, depthWrite: false, side: THREE.DoubleSide }),
        edge: new THREE.MeshStandardMaterial({ color: col, roughness: 0.48, metalness: 0.04, transparent: true, opacity: 0.86, depthWrite: true }),
      };
    }
    if (spec.type === 'transparent') {
      return {
        isTranslucent: true, showEdgeLine: false,
        flat: new THREE.MeshPhysicalMaterial({ color: col, emissive: col, emissiveIntensity: 0.14, roughness: 0.14, metalness: 0.0, clearcoat: 1.0, clearcoatRoughness: 0.06, transparent: true, opacity: 0.72, depthWrite: false, side: THREE.DoubleSide }),
        edge: new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.16, roughness: 0.42, metalness: 0.04, transparent: true, opacity: 0.90, depthWrite: true }),
      };
    }
    if (spec.type === 'neon') {
      return {
        isTranslucent: true, showEdgeLine: false,
        flat: new THREE.MeshPhysicalMaterial({ color: col, emissive: col, emissiveIntensity: 0.22, roughness: 0.12, metalness: 0.0, clearcoat: 1.0, clearcoatRoughness: 0.06, transparent: true, opacity: 0.76, depthWrite: false, side: THREE.DoubleSide }),
        edge: new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.62, roughness: 0.35, metalness: 0.0, transparent: true, opacity: 0.96, depthWrite: true }),
      };
    }
    if (spec.type === 'glitter') {
      const gt = glitterTex[spec.glitter];
      const m = new THREE.MeshPhysicalMaterial({ map: gt.map, roughnessMap: gt.rough, roughness: 0.24, metalness: 0.45, clearcoat: 1.0, clearcoatRoughness: 0.08 });
      return { isTranslucent: false, showEdgeLine: false, flat: m, edge: m };
    }
    if (spec.type === 'metallic') {
      const m = new THREE.MeshPhysicalMaterial({ color: col, roughness: spec.rough ?? 0.28, metalness: spec.metal ?? 0.82, clearcoat: 0.35, clearcoatRoughness: 0.25 });
      return { isTranslucent: false, showEdgeLine: false, flat: m, edge: m };
    }
    if (spec.type === 'opaque') {
      const m = new THREE.MeshPhysicalMaterial({ color: col, roughness: 0.12, metalness: 0.0, clearcoat: 0.9, clearcoatRoughness: 0.08 });
      return { isTranslucent: false, showEdgeLine: false, flat: m, edge: m };
    }
    const m = new THREE.MeshPhysicalMaterial({ color: col, roughness: 0.58, metalness: 0.0, clearcoat: 0.06 });
    return { isTranslucent: false, showEdgeLine: false, flat: m, edge: m };
  }

  function makeArtCoverMaterials() {
    return {
      isTranslucent: true, showEdgeLine: true,
      flat: new THREE.MeshStandardMaterial({ color: new THREE.Color(0xffffff), roughness: 0.12, metalness: 0.0, transparent: true, opacity: 0.04, depthWrite: false }),
      edge: new THREE.MeshStandardMaterial({ color: new THREE.Color(0xc8d4e3), emissive: new THREE.Color(0x6d8299), emissiveIntensity: 0.06, roughness: 0.56, metalness: 0.04, transparent: true, opacity: 0.76, depthWrite: false }),
    };
  }

  function applyCaseMaterials() {
    const artCoverMatSet = makeArtCoverMaterials();
    const bodyMatSet = makeAcrylicMaterials(state.acrylic);
    const clearTop = state.frontArtMode !== 'none', clearBot = state.backArtMode !== 'none';
    for (let i = 1; i <= layerCount; i++) {
      const useClearCover = (i === layerCount && clearTop) || (i === 1 && clearBot);
      const matSet = useClearCover ? artCoverMatSet : bodyMatSet;
      if (encLayers[i]) {
        encLayers[i].traverse(o => {
          if (o.userData.isAcrylicEdge) { o.visible = !!matSet.showEdgeLine; return; }
          if (!o.isMesh) return;
          o.material = o.userData.proceduralAcrylic ? [matSet.flat, matSet.edge] : matSet.flat;
          o.renderOrder = matSet.isTranslucent ? (10 + i) : 0;
        });
      }
      if (encEdges[i]) {
        encEdges[i].traverse(o => {
          if (!o.isMesh) return;
          o.material = matSet.edge;
          o.renderOrder = matSet.isTranslucent ? (10 + i) : 0;
        });
      }
    }
    if (pcbGroup) pcbGroup.visible = true;
    const stockCode = state.acrylic.code.startsWith('UA-') ? state.acrylic.code : '';
    byId('acrylic-selected-code').textContent = stockCode;
    byId('acrylic-selected-code').hidden = !stockCode;
    byId('acrylic-selected-info').lastElementChild.textContent =
      stockCode ? `${stockCode} · ${loc(state.acrylic)}` : loc(state.acrylic);
  }

  function applyArtworkMaterials() {
    const showFront = !!frontSourceImg;
    if (artFrontMesh) {
      artFrontMesh.visible = showFront;
      if (showFront) artFrontMesh.material = new THREE.MeshStandardMaterial({ map: frontArtTex, color: 0xa8a8a8, roughness: 0.90, metalness: 0.0, envMapIntensity: 0.12, side: THREE.FrontSide });
    }
    if (artFrontPaperMesh) {
      artFrontPaperMesh.visible = showFront;
      artFrontPaperMesh.material = new THREE.MeshStandardMaterial({ color: 0xf0f0ec, roughness: 0.88, metalness: 0.0, side: THREE.DoubleSide });
    }
    const showBack = state.backArtMode !== 'none' && !!backSourceTex;
    if (artBackMesh) {
      artBackMesh.visible = showBack;
      if (showBack) artBackMesh.material = new THREE.MeshStandardMaterial({ map: backSourceTex, color: 0xa8a8a8, roughness: 0.90, metalness: 0.0, envMapIntensity: 0.12, side: THREE.FrontSide });
    }
    if (artBackPaperMesh) {
      artBackPaperMesh.visible = showBack;
      artBackPaperMesh.material = new THREE.MeshStandardMaterial({ color: 0xf0f0ec, roughness: 0.88, metalness: 0.0, side: THREE.DoubleSide });
    }
    byId('btn-open-crop').classList.toggle('hidden-block', state.frontArtMode !== 'custom' || !artworkFiles.front);
    applyCaseMaterials();
  }

  // Top bolt switches between silver/black; bottom Chicago barrel nut is ALWAYS silver!
  function applyBoltMaterial() {
    const topPreset = BOLT_PRESETS[state.boltFinish] || BOLT_PRESETS.silver;
    const silver = BOLT_PRESETS.silver;
    for (const b of boltInstances) {
      b.traverse(o => {
        if (!o.isMesh) return;
        if (o.name.includes('TopBolt')) {
          o.material = new THREE.MeshStandardMaterial({ color: new THREE.Color(topPreset.hex), metalness: topPreset.metal, roughness: topPreset.rough });
        } else if (o.name.includes('BottomNut')) {
          o.material = new THREE.MeshStandardMaterial({ color: new THREE.Color(silver.hex), metalness: silver.metal, roughness: silver.rough });
        }
      });
    }
  }

  function getTargetTactIds() {
    if (!layout) return [];
    return (layout.aux || []).filter(a => state.tactTarget === 'all' || state.tactTarget === a.id).map(a => a.id);
  }

  function applyTactCapStyles() {
    byId('tact-custom-wrap').classList.toggle('hidden-block', !state.tactCapsEnabled);
    panel.querySelectorAll('[data-tact-on]').forEach(button => {
      const active = (button.dataset.tactOn === '1') === state.tactCapsEnabled;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', active);
    });
    for (const aux of (layout?.aux || [])) {
      const slot = tactSlots[aux.id];
      if (!slot) continue;
      slot.group.visible = state.tactCapsEnabled;
      const p = TACT_PRESETS[state.tactColors[aux.id] || 'white'];
      slot.group.traverse(o => {
        if (!o.isMesh) return;
        if (p.clear) {
          o.material = new THREE.MeshPhysicalMaterial({ color: new THREE.Color(p.hex), roughness: 0.24, metalness: 0.0, clearcoat: 0.9, clearcoatRoughness: 0.12, transparent: true, opacity: 0.62, depthWrite: false });
          o.renderOrder = 22;
        } else {
          o.material = new THREE.MeshStandardMaterial({ color: new THREE.Color(p.hex), roughness: 0.42, metalness: 0.02 });
          o.renderOrder = 0;
        }
      });
    }
    renderTactSlotsUI();
    updateSelectionRings();
  }

  function applyExplodeValue(e) {
    shadowPlane.position.y = -0.0015 - e * 0.045;
    if (pcbGroup) { pcbGroup.visible = true; pcbGroup.position.y = (layout.pcb_offset_m?.[1] ?? 0) + e * explodedOffsets.pcb; }
    for (let i = 1; i <= layerCount; i++) {
      if (encLayers[i]) encLayers[i].position.y = e * layerOffsets[i - 1];
      if (encEdges[i]) encEdges[i].position.y = e * layerOffsets[i - 1];
    }
    if (artBackMesh) artBackMesh.position.y = e * -0.016;
    if (artBackPaperMesh) artBackPaperMesh.position.y = e * -0.016;
    // Split USB shells reach 12.60 mm, just above the 12.02 mm print plane.
    const printY = e * frontArtOffset + (model.modules ? 0.0007 : 0);
    if (artFrontMesh) artFrontMesh.position.y = printY;
    if (artFrontPaperMesh) artFrontPaperMesh.position.y = printY;
    for (const sw of switchInstances) sw.position.y = sw.userData.mountY + e * explodedOffsets.switch;
    for (const btn of (layout?.buttons || [])) capSlots[btn.id].group.position.y = btn.position_m[1] + e * explodedOffsets.cap;
    for (const aux of (layout?.aux || [])) {
      if (tactSlots[aux.id]) tactSlots[aux.id].group.position.y = aux.position_m[1] - 0.0002 + e * explodedOffsets.cap;
    }
    for (const b of boltInstances) {
      b.traverse(o => {
        if (o.name === 'Chicago_TopBolt' || o.name === 'Chicago_Recess') o.position.y = topBoltLift + e * 0.070;
        else if (o.name === 'Chicago_BottomNut') o.position.y = e * -0.036;
      });
    }
    updateSelectionRings();
  }

  // =========================================================================
  // 5. TARGETING, SHOPIFY DATA EXPORT HOOK & SHAREABLE URL
  // =========================================================================
  function getTargetButtonIds() {
    if (!layout) return [];
    return layout.buttons
      .filter(btn => state.target === 'all' || state.target === btn.group ||
        state.target === `btn:${btn.id}` || (state.target === 'round' && !isSquareCap(btn)))
      .map(btn => btn.id);
  }

  function applyCapSpecToTarget(spec) {
    buttonArtworkRevision++;
    for (const id of getTargetButtonIds()) {
      if (isSquareCap(capSlots[id].meta) && !SQUARE_COLORS.includes(spec)) continue;
      state.buttons[id].spec = spec;
      state.buttons[id].artTex = null;
      state.buttons[id].artLabel = null;
      state.buttons[id].artFile = null;
      state.buttons[id].frontCrop = false;
      updateButtonVisual(id);
    }
    markCustomized();
    renderCapControls();
  }

  function cropFrontArtForButton(btnMeta) {
    const c = document.createElement('canvas'); c.width = c.height = 256;
    const ctx = c.getContext('2d');
    const w_m = layout.dimensions_mm.width * 0.001, h_m = layout.dimensions_mm.depth * 0.001;
    const [bx, , bz] = btnMeta.position_m;
    const u = (bx + w_m / 2) / w_m, v = (bz + h_m / 2) / h_m;
    const diam_m = (btnMeta.size_mm === 30 ? 26.15 : 20.9) * 0.001;
    const srcW = (diam_m / w_m) * artCanvas.width, srcH = (diam_m / h_m) * artCanvas.height;
    ctx.drawImage(artCanvas, u * artCanvas.width - srcW / 2, v * artCanvas.height - srcH / 2, srcW, srcH, 0, 0, 256, 256);
    const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  // Exposed cleanly for future Shopify / Tepo integration
  const getBuild = () => ({
    modelId: model.id,
    model: model.name,
    mirrored: motion.mirrored,
    acrylicCode: state.acrylic.code,
    acrylicName: loc(state.acrylic),
    acrylicType: acrylicOrderType(),
    hardware: getHardwareChoices(),
    quantity: byId('build-quantity').valueAsNumber,
    topBolt: state.boltFinish,
    bottomNut: 'silver',
    tactCapsEnabled: state.tactCapsEnabled,
    tactColors: { ...state.tactColors },
    frontArtMode: state.frontArtMode,
    backArtMode: state.backArtMode,
    frontCrop: { scale: state.artScale, x: state.artOx, y: state.artOy },
    buttons: Object.fromEntries(layout.buttons.map(b => [b.id, state.buttons[b.id].artTex ? `clear+art:${state.buttons[b.id].artLabel}` : state.buttons[b.id].spec.id])),
  });

  const ORDER_FIELDS = {
    switch: 'switch-type', rgb: 'rgb-buttons', ps5: 'native-ps5', xbox: 'native-xbox', notes: 'button-color-notes',
  };

  function acrylicOrderType() {
    if (['matte', 'frosted'].includes(state.acrylic.type)) return 'matte';
    if (['clear', 'transparent', 'neon', 'smoke'].includes(state.acrylic.type)) return 'transparent';
    return 'opaque';
  }

  function getHardwareChoices() {
    const field = name => byId(ORDER_FIELDS[name]).value;
    return {
      compatibility: 'PS3 / PS4 / PS5 Legacy / Switch / PC',
      switch: field('switch'),
      rgb: model.rgbButtons !== false && field('rgb') === '1', ps5: field('ps5') === '1', xbox: field('xbox') === '1',
      notes: field('notes').trim(),
    };
  }

  function getByoSwitchSummary() {
    if (!model.customByo) return '';
    const btns = model.byoConfig.buttons ?? [];
    const mx = btns.filter(b => b.switchType === 'cherry').length;
    const choc = btns.filter(b => b.switchType === 'choc').length;
    const tact = btns.filter(b => b.switchType === 'tact').length;
    const oled = btns.filter(b => b.switchType === 'oled').length;
    const analog = btns.filter(b => b.switchType === 'analog').length;
    const parts = [];
    if (mx) parts.push(`${mx}× Cherry MX`);
    if (choc) parts.push(`${choc}× Choc V2`);
    if (tact) parts.push(`${tact}× Aux (Tact)`);
    if (oled) parts.push(`${oled}× 0.96" OLED`);
    if (analog) parts.push(`${analog}× Analog Stick`);
    return parts.join(' · ') || '—';
  }

  function updateReview() {
    const hardware = getHardwareChoices();
    const artKey = { none: 'artNone', default: 'artDefault', alternate: 'artAlternate', custom: 'artCustom' };
    const yesNo = value => t(value ? 'optionYes' : 'optionNo');
    const rows = [
      [t('controllerModel'), model.modules ? label : model.name],
      ...(!model.customByo && motion.mirrored ? [[t('orientationLabel'), t('orientationMirrored')]] : []),
      ...(model.customByo ? [[t('byoEnclosureSize'), `${layout.dimensions_mm.width} × ${layout.dimensions_mm.depth} × ${layout.dimensions_mm.height} mm`]] : []),
      [t('material'), `${t('acrylicMaterial')} · ${loc(state.acrylic)}`],
      [model.customByo ? t('byoSwitchMix') : t('switchType'), model.customByo ? getByoSwitchSummary() : byId('switch-type').selectedOptions[0].textContent],
      [t('nativePs5'), yesNo(hardware.ps5)], [t('nativeXbox'), yesNo(hardware.xbox)],
      ...(model.rgbButtons === false ? [] : [[t('rgbButtons'), yesNo(hardware.rgb)]]),
      [t('frontArtTitle'), t(artKey[state.frontArtMode])], [t('backArtTitle'), t(artKey[state.backArtMode])],
    ];
    if (hardware.notes) rows.push([t('buttonNotes'), hardware.notes]);
    if (model.modules) {
      for (const editor of editors) {
        const choices = editor.getBuild();
        rows.push([editor.label, [choices.acrylicName, editor.panel.querySelector('#switch-type').selectedOptions[0].textContent].join(' · ')]);
      }
    }
    byId('build-summary').replaceChildren(...rows.flatMap(([label, value]) => {
      const term = document.createElement('dt'), description = document.createElement('dd');
      term.textContent = label;
      description.textContent = value;
      return [term, description];
    }));
    const quantityValid = byId('build-quantity').validity.valid;
    const missing = model.customByo ? [] : editors.filter(editor => !editor.getHardwareChoices().switch);
    byId('download-build').disabled = missing.length > 0 || !quantityValid;
    byId('build-image-status').textContent =
      missing.length ? [t('reviewSwitchNeeded'), ...(model.modules ? missing.map(editor => editor.label) : [])].join(' ') : !quantityValid ? t('reviewQuantityNeeded') : '';
  }

  function getBuildSheetData() {
    const hardware = getHardwareChoices();
    const colors = Object.fromEntries([...KEYCAP_STANDARD, ...KEYCAP_PLA].map(spec => [spec.id, loc(spec)]));
    const artLabels = { none: 'artNone', default: 'artDefault', alternate: 'artAlternate', custom: 'artCustom' };
    const yesNo = value => t(value ? 'optionYes' : 'optionNo');
    const detail = [
      [t('quantity'), byId('build-quantity').value],
      ...(!model.customByo && motion.mirrored ? [[t('orientationLabel'), t('orientationMirrored')]] : []),
      ...(model.customByo ? [[t('byoEnclosureSize'), `${layout.dimensions_mm.width} × ${layout.dimensions_mm.depth} × ${layout.dimensions_mm.height} mm`]] : []),
      [t('material'), `${t('acrylicMaterial')} · ${loc(state.acrylic)}`],
      ...(state.acrylic.code.startsWith('UA-') ? [['SKU', state.acrylic.code]] : []),
      [model.customByo ? t('byoSwitchMix') : t('switchType'), model.customByo ? getByoSwitchSummary() : byId('switch-type').selectedOptions[0].textContent],
      [t('nativeCompatibility'), ''],
      [t('nativePs5'), yesNo(hardware.ps5)], [t('nativeXbox'), yesNo(hardware.xbox)],
      ...(model.rgbButtons === false ? [] : [[t('rgbButtons'), yesNo(hardware.rgb)]]),
      ...(model.customByo ? [] : [[t('boltsTitle'), loc(BOLT_PRESETS[state.boltFinish])], [t('sheetChicago'), t('boltSilver')]]),
    ];
    if (hardware.notes) detail.push([t('buttonNotes'), hardware.notes]);
    const artwork = ['front', 'back'].map(side => {
      const mode = state[`${side}ArtMode`];
      const file = artworkFiles[side];
      return [t(side === 'front' ? 'frontArtTitle' : 'backArtTitle'), file ? `${t(artLabels[mode])} · ${file.name}` : t(artLabels[mode])];
    });
    if (state.frontArtMode === 'custom') {
      const percent = value => new Intl.NumberFormat(LANG, { style: 'percent', maximumFractionDigits: 2 }).format(value);
      artwork.push([t('sheetCrop'), `${percent(state.artScale)} · X ${percent(state.artOx)} · Y ${percent(state.artOy)}`]);
    }
    const main = layout.buttons.map(button => {
      const { id } = button;
      const btn = state.buttons[id];
      const art = btn.artFile?.name ?? (btn.frontCrop ? t('innerArtFrontCrop') : null);
      if (model.customByo && button.byo) {
        const b = button.byo;
        const sw = b.switchType === 'cherry' ? 'Cherry MX' : 'Choc V2';
        const cap = b.capStyle === 'circle' ? `${b.capSize}mm` : `${b.capStyle.toUpperCase()} ${b.capSize}`;
        const rot = b.rot ? ` · ${b.rot}°` : '';
        const col = art ? `${t('colorClear')} · ${art}` : colors[btn.spec.id];
        return [b.label || id, `${sw} · ${cap} · (${b.x}, ${b.y} mm)${rot} · ${col}`];
      }
      return [id, art ? `${t('colorClear')} · ${art}` :
        isSquareCap(button) ? `${colors[btn.spec.id]} · ${t('capProfile')}` : colors[btn.spec.id]];
    });
    if (model.customByo && layout.modules?.length) {
      for (const mod of layout.modules) {
        const b = mod.byo;
        const kind = mod.type === 'oled' ? '0.96" OLED (25×15 / 27.5×27.5 mm)' : 'Analog Stick Box (Ø24 / 22×22 mm)';
        const rot = b.rot ? ` · ${b.rot}°` : '';
        main.push([b.label || mod.id, `${kind} · (${b.x}, ${b.y} mm)${rot}`]);
      }
    }
    const auxiliary = state.tactCapsEnabled
      ? (layout.aux ?? []).map(aux => {
        const labelText = aux.label ?? aux.id.replace('Aux_', 'A');
        const coords = aux.byo ? ` (${aux.byo.x}, ${aux.byo.y} mm) · ` : '';
        return [labelText, `${coords}${loc(TACT_PRESETS[state.tactColors[aux.id]])}`];
      })
      : [[t('sheetAuxWithout'), '']];
    return { detail, artwork, main, auxiliary };
  }

  function captureBuildViews(width, height) {
    const { x, y } = renderer.getSize(new THREE.Vector2());
    const density = renderer.getPixelRatio();
    const rings = editors.map(editor => editor.rings.visible);
    const explosion = motion.explodeCurrent;
    const previewCamera = new THREE.PerspectiveCamera(camera.fov, width / height, camera.near, camera.far);
    const views = [];
    try {
      for (const editor of editors) {
        editor.rings.visible = false;
        if (explosion) editor.applyExplodeValue(0);
      }
      renderer.setPixelRatio(1);
      renderer.setSize(width, height, false);
      for (const angle of ['hero', 'back']) {
        const preset = CAM_PRESETS[angle];
        const target = new THREE.Vector3(...preset.target);
        const offset = new THREE.Vector3(...preset.pos).sub(target);
        const halfWidth = viewLayout.dimensions_mm.width * 0.0005;
        const halfDepth = viewLayout.dimensions_mm.depth * 0.0005;
        const halfFov = THREE.MathUtils.degToRad(camera.fov / 2);
        const fit = Math.max(halfWidth / previewCamera.aspect, halfDepth) / (Math.tan(halfFov) * 0.80) + halfDepth * 0.45;
        previewCamera.position.copy(target).add(offset.setLength(Math.max(fit, offset.length())));
        previewCamera.lookAt(target);
        const shot = document.createElement('canvas');
        shot.width = width;
        shot.height = height;
        const context = shot.getContext('2d');
        context.fillStyle = '#222735';
        context.fillRect(0, 0, width, height);
        renderer.render(scene, previewCamera);
        context.drawImage(canvas, 0, 0);
        views.push(shot);
      }
    } finally {
      renderer.setPixelRatio(density);
      renderer.setSize(x, y, false);
      editors.forEach((editor, i) => {
        if (explosion) editor.applyExplodeValue(explosion);
        editor.rings.visible = rings[i];
      });
      renderer.render(scene, camera);
    }
    return views;
  }

  function wrapSheetText(context, value, width) {
    const lines = [];
    for (const paragraph of value.split('\n')) {
      let line = '';
      for (const word of paragraph.split(/\s+/)) {
        if (context.measureText(`${line} ${word}`.trim()).width > width && line) {
          lines.push(line);
          line = '';
        }
        if (context.measureText(word).width > width) {
          for (const letter of word) {
            if (context.measureText(line + letter).width > width) { lines.push(line); line = ''; }
            line += letter;
          }
        } else {
          line = line ? `${line} ${word}` : word;
        }
      }
      lines.push(line);
    }
    return lines;
  }

  async function downloadBuildSheet() {
    const button = byId('download-build');
    if (button.disabled || !layout) return;
    button.disabled = true;
    try {
      const sheet = document.createElement('canvas');
      const context = sheet.getContext('2d');
      const data = model.modules ? null : getBuildSheetData();
      const columns = model.modules ? editors.map(editor => {
        const item = editor.getBuildSheetData();
        const sections = [[editor.label, item.detail], [t('sheetArtwork'), item.artwork], [t('sheetCaps'), item.main]];
        if (item.auxiliary.length) sections.push([t('sheetAux'), item.auxiliary]);
        return sections;
      }) : [
        [[t('sheetDetails'), data.detail], [t('sheetArtwork'), data.artwork]],
        [[t('sheetCaps'), data.main], ...(layout.aux?.length ? [[t('sheetAux'), data.auxiliary]] : [])],
      ];
      const columnWidth = 704;
      const margin = 52;
      const views = captureBuildViews(columnWidth, 410);
      const font = 'system-ui, sans-serif';
      context.font = `21px ${font}`;
      const measured = columns.map(column => column.map(([heading, rows]) =>
        [heading, rows.map(([key, value]) => wrapSheetText(context, value ? `${key} · ${value}` : key, columnWidth - 24))]));
      const columnsHeight = Math.max(...measured.map(column => column.reduce((height, [, rows]) =>
        height + 58 + rows.reduce((total, lines) => total + lines.length * 28 + 9, 0), 0)));

      sheet.width = 1536;
      sheet.height = 710 + columnsHeight;
      context.fillStyle = '#f8fafc';
      context.fillRect(0, 0, sheet.width, sheet.height);
      context.fillStyle = '#27364f';
      context.font = `700 21px ${font}`;
      context.fillText(`ULTRA ARCADE · ${t('sheetTitle')}`, margin, 48);
      context.font = `750 54px ${font}`;
      context.fillText(model.name, margin, 112);
      const positions = [margin, 780];
      views.forEach((view, index) => {
        context.drawImage(view, positions[index], 145);
        context.fillStyle = '#41516b';
        context.font = `650 20px ${font}`;
        context.fillText(t(index ? 'camBack' : 'camFront'), positions[index], 585);
      });
      measured.forEach((column, index) => {
        let y = 629;
        const x = positions[index];
        for (const [heading, rows] of column) {
          context.font = `700 27px ${font}`;
          context.fillStyle = '#172338';
          context.fillText(heading, x, y);
          context.font = `21px ${font}`;
          y += 37;
          for (const lines of rows) {
            for (const line of lines) {
              context.fillText(line, x, y);
              y += 28;
            }
            y += 9;
          }
          y += 21;
        }
      });
      context.fillStyle = '#41516b';
      context.font = `20px ${font}`;
      if (editors.some(editor => editor.hasFiles())) {
        context.fillText(t('sheetOriginals'), margin, sheet.height - 26);
      }
      const blob = await new Promise(resolve => sheet.toBlob(resolve, 'image/png'));
      if (!blob) throw new Error('Empty PNG');
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.download = `ultra-arcade-${model.id}-ficha.png`;
      link.href = url;
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      showToast(t('sheetSuccess'));
    } catch (error) {
      console.error(error);
      showToast(t('sheetError'));
    } finally {
      if (state.step === 5) updateReview();
      else button.disabled = false;
    }
  }

  function getShareData() {
    const payload = {
      m: model.id, a: state.acrylic.code, b: state.boltFinish,
      te: state.tactCapsEnabled ? 1 : 0, tc: state.tactColors,
      fa: state.frontArtMode, ba: state.backArtMode,
      hw: { ...getHardwareChoices(), notes: undefined },
      k: Object.fromEntries(layout.buttons.map(btn => [btn.id, state.buttons[btn.id].spec.id])),
      ...(motion.mirrored ? { mir: 1 } : {}),
      ...(model.customByo ? { byo: encodeByoCompact(model.byoConfig) } : {}),
    };
    return payload;
  }

  function applyShareConfigIfPresent() {
    if (!location.hash.startsWith('#cfg=')) return;
    try {
      const config = decodeBase64Json(location.hash.slice(5));
      const p = model.modules ? config.modules?.[part.moduleId] : config;
      if (!p) return;
      if ((p.m ?? catalog[0].id) !== model.id) return;
      const ac = ACRYLIC_ITEMS.find(x => x.code === p.a);
      if (ac) { state.acrylic = ac; state.acrylicCat = ac.cat; }
      if (Object.hasOwn(BOLT_PRESETS, p.b)) state.boltFinish = p.b;
      state.tactCapsEnabled = p.te !== 0;
      for (const aux of (layout.aux || [])) {
        const color = p.tc?.[aux.id];
        if (Object.hasOwn(TACT_PRESETS, color)) state.tactColors[aux.id] = color;
      }
      const artMode = (mode, fallback) => mode === 'commissioned' ? 'none' : ['none', 'default', 'alternate'].includes(mode) ? mode : fallback;
      setArtwork('front', artMode(p.fa, p.fa === 0 ? 'none' : 'default'));
      setArtwork('back', artMode(p.ba, p.ba === 1 ? 'default' : 'none'));
      if (['blue', 'brown', 'red'].includes(p.hw?.switch)) byId('switch-type').value = p.hw.switch;
      for (const name of ['rgb', 'ps5', 'xbox']) {
        if (p.hw?.[name] === true) byId(ORDER_FIELDS[name]).value = '1';
      }
      if (p.k) {
        for (const [id, specId] of Object.entries(p.k)) {
          const sp = ALL_KEYCAPS.find(x => x.id === specId);
          if (sp && state.buttons[id] && (!isSquareCap(capSlots[id].meta) || SQUARE_COLORS.includes(sp))) {
            state.buttons[id].spec = sp;
            updateButtonVisual(id);
          }
        }
      }
      if (p.mir === 1 && !model.customByo) motion.mirrored = true;
      markCustomized();
      refreshBuildControls();
    } catch (e) { console.warn('Invalid share hash', e); }
  }

  // =========================================================================
  // 6. STEP NAVIGATION, 4 TEMPLATES & 2D CROP MODAL
  // =========================================================================
  function goToStep(stepNum) {
    state.step = Math.max(1, Math.min(5, stepNum));
    panel.querySelectorAll('.step-tab').forEach(tab => {
      const active = Number(tab.dataset.step) === state.step;
      tab.classList.toggle('active', active);
      if (active) tab.setAttribute('aria-current', 'step');
      else tab.removeAttribute('aria-current');
    });
    panel.querySelectorAll('.step-pane').forEach(p => p.classList.toggle('active', Number(p.dataset.pane) === state.step));
    byId('btn-prev-step').style.visibility = state.step === 1 ? 'hidden' : 'visible';
    byId('btn-next-step').classList.toggle('hidden-block', state.step === 5);
    byId('download-build').classList.toggle('hidden-block', state.step !== 5);
    panel.querySelector('.panel-body').scrollTop = 0;
    if (state.step === 5) updateReview();
    if (state.step === 1) glideCamera('hero');
    else if (state.step === 2) glideCamera('hero');
    else if (state.step === 3) glideCamera('top');
    else if (state.step === 4) glideCamera('hero');
    updateSelectionRings();
  }

  const PRESETS = {
    padrao: { acrylic: 'UA-000', art: 'default', bolt: 'silver', cap: 'white', tact: 'white' },
    alternativo: { acrylic: 'UA-000', art: 'alternate', bolt: 'silver', cap: 'purple', tact: 'black' },
    preto_matte: { acrylic: 'UA-BM502', art: 'none', bolt: 'black', cap: 'black', tact: 'black' },
    transparente: { acrylic: 'UA-000', art: 'none', bolt: 'silver', cap: 'clear', tact: 'clear' },
  };

  function markCustomized() {
    panel.querySelectorAll('#preset-grid .preset-btn').forEach(button => {
      button.classList.remove('active');
      button.setAttribute('aria-pressed', 'false');
    });
  }

  function refreshBuildControls() {
    panel.querySelectorAll('#acrylic-cat-row .pill-btn').forEach(b => b.classList.toggle('active', b.dataset.acat === state.acrylicCat));
    panel.querySelectorAll('#bolt-row .pill-btn').forEach(b => b.classList.toggle('active', b.dataset.bolt === state.boltFinish));
    renderAcrylicSwatches();
    refreshArtwork();
    applyBoltMaterial();
    applyTactCapStyles();
    renderCapControls();
  }

  function applyPreset(name, silent = false) {
    if (!layout) return;
    buttonArtworkRevision++;
    const preset = PRESETS[name];
    state.acrylic = ACRYLIC_ITEMS.find(a => a.code === preset.acrylic);
    state.acrylicCat = state.acrylic.cat;
    state.boltFinish = preset.bolt;
    state.tactCapsEnabled = true;
    const spec = KEYCAP_STANDARD.find(k => k.id === preset.cap);
    for (const btn of layout.buttons) {
      const compatibleSpec = isSquareCap(btn) && !SQUARE_COLORS.includes(spec)
        ? KEYCAP_STANDARD.find(cap => cap.id === (name === 'transparente' ? 'white' : 'black'))
        : spec;
      state.buttons[btn.id] = { spec: compatibleSpec, artTex: null, artLabel: null };
      updateButtonVisual(btn.id);
    }
    for (const aux of (layout.aux || [])) state.tactColors[aux.id] = preset.tact;
    setArtwork('front', preset.art);
    setArtwork('back', preset.art);
    panel.querySelectorAll('#preset-grid .preset-btn').forEach(button => {
      const active = button.dataset.preset === name;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', active);
    });
    refreshBuildControls();
    if (!silent) showToast(t('toastPreset'));
  }

  // 2D Artwork Crop Modal

  const cropCanvas = byId('crop-canvas');
  const cropCtx = cropCanvas.getContext('2d');
  let cropDraft = { scale: 1, ox: 0, oy: 0 };

  function renderCropModal() {
    const cw = cropCanvas.width, ch = cropCanvas.height;
    drawArtOntoContext(cropCtx, cw, ch, frontSourceImg, cropDraft.scale, cropDraft.ox, cropDraft.oy);
    if (!layout) return;
    const w_m = layout.dimensions_mm.width * 0.001, h_m = layout.dimensions_mm.depth * 0.001;
    const xSign = motion.mirrored ? -1 : 1;
    const toX = xm => ((xm * xSign + w_m / 2) / w_m) * cw, toY = zm => ((zm + h_m / 2) / h_m) * ch;
    cropCtx.save();
    cropCtx.strokeStyle = 'rgba(245, 197, 24, 0.92)'; cropCtx.fillStyle = 'rgba(13, 14, 18, 0.55)'; cropCtx.lineWidth = 2;
    for (const outline of layout.front_cutouts_mm ?? []) {
      cropCtx.beginPath();
      outline.forEach(([x, z], i) => {
        if (i === 0) cropCtx.moveTo(toX(x / 1000), toY(z / 1000));
        else cropCtx.lineTo(toX(x / 1000), toY(z / 1000));
      });
      cropCtx.closePath(); cropCtx.fill(); cropCtx.stroke();
    }
    for (const btn of layout.buttons) {
      if (isSquareCap(btn)) {
        if (model.customByo) {
          const rw = ((btn.width_mm ?? 18) * 0.001 / w_m) * cw;
          const rh = ((btn.height_mm ?? 18) * 0.001 / h_m) * ch;
          cropCtx.save();
          cropCtx.translate(toX(btn.position_m[0]), toY(btn.position_m[2]));
          if (btn.rotation_deg) cropCtx.rotate((btn.rotation_deg * Math.PI) / 180);
          cropCtx.fillRect(-rw / 2, -rh / 2, rw, rh);
          cropCtx.strokeRect(-rw / 2, -rh / 2, rw, rh);
          cropCtx.restore();
        }
        continue;
      }
      const r = ((btn.hole_diameter_mm ?? (btn.size_mm === 30 ? 27.15 : 21.9)) * 0.0005 / w_m) * cw;
      cropCtx.beginPath(); cropCtx.arc(toX(btn.position_m[0]), toY(btn.position_m[2]), r, 0, Math.PI * 2); cropCtx.fill(); cropCtx.stroke();
    }
    cropCtx.strokeStyle = 'rgba(255,255,255,0.65)';
    for (const b of layout.bolts) {
      cropCtx.beginPath(); cropCtx.arc(toX(b.position_m[0]), toY(b.position_m[2]), ((b.hole_diameter_mm ?? 7) * 0.0005 / w_m) * cw, 0, Math.PI * 2); cropCtx.fill(); cropCtx.stroke();
    }
    for (const a of (layout.aux || [])) {
      cropCtx.beginPath(); cropCtx.arc(toX(a.position_m[0]), toY(a.position_m[2]), ((a.hole_diameter_mm ?? 4.4) * 0.0005 / w_m) * cw, 0, Math.PI * 2); cropCtx.fill(); cropCtx.stroke();
    }
    for (const mod of (layout.modules || [])) {
      const g = getButtonGeometry(mod.byo);
      if (g.topCutoutShape === 'circle') {
        cropCtx.beginPath();
        cropCtx.arc(toX(mod.position_m[0]), toY(mod.position_m[2]), (g.topCutoutRadius * 0.001 / w_m) * cw, 0, Math.PI * 2);
        cropCtx.fill(); cropCtx.stroke();
      } else {
        const rw = (g.topCutoutHalfW * 2 * 0.001 / w_m) * cw;
        const rh = (g.topCutoutHalfH * 2 * 0.001 / h_m) * ch;
        cropCtx.save();
        cropCtx.translate(toX(mod.position_m[0]), toY(mod.position_m[2]));
        if (mod.rotation_deg) cropCtx.rotate((mod.rotation_deg * Math.PI) / 180);
        cropCtx.fillRect(-rw / 2, -rh / 2, rw, rh);
        cropCtx.strokeRect(-rw / 2, -rh / 2, rw, rh);
        cropCtx.restore();
      }
    }
    cropCtx.restore();
  }

  function openCropModal() {
    cropDraft = { scale: state.artScale, ox: state.artOx, oy: state.artOy };
    byId('crop-zoom').value = cropDraft.scale;
    byId('crop-zoom-val').textContent = `${Math.round(cropDraft.scale * 100)}%`;
    cropModal.classList.add('open');
    renderCropModal();
  }

  let cropDrag = null;
  cropCanvas.addEventListener('pointerdown', e => {
    cropDrag = { x: e.clientX, y: e.clientY, ox: cropDraft.ox, oy: cropDraft.oy };
    cropCanvas.setPointerCapture(e.pointerId);
  });
  cropCanvas.addEventListener('pointermove', e => {
    if (!cropDrag) return;
    const rect = cropCanvas.getBoundingClientRect();
    cropDraft.ox = cropDrag.ox + (e.clientX - cropDrag.x) / rect.width;
    cropDraft.oy = cropDrag.oy + (e.clientY - cropDrag.y) / rect.height;
    renderCropModal();
  });
  cropCanvas.addEventListener('lostpointercapture', () => { cropDrag = null; });
  cropCanvas.addEventListener('wheel', e => {
    e.preventDefault();
    cropDraft.scale = Math.max(0.5, Math.min(2.5, cropDraft.scale - e.deltaY * 0.001));
    byId('crop-zoom').value = cropDraft.scale;
    byId('crop-zoom-val').textContent = `${Math.round(cropDraft.scale * 100)}%`;
    renderCropModal();
  }, { passive: false });

  byId('crop-zoom').oninput = e => {
    cropDraft.scale = parseFloat(e.target.value);
    byId('crop-zoom-val').textContent = `${Math.round(cropDraft.scale * 100)}%`;
    renderCropModal();
  };
  byId('crop-reset').onclick = () => {
    cropDraft = { scale: 1.0, ox: 0, oy: 0 };
    byId('crop-zoom').value = 1.0; byId('crop-zoom-val').textContent = '100%';
    renderCropModal();
  };
  byId('crop-close').onclick = () => cropModal.classList.remove('open');
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') cropModal.classList.remove('open');
  });
  byId('crop-apply').onclick = () => {
    state.artScale = cropDraft.scale; state.artOx = cropDraft.ox; state.artOy = cropDraft.oy;
    redrawFrontArtwork(); cropModal.classList.remove('open');
  };
  byId('btn-open-crop').onclick = openCropModal;

  // =========================================================================
  // 7. UI RENDERERS & EVENT WIRING
  // =========================================================================
  function renderAcrylicSwatches() {
    const wrap = byId('acrylic-swatches');
    wrap.innerHTML = '';
    for (const item of ACRYLIC_ITEMS.filter(a => a.cat === state.acrylicCat)) {
      const btn = document.createElement('button');
      btn.className = 'swatch' + (item.css ? ' ' + item.css : '') + (item.code === state.acrylic.code ? ' active' : '');
      if (!item.css) btn.style.background = item.hex;
      btn.title = item.code.startsWith('UA-') ? `${item.code} — ${loc(item)}` : loc(item);
      const tag = item.type === 'transparent' ? t('badgeTrans') : item.type === 'neon' ? t('badgeNeon') :
                  item.type === 'matte' ? t('badgeMatte') : item.type === 'metallic' ? t('badgeMet') :
                  item.type === 'frosted' ? t('badgeFrs') : item.type === 'glitter' ? t('badgeGlt') :
                  item.type === 'clear' ? t('badgeClear') : item.type === 'smoke' ? t('badgeSmk') : t('badgeOpq');
      if (tag) btn.innerHTML = `<span class="mini-badge">${tag}</span>`;
      btn.setAttribute('aria-label', btn.title);
      btn.setAttribute('aria-pressed', item.code === state.acrylic.code);
      btn.onclick = () => {
        state.acrylic = item;
        markCustomized();
        for (const swatch of wrap.children) {
          swatch.classList.toggle('active', swatch === btn);
          swatch.setAttribute('aria-pressed', swatch === btn);
        }
        applyCaseMaterials();
      };
      wrap.appendChild(btn);
    }
  }

  function renderCapControls(followSelection = true) {
    const ids = getTargetButtonIds();
    const caps = ids.map(id => state.buttons[id]);
    const includesSquare = ids.some(id => isSquareCap(capSlots[id].meta));
    const first = caps[0];
    const sameSpec = first && caps.every(cap => !cap.artTex && cap.spec === first.spec);
    const sameArt = first?.artTex && caps.every(cap => cap.artTex && cap.artLabel === first.artLabel);
    if (followSelection) {
      state.capMode = caps.some(cap => cap.artTex) ? 'artwork' :
        caps.length && caps.every(cap => cap.spec.finish === 'pla') ? 'pla' : 'standard';
    }
    if (includesSquare) state.capMode = 'standard';
    byId('cap-profile-note').hidden = !includesSquare;
    const isArt = state.capMode === 'artwork';
    panel.querySelectorAll('[data-cap-mode]').forEach(button => {
      button.hidden = includesSquare && button.dataset.capMode !== 'standard';
      const active = button.dataset.capMode === state.capMode;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', active);
    });
    byId('btn-art-from-front').disabled = !frontSourceImg;
    byId('btn-art-clear').disabled = !caps.some(cap => cap.artTex);
    byId('cap-palette-wrap').classList.toggle('hidden-block', isArt);
    byId('cap-art-wrap').classList.toggle('hidden-block', !isArt);
    const info = byId('cap-selected-info');
    info.firstElementChild.textContent = sameArt ? t('innerArtLabel') : t('selectedLabel');
    info.lastElementChild.textContent = sameArt ? first.artLabel : sameSpec ? loc(first.spec) : t('mixedButtons');
    if (!isArt) renderCapPalette(sameSpec ? first.spec : null, includesSquare);
  }

  function renderCapPalette(selectedSpec, squareOnly = false) {
    const wrap = byId('btn-swatches');
    wrap.innerHTML = '';
    const list = squareOnly ? SQUARE_COLORS : state.capMode === 'pla' ? KEYCAP_PLA : KEYCAP_STANDARD;
    for (const spec of list) {
      const d = document.createElement('button');
      d.className = 'swatch' + (spec.id === 'clear' ? ' clear-swatch' : '');
      if (spec.id !== 'clear') d.style.background = spec.hex;
      d.title = loc(spec);
      d.setAttribute('aria-label', d.title);
      d.setAttribute('aria-pressed', selectedSpec === spec);
      d.classList.toggle('active', selectedSpec === spec);
      if (spec.finish === 'matte') d.innerHTML = `<span class="mini-badge">${t('badgeMatte')}</span>`;
      else if (spec.finish === 'pla') d.innerHTML = `<span class="mini-badge">${t('badgePla')}</span>`;
      else if (spec.id === 'clear') d.innerHTML = `<span class="mini-badge">${t('badgeClear')}</span>`;
      d.onclick = () => applyCapSpecToTarget(spec);
      wrap.appendChild(d);
    }
  }

  function renderTactSlotsUI() {
    const wrap = byId('tact-slots');
    if (!wrap || !layout) return;
    wrap.innerHTML = '';
    const colors = getTargetTactIds().map(id => state.tactColors[id]);
    panel.querySelectorAll('[data-tact-color]').forEach(button => {
      const active = colors.length > 0 && colors.every(color => color === button.dataset.tactColor);
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', active);
    });
    byId('tact-select-all').classList.toggle('active', state.tactTarget === 'all');
    const count = (layout.aux || []).length;
    byId('tact-select-all').textContent = t('tactAllBtn').replace('{count}', count);
    byId('tact-target-label').textContent =
      state.tactTarget === 'all' ? t('tactAllTag').replace('{count}', count) : `${t('auxPrefix')} ${state.tactTarget.replace('Aux_', '')}`;
    for (const aux of (layout.aux || [])) {
      const colKey = state.tactColors[aux.id] || 'white';
      const p = TACT_PRESETS[colKey];
      const b = document.createElement('button');
      b.className = 'tact-slot-btn' + (state.tactTarget === aux.id ? ' active' : '');
      const slotLabel = aux.label ?? `A${aux.id.replace('Aux_', '')}`;
      b.innerHTML = `<span class="tact-slot-dot" style="background:${p.hex}"></span>${slotLabel}`;
      b.onclick = () => { state.tactTarget = aux.id; renderTactSlotsUI(); updateSelectionRings(); };
      wrap.appendChild(b);
    }
  }

  // Raycasting: click any 3D keycap OR any 3D aux tact cap directly
  const raycaster = new THREE.Raycaster(), pointer = new THREE.Vector2();
  let downPos = { x: 0, y: 0 };
  canvas.addEventListener('pointerdown', e => { downPos = { x: e.clientX, y: e.clientY }; });
  canvas.addEventListener('pointerup', e => {
    if (Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y) > 5) return;
    const rect = canvas.getBoundingClientRect();
    pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(clickableTargets.filter(o => o.visible && o.parent?.visible !== false), false);
    if (!hits.length || !viewLayout) return;
    activateModule(index);
    const hit = hits[0].object;
    if (hit.userData.pickType === 'button') {
      const id = hit.userData.pickId;
      state.target = `btn:${id}`;
      panel.querySelectorAll('#btn-group-row .pill-btn').forEach(b => b.classList.remove('active'));
      byId('btn-target-label').textContent = `${t('buttonPrefix')} ${capSlots[id]?.meta?.label ?? id}`;
      renderCapControls();
      if (state.step !== 3) goToStep(3); else updateSelectionRings();
      const grp = capSlots[id].group, baseY = grp.position.y;
      grp.position.y = baseY - 0.0018;
      setTimeout(() => { grp.position.y = baseY; }, 110);
    } else if (hit.userData.pickType === 'tact') {
      state.tactTarget = hit.userData.pickId;
      if (state.step !== 4) goToStep(4);
      renderTactSlotsUI(); updateSelectionRings();
    }
  });

  panel.querySelectorAll('.step-tab').forEach(tab => tab.onclick = () => goToStep(Number(tab.dataset.step)));
  byId('btn-prev-step').onclick = () => goToStep(state.step - 1);
  byId('btn-next-step').onclick = () => goToStep(state.step + 1);
  byId('build-quantity').addEventListener('input', updateReview);

  panel.querySelectorAll('[data-preset]').forEach(b => b.onclick = () => applyPreset(b.dataset.preset));
  panel.querySelectorAll('#acrylic-cat-row .pill-btn').forEach(btn => {
    btn.onclick = () => {
      panel.querySelectorAll('#acrylic-cat-row .pill-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.acrylicCat = btn.dataset.acat;
      renderAcrylicSwatches();
    };
  });

  panel.querySelectorAll('#btn-group-row .pill-btn').forEach(btn => {
    btn.onclick = () => {
      panel.querySelectorAll('#btn-group-row .pill-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.target = btn.dataset.target;
      byId('btn-target-label').textContent = btn.textContent;
      renderCapControls();
      updateSelectionRings();
    };
  });

  panel.querySelectorAll('[data-cap-mode]').forEach(btn => {
    btn.onclick = () => {
      state.capMode = btn.dataset.capMode;
      renderCapControls(false);
    };
  });

  let buttonArtworkRevision = 0;
  byId('upload-btn-art').onchange = async e => {
    const ids = getTargetButtonIds().filter(id => !isSquareCap(capSlots[id].meta));
    if (!ids.length) return;
    const revision = ++buttonArtworkRevision;
    const upload = await readArtworkFile(e.target);
    if (!upload || revision !== buttonArtworkRevision) return;
    const tex = new THREE.Texture(upload.img); tex.colorSpace = THREE.SRGBColorSpace; tex.needsUpdate = true;
    for (const id of ids) {
      Object.assign(state.buttons[id], { artTex: tex, artLabel: upload.name.slice(0, 32), artFile: upload.file, frontCrop: false });
      updateButtonVisual(id);
    }
    markCustomized();
    renderCapControls();
  };
  byId('btn-art-from-front').onclick = () => {
    if (!frontSourceImg) return;
    buttonArtworkRevision++;
    for (const id of getTargetButtonIds()) {
      const meta = capSlots[id].meta;
      if (isSquareCap(meta)) continue;
      state.buttons[id].artTex = cropFrontArtForButton(meta);
      state.buttons[id].artLabel = t('innerArtFrontCrop');
      state.buttons[id].artFile = null;
      state.buttons[id].frontCrop = true;
      updateButtonVisual(id);
    }
    markCustomized();
    renderCapControls();
  };
  byId('btn-art-clear').onclick = () => {
    buttonArtworkRevision++;
    for (const id of getTargetButtonIds()) {
      Object.assign(state.buttons[id], { artTex: null, artLabel: null, artFile: null, frontCrop: false });
      updateButtonVisual(id);
    }
    markCustomized();
    renderCapControls();
  };

  panel.querySelectorAll('#bolt-row .pill-btn').forEach(btn => {
    btn.onclick = () => {
      panel.querySelectorAll('#bolt-row .pill-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.boltFinish = btn.dataset.bolt;
      markCustomized();
      applyBoltMaterial();
    };
  });
  panel.querySelectorAll('#tact-toggle-row .pill-btn').forEach(btn => {
    btn.onclick = () => {
      panel.querySelectorAll('#tact-toggle-row .pill-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.tactCapsEnabled = btn.dataset.tactOn === '1';
      markCustomized();
      applyTactCapStyles();
    };
  });
  byId('tact-select-all').onclick = () => {
    state.tactTarget = 'all'; renderTactSlotsUI(); updateSelectionRings();
  };
  panel.querySelectorAll('#tact-color-row .pill-btn').forEach(btn => {
    btn.onclick = () => {
      panel.querySelectorAll('#tact-color-row .pill-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.tactCapsEnabled = true;
      panel.querySelectorAll('#tact-toggle-row .pill-btn').forEach(b => b.classList.toggle('active', b.dataset.tactOn === '1'));
      for (const id of getTargetTactIds()) state.tactColors[id] = btn.dataset.tactColor;
      markCustomized();
      applyTactCapStyles();
    };
  });

  async function readArtworkFile(input) {
    const file = input.files[0];
    input.value = '';
    if (!file) return null;
    showToast(t('toastLoadingArt'));
    const url = URL.createObjectURL(file);
    try {
      const img = await loadImage(url);
      if (img.decode) await img.decode().catch(() => {});
      return { img, name: file.name, file };
    } catch {
      showToast(t('toastInvalidArt'));
      return null;
    } finally {
      URL.revokeObjectURL(url);
    }
  }

  function downloadArtworkTemplateSVG() {
    if (!layout) return;
    if (model.customByo && model.byoConfig) {
      const svg = generateCutoutSVG(model.byoConfig);
      const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.download = `ultra-arcade-${model.byoConfig.enclosureId}-gabarito.svg`;
      a.href = url; a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      showToast(t('toastArtTemplateSaved'));
      return;
    }
    const W = Math.round(layout.dimensions_mm.width * 10) / 10;
    const D = Math.round(layout.dimensions_mm.depth * 10) / 10;
    const cx = W / 2, cy = D / 2;
    const xSign = motion.mirrored ? -1 : 1;
    const rx = layout.corner_radius_mm ?? 6;
    const shapes = [];
    for (const outline of layout.front_cutouts_mm ?? []) {
      const pts = outline.map(([x, z]) => `${(cx + x * xSign).toFixed(2)},${(cy + z).toFixed(2)}`).join(' ');
      shapes.push(`    <polygon points="${pts}" />`);
    }
    for (const btn of layout.buttons) {
      if (isSquareCap(btn)) continue;
      const r = (btn.hole_diameter_mm ?? (btn.size_mm === 30 ? 27.15 : 21.9)) / 2;
      shapes.push(`    <circle cx="${(cx + btn.position_m[0] * 1000 * xSign).toFixed(2)}" cy="${(cy + btn.position_m[2] * 1000).toFixed(2)}" r="${r.toFixed(2)}" />`);
    }
    const boltsSvg = (layout.bolts ?? []).map(b =>
      `    <circle cx="${(cx + b.position_m[0] * 1000 * xSign).toFixed(2)}" cy="${(cy + b.position_m[2] * 1000).toFixed(2)}" r="${((b.hole_diameter_mm ?? 5.5) / 2).toFixed(2)}" />`
    );
    const auxSvg = (layout.aux ?? []).map(a =>
      `    <circle cx="${(cx + a.position_m[0] * 1000 * xSign).toFixed(2)}" cy="${(cy + a.position_m[2] * 1000).toFixed(2)}" r="${((a.hole_diameter_mm ?? 3.7) / 2).toFixed(2)}" />`
    );
    const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${W}mm" height="${D}mm" viewBox="0 0 ${W} ${D}">
  <title>Ultra Arcade Artwork Template — ${model.name}${motion.mirrored ? ' (Mirrored)' : ''}</title>
  <g id="outer-boundary" fill="none" stroke="#ff0000" stroke-width="0.25">
    <rect x="0" y="0" width="${W}" height="${D}" rx="${rx}" ry="${rx}" />
  </g>
  <g id="button-cutouts" fill="none" stroke="#0066ff" stroke-width="0.25">
${shapes.join('\n')}
  </g>
  <g id="aux-and-bolts" fill="none" stroke="#888888" stroke-width="0.2">
${[...boltsSvg, ...auxSvg].join('\n')}
  </g>
</svg>
`;
    const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.download = `ultra-arcade-${model.id}${motion.mirrored ? '-mirrored' : ''}-gabarito.svg`;
    a.href = url; a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast(t('toastArtTemplateSaved'));
  }

  const tplBtn = byId('btn-download-art-template');
  if (tplBtn) tplBtn.onclick = downloadArtworkTemplateSVG;

  for (const side of ['front', 'back']) {
    const view = side === 'front' ? 'hero' : 'back';
    panel.querySelectorAll(`[data-${side}]`).forEach(button => {
      button.onclick = () => {
        const nextMode = button.dataset[side];
        if (nextMode === 'custom') {
          state[`${side}ArtMode`] = 'custom';
          if (!artworkFiles[side]) {
            if (side === 'front') { frontSourceImg = null; redrawFrontArtwork(); }
            else { backSourceImg = null; redrawBackArtwork(); }
          }
          markCustomized();
          refreshArtwork();
          glideCamera(view);
          return;
        }
        setArtwork(side, nextMode);
        markCustomized();
        refreshArtwork();
        glideCamera(view);
      };
    });
    byId(`upload-${side}`).onchange = async e => {
      const revision = ++artworkRevision[side];
      const upload = await readArtworkFile(e.target);
      if (!upload || revision !== artworkRevision[side]) return;
      setArtwork(side, 'custom', upload.img, upload.file);
      markCustomized();
      refreshArtwork();
      glideCamera(view);
      if (side === 'front') openCropModal();
    };
  }

  async function init() {
    renderAcrylicSwatches();
    renderCapPalette();
    byId('btn-prev-step').style.visibility = 'hidden';

    layout = model.customByo
      ? buildCustomLayoutFor3D(model.byoConfig)
      : await (await fetch(`./assets/${part.layout}`)).json();
    if (model.customByo) {
      const hasRound = layout.buttons.some(b => !isSquareCap(b));
      const hasKeycap = layout.buttons.some(isSquareCap);
      panel.querySelector('[data-target="directional"]').hidden = !hasKeycap;
      panel.querySelector('[data-target="directional"]').dataset.target = 'keycap';
      panel.querySelector('[data-target="keycap"]').textContent = t('grpKeycaps');
      panel.querySelector('[data-target="action_top"]').hidden = true;
      panel.querySelector('[data-target="action_bottom"]').hidden = true;
      panel.querySelector('[data-target="round"]').hidden = !hasRound;
      state.target = 'all';
      panel.querySelectorAll('#btn-group-row .pill-btn').forEach(b => b.classList.toggle('active', b.dataset.target === 'all'));
      byId('btn-target-label').textContent = t('grpAll');
      // Hide global switch variant dropdown & top bolts card for BYO (switches are per-button)
      byId('switch-type').closest('label').hidden = true;
      byId('bolt-row').closest('.card').hidden = true;
      const svgBtn = byId('download-byo-svg');
      if (svgBtn) {
        svgBtn.classList.remove('hidden-block');
        svgBtn.onclick = () => {
          const svg = generateCutoutSVG(model.byoConfig);
          const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.download = `ultra-arcade-byo-${model.byoConfig.enclosureId}.svg`;
          a.href = url;
          a.click();
          setTimeout(() => URL.revokeObjectURL(url), 1000);
          showToast(t('byoSvgSaved'));
        };
      }
      const jsonBtn = byId('download-byo-json');
      if (jsonBtn) {
        jsonBtn.classList.remove('hidden-block');
        jsonBtn.onclick = () => {
          const clean = saveByoConfig(model.byoConfig);
          const blob = new Blob([JSON.stringify(clean, null, 2)], { type: 'application/json;charset=utf-8' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.download = `ultra-arcade-byo-${clean.enclosureId}.json`;
          a.href = url;
          a.click();
          setTimeout(() => URL.revokeObjectURL(url), 1000);
          showToast(t('byoJsonSaved'));
        };
      }
    } else if (model.modules) {
      const groups = new Set(layout.buttons.map(button => button.group));
      state.target = layout.buttons[0].group;
      for (const button of panel.querySelectorAll('[data-target]')) {
        const group = button.dataset.target;
        button.hidden = group !== 'all' && !groups.has(group);
        button.classList.toggle('active', group === state.target);
        if (group === state.target) byId('btn-target-label').textContent = button.textContent;
      }
    }
    const family = part.switch === 'lib/switch_cherry_mx.glb' ? 'Cherry MX' : 'Choc V2';
    for (const option of byId('switch-type').options) option.textContent = family + ' ' + t(option.dataset.i18n);
    layerCount = layout.layer_count ?? 5;
    topBoltLift = (layout.dimensions_mm.height - 15) / 1000;
    explodedOffsets = layout.exploded_offsets_m ?? { pcb: 0.018, switch: 0.038, cap: 0.072 };
    // Distribute additional support plates below the front artwork and cover.
    layerOffsets = [-0.024, -0.008, 0.012];
    for (let i = 4; i < layerCount; i++) {
      layerOffsets.push(0.032 + (i - 4) * 0.026 / (layerCount - 4));
    }
    layerOffsets.push(0.058);
    frontArtOffset = (layerOffsets.at(-2) + layerOffsets.at(-1)) / 2;
    if (model.id.startsWith('flat-plat')) {
      const groups = LANG === 'en' ? ['Left (L)', 'Right (R)', 'Lower (B)'] : ['Esquerda (L)', 'Direita (R)', 'Inferior (B)'];
      if (model.id === 'flat-plat') {
        groups[2] = LANG === 'en' ? 'Center + lower (C/B)' : 'Centro + inferior (C/B)';
      }
      ['directional', 'action_top', 'action_bottom'].forEach((group, index) => {
        panel.querySelector(`[data-target="${group}"]`).textContent = groups[index];
      });
      byId('btn-target-label').textContent = groups[0];
    }
    const hasSquareCaps = layout.buttons.some(isSquareCap);
    if (!model.customByo) {
      if (layout.buttons.some(button => button.cap_profile === 'xda')) {
        I18N[LANG].capProfile = 'XDA · 1u';
        byId('cap-profile-note').textContent = t('capProfile');
      }
      panel.querySelector('[data-target=round]').hidden = !hasSquareCaps || layout.buttons.every(isSquareCap);
      if (hasSquareCaps) {
        panel.querySelector('[data-target=directional]').textContent = t('grpWasd');
        byId('btn-target-label').textContent = t('grpWasd');
      }
    }
    const artRatio = layout.dimensions_mm.depth / layout.dimensions_mm.width;
    const wMm = Math.round(layout.dimensions_mm.width);
    const dMm = Math.round(layout.dimensions_mm.depth);
    const pxW = Math.round((layout.dimensions_mm.width / 25.4) * 300);
    const pxH = Math.round((layout.dimensions_mm.depth / 25.4) * 300);
    const dimTag = `${wMm} × ${dMm} mm`;
    const dimNote = t('artDims300').replace('{w}', wMm).replace('{h}', dMm).replace('{pw}', pxW).replace('{ph}', pxH);
    for (const side of ['front', 'back']) {
      const tagEl = byId(`${side}-art-dims`);
      const noteEl = byId(`${side}-art-dims-note`);
      if (tagEl) tagEl.textContent = dimTag;
      if (noteEl) noteEl.textContent = dimNote;
    }
    const isFlat = model.id === 'flat';
    artCanvas.height = isFlat ? 1118 : Math.round(artCanvas.width * artRatio);
    cropCanvas.height = isFlat ? 635 : Math.round(cropCanvas.width * artRatio);
    if (model.modules) {
      cropCanvas.style.maxWidth = `calc((100dvh - 220px) / ${artRatio})`;
      cropCanvas.style.alignSelf = 'center';
    }
    cropCanvas.style.aspectRatio = `${cropCanvas.width} / ${cropCanvas.height}`;

    for (const btn of layout.buttons) {
      state.buttons[btn.id] = { spec: KEYCAP_STANDARD[1], artTex: null, artLabel: null }; // Padrão: White Matte
    }
    for (const aux of (layout.aux || [])) state.tactColors[aux.id] = 'white'; // Padrão: Tact Brancos

    const needCherry = model.customByo && layout.buttons.some(b => b.switch_type === 'cherry');
    const needChoc = !model.customByo || layout.buttons.some(b => b.switch_type !== 'cherry');
    const [encScene, chocProto, cherryProto, boltProto, tactCapProto, pcbProto] = await Promise.all([
      model.customByo ? Promise.resolve(buildProceduralEnclosure(layout)) : loadGLB(part.enclosure),
      needChoc ? loadGLB(model.customByo ? 'lib/switch_choc.glb' : (part.switch ?? 'lib/switch_choc.glb')) : null,
      needCherry ? loadGLB('lib/switch_cherry_mx.glb') : null,
      layout.bolts.length ? loadGLB('lib/chicago_bolt.glb') : null,
      (layout.aux || []).length ? loadGLB('lib/tact_cap.glb') : null,
      model.customByo ? Promise.resolve(buildProceduralPcb(layout)) : (part.pcb ? loadGLB(part.pcb) : null),
    ]);

    const enc = model.customByo ? encScene : encScene.clone(true);
    enc.traverse(o => {
      if (o.isMesh) {
        if (o.geometry && !o.geometry.attributes.normal) o.geometry.computeVertexNormals();
        o.castShadow = true; o.receiveShadow = true;
      }
      for (let i = 1; i <= layerCount; i++) {
        if (o.name === `ENC_Layer${i}`) {
          encLayers[i] = o;
          if (o.isMesh && o.geometry) {
            const edgeLine = new THREE.LineSegments(
              new THREE.EdgesGeometry(o.geometry, 35),
              new THREE.LineBasicMaterial({ color: 0xe6f0ff, transparent: true, opacity: 0.32 })
            );
            edgeLine.userData.isAcrylicEdge = true;
            o.add(edgeLine);
          }
        }
        if (o.name === `ENC_Layer${i}_Edge`) encEdges[i] = o;
      }
      if (o.name === 'ArtworkFront') artFrontMesh = o;
      if (o.name === 'ArtworkFront_Paper') artFrontPaperMesh = o;
      if (o.name === 'ArtworkBack') artBackMesh = o;
      if (o.name === 'ArtworkBack_Paper') artBackPaperMesh = o;
    });
    rootGroup.add(enc);

    if (pcbProto) {
      pcbGroup = model.customByo ? pcbProto : pcbProto.clone(true);
      pcbGroup.position.set(...(layout.pcb_offset_m ?? [0, 0, 0]));
      pcbGroup.traverse(o => {
        if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; if (o.material) o.material.side = THREE.DoubleSide; }
      });
      rootGroup.add(pcbGroup);
    }

    for (const btn of layout.buttons) {
      const [x, y, z] = btn.position_m;
      const switchY = btn.switch_y_m ?? y;
      const swProto = (model.customByo && btn.switch_type === 'cherry') ? cherryProto : chocProto;
      const sw = swProto.clone(true); sw.position.set(x, switchY, z);
      if (btn.rotation_deg) sw.rotation.y = -THREE.MathUtils.degToRad(btn.rotation_deg);
      sw.userData.mountY = switchY;
      rootGroup.add(sw); switchInstances.push(sw);
      const capGrp = new THREE.Group(); capGrp.position.set(x, y, z);
      rootGroup.add(capGrp);
      capSlots[btn.id] = { group: capGrp, meta: btn, mesh: null, artDisc: null };
    }

    for (const bolt of layout.bolts) {
      const [x, y, z] = bolt.position_m;
      const b = boltProto.clone(true); b.position.set(x, y, z);
      if (model.modules) b.scale.set(0.58, 1, 0.58);
      if (layerCount === 7) {
        // Extend the barrel to meet the raised screw while keeping its base flush.
        const barrel = b.getObjectByName('Chicago_BottomNut');
        if (barrel) barrel.scale.y = 1.5;
      }
      if (bolt.bottom_nut === false) {
        const nut = b.getObjectByName('Chicago_BottomNut');
        if (nut) nut.visible = false;
      }
      rootGroup.add(b); boltInstances.push(b);
    }

    for (const aux of (layout.aux || [])) {
      const [x, y, z] = aux.position_m;
      const grp = new THREE.Group(); grp.position.set(x, y - 0.0002, z);
      const tc = tactCapProto.clone(true);
      tc.traverse(o => {
        if (o.isMesh) {
          o.castShadow = true; o.receiveShadow = true;
          o.userData.pickType = 'tact'; o.userData.pickId = aux.id;
          clickableTargets.push(o);
        }
      });
      grp.add(tc); rootGroup.add(grp);
      tactSlots[aux.id] = { group: grp, meta: aux };
    }

    if (model.customByo && layout.modules?.length) {
      const topY = layout.dimensions_mm.height / 1000;
      for (const mod of layout.modules) {
        const obj = mod.type === 'oled' ? buildOledModule3D(mod, topY) : buildAnalogStickBox3D(mod, topY);
        rootGroup.add(obj);
        switchInstances.push(obj);
      }
    }

    byId('tact-toggle-row').closest('.card').hidden = !(layout.aux || []).length;
    await Promise.all([rebuildCaps(), preloadArtwork()]);
    applyPreset('padrao', true);
    applyShareConfigIfPresent();
    applyExplodeValue(0);
    const stems = switchInstances.map(sw => sw.getObjectByName('MX_Stem')).filter(Boolean);
    if (stems.length) {
      const selector = byId('switch-type');
      const colors = { red: 0xb32927, blue: 0x3276bc, brown: 0x84523b };
      const updateStems = () => {
        for (const stem of stems) stem.material.color.setHex(colors[selector.value] ?? 0x62656b);
      };
      selector.addEventListener('change', updateStems);
      updateStems();
    }
    byId('download-build').onclick = downloadBuildSheet;
  }

  return {
    part, label, panel, cropModal, state, rootGroup, rings: selectionRingGroup,
    init, goToStep, getBuild, getShareData, getBuildSheetData, getHardwareChoices, applyExplodeValue,
    refreshMirrorVisuals() {
      rootGroup.scale.x = motion.mirrored ? -1 : 1;
      redrawFrontArtwork();
      redrawBackArtwork();
      applyArtworkMaterials();
      if (state.step === 5) updateReview();
    },
    get layout() { return layout; },
    hasFiles: () => Boolean(artworkFiles.front || artworkFiles.back || Object.values(state.buttons).some(cap => cap.artFile)),
    hasCustomArt: () => [state.frontArtMode, state.backArtMode].includes('custom') ||
      Object.values(state.buttons).some(button => button.artTex),
  };
}

async function startBuilder() {
  applyStaticI18N();
  const panel = document.querySelector('aside');
  const modal = document.getElementById('crop-modal');
  const parts = model.modules ? [] : [model];
  if (model.modules) {
    const registry = await (await fetch('./assets/modules.json')).json();
    if (model.modules.length !== 2) throw new Error('A split build requires two modules');
    for (const [index, moduleId] of model.modules.entries()) {
      const entry = registry[moduleId];
      const side = index === 0 ? 'left' : 'right';
      if (entry?.side !== side) throw new Error('Invalid module for ' + side);
      const sideName = LANG === 'en' ? ['Left', 'Right'] : ['Esquerdo', 'Direito'];
      parts.push({ ...entry, moduleId, label: sideName[index] + ' · ' + entry.name });
    }
    I18N[LANG].boltsTitle = LANG === 'en' ? 'Top screws' : 'Parafusos superiores';
    panel.querySelector('[data-i18n="boltsTitle"]').textContent = t('boltsTitle');
    const row = document.createElement('label');
    row.className = 'controller-picker module-picker';
    const title = document.createElement('span');
    title.textContent = LANG === 'en' ? 'Editing module' : 'Editar módulo';
    const picker = document.createElement('select');
    picker.id = 'module-picker';
    picker.disabled = true;
    picker.replaceChildren(...parts.map(part => new Option(part.label, part.moduleId)));
    row.append(title, picker);
    panel.querySelector('.controller-picker').after(row);
  }
  const panels = parts.map((part, i) => i ? panel.cloneNode(true) : panel);
  const modals = parts.map((part, i) => i ? modal.cloneNode(true) : modal);
  for (const [index, part] of parts.entries()) {
    const controlsPanel = panels[index];
    const editor = createEditor(part, index, controlsPanel, modals[index], part.label ?? model.name);
    editors.push(editor);
    editor.rings.visible = index === 0;
    if (model.modules) {
      const picker = controlsPanel.querySelector('#module-picker');
      picker.onchange = () => activateModule(picker.selectedIndex);
      const models = controlsPanel.querySelector('#controller-model');
      models.value = model.id;
      if (index) models.onchange = () => {
        const first = panel.querySelector('#controller-model');
        first.value = models.value;
        first.onchange();
      };
      for (const id of ['build-quantity', 'native-ps5', 'native-xbox']) {
        const field = controlsPanel.querySelector('#' + id);
        field.addEventListener('input', () => {
          for (const sibling of panels) sibling.querySelector('#' + id).value = field.value;
        });
      }
    }
    await editor.init();
  }
  viewLayout = editors[0].layout;
  if (model.modules) {
    const gap = 22;
    const [left, right] = editors;
    const a = left.layout.dimensions_mm;
    const b = right.layout.dimensions_mm;
    left.rootGroup.position.x = -(b.width + gap) / 2000;
    right.rootGroup.position.x = (a.width + gap) / 2000;
    viewLayout = { dimensions_mm: { width: a.width + gap + b.width, depth: Math.max(a.depth, b.depth) } };
  }
  for (const picker of panels.map(item => item.querySelector('#module-picker'))) {
    if (picker) picker.disabled = false;
  }
  function applyMirroredLayout() {
    const mirrorBtn = document.getElementById('btn-mirror-case');
    if (mirrorBtn) {
      mirrorBtn.classList.toggle('active', motion.mirrored);
      mirrorBtn.setAttribute('aria-pressed', String(motion.mirrored));
    }
    if (model.modules && editors.length === 2) {
      const gap = 22;
      const [left, right] = editors;
      const a = left.layout.dimensions_mm;
      const b = right.layout.dimensions_mm;
      const dir = motion.mirrored ? -1 : 1;
      left.rootGroup.position.x = dir * (-(b.width + gap) / 2000);
      right.rootGroup.position.x = dir * ((a.width + gap) / 2000);
    }
    for (const editor of editors) editor.refreshMirrorVisuals();
  }
  const mirrorBtn = document.getElementById('btn-mirror-case');
  if (mirrorBtn && !model.customByo) {
    mirrorBtn.onclick = () => {
      motion.mirrored = !motion.mirrored;
      applyMirroredLayout();
      showToast(motion.mirrored ? t('toastMirrored') : t('toastNormalOrientation'));
    };
  }
  if (motion.mirrored && !model.customByo) applyMirroredLayout();

  window.getUltraArcadeBuild = () => model.modules ? {
    modelId: model.id, model: model.name, quantity: editors[0].getBuild().quantity,
    modules: editors.map(editor => ({ ...editor.getBuild(), modelId: editor.part.moduleId, model: editor.label })),
  } : editors[0].getBuild();
  glideCamera('hero', true);
  document.getElementById('loading-overlay').classList.add('hidden');
}

document.querySelectorAll('.cam-btn').forEach(btn => btn.onclick = () => glideCamera(btn.dataset.cam));
document.getElementById('btn-inside').onclick = () => {
  motion.exploded = !motion.exploded;
  motion.explodeTarget = motion.exploded ? 0.65 : 0.0;
  document.getElementById('btn-inside').classList.toggle('active', motion.exploded);
  document.getElementById('btn-inside').textContent = motion.exploded ? t('assemble') : t('viewInside');
  glideCamera(motion.exploded ? 'inside' : 'hero');
};
document.getElementById('btn-snapshot').onclick = () => {
  editors.forEach(editor => { editor.rings.visible = false; });
  renderer.render(scene, camera);
  const a = document.createElement('a');
  a.download = `ultra-arcade-${model.id}-${editors[activeIndex].state.acrylic.code.toLowerCase()}.png`;
  a.href = canvas.toDataURL('image/png');
  a.click();
  editors[activeIndex].rings.visible = true;
  showToast(t('toastPng'));
};
document.getElementById('btn-share').onclick = async () => {
  const hasCustomArt = editors.some(editor => editor.hasCustomArt());
  if (hasCustomArt) {
    showToast(t('toastShareCustom'));
    return;
  }
  if (location.protocol === 'file:') {
    showToast(t('toastShareLocal'));
    return;
  }
  const url = new URL(location.href);
  url.searchParams.set('model', model.id);
  const payload = model.modules
    ? { m: model.id, modules: Object.fromEntries(editors.map(editor => [editor.part.moduleId, editor.getShareData()])) }
    : editors[0].getShareData();
  url.hash = '#cfg=' + encodeBase64Json(payload);
  history.replaceState(null, '', url.href);
  try { await navigator.clipboard.writeText(location.href); showToast(t('toastShareCopied')); }
  catch { showToast(t('toastShareUrl')); }
};

// =========================================================================
function resize() {
  const wrap = document.getElementById('viewport-wrap');
  const w = wrap.clientWidth, h = wrap.clientHeight;
  camera.aspect = w / h; camera.updateProjectionMatrix();
  renderer.setSize(w, h, false);
  if (cameraPreset) glideCamera(cameraPreset, true);
}
window.addEventListener('resize', resize);
resize();

renderer.setAnimationLoop(() => {
  if (camAnim) {
    const { from, to, fromTarget, toTarget, turn, startedAt } = camAnim;
    const progress = Math.min(1, (performance.now() - startedAt) / 780);
    const ease = progress * progress * (3 - 2 * progress);
    orbit.set(
      THREE.MathUtils.lerp(from.radius, to.radius, ease),
      THREE.MathUtils.lerp(from.phi, to.phi, ease),
      from.theta + turn * ease
    );
    controls.target.lerpVectors(fromTarget, toTarget, ease);
    camera.position.copy(controls.target).add(cameraOffset.setFromSpherical(orbit));
    if (progress === 1) camAnim = null;
  }
  // Smooth eased explode animation
  if (Math.abs(motion.explodeCurrent - motion.explodeTarget) > 0.002) {
    motion.explodeCurrent = reducedMotion.matches ? motion.explodeTarget :
      THREE.MathUtils.lerp(motion.explodeCurrent, motion.explodeTarget, 0.075);
    editors.forEach(editor => editor.applyExplodeValue(motion.explodeCurrent));
  }
  controls.update();
  renderer.render(scene, camera);
});

startBuilder().catch(err => {
  console.error(err);
  document.getElementById('loading-overlay').textContent = t('loadError');
});

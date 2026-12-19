import {
  IS_BIG_BYO,
  MAX_BUTTONS,
  MAX_OLED,
  MAX_ANALOG,
  MAX_LEVER,
  OLED_BUTTON_COST,
  ANALOG_BUTTON_COST,
  EDGE_MARGIN_MM,
  EDGE_MARGIN_X_MM,
  EDGE_MARGIN_Y_MM,
  MIN_LASER_BRIDGE_MM,
  CORNER_RADIUS_MM,
  ENCLOSURE_SIZES,
  SWITCH_TYPES,
  CAP_STYLES,
  CIRCLE_SIZES,
  KEYCAP_SIZES,
  FUNCTION_PRESETS,
  BYO_TEMPLATES,
  isHardwareModule,
  countSwitchButtons,
  getButtonBudget,
  getEnclosureById,
  getEnclosureMargins,
  getButtonGeometry,
  isCapAllowedForSwitch,
  normalizeButton,
  snapValue,
  roundCoord,
  clampButtonToMargin,
  validateLayout,
  saveByoConfig,
  loadByoConfig,
  encodeByoCompact,
  decodeByoCompact,
  encodeBase64Json,
  decodeBase64Json,
  generateCutoutSVG,
} from './byo-core.js';

const urlParams = new URLSearchParams(location.search);
const LANG = urlParams.get('lang') === 'en' ? 'en' : 'pt-BR';
const loc = obj => (LANG === 'en' ? obj.en : obj.pt);

const I18N = {
  'pt-BR': {
    pageTitle: 'Montador Ultra Arcade — Monte o Seu',
    brandTitle: 'Monte o Seu',
    undo: 'Desfazer',
    redo: 'Refazer',
    snapOn: 'Grade 1 mm',
    snapOff: 'Grade: OFF',
    fileMenu: 'Arquivo ▾',
    saveLayout: 'Salvar (.json)',
    loadLayout: 'Abrir (.json)',
    shareLayout: 'Compartilhar',
    exportSvg: 'Baixar SVG (1:1 mm)',
    exportSvgShort: 'SVG',
    toastSavedJson: 'Layout salvo em arquivo (.json)!',
    toastLoadedJson: 'Layout carregado!',
    toastInvalidJson: 'Arquivo de layout inválido.',
    toastShareCopied: 'Link da prévia 3D copiado!',
    toastShareUrl: 'Link atualizado na URL!',
    legendRules: IS_BIG_BYO ? 'Margem 5 cm L/R · 1,5 cm T/B · Ponte mín. 3 mm' : 'Margem 5 mm · Ponte mín. 3 mm',
    enclosureTitle: 'Caixa e Modelo',
    templatesTitle: 'Modelos iniciais',
    addTitle: '+ Adicionar',
    tabButtons: 'Botões',
    tabModules: 'Módulos',
    modulesDesc: 'Máx. 1 OLED e 2 analógicos. Cada módulo consome 2 botões do limite de 38.',
    modAnalogName: 'Analógico',
    switchLabel: 'Switch',
    capStyleLabel: 'Capa',
    capSizeLabel: 'Tamanho',
    xdaBlocked: 'XDA só pode ser usado com Cherry MX.',
    addButton: '+ Adicionar botão',
    inspectorTitle: 'Selecionado',
    funcLabel: 'Função / Rótulo',
    presetPlaceholder: 'Sugestões...',
    rotationLabel: 'Rotação (°)',
    duplicate: 'Duplicar',
    mirrorX: 'Espelhar X',
    deleteBtn: 'Remover',
    canvasTip: 'Clique para editar, Shift+clique ou arraste no fundo para selecionar um grupo, ou use as setas (Shift = 5 mm).',
    groupTitle: 'Grupo selecionado',
    alignLabel: 'Alinhar',
    alignRow: 'Mesma linha (Y)',
    alignCol: 'Mesma coluna (X)',
    groupItems: '{n} itens',
    issuesTitle: 'Ajustes necessários',
    open3d: 'Finalizar em 3D →',
    statusOk: 'Pronto para 3D e SVG',
    statusEmpty: 'Adicione ao menos 1 botão',
    statusIssues: '{n} ajuste(s)',
    toastMaxButtons: 'Limite de botões atingido (cada OLED/Analógico consome 2 posições).',
    toastMaxOled: 'Limite máximo de 1 tela OLED 0.96".',
    toastMaxAnalog: 'Limite máximo de 2 analógicos.',
    toastMaxLever: 'Limite máximo de 1 alavanca Sanwa JLF.',
    toastNoSpace: 'Sem espaço livre automático; mova o botão para uma posição válida.',
    toastXdaConverted: 'XDA não é compatível com Choc V2 — alterado para Low Profile.',
    toastSvgSaved: 'SVG de recortes (1:1 mm) salvo!',
    toastFixIssues: 'Corrija os avisos em vermelho antes de continuar.',
    toastEmpty: 'Adicione pelo menos 1 botão primeiro.',
    issueMargin: IS_BIG_BYO ? 'fora da margem (5 cm L/R · 1,5 cm T/B)' : 'fora da margem de 5 mm',
    issueClearance: 'ponte < 3 mm',
    issueOverlap: 'capas sobrepostas',
    issueIncompat: 'XDA incompatível com Choc V2',
    buttonsCount: '{n} / {max} botões',
  },
  'en': {
    pageTitle: 'Ultra Arcade — Build Your Own',
    brandTitle: 'Build Your Own',
    undo: 'Undo',
    redo: 'Redo',
    snapOn: '1 mm Grid',
    snapOff: 'Grid: OFF',
    fileMenu: 'File ▾',
    saveLayout: 'Save (.json)',
    loadLayout: 'Load (.json)',
    shareLayout: 'Share',
    exportSvg: 'Download SVG (1:1 mm)',
    exportSvgShort: 'SVG',
    toastSavedJson: 'Layout saved to file (.json)!',
    toastLoadedJson: 'Layout loaded!',
    toastInvalidJson: 'Invalid layout file.',
    toastShareCopied: '3D build link copied!',
    toastShareUrl: 'Link saved to URL!',
    legendRules: IS_BIG_BYO ? '5 cm L/R · 1.5 cm T/B margin · 3 mm min bridge' : '5 mm margin · 3 mm min bridge',
    enclosureTitle: 'Case & Template',
    templatesTitle: 'Starter templates',
    addTitle: '+ Add',
    tabButtons: 'Buttons',
    tabModules: 'Modules',
    modulesDesc: 'Max 1 OLED and 2 analog sticks. Each module subtracts 2 from the 38-button limit.',
    modAnalogName: 'Analog Stick',
    switchLabel: 'Switch',
    capStyleLabel: 'Cap',
    capSizeLabel: 'Size',
    xdaBlocked: 'XDA requires Cherry MX switches.',
    addButton: '+ Add Button',
    inspectorTitle: 'Selected',
    funcLabel: 'Function / Label',
    presetPlaceholder: 'Presets...',
    rotationLabel: 'Rotation (°)',
    duplicate: 'Duplicate',
    mirrorX: 'Mirror X',
    deleteBtn: 'Delete',
    canvasTip: 'Click to edit, Shift+click or drag empty space to select a group, or use arrow keys (Shift = 5 mm).',
    groupTitle: 'Selected group',
    alignLabel: 'Align',
    alignRow: 'Same row (Y)',
    alignCol: 'Same column (X)',
    groupItems: '{n} items',
    issuesTitle: 'Needs adjustment',
    open3d: 'Finalize in 3D →',
    statusOk: 'Ready for 3D & SVG',
    statusEmpty: 'Add at least 1 button',
    statusIssues: '{n} issue(s)',
    toastMaxButtons: 'Button limit reached (each OLED/Analog uses 2 button slots).',
    toastMaxOled: 'Maximum of 1 OLED screen allowed.',
    toastMaxAnalog: 'Maximum of 2 analog sticks allowed.',
    toastMaxLever: 'Maximum of 1 Sanwa JLF lever allowed.',
    toastNoSpace: 'No automatic free spot found; drag the button to a valid position.',
    toastXdaConverted: 'XDA is not compatible with Choc V2 — switched to Low Profile.',
    toastSvgSaved: 'Cutout SVG (1:1 mm) downloaded!',
    toastFixIssues: 'Resolve the highlighted red issues before continuing.',
    toastEmpty: 'Add at least 1 button first.',
    issueMargin: IS_BIG_BYO ? 'outside margin (5 cm L/R · 1.5 cm T/B)' : 'outside 5 mm margin',
    issueClearance: 'bridge < 3 mm',
    issueOverlap: 'caps overlap',
    issueIncompat: 'XDA incompatible with Choc V2',
    buttonsCount: '{n} / {max} buttons',
  },
};
const t = key => I18N[LANG]?.[key] ?? I18N['pt-BR'][key] ?? key;

function applyI18n() {
  document.documentElement.lang = LANG;
  document.title = t('pageTitle');
  for (const el of document.querySelectorAll('[data-i18n]')) {
    el.textContent = t(el.dataset.i18n);
  }
  const home = document.getElementById('byo-home');
  home.href = LANG === 'en' ? './?lang=en' : './';
  const langBtn = document.getElementById('byo-lang');
  const brFlag = '<svg class="flag-mini" viewBox="0 0 24 16" aria-hidden="true"><rect width="24" height="16" rx="2" fill="#009c3b"/><polygon points="12,2 21,8 12,14 3,8" fill="#ffdf00"/><circle cx="12" cy="8" r="3.4" fill="#002776"/></svg>';
  const ukFlag = '<svg class="flag-mini" viewBox="0 0 24 16" aria-hidden="true"><rect width="24" height="16" rx="2" fill="#012169"/><path d="M0,0 L24,16 M24,0 L0,16" stroke="#fff" stroke-width="3"/><path d="M0,0 L24,16 M24,0 L0,16" stroke="#C8102E" stroke-width="1.5"/><path d="M12,0 V16 M0,8 H24" stroke="#fff" stroke-width="4.5"/><path d="M12,0 V16 M0,8 H24" stroke="#C8102E" stroke-width="2.5"/></svg>';
  if (LANG === 'en') {
    langBtn.innerHTML = `${brFlag}<span>PT</span>`;
    langBtn.href = './byo.html';
    langBtn.lang = 'pt-BR';
  } else {
    langBtn.innerHTML = `${ukFlag}<span>EN</span>`;
    langBtn.href = './byo.html?lang=en';
    langBtn.lang = 'en';
  }
}

// --- Load initial config (from URL hash #byo= or localStorage) ---

function loadInitialConfig() {
  if (location.hash.startsWith('#byo=')) {
    try {
      const decoded = decodeByoCompact(decodeBase64Json(location.hash.slice(5)));
      if (decoded) {
        saveByoConfig(decoded);
        return decoded;
      }
    } catch (e) {
      console.warn('Invalid #byo hash', e);
    }
  }
  return loadByoConfig();
}

let config = loadInitialConfig();
let selectedIds = new Set(config.buttons[0] ? [config.buttons[0].id] : []);
const getSingleSelectedId = () => (selectedIds.size === 1 ? [...selectedIds][0] : null);
const getSelectedButtons = () => config.buttons.filter(b => selectedIds.has(b.id));
function setSingleSelection(id) {
  selectedIds = id ? new Set([id]) : new Set();
}
function pruneSelection() {
  const validIds = new Set(config.buttons.map(b => b.id));
  for (const id of [...selectedIds]) {
    if (!validIds.has(id)) selectedIds.delete(id);
  }
}
let snapEnabled = true;

// Add-button tool defaults
const addDraft = {
  switchType: 'choc',
  capStyle: 'circle',
  capSize: '24',
};

// Undo / Redo stacks
const history = [];
const redoStack = [];
const MAX_HISTORY = 60;

function pushHistory() {
  history.push(JSON.stringify(config));
  if (history.length > MAX_HISTORY) history.shift();
  redoStack.length = 0;
  updateUndoButtons();
}

function undo() {
  if (!history.length) return;
  redoStack.push(JSON.stringify(config));
  config = JSON.parse(history.pop());
  pruneSelection();
  persistAndRefresh();
  updateUndoButtons();
}

function redo() {
  if (!redoStack.length) return;
  history.push(JSON.stringify(config));
  config = JSON.parse(redoStack.pop());
  pruneSelection();
  persistAndRefresh();
  updateUndoButtons();
}

function updateUndoButtons() {
  document.getElementById('btn-undo').disabled = history.length === 0;
  document.getElementById('btn-redo').disabled = redoStack.length === 0;
}

// --- Toast ---
let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2800);
}

// --- Canvas & Viewport Transform (with Zoom & Pan) ---
const canvas = document.getElementById('byo-canvas');
const ctx = canvas.getContext('2d');
let view = { baseScale: 2.5, scale: 2.5, baseOriginX: 0, baseOriginY: 0, originX: 0, originY: 0, cssW: 800, cssH: 600 };
let camZoom = 1.0;
let camPanX = 0;
let camPanY = 0;
let panMode = false;
const MIN_ZOOM = 1.0;
const MAX_ZOOM = 4.0;

function updateZoomUI() {
  const valEl = document.getElementById('btn-zoom-reset');
  if (valEl) valEl.textContent = `${Math.round(camZoom * 100)}%`;
  const panBtn = document.getElementById('btn-pan-mode');
  if (panBtn) {
    panBtn.classList.toggle('active', panMode);
    panBtn.setAttribute('aria-pressed', String(panMode));
  }
}

function clampPan() {
  if (camZoom <= 1.01) { camPanX = 0; camPanY = 0; return; }
  const enc = getEnclosureById(config.enclosureId);
  const maxPanX = (enc.width * view.scale) * 0.55;
  const maxPanY = (enc.depth * view.scale) * 0.55;
  camPanX = Math.max(-maxPanX, Math.min(maxPanX, camPanX));
  camPanY = Math.max(-maxPanY, Math.min(maxPanY, camPanY));
}

function applyCameraToView() {
  view.scale = view.baseScale * camZoom;
  clampPan();
  view.originX = view.baseOriginX + camPanX;
  view.originY = view.baseOriginY + camPanY;
  updateZoomUI();
}

function setZoomAt(nextZoom, pivotPxX = view.cssW / 2, pivotPxY = view.cssH / 2) {
  const clamped = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, nextZoom));
  if (Math.abs(clamped - camZoom) < 0.001) return;
  const mmX = pxToMmX(pivotPxX);
  const mmY = pxToMmY(pivotPxY);
  camZoom = clamped;
  view.scale = view.baseScale * camZoom;
  camPanX = pivotPxX - view.baseOriginX - mmX * view.scale;
  camPanY = pivotPxY - view.baseOriginY - mmY * view.scale;
  applyCameraToView();
  renderCanvas();
}

function resetCamera() {
  camZoom = 1.0;
  camPanX = 0;
  camPanY = 0;
  applyCameraToView();
  renderCanvas();
}

function computeViewport() {
  const wrap = document.getElementById('canvas-wrap');
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = wrap.clientWidth;
  const h = wrap.clientHeight;
  canvas.width = Math.max(1, Math.round(w * dpr));
  canvas.height = Math.max(1, Math.round(h * dpr));
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const enc = getEnclosureById(config.enclosureId);
  const isCompact = w < 640;
  const padX = isCompact ? 26 : 88;
  const padTop = isCompact ? 68 : 96;
  const padBottom = isCompact ? 54 : 84;
  const availW = Math.max(120, w - padX * 2);
  const availH = Math.max(120, h - padTop - padBottom);
  const baseScale = Math.min(availW / enc.width, availH / enc.depth);
  const baseOriginX = w / 2;
  const baseOriginY = padTop + availH / 2;
  view = { baseScale, scale: baseScale * camZoom, baseOriginX, baseOriginY, originX: baseOriginX, originY: baseOriginY, cssW: w, cssH: h };
  applyCameraToView();
}

const mmToPxX = x => view.originX + x * view.scale;
const mmToPxY = y => view.originY + y * view.scale;
const pxToMmX = px => (px - view.originX) / view.scale;
const pxToMmY = py => (py - view.originY) / view.scale;

function getRotationHandlePx(btn) {
  const g = getButtonGeometry(btn);
  if (g.capShape !== 'rect') return null;
  const distMm = g.capHalfH + 11 / Math.max(0.5, view.scale) + 7;
  const rad = ((btn.rot || 0) * Math.PI) / 180;
  // Local "up" vector is (0, -distMm) rotated by rad
  const hx = btn.x + Math.sin(rad) * distMm;
  const hy = btn.y - Math.cos(rad) * distMm;
  return { x: mmToPxX(hx), y: mmToPxY(hy) };
}

function hitTestButton(mmX, mmY, extraMm = 0) {
  // Reverse order so top-most drawn button is picked first
  for (let i = config.buttons.length - 1; i >= 0; i--) {
    const btn = config.buttons[i];
    const g = getButtonGeometry(btn);
    if (g.capShape === 'circle') {
      const r = Math.max(g.capRadius, g.cutoutRadius, 5) + extraMm;
      if (Math.hypot(mmX - btn.x, mmY - btn.y) <= r) return btn;
    } else {
      const rad = -((btn.rot || 0) * Math.PI) / 180;
      const dx = mmX - btn.x;
      const dy = mmY - btn.y;
      const lx = dx * Math.cos(rad) - dy * Math.sin(rad);
      const ly = dx * Math.sin(rad) + dy * Math.cos(rad);
      if (Math.abs(lx) <= g.capHalfW + 1 + extraMm && Math.abs(ly) <= g.capHalfH + 1 + extraMm) return btn;
    }
  }
  return null;
}

function drawRoundedRectPath(c, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  c.beginPath();
  c.moveTo(x + rad, y);
  c.arcTo(x + w, y, x + w, y + h, rad);
  c.arcTo(x + w, y + h, x, y + h, rad);
  c.arcTo(x, y + h, x, y, rad);
  c.arcTo(x, y, x + w, y, rad);
  c.closePath();
}

let lastValidation = validateLayout(config);

function renderCanvas() {
  const enc = getEnclosureById(config.enclosureId);
  const { scale, cssW, cssH } = view;
  const W = enc.width;
  const D = enc.depth;
  const left = mmToPxX(-W / 2);
  const top = mmToPxY(-D / 2);
  const pxW = W * scale;
  const pxD = D * scale;

  ctx.clearRect(0, 0, cssW, cssH);

  // Subtle drop shadow under enclosure
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.55)';
  ctx.shadowBlur = 28;
  ctx.shadowOffsetY = 12;
  drawRoundedRectPath(ctx, left, top, pxW, pxD, CORNER_RADIUS_MM * scale);
  ctx.fillStyle = '#181c27';
  ctx.fill();
  ctx.restore();

  // Clip inside enclosure for grid and 5mm margin band
  ctx.save();
  drawRoundedRectPath(ctx, left, top, pxW, pxD, CORNER_RADIUS_MM * scale);
  ctx.clip();

  // No-placement margin band (per-enclosure margins)
  const { mx, my } = getEnclosureMargins(enc);
  const mPxX = mx * scale;
  const mPxY = my * scale;
  if (IS_BIG_BYO) {
    const legEl = document.querySelector('[data-i18n="legendRules"]');
    if (legEl) {
      const fmt = v => (v / 10).toFixed(1).replace('.0', '');
      legEl.textContent = LANG === 'en'
        ? (mx === my ? `${fmt(mx)} cm margin · 3 mm min bridge` : `${fmt(mx)} cm L/R · ${fmt(my)} cm T/B margin · 3 mm min bridge`)
        : (mx === my ? `Margem ${fmt(mx).replace('.', ',')} cm · Ponte mín. 3 mm` : `Margem ${fmt(mx).replace('.', ',')} cm L/R · ${fmt(my).replace('.', ',')} cm T/B · Ponte mín. 3 mm`);
    }
  }
  ctx.fillStyle = 'rgba(242, 95, 92, 0.11)';
  ctx.fillRect(left, top, pxW, mPxY);
  ctx.fillRect(left, top + pxD - mPxY, pxW, mPxY);
  ctx.fillRect(left, top + mPxY, mPxX, pxD - mPxY * 2);
  ctx.fillRect(left + pxW - mPxX, top + mPxY, mPxX, pxD - mPxY * 2);

  // Grid lines (1mm minor if scale >= 3.2, 5mm medium, 10mm major)
  if (scale >= 3.2) {
    ctx.beginPath();
    ctx.strokeStyle = 'rgba(255,255,255,0.03)';
    ctx.lineWidth = 1;
    for (let x = Math.ceil(-W / 2); x <= Math.floor(W / 2); x += 1) {
      const px = mmToPxX(x);
      ctx.moveTo(px, top); ctx.lineTo(px, top + pxD);
    }
    for (let y = Math.ceil(-D / 2); y <= Math.floor(D / 2); y += 1) {
      const py = mmToPxY(y);
      ctx.moveTo(left, py); ctx.lineTo(left + pxW, py);
    }
    ctx.stroke();
  }

  ctx.beginPath();
  ctx.strokeStyle = 'rgba(255,255,255,0.065)';
  ctx.lineWidth = 1;
  for (let x = Math.ceil(-W / 2 / 5) * 5; x <= W / 2; x += 5) {
    const px = mmToPxX(x);
    ctx.moveTo(px, top); ctx.lineTo(px, top + pxD);
  }
  for (let y = Math.ceil(-D / 2 / 5) * 5; y <= D / 2; y += 5) {
    const py = mmToPxY(y);
    ctx.moveTo(left, py); ctx.lineTo(left + pxW, py);
  }
  ctx.stroke();

  // Center crosshairs (0, 0)
  ctx.beginPath();
  ctx.strokeStyle = 'rgba(245, 197, 24, 0.16)';
  ctx.setLineDash([4, 4]);
  ctx.moveTo(mmToPxX(0), top); ctx.lineTo(mmToPxX(0), top + pxD);
  ctx.moveTo(left, mmToPxY(0)); ctx.lineTo(left + pxW, mmToPxY(0));
  ctx.stroke();
  ctx.setLineDash([]);

  // Safe-zone inner border
  ctx.strokeStyle = 'rgba(242, 95, 92, 0.55)';
  ctx.lineWidth = 1.2;
  ctx.setLineDash([5, 4]);
  ctx.strokeRect(left + mPxX, top + mPxY, pxW - mPxX * 2, pxD - mPxY * 2);
  ctx.setLineDash([]);
  ctx.restore();

  // Outer enclosure crisp stroke
  drawRoundedRectPath(ctx, left, top, pxW, pxD, CORNER_RADIUS_MM * scale);
  ctx.strokeStyle = '#5c667d';
  ctx.lineWidth = 1.6;
  ctx.stroke();

  // Dimension rulers (top & left)
  ctx.save();
  ctx.fillStyle = '#7f89a0';
  ctx.strokeStyle = '#384052';
  ctx.font = '10px system-ui, sans-serif';
  ctx.textAlign = 'center';
  const step = scale >= 2.2 ? 20 : 40;
  for (let x = Math.ceil(-W / 2 / step) * step; x <= W / 2; x += step) {
    const px = mmToPxX(x);
    ctx.beginPath(); ctx.moveTo(px, top - 6); ctx.lineTo(px, top - 1); ctx.stroke();
    ctx.fillText(`${x}`, px, top - 9);
  }
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  for (let y = Math.ceil(-D / 2 / step) * step; y <= D / 2; y += step) {
    const py = mmToPxY(y);
    ctx.beginPath(); ctx.moveTo(left - 6, py); ctx.lineTo(left - 1, py); ctx.stroke();
    ctx.fillText(`${y}`, left - 9, py);
  }
  ctx.restore();

  // Conflict connector lines
  if (lastValidation.conflictPairs.length) {
    ctx.save();
    ctx.strokeStyle = 'rgba(242, 95, 92, 0.75)';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([3, 3]);
    for (const [idA, idB] of lastValidation.conflictPairs) {
      const a = config.buttons.find(b => b.id === idA);
      const b = config.buttons.find(b => b.id === idB);
      if (!a || !b) continue;
      ctx.beginPath();
      ctx.moveTo(mmToPxX(a.x), mmToPxY(a.y));
      ctx.lineTo(mmToPxX(b.x), mmToPxY(b.y));
      ctx.stroke();
    }
    ctx.restore();
  }

  // Draw buttons
  const singleId = getSingleSelectedId();
  for (const btn of config.buttons) {
    const g = getButtonGeometry(btn);
    const px = mmToPxX(btn.x);
    const py = mmToPxY(btn.y);
    const isSel = selectedIds.has(btn.id);
    const hasErr = lastValidation.issuesByButton.has(btn.id);

    const palette = btn.switchType === 'cherry'
      ? { fill: 'rgba(76, 201, 240, 0.22)', stroke: '#4cc9f0', badge: '#9ee4fb' }
      : btn.switchType === 'tact'
        ? { fill: 'rgba(192, 132, 252, 0.26)', stroke: '#c084fc', badge: '#e4c7ff' }
        : btn.switchType === 'oled'
          ? { fill: 'rgba(45, 212, 191, 0.16)', stroke: '#2dd4bf', badge: '#99f6e4' }
          : btn.switchType === 'analog'
            ? { fill: 'rgba(52, 211, 153, 0.16)', stroke: '#34d399', badge: '#a7f3d0' }
            : btn.switchType === 'lever'
              ? { fill: 'rgba(249, 115, 22, 0.22)', stroke: '#f97316', badge: '#fdba74' }
              : { fill: 'rgba(245, 197, 24, 0.20)', stroke: '#f5c518', badge: '#fde27c' };

    ctx.save();
    ctx.translate(px, py);
    if (btn.rot) ctx.rotate((btn.rot * Math.PI) / 180);

    // 1. Cap / Module silhouette
    if (btn.switchType === 'oled') {
      const rw = g.capHalfW * 2 * scale;
      const rh = g.capHalfH * 2 * scale;
      drawRoundedRectPath(ctx, -rw / 2, -rh / 2, rw, rh, 2 * scale);
      ctx.fillStyle = hasErr ? 'rgba(242, 95, 92, 0.30)' : '#0f1722';
      ctx.fill();
      ctx.strokeStyle = hasErr ? '#f25f5c' : isSel ? '#ffffff' : palette.stroke;
      ctx.lineWidth = isSel ? 2.4 : 1.5;
      ctx.stroke();

      // 4-pin I2C header dots at top
      ctx.fillStyle = '#d4a11c';
      for (let h = -1.5; h <= 1.5; h += 1) {
        ctx.beginPath();
        ctx.arc(h * 2.54 * scale, -rh / 2 + 2.4 * scale, 0.8 * scale, 0, Math.PI * 2);
        ctx.fill();
      }
      // Active 25 x 15 mm glass screen window
      const vw = g.topCutoutHalfW * 2 * scale;
      const vh = g.topCutoutHalfH * 2 * scale;
      ctx.fillStyle = '#06111c';
      ctx.fillRect(-vw / 2, -vh / 2 + 1.2 * scale, vw, vh);
      ctx.strokeStyle = hasErr ? 'rgba(242, 95, 92, 0.85)' : '#2dd4bf';
      ctx.lineWidth = 1;
      ctx.strokeRect(-vw / 2, -vh / 2 + 1.2 * scale, vw, vh);
    } else if (btn.switchType === 'lever') {
      // 35 mm Balltop / Dustwasher silhouette + 24 mm shaft hole
      ctx.beginPath();
      ctx.arc(0, 0, g.capRadius * scale, 0, Math.PI * 2);
      ctx.fillStyle = hasErr ? 'rgba(242, 95, 92, 0.30)' : palette.fill;
      ctx.fill();
      ctx.strokeStyle = hasErr ? '#f25f5c' : isSel ? '#ffffff' : palette.stroke;
      ctx.lineWidth = isSel ? 2.4 : 1.6;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(0, 0, g.cutoutRadius * scale, 0, Math.PI * 2);
      ctx.strokeStyle = hasErr ? 'rgba(242, 95, 92, 0.85)' : 'rgba(255,255,255,0.5)';
      ctx.lineWidth = 1.1;
      ctx.setLineDash([3, 3]);
      ctx.stroke();
      ctx.setLineDash([]);
    } else if (btn.switchType === 'analog') {
      const rw = g.capHalfW * 2 * scale;
      const rh = g.capHalfH * 2 * scale;
      drawRoundedRectPath(ctx, -rw / 2, -rh / 2, rw, rh, 2.5 * scale);
      ctx.fillStyle = hasErr ? 'rgba(242, 95, 92, 0.30)' : palette.fill;
      ctx.fill();
      ctx.strokeStyle = hasErr ? '#f25f5c' : isSel ? '#ffffff' : palette.stroke;
      ctx.lineWidth = isSel ? 2.4 : 1.5;
      ctx.stroke();

      // 24 mm circular top gate cutout (dashed)
      ctx.beginPath();
      ctx.arc(0, 0, g.topCutoutRadius * scale, 0, Math.PI * 2);
      ctx.strokeStyle = hasErr ? 'rgba(242, 95, 92, 0.85)' : 'rgba(255,255,255,0.45)';
      ctx.lineWidth = 1.1;
      ctx.setLineDash([3, 3]);
      ctx.stroke();
      ctx.setLineDash([]);

      // Thumbstick cap (18.5 mm OD)
      ctx.beginPath();
      ctx.arc(0, 0, 9.25 * scale, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(20, 24, 34, 0.85)';
      ctx.fill();
      ctx.strokeStyle = palette.stroke;
      ctx.lineWidth = 1.4;
      ctx.stroke();
    } else if (g.capShape === 'circle') {
      ctx.beginPath();
      ctx.arc(0, 0, g.capRadius * scale, 0, Math.PI * 2);
      ctx.fillStyle = hasErr ? 'rgba(242, 95, 92, 0.30)' : palette.fill;
      ctx.fill();
      ctx.strokeStyle = hasErr ? '#f25f5c' : isSel ? '#ffffff' : palette.stroke;
      ctx.lineWidth = isSel ? 2.4 : 1.4;
      ctx.stroke();

      // Laser cutout outline (dashed)
      ctx.beginPath();
      ctx.arc(0, 0, g.cutoutRadius * scale, 0, Math.PI * 2);
      ctx.strokeStyle = hasErr ? 'rgba(242, 95, 92, 0.85)' : 'rgba(255,255,255,0.34)';
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 3]);
      ctx.stroke();
      ctx.setLineDash([]);
    } else {
      const rw = g.capHalfW * 2 * scale;
      const rh = g.capHalfH * 2 * scale;
      drawRoundedRectPath(ctx, -rw / 2, -rh / 2, rw, rh, 2.5 * scale);
      ctx.fillStyle = hasErr ? 'rgba(242, 95, 92, 0.30)' : palette.fill;
      ctx.fill();
      ctx.strokeStyle = hasErr ? '#f25f5c' : isSel ? '#ffffff' : palette.stroke;
      ctx.lineWidth = isSel ? 2.4 : 1.4;
      ctx.stroke();

      // XDA inner dish indicator vs Low Profile flat
      if (btn.capStyle === 'xda') {
        drawRoundedRectPath(ctx, -rw / 2 + 2.5 * scale, -rh / 2 + 2.5 * scale, rw - 5 * scale, rh - 5 * scale, 1.5 * scale);
        ctx.strokeStyle = 'rgba(255,255,255,0.22)';
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // 14x14mm switch plate cutout (dashed)
      const sw = g.cutoutHalfW * 2 * scale;
      ctx.strokeStyle = hasErr ? 'rgba(242, 95, 92, 0.85)' : 'rgba(255,255,255,0.34)';
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 3]);
      ctx.strokeRect(-sw / 2, -sw / 2, sw, sw);
      ctx.setLineDash([]);
    }

    // Label text (keep upright if small or follow cap)
    ctx.fillStyle = '#f8f9fc';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const fontSize = btn.switchType === 'tact'
      ? Math.max(8, Math.min(10, 3.2 * scale))
      : Math.max(9, Math.min(12.5, 4.2 * scale));
    ctx.font = `700 ${fontSize}px system-ui, sans-serif`;
    if (btn.switchType === 'tact') {
      ctx.fillText(btn.label, 0, -g.capRadius * scale - 6);
    } else if (btn.switchType === 'oled') {
      ctx.fillStyle = '#5eead4';
      ctx.fillText(btn.label || 'OLED', 0, -1 * scale);
      ctx.font = `600 ${Math.max(7, fontSize - 2.5)}px system-ui, sans-serif`;
      ctx.fillText('0.96" OLED', 0, 3.8 * scale);
    } else if (btn.switchType === 'lever') {
      // 35 mm Balltop / Dustwasher silhouette + 24 mm shaft hole
      ctx.beginPath();
      ctx.arc(0, 0, g.capRadius * scale, 0, Math.PI * 2);
      ctx.fillStyle = hasErr ? 'rgba(242, 95, 92, 0.30)' : palette.fill;
      ctx.fill();
      ctx.strokeStyle = hasErr ? '#f25f5c' : isSel ? '#ffffff' : palette.stroke;
      ctx.lineWidth = isSel ? 2.4 : 1.6;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(0, 0, g.cutoutRadius * scale, 0, Math.PI * 2);
      ctx.strokeStyle = hasErr ? 'rgba(242, 95, 92, 0.85)' : 'rgba(255,255,255,0.5)';
      ctx.lineWidth = 1.1;
      ctx.setLineDash([3, 3]);
      ctx.stroke();
      ctx.setLineDash([]);
    } else if (btn.switchType === 'analog') {
      ctx.fillText(btn.label || 'L-Stick', 0, -2);
      ctx.fillStyle = palette.badge;
      ctx.font = `600 ${Math.max(7, fontSize - 2.5)}px system-ui, sans-serif`;
      ctx.fillText('ANALOG', 0, fontSize * 0.72);
    } else {
      ctx.fillText(btn.label, 0, -2.5);
      ctx.fillStyle = palette.badge;
      ctx.font = `600 ${Math.max(7.5, fontSize - 2.5)}px system-ui, sans-serif`;
      const swShort = btn.switchType === 'cherry' ? 'MX' : (IS_BIG_BYO ? 'SANWA' : 'CHOC');
      const capShort = btn.capStyle === 'circle' ? `${btn.capSize}` : btn.capStyle === 'xda' ? `XDA ${btn.capSize}` : `LP ${btn.capSize}`;
      ctx.fillText(`${swShort}·${capShort}`, 0, fontSize * 0.72);
    }
    ctx.restore();

    // Rotation handle only when a single rectangular item is selected
    if (btn.id === singleId && g.capShape === 'rect') {
      const handle = getRotationHandlePx(btn);
      if (handle) {
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(handle.x, handle.y);
        ctx.strokeStyle = '#f5c518';
        ctx.lineWidth = 1.4;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(handle.x, handle.y, 6, 0, Math.PI * 2);
        ctx.fillStyle = '#f5c518';
        ctx.fill();
        ctx.strokeStyle = '#14151a';
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.restore();
      }
    }
  }

  // Marquee selection box overlay
  if (dragState?.mode === 'marquee') {
    const x1 = Math.min(dragState.startPx.x, dragState.curPx.x);
    const y1 = Math.min(dragState.startPx.y, dragState.curPx.y);
    const w = Math.abs(dragState.curPx.x - dragState.startPx.x);
    const h = Math.abs(dragState.curPx.y - dragState.startPx.y);
    ctx.save();
    ctx.fillStyle = 'rgba(255, 208, 0, 0.12)';
    ctx.strokeStyle = '#ffd000';
    ctx.lineWidth = 1.4;
    ctx.setLineDash([5, 4]);
    ctx.fillRect(x1, y1, w, h);
    ctx.strokeRect(x1, y1, w, h);
    ctx.restore();
  }
}

// --- Smart Auto-Placement for New Buttons ---

function findFreePosition(templateBtn) {
  const enc = getEnclosureById(config.enclosureId);
  const sel = config.buttons.find(b => b.id === getSingleSelectedId());
  const seedX = sel ? sel.x + 26 : 0;
  const seedY = sel ? sel.y : 0;

  // Test spiral candidate offsets on a 2mm step
  const maxR = Math.hypot(enc.width, enc.depth);
  const candidates = [[seedX, seedY], [0, 0]];
  for (let r = 8; r <= maxR; r += 6) {
    const steps = Math.max(8, Math.round((2 * Math.PI * r) / 8));
    for (let k = 0; k < steps; k++) {
      const a = (k / steps) * Math.PI * 2;
      candidates.push([
        snapValue(seedX + Math.cos(a) * r, true),
        snapValue(seedY + Math.sin(a) * r, true),
      ]);
    }
  }

  for (const [cx, cy] of candidates) {
    const testBtn = { ...templateBtn, x: cx, y: cy };
    const clamped = clampButtonToMargin(testBtn, enc);
    testBtn.x = snapValue(clamped.x, snapEnabled);
    testBtn.y = snapValue(clamped.y, snapEnabled);
    const res = validateLayout({ ...config, buttons: [...config.buttons, testBtn] });
    if (!res.issuesByButton.has(testBtn.id)) {
      return { x: testBtn.x, y: testBtn.y, found: true };
    }
  }
  const fallback = clampButtonToMargin({ ...templateBtn, x: 0, y: 0 }, enc);
  return { x: snapValue(fallback.x, snapEnabled), y: snapValue(fallback.y, snapEnabled), found: false };
}

function nextButtonId() {
  let n = config.buttons.length + 1;
  while (config.buttons.some(b => b.id === `b${n}`)) n++;
  return `b${n}`;
}

function nextButtonLabel(switchType) {
  if (switchType === 'oled') return 'OLED';
  if (switchType === 'analog') {
    const count = config.buttons.filter(b => b.switchType === 'analog').length;
    return count === 0 ? 'L-Stick' : count === 1 ? 'R-Stick' : `Stick ${count + 1}`;
  }
  if (switchType === 'tact') {
    let n = config.buttons.filter(b => b.switchType === 'tact').length + 1;
    while (config.buttons.some(b => b.label === `Aux ${n}`)) n++;
    return `Aux ${n}`;
  }
  let n = config.buttons.filter(b => !isHardwareModule(b) && b.switchType !== 'tact').length + 1;
  while (config.buttons.some(b => b.label === `B${n}`)) n++;
  return `B${n}`;
}

// --- UI Rendering ---

function renderEnclosurePicker() {
  const grid = document.getElementById('enclosure-grid');
  const current = getEnclosureById(config.enclosureId);
  document.getElementById('enclosure-tag').textContent = loc(current.name);
  grid.innerHTML = '';
  for (const enc of ENCLOSURE_SIZES) {
    const btn = document.createElement('button');
    btn.className = 'size-btn' + (enc.id === config.enclosureId ? ' active' : '');
    btn.innerHTML = `<strong>${loc(enc.name)}</strong><span>${enc.width} × ${enc.depth} mm</span>`;
    btn.onclick = () => {
      if (config.enclosureId === enc.id) return;
      pushHistory();
      config.enclosureId = enc.id;
      computeViewport();
      persistAndRefresh();
    };
    grid.appendChild(btn);
  }
}

function renderTemplateRow() {
  const row = document.getElementById('template-row');
  row.innerHTML = '';
  for (const tpl of Object.values(BYO_TEMPLATES)) {
    const btn = document.createElement('button');
    btn.className = 'pill-btn sm';
    btn.textContent = loc(tpl.name);
    btn.onclick = () => {
      pushHistory();
      config = tpl.build(config.enclosureId);
      setSingleSelection(config.buttons[0]?.id ?? null);
      computeViewport();
      persistAndRefresh();
    };
    row.appendChild(btn);
  }
}

function renderSwitchCapControls(prefix, target, onChange) {
  const swRow = document.getElementById(`${prefix}-switch-row`);
  const styleGroup = document.getElementById(`${prefix}-cap-style-group`);
  const styleRow = document.getElementById(`${prefix}-cap-style-row`);
  const sizeGroup = document.getElementById(`${prefix}-cap-size-group`);
  const sizeRow = document.getElementById(`${prefix}-cap-size-row`);
  const xdaNote = document.getElementById(`${prefix}-xda-note`);

  const buttonSwitches = SWITCH_TYPES.filter(sw => !['oled', 'analog', 'lever'].includes(sw.id));
  swRow.innerHTML = '';
  for (const sw of buttonSwitches) {
    const btn = document.createElement('button');
    btn.className = 'pill-btn sm' + (target.switchType === sw.id ? ' active' : '');
    btn.textContent = loc(sw.label);
    btn.onclick = () => {
      let converted = false;
      const next = { ...target, switchType: sw.id };
      if (sw.id === 'tact') {
        next.capStyle = 'tact';
        next.capSize = 'tact';
      } else if (IS_BIG_BYO && sw.id === 'choc') {
        // Sanwa arcade buttons are always round 24 mm or 30 mm (no separate cap style)
        next.capStyle = 'circle';
        if (!['24', '30'].includes(next.capSize)) next.capSize = '30';
      } else {
        if (next.capStyle === 'tact') {
          next.capStyle = 'circle';
          next.capSize = '24';
        }
        if (sw.id === 'choc' && next.capStyle === 'xda') {
          next.capStyle = 'low-profile';
          converted = true;
        }
      }
      onChange(next, converted);
    };
    swRow.appendChild(btn);
  }

  const noCapOptions = ['tact', 'oled', 'analog', 'lever'].includes(target.switchType);
  const isBigSanwa = IS_BIG_BYO && target.switchType === 'choc';
  styleGroup.hidden = noCapOptions || isBigSanwa;
  sizeGroup.hidden = noCapOptions;
  if (noCapOptions) return;

  xdaNote.hidden = target.switchType !== 'choc' || isBigSanwa;

  styleRow.innerHTML = '';
  for (const st of CAP_STYLES) {
    const allowed = isCapAllowedForSwitch(target.switchType, st.id);
    const btn = document.createElement('button');
    btn.className = 'pill-btn sm' + (target.capStyle === st.id ? ' active' : '');
    btn.textContent = loc(st.label);
    btn.disabled = !allowed;
    if (!allowed) btn.title = t('xdaBlocked');
    btn.onclick = () => {
      if (!allowed) return;
      const next = { ...target, capStyle: st.id };
      if (st.id === 'circle') {
        if (!['24', '30'].includes(next.capSize)) next.capSize = '24';
      } else {
        if (!KEYCAP_SIZES.some(k => k.id === next.capSize)) next.capSize = '1u';
      }
      onChange(next, false);
    };
    styleRow.appendChild(btn);
  }

  sizeRow.innerHTML = '';
  const sizeList = target.capStyle === 'circle' ? CIRCLE_SIZES : KEYCAP_SIZES;
  for (const sz of sizeList) {
    const btn = document.createElement('button');
    btn.className = 'pill-btn sm' + (target.capSize === sz.id ? ' active' : '');
    btn.textContent = typeof sz.label === 'string' ? sz.label : loc(sz.label);
    btn.onclick = () => onChange({ ...target, capSize: sz.id }, false);
    sizeRow.appendChild(btn);
  }
}

function canAddItem(switchType) {
  const b = getButtonBudget(config.buttons);
  if (switchType === 'oled') {
    if (b.oledCount >= MAX_OLED) return { ok: false, reason: 'toastMaxOled' };
    if (b.remainingSlots < OLED_BUTTON_COST) return { ok: false, reason: 'toastMaxButtons' };
    return { ok: true };
  }
  if (switchType === 'analog') {
    if (b.analogCount >= MAX_ANALOG) return { ok: false, reason: 'toastMaxAnalog' };
    if (b.remainingSlots < ANALOG_BUTTON_COST) return { ok: false, reason: 'toastMaxButtons' };
    return { ok: true };
  }
  if (switchType === 'lever') {
    if (b.leverCount >= MAX_LEVER) return { ok: false, reason: 'toastMaxLever' };
    return { ok: true };
  }
  if (b.remainingSlots < 1) return { ok: false, reason: 'toastMaxButtons' };
  return { ok: true };
}

function renderAddCard() {
  const b = getButtonBudget(config.buttons);
  document.getElementById('add-count-tag').textContent = `${b.switchCount} / ${b.maxSwitches}`;
  document.getElementById('btn-add-button').disabled = b.remainingSlots < 1;
  const oledBtn = document.getElementById('btn-add-oled');
  const analogBtn = document.getElementById('btn-add-analog');
  const leverBtn = document.getElementById('btn-add-lever');
  if (oledBtn) oledBtn.disabled = !canAddItem('oled').ok;
  if (analogBtn) analogBtn.disabled = !canAddItem('analog').ok;
  if (leverBtn) leverBtn.disabled = !canAddItem('lever').ok;
  renderSwitchCapControls('add', addDraft, (next, converted) => {
    Object.assign(addDraft, next);
    if (converted) showToast(t('toastXdaConverted'));
    renderAddCard();
  });
}

function renderInspector() {
  const card = document.getElementById('inspector-card');
  const groupCard = document.getElementById('group-card');
  const hint = document.getElementById('no-selection-card');
  const selected = getSelectedButtons();

  if (selected.length > 1) {
    card.hidden = true;
    hint.hidden = true;
    groupCard.hidden = false;
    document.getElementById('group-count-tag').textContent = t('groupItems').replace('{n}', selected.length);
    const b = getButtonBudget(config.buttons);
    const addOled = selected.filter(x => x.switchType === 'oled').length;
    const addAnalog = selected.filter(x => x.switchType === 'analog').length;
    const addSlots = selected.reduce((s, x) => s + (x.switchType === 'oled' ? OLED_BUTTON_COST : x.switchType === 'analog' ? ANALOG_BUTTON_COST : 1), 0);
    document.getElementById('btn-group-dup').disabled =
      b.oledCount + addOled > MAX_OLED ||
      b.analogCount + addAnalog > MAX_ANALOG ||
      b.usedSlots + addSlots > MAX_BUTTONS;
    return;
  }

  groupCard.hidden = true;
  const btn = selected[0] ?? null;
  card.hidden = !btn;
  hint.hidden = !!btn;
  if (!btn) return;

  document.getElementById('insp-id-tag').textContent = btn.label || btn.id;
  const labelInput = document.getElementById('insp-label');
  if (document.activeElement !== labelInput) labelInput.value = btn.label;

  const presetSel = document.getElementById('insp-label-preset');
  if (!presetSel.options.length) {
    presetSel.appendChild(new Option(t('presetPlaceholder'), ''));
    for (const p of FUNCTION_PRESETS) presetSel.appendChild(new Option(p, p));
  }
  presetSel.value = FUNCTION_PRESETS.includes(btn.label) ? btn.label : '';

  const isMod = isHardwareModule(btn);
  document.getElementById('insp-heading').textContent = isMod
    ? (btn.switchType === 'oled' ? '0.96" OLED' : t('modAnalogName'))
    : t('inspectorTitle');
  presetSel.hidden = isMod;
  presetSel.parentElement.classList.toggle('single', isMod);
  document.getElementById('insp-switch-group').hidden = isMod;
  document.getElementById('insp-cap-style-group').hidden = isMod || btn.switchType === 'tact' || (IS_BIG_BYO && btn.switchType === 'choc');
  document.getElementById('insp-cap-size-group').hidden = isMod || btn.switchType === 'tact';
  if (!isMod) {
    renderSwitchCapControls('insp', btn, (next, converted) => {
      pushHistory();
      Object.assign(btn, normalizeButton({ ...btn, ...next }));
      if (converted) showToast(t('toastXdaConverted'));
      persistAndRefresh();
    });
  }

  const xInput = document.getElementById('insp-x');
  const yInput = document.getElementById('insp-y');
  if (document.activeElement !== xInput) xInput.value = btn.x;
  if (document.activeElement !== yInput) yInput.value = btn.y;

  const rotGroup = document.getElementById('insp-rot-group');
  const showRot = ['xda', 'low-profile', 'oled', 'analog'].includes(btn.capStyle);
  rotGroup.hidden = !showRot;
  if (showRot) {
    document.getElementById('insp-rot').value = btn.rot || 0;
    const rotNum = document.getElementById('insp-rot-num');
    if (document.activeElement !== rotNum) rotNum.value = btn.rot || 0;
  }

  document.getElementById('btn-dup').disabled = !canAddItem(btn.switchType).ok;
}

function renderValidationStatus() {
  lastValidation = validateLayout(config);
  const enc = getEnclosureById(config.enclosureId);
  const b = lastValidation.budget;
  document.getElementById('count-pill').textContent = t('buttonsCount')
    .replace('{n}', b.switchCount)
    .replace('{max}', b.maxSwitches);
  document.getElementById('size-pill').textContent = `${loc(enc.name)} · ${enc.width} × ${enc.depth} mm`;

  const pill = document.getElementById('validation-pill');
  const issuesCard = document.getElementById('issues-card');
  const issuesList = document.getElementById('issues-list');

  if (lastValidation.empty) {
    pill.textContent = t('statusEmpty');
    pill.className = 'status-pill';
    issuesCard.hidden = true;
  } else if (lastValidation.valid) {
    pill.textContent = t('statusOk');
    pill.className = 'status-pill ok';
    issuesCard.hidden = true;
  } else {
    pill.textContent = t('statusIssues').replace('{n}', lastValidation.issueCount);
    pill.className = 'status-pill err';
    issuesCard.hidden = false;
    document.getElementById('issues-count-tag').textContent = String(lastValidation.issueCount);
    issuesList.innerHTML = '';
    const seen = new Set();
    for (const [id, list] of lastValidation.issuesByButton.entries()) {
      const btn = config.buttons.find(b => b.id === id);
      for (const issue of list) {
        const key = `${issue.type}:${issue.detail}`;
        if (seen.has(key)) continue;
        seen.add(key);
        const li = document.createElement('li');
        const label = btn ? btn.label : id;
        const msg = issue.type === 'margin' ? `${label}: ${t('issueMargin')}`
          : issue.type === 'clearance' ? `${issue.detail}`
          : issue.type === 'overlap' ? `${issue.detail}`
          : `${label}: ${t('issueIncompat')}`;
        li.textContent = msg;
        issuesList.appendChild(li);
      }
    }
  }
}

function persistAndRefresh() {
  config = saveByoConfig(config);
  renderEnclosurePicker();
  renderAddCard();
  renderInspector();
  renderValidationStatus();
  renderCanvas();
}

// --- Canvas Pointer Interaction (Drag, Group Drag, Marquee Box, Pinch-Zoom, Pan & Rotate) ---

let dragState = null;
const activePointers = new Map();
let pinchState = null;

canvas.addEventListener('pointerdown', e => {
  const rect = canvas.getBoundingClientRect();
  const px = e.clientX - rect.left;
  const py = e.clientY - rect.top;
  activePointers.set(e.pointerId, { x: px, y: py });

  // Two-finger pinch-to-zoom & pan on touchscreens
  if (activePointers.size === 2) {
    if (dragState?.mode === 'move' && !dragState.moved) {
      history.pop();
      updateUndoButtons();
    }
    dragState = null;
    const pts = [...activePointers.values()];
    pinchState = {
      startDist: Math.max(10, Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y)),
      startMidX: (pts[0].x + pts[1].x) / 2,
      startMidY: (pts[0].y + pts[1].y) / 2,
      startZoom: camZoom,
      startPanX: camPanX,
      startPanY: camPanY,
    };
    return;
  }

  // Pan mode or middle-mouse drag pans the viewport
  if (panMode || e.button === 1) {
    dragState = { mode: 'pan', startPx: { x: px, y: py }, startPanX: camPanX, startPanY: camPanY };
    canvas.setPointerCapture(e.pointerId);
    canvas.style.cursor = 'grabbing';
    return;
  }

  // Check rotation handle on single selected item first
  const singleId = getSingleSelectedId();
  const sel = singleId ? config.buttons.find(b => b.id === singleId) : null;
  if (sel) {
    const handle = getRotationHandlePx(sel);
    const hitR = e.pointerType === 'touch' ? 18 : 11;
    if (handle && Math.hypot(px - handle.x, py - handle.y) <= hitR) {
      pushHistory();
      dragState = { mode: 'rotate', btn: sel };
      canvas.setPointerCapture(e.pointerId);
      return;
    }
  }

  const mmX = pxToMmX(px);
  const mmY = pxToMmY(py);
  const touchExtra = e.pointerType === 'touch' ? 4 / Math.max(0.8, camZoom) : 0;
  const hit = hitTestButton(mmX, mmY, touchExtra);
  if (hit) {
    let clickedExistingGroup = false;
    if (e.shiftKey) {
      if (selectedIds.has(hit.id)) selectedIds.delete(hit.id);
      else selectedIds.add(hit.id);
      renderInspector();
      renderCanvas();
      return;
    } else if (selectedIds.has(hit.id) && selectedIds.size > 1) {
      clickedExistingGroup = true;
    } else {
      setSingleSelection(hit.id);
    }

    pushHistory();
    const items = getSelectedButtons().map(btn => ({ btn, startX: btn.x, startY: btn.y }));
    dragState = {
      mode: 'move',
      items,
      hitId: hit.id,
      clickedExistingGroup,
      startMmX: mmX,
      startMmY: mmY,
      moved: false,
    };
    canvas.setPointerCapture(e.pointerId);
    renderInspector();
    renderCanvas();
  } else if (e.pointerType === 'touch' && camZoom > 1.01) {
    // On touch when zoomed in, dragging empty space pans naturally!
    dragState = { mode: 'pan', startPx: { x: px, y: py }, startPanX: camPanX, startPanY: camPanY };
    canvas.setPointerCapture(e.pointerId);
  } else {
    // Start marquee selection box on empty canvas
    const baseSelection = e.shiftKey ? new Set(selectedIds) : new Set();
    if (!e.shiftKey) selectedIds = new Set();
    dragState = {
      mode: 'marquee',
      startPx: { x: px, y: py },
      curPx: { x: px, y: py },
      baseSelection,
    };
    canvas.setPointerCapture(e.pointerId);
    renderInspector();
    renderCanvas();
  }
});

canvas.addEventListener('pointermove', e => {
  const rect = canvas.getBoundingClientRect();
  const px = e.clientX - rect.left;
  const py = e.clientY - rect.top;
  if (activePointers.has(e.pointerId)) activePointers.set(e.pointerId, { x: px, y: py });

  if (pinchState && activePointers.size === 2) {
    const pts = [...activePointers.values()];
    const curDist = Math.max(10, Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y));
    const midX = (pts[0].x + pts[1].x) / 2;
    const midY = (pts[0].y + pts[1].y) / 2;
    const nextZoom = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, pinchState.startZoom * (curDist / pinchState.startDist)));
    const ratio = nextZoom / pinchState.startZoom;
    camZoom = nextZoom;
    camPanX = (pinchState.startPanX - (pinchState.startMidX - view.baseOriginX)) * ratio + (midX - view.baseOriginX);
    camPanY = (pinchState.startPanY - (pinchState.startMidY - view.baseOriginY)) * ratio + (midY - view.baseOriginY);
    applyCameraToView();
    renderCanvas();
    return;
  }

  if (!dragState) {
    if (panMode) { canvas.style.cursor = 'grab'; return; }
    const singleId = getSingleSelectedId();
    const sel = singleId ? config.buttons.find(b => b.id === singleId) : null;
    const handle = sel ? getRotationHandlePx(sel) : null;
    if (handle && Math.hypot(px - handle.x, py - handle.y) <= 11) {
      canvas.style.cursor = 'grab';
    } else if (hitTestButton(pxToMmX(px), pxToMmY(py))) {
      canvas.style.cursor = 'move';
    } else {
      canvas.style.cursor = 'crosshair';
    }
    return;
  }

  if (dragState.mode === 'pan') {
    camPanX = dragState.startPanX + (px - dragState.startPx.x);
    camPanY = dragState.startPanY + (py - dragState.startPx.y);
    applyCameraToView();
    renderCanvas();
  } else if (dragState.mode === 'move') {
    const enc = getEnclosureById(config.enclosureId);
    const maxX = enc.width / 2 - 2;
    const maxY = enc.depth / 2 - 2;
    let dx = pxToMmX(px) - dragState.startMmX;
    let dy = pxToMmY(py) - dragState.startMmY;
    if (snapEnabled) {
      dx = snapValue(dx, true);
      dy = snapValue(dy, true);
    }
    // Clamp group delta so every item in the group stays inside enclosure bounds
    for (const item of dragState.items) {
      if (item.startX + dx > maxX) dx = maxX - item.startX;
      if (item.startX + dx < -maxX) dx = -maxX - item.startX;
      if (item.startY + dy > maxY) dy = maxY - item.startY;
      if (item.startY + dy < -maxY) dy = -maxY - item.startY;
    }
    if (Math.abs(dx) > 0.05 || Math.abs(dy) > 0.05) dragState.moved = true;
    for (const item of dragState.items) {
      item.btn.x = roundCoord(item.startX + dx);
      item.btn.y = roundCoord(item.startY + dy);
    }
    renderInspector();
    renderValidationStatus();
    renderCanvas();
  } else if (dragState.mode === 'marquee') {
    dragState.curPx = { x: px, y: py };
    const xMin = pxToMmX(Math.min(dragState.startPx.x, px));
    const xMax = pxToMmX(Math.max(dragState.startPx.x, px));
    const yMin = pxToMmY(Math.min(dragState.startPx.y, py));
    const yMax = pxToMmY(Math.max(dragState.startPx.y, py));
    const next = new Set(dragState.baseSelection);
    for (const btn of config.buttons) {
      if (btn.x >= xMin && btn.x <= xMax && btn.y >= yMin && btn.y <= yMax) {
        next.add(btn.id);
      }
    }
    selectedIds = next;
    renderInspector();
    renderCanvas();
  } else if (dragState.mode === 'rotate') {
    const cx = mmToPxX(dragState.btn.x);
    const cy = mmToPxY(dragState.btn.y);
    let deg = Math.atan2(px - cx, -(py - cy)) * (180 / Math.PI);
    deg = ((deg % 360) + 360) % 360;
    const step = e.shiftKey ? 15 : 1;
    dragState.btn.rot = Math.round(deg / step) * step % 360;
    renderInspector();
    renderValidationStatus();
    renderCanvas();
  }
});

function endPointer(e) {
  activePointers.delete(e.pointerId);
  if (activePointers.size < 2) pinchState = null;
  if (!dragState) return;
  if (dragState.mode === 'pan') {
    canvas.style.cursor = panMode ? 'grab' : 'default';
    dragState = null;
    return;
  }
  if (dragState.mode === 'move') {
    if (!dragState.moved) {
      history.pop();
      updateUndoButtons();
      if (dragState.clickedExistingGroup) {
        setSingleSelection(dragState.hitId);
        renderInspector();
        renderCanvas();
      }
    } else {
      saveByoConfig(config);
    }
  } else if (dragState.mode === 'marquee') {
    dragState = null;
    renderCanvas();
    return;
  } else {
    saveByoConfig(config);
  }
  dragState = null;
}

canvas.addEventListener('pointerup', endPointer);
canvas.addEventListener('pointercancel', endPointer);
canvas.addEventListener('lostpointercapture', () => {
  if (dragState) {
    if (!['marquee', 'pan'].includes(dragState.mode)) saveByoConfig(config);
    dragState = null;
    renderCanvas();
  }
});

// Mouse wheel zoom around pointer
canvas.addEventListener('wheel', e => {
  e.preventDefault();
  const rect = canvas.getBoundingClientRect();
  const factor = e.deltaY < 0 ? 1.15 : 1 / 1.15;
  setZoomAt(camZoom * factor, e.clientX - rect.left, e.clientY - rect.top);
}, { passive: false });

// Zoom bar controls
document.getElementById('btn-zoom-in').onclick = () => setZoomAt(Math.round((camZoom + 0.35) * 20) / 20);
document.getElementById('btn-zoom-out').onclick = () => setZoomAt(Math.round((camZoom - 0.35) * 20) / 20);
document.getElementById('btn-zoom-reset').onclick = resetCamera;
document.getElementById('btn-pan-mode').onclick = () => {
  panMode = !panMode;
  updateZoomUI();
  canvas.style.cursor = panMode ? 'grab' : 'default';
};

// --- Button & Control Wiring ---

document.getElementById('btn-undo').onclick = undo;
document.getElementById('btn-redo').onclick = redo;

document.getElementById('btn-snap').onclick = e => {
  snapEnabled = !snapEnabled;
  e.currentTarget.classList.toggle('active', snapEnabled);
  e.currentTarget.setAttribute('aria-pressed', String(snapEnabled));
  e.currentTarget.textContent = snapEnabled ? t('snapOn') : t('snapOff');
};

document.getElementById('btn-add-button').onclick = () => {
  const check = canAddItem(addDraft.switchType);
  if (!check.ok) {
    showToast(t(check.reason));
    return;
  }
  pushHistory();
  const draft = normalizeButton({
    id: nextButtonId(),
    label: nextButtonLabel(addDraft.switchType),
    switchType: addDraft.switchType,
    capStyle: addDraft.capStyle,
    capSize: addDraft.capSize,
    x: 0,
    y: 0,
    rot: 0,
  });
  const spot = findFreePosition(draft);
  draft.x = spot.x;
  draft.y = spot.y;
  config.buttons.push(draft);
  setSingleSelection(draft.id);
  if (!spot.found) showToast(t('toastNoSpace'));
  persistAndRefresh();
};

document.getElementById('insp-label').addEventListener('input', e => {
  const btn = config.buttons.find(b => b.id === getSingleSelectedId());
  if (!btn) return;
  btn.label = e.target.value.slice(0, 18);
  document.getElementById('insp-id-tag').textContent = btn.label || btn.id;
  saveByoConfig(config);
  renderCanvas();
});

document.getElementById('insp-label-preset').addEventListener('change', e => {
  const btn = config.buttons.find(b => b.id === getSingleSelectedId());
  if (!btn || !e.target.value) return;
  pushHistory();
  btn.label = e.target.value;
  persistAndRefresh();
});

for (const axis of ['x', 'y']) {
  document.getElementById(`insp-${axis}`).addEventListener('change', e => {
    const btn = config.buttons.find(b => b.id === getSingleSelectedId());
    if (!btn) return;
    const val = parseFloat(e.target.value);
    if (Number.isNaN(val)) return;
    pushHistory();
    btn[axis] = roundCoord(val);
    persistAndRefresh();
  });
}

document.getElementById('insp-rot').addEventListener('input', e => {
  const btn = config.buttons.find(b => b.id === getSingleSelectedId());
  if (!btn) return;
  btn.rot = ((parseInt(e.target.value, 10) || 0) % 360 + 360) % 360;
  document.getElementById('insp-rot-num').value = btn.rot;
  renderValidationStatus();
  renderCanvas();
});
document.getElementById('insp-rot').addEventListener('change', () => saveByoConfig(config));

document.getElementById('insp-rot-num').addEventListener('change', e => {
  const btn = config.buttons.find(b => b.id === getSingleSelectedId());
  if (!btn) return;
  pushHistory();
  btn.rot = ((parseInt(e.target.value, 10) || 0) % 360 + 360) % 360;
  persistAndRefresh();
});

document.getElementById('insp-rot-presets').addEventListener('click', e => {
  const target = e.target.closest('button');
  const btn = config.buttons.find(b => b.id === getSingleSelectedId());
  if (!target || !btn) return;
  pushHistory();
  if (target.dataset.rot !== undefined) {
    btn.rot = parseInt(target.dataset.rot, 10);
  } else if (target.dataset.rotDelta !== undefined) {
    btn.rot = ((btn.rot + parseInt(target.dataset.rotDelta, 10)) % 360 + 360) % 360;
  }
  persistAndRefresh();
});

document.getElementById('btn-dup').onclick = duplicateSelected;
document.getElementById('btn-group-dup').onclick = duplicateSelected;
function duplicateSelected() {
  const selected = getSelectedButtons();
  if (!selected.length) return;
  const b = getButtonBudget(config.buttons);
  const addOled = selected.filter(x => x.switchType === 'oled').length;
  const addAnalog = selected.filter(x => x.switchType === 'analog').length;
  const addSlots = selected.reduce((s, x) => s + (x.switchType === 'oled' ? OLED_BUTTON_COST : x.switchType === 'analog' ? ANALOG_BUTTON_COST : 1), 0);
  if (b.oledCount + addOled > MAX_OLED) { showToast(t('toastMaxOled')); return; }
  if (b.analogCount + addAnalog > MAX_ANALOG) { showToast(t('toastMaxAnalog')); return; }
  if (b.usedSlots + addSlots > MAX_BUTTONS) { showToast(t('toastMaxButtons')); return; }
  pushHistory();
  if (selected.length === 1) {
    const btn = selected[0];
    const copy = normalizeButton({ ...btn, id: nextButtonId(), label: nextButtonLabel(btn.switchType) });
    const spot = findFreePosition(copy);
    copy.x = spot.x;
    copy.y = spot.y;
    config.buttons.push(copy);
    setSingleSelection(copy.id);
    if (!spot.found) showToast(t('toastNoSpace'));
  } else {
    const enc = getEnclosureById(config.enclosureId);
    const maxX = enc.width / 2 - 6;
    const maxY = enc.depth / 2 - 6;
    const newIds = new Set();
    for (const btn of selected) {
      const copy = normalizeButton({
        ...btn,
        id: nextButtonId(),
        label: nextButtonLabel(btn.switchType),
        x: Math.max(-maxX, Math.min(maxX, roundCoord(btn.x + 12))),
        y: Math.max(-maxY, Math.min(maxY, roundCoord(btn.y + 12))),
      });
      config.buttons.push(copy);
      newIds.add(copy.id);
    }
    selectedIds = newIds;
  }
  persistAndRefresh();
}

function mirrorSelectedX() {
  const selected = getSelectedButtons();
  if (!selected.length) return;
  pushHistory();
  for (const btn of selected) {
    btn.x = roundCoord(-btn.x);
    if (btn.rot) btn.rot = (360 - btn.rot) % 360;
  }
  persistAndRefresh();
}
document.getElementById('btn-mirror').onclick = mirrorSelectedX;
document.getElementById('btn-group-mirror').onclick = mirrorSelectedX;

document.getElementById('btn-align-y').onclick = () => {
  const selected = getSelectedButtons();
  if (selected.length < 2) return;
  pushHistory();
  const avgY = snapValue(selected.reduce((s, b) => s + b.y, 0) / selected.length, snapEnabled);
  for (const btn of selected) btn.y = avgY;
  persistAndRefresh();
};

document.getElementById('btn-align-x').onclick = () => {
  const selected = getSelectedButtons();
  if (selected.length < 2) return;
  pushHistory();
  const avgX = snapValue(selected.reduce((s, b) => s + b.x, 0) / selected.length, snapEnabled);
  for (const btn of selected) btn.x = avgX;
  persistAndRefresh();
};

document.getElementById('btn-del').onclick = deleteSelected;
document.getElementById('btn-group-del').onclick = deleteSelected;
function deleteSelected() {
  if (!selectedIds.size) return;
  pushHistory();
  config.buttons = config.buttons.filter(b => !selectedIds.has(b.id));
  setSingleSelection(config.buttons[config.buttons.length - 1]?.id ?? null);
  persistAndRefresh();
}

function downloadSVG() {
  const check = validateLayout(config);
  if (check.empty) { showToast(t('toastEmpty')); return; }
  if (!check.valid) { showToast(t('toastFixIssues')); return; }
  const svg = generateCutoutSVG(config);
  const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.download = `ultra-arcade-byo-${config.enclosureId}.svg`;
  a.href = url;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  showToast(t('toastSvgSaved'));
}

function build3dUrl() {
  if (IS_BIG_BYO) {
    const target = new URL('./big.html', location.href);
    target.searchParams.set('byo', '1');
    if (LANG === 'en') target.searchParams.set('lang', 'en');
    try {
      target.hash = '#bigbyo=' + encodeBase64Json(encodeByoCompact(config));
    } catch { /* localStorage already saved */ }
    return target.href;
  }
  const target = new URL('./builder.html', location.href);
  target.searchParams.set('model', 'custom');
  if (LANG === 'en') target.searchParams.set('lang', 'en');
  try {
    target.hash = '#byo=' + encodeBase64Json(encodeByoCompact(config));
  } catch { /* localStorage already saved */ }
  return target.href;
}

function openIn3d() {
  const check = validateLayout(config);
  if (check.empty) { showToast(t('toastEmpty')); return; }
  if (!check.valid) { showToast(t('toastFixIssues')); return; }
  saveByoConfig(config);
  location.href = build3dUrl();
}

// Collapsible Add card
const toggleAddBtn = document.getElementById('btn-toggle-add');
const addBody = document.getElementById('add-body');
toggleAddBtn.onclick = () => {
  const open = addBody.hidden;
  addBody.hidden = !open;
  toggleAddBtn.setAttribute('aria-expanded', String(open));
};

// Segmented Add Tabs (Buttons vs Modules)
document.querySelectorAll('[data-add-tab]').forEach(tab => {
  tab.onclick = () => {
    const mode = tab.dataset.addTab;
    document.querySelectorAll('[data-add-tab]').forEach(el => {
      const active = el.dataset.addTab === mode;
      el.classList.toggle('active', active);
      el.setAttribute('aria-selected', String(active));
    });
    document.getElementById('add-pane-buttons').hidden = mode !== 'buttons';
    document.getElementById('add-pane-modules').hidden = mode !== 'modules';
  };
});

function addModuleItem(type) {
  const check = canAddItem(type);
  if (!check.ok) {
    showToast(t(check.reason));
    return;
  }
  pushHistory();
  const draft = normalizeButton({
    id: nextButtonId(),
    label: nextButtonLabel(type),
    switchType: type,
    capStyle: type,
    capSize: type === 'oled' ? '0.96' : 'box',
    x: 0,
    y: 0,
    rot: 0,
  });
  const spot = findFreePosition(draft);
  draft.x = spot.x;
  draft.y = spot.y;
  config.buttons.push(draft);
  setSingleSelection(draft.id);
  if (!spot.found) showToast(t('toastNoSpace'));
  persistAndRefresh();
}
document.getElementById('btn-add-oled').onclick = () => addModuleItem('oled');
document.getElementById('btn-add-analog').onclick = () => addModuleItem('analog');
const addLeverBtn = document.getElementById('btn-add-lever');
if (addLeverBtn) addLeverBtn.onclick = () => addModuleItem('lever');

// File dropdown menu
const fileMenuBtn = document.getElementById('btn-file-menu');
const fileMenuPop = document.getElementById('file-menu-pop');
const closeFileMenu = () => {
  fileMenuPop.hidden = true;
  fileMenuBtn.setAttribute('aria-expanded', 'false');
};
fileMenuBtn.onclick = e => {
  e.stopPropagation();
  const open = fileMenuPop.hidden;
  fileMenuPop.hidden = !open;
  fileMenuBtn.setAttribute('aria-expanded', String(open));
};
document.addEventListener('click', e => {
  if (!fileMenuPop.hidden && !fileMenuPop.contains(e.target) && e.target !== fileMenuBtn) closeFileMenu();
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeFileMenu(); });

document.getElementById('btn-export-svg').onclick = () => { closeFileMenu(); downloadSVG(); };
document.getElementById('footer-svg').onclick = downloadSVG;
document.getElementById('btn-open-3d').onclick = openIn3d;

document.getElementById('btn-save-json').onclick = () => {
  closeFileMenu();
  const clean = saveByoConfig(config);
  const blob = new Blob([JSON.stringify(clean, null, 2)], { type: 'application/json;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.download = `ultra-arcade-byo-${clean.enclosureId}.json`;
  a.href = url;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  showToast(t('toastSavedJson'));
};

document.getElementById('input-load-json').onchange = async e => {
  closeFileMenu();
  const file = e.target.files?.[0];
  e.target.value = '';
  if (!file) return;
  try {
    const parsed = JSON.parse(await file.text());
    if (!parsed || !Array.isArray(parsed.buttons)) throw new Error('Invalid format');
    pushHistory();
    config = {
      v: 1,
      enclosureId: getEnclosureById(parsed.enclosureId).id,
      buttons: parsed.buttons.slice(0, MAX_BUTTONS).map((b, i) => normalizeButton(b, i + 1)),
    };
    setSingleSelection(config.buttons[0]?.id ?? null);
    computeViewport();
    persistAndRefresh();
    showToast(t('toastLoadedJson'));
  } catch {
    showToast(t('toastInvalidJson'));
  }
};

document.getElementById('btn-share-byo').onclick = async () => {
  const check = validateLayout(config);
  if (check.empty) { showToast(t('toastEmpty')); return; }
  if (!check.valid) { showToast(t('toastFixIssues')); return; }
  saveByoConfig(config);
  const shareUrl = build3dUrl();
  try {
    await navigator.clipboard.writeText(shareUrl);
    showToast(t('toastShareCopied'));
  } catch {
    history.replaceState(null, '', '#byo=' + encodeBase64Json(encodeByoCompact(config)));
    showToast(t('toastShareUrl'));
  }
};

// Keyboard shortcuts
document.addEventListener('keydown', e => {
  const tag = document.activeElement?.tagName;
  const typing = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z' && !typing) {
    e.preventDefault();
    if (e.shiftKey) redo(); else undo();
    return;
  }
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'y' && !typing) {
    e.preventDefault();
    redo();
    return;
  }
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'd' && !typing) {
    e.preventDefault();
    duplicateSelected();
    return;
  }
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'a' && !typing) {
    e.preventDefault();
    selectedIds = new Set(config.buttons.map(b => b.id));
    renderInspector();
    renderCanvas();
    return;
  }
  if (typing) return;

  if (e.key === 'Escape' && selectedIds.size) {
    selectedIds = new Set();
    renderInspector();
    renderCanvas();
    return;
  }
  if (e.key === 'Delete' || e.key === 'Backspace') {
    if (selectedIds.size) { e.preventDefault(); deleteSelected(); }
    return;
  }
  const selected = getSelectedButtons();
  if (!selected.length) return;
  const step = e.shiftKey ? 5 : 1;
  if (e.key === 'ArrowLeft')  { e.preventDefault(); pushHistory(); for (const b of selected) b.x = roundCoord(b.x - step); persistAndRefresh(); }
  if (e.key === 'ArrowRight') { e.preventDefault(); pushHistory(); for (const b of selected) b.x = roundCoord(b.x + step); persistAndRefresh(); }
  if (e.key === 'ArrowUp')    { e.preventDefault(); pushHistory(); for (const b of selected) b.y = roundCoord(b.y - step); persistAndRefresh(); }
  if (e.key === 'ArrowDown')  { e.preventDefault(); pushHistory(); for (const b of selected) b.y = roundCoord(b.y + step); persistAndRefresh(); }
});

window.addEventListener('resize', () => {
  computeViewport();
  renderCanvas();
});

// Boot
applyI18n();
renderTemplateRow();
updateUndoButtons();
computeViewport();
persistAndRefresh();

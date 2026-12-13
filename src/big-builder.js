import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const params = new URLSearchParams(location.search);
const LANG = params.get('lang') === 'en' ? 'en' : 'pt-BR';
const loc = obj => (LANG === 'en' ? obj.en : obj.pt);

const I18N = {
  'pt-BR': {
    pageTitle: 'Montador Ultra Arcade — SLIM Vewlix',
    loading: 'Carregando prévia 3D...',
    viewInside: 'Ver por dentro',
    assemble: 'Montar',
    downloadPng: 'Baixar PNG',
    share: 'Compartilhar',
    viewportHint: 'Arraste para girar · Clique em qualquer botão no 3D',
    camFront: 'Frente', camTop: 'Topo', camRear: 'Traseira', camBottom: 'Fundo', camLeft: 'Esq.', camRight: 'Dir.',
    controllerModel: 'Controle Grande (POC)',
    stepCase: 'Caixa', stepArt: 'Arte', stepButtons: 'Botões', stepHardware: 'Alavanca', stepReview: 'Revisão',
    templatesTitle: 'Modelos Prontos',
    tplDefault: 'Padrão', tplBlack: 'Preto Matte', tplClear: 'Transparente', tplRedSmoke: 'Fumê + Vermelho',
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
    whichButton: 'Qual botão personalizar?',
    grpAll: 'Todos', grpTop: 'Linha Sup.', grpBot: 'Linha Inf.',
    btnTip: 'Dica: clique em qualquer botão direto no 3D para pintar individualmente.',
    btnPartTitle: 'Parte do Botão (30 mm)',
    partPlunger: 'Miolo (Plunger)', partRim: 'Aro (Rim)',
    selectedColor: 'Selecionado:', mixed: 'Cores diferentes',
    leverTitle: 'Alavanca · Sanwa JLF',
    partBalltop: 'Balltop', partDust: 'Dustwasher', partShaft: 'Haste',
    modulesTitle: 'Módulos & USB',
    boltsTitle: 'Parafusos (Allen M4 / M3)',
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
    sheetOrderHelp: 'Baixe a ficha em PNG com as vistas 3D e todas as cores selecionadas.',
    prevStep: '← Anterior', nextStep: 'Próximo →', downloadBuild: 'Baixar ficha (PNG)',
    toastPreset: 'Modelo aplicado!', toastPng: 'Prévia PNG salva!', toastSheet: 'Ficha PNG gerada!',
    toastShareCopied: 'Link da montagem copiado!', toastShareUrl: 'Montagem salva na URL!',
    toastTemplate: 'Gabarito SVG (1:1 mm) salvo!', toastInvalidArt: 'Escolha um arquivo PNG ou JPG.',
    sumModel: 'Modelo', sumCase: 'Caixa', sumFrame: 'Estrutura', sumFrameVal: '6× MakerBeam XL 15×15×50 mm',
    sumLever: 'Alavanca (Sanwa JLF)', sumModules: 'Módulos Traseiros', sumArt: 'Artes (6 faces)',
  },
  'en': {
    pageTitle: 'Ultra Arcade Builder — SLIM Vewlix',
    loading: 'Loading 3D preview...',
    viewInside: 'View inside',
    assemble: 'Assemble',
    downloadPng: 'Download PNG',
    share: 'Share',
    viewportHint: 'Drag to orbit · Click any button in 3D',
    camFront: 'Front', camTop: 'Top', camRear: 'Rear', camBottom: 'Bottom', camLeft: 'Left', camRight: 'Right',
    controllerModel: 'Full-Size Controller (POC)',
    stepCase: 'Case', stepArt: 'Artwork', stepButtons: 'Buttons', stepHardware: 'Lever', stepReview: 'Review',
    templatesTitle: 'Starter Templates',
    tplDefault: 'Default', tplBlack: 'Matte Black', tplClear: 'Clear', tplRedSmoke: 'Smoke + Red',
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
    whichButton: 'Which button to customize?',
    grpAll: 'All', grpTop: 'Top Row', grpBot: 'Bottom Row',
    btnTip: 'Tip: click any button directly on the 3D model to paint it individually.',
    btnPartTitle: 'Button Part (30 mm)',
    partPlunger: 'Plunger', partRim: 'Rim',
    selectedColor: 'Selected:', mixed: 'Mixed colors',
    leverTitle: 'Lever · Sanwa JLF',
    partBalltop: 'Balltop', partDust: 'Dustwasher', partShaft: 'Shaft Cover',
    modulesTitle: 'Modules & USB',
    boltsTitle: 'Bolts (Allen M4 / M3)',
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
    sheetOrderHelp: 'Download a PNG build sheet with 3D views and all selected colors.',
    prevStep: '← Back', nextStep: 'Next →', downloadBuild: 'Download build sheet (PNG)',
    toastPreset: 'Template applied!', toastPng: 'PNG preview saved!', toastSheet: 'Build sheet PNG generated!',
    toastShareCopied: 'Build link copied!', toastShareUrl: 'Build saved to URL!',
    toastTemplate: 'SVG template (1:1 mm) downloaded!', toastInvalidArt: 'Choose a PNG or JPG file.',
    sumModel: 'Model', sumCase: 'Case', sumFrame: 'Frame', sumFrameVal: '6× MakerBeam XL 15×15×50 mm',
    sumLever: 'Lever (Sanwa JLF)', sumModules: 'Rear Modules', sumArt: 'Artwork (6 faces)',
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

const ARCADE_COLORS = [
  { id: 'black',  pt: 'Preto',       en: 'Black',  hex: '#191b21' },
  { id: 'white',  pt: 'Branco',      en: 'White',  hex: '#f2f3f6' },
  { id: 'yellow', pt: 'Amarelo',     en: 'Yellow', hex: '#f5c518' },
  { id: 'orange', pt: 'Laranja',     en: 'Orange', hex: '#f97316' },
  { id: 'red',    pt: 'Vermelho',    en: 'Red',    hex: '#d61420' },
  { id: 'blue',   pt: 'Azul',        en: 'Blue',   hex: '#1360d4' },
  { id: 'sky',    pt: 'Azul Claro',  en: 'Sky Blue', hex: '#28a9e0' },
  { id: 'green',  pt: 'Verde',       en: 'Green',  hex: '#129c46' },
  { id: 'purple', pt: 'Roxo',        en: 'Purple', hex: '#7b2cbf' },
  { id: 'pink',   pt: 'Rosa',        en: 'Pink',   hex: '#ec3884' },
  { id: 'gray',   pt: 'Cinza',       en: 'Gray',   hex: '#777e8c' },
  { id: 'clear',  pt: 'Transparente', en: 'Clear', hex: '#e8f0f8', clear: true },
];

const FACES = ['top', 'bottom', 'front', 'back', 'left', 'right'];
const FACE_CAM = { top: 'top', bottom: 'bottom', front: 'hero', back: 'back', left: 'left', right: 'right' };
const FACE_KEY = { top: 'faceTop', bottom: 'faceBottom', front: 'faceFront', back: 'faceBack', left: 'faceLeft', right: 'faceRight' };

function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove('show'), 2300);
}

// --- Load catalog & layout ---
const catalog = await (await fetch('./assets/big_controllers.json')).json();
const model = catalog.find(m => m.id === params.get('model')) ?? catalog[0];
const layout = await (await fetch(`./assets/${model.layout}`)).json();

// Apply static i18n
document.documentElement.lang = LANG;
document.title = t('pageTitle');
document.getElementById('big-home').href = LANG === 'en' ? './?lang=en' : './';
document.getElementById('viewer-model').textContent = model.name;
const sel = document.getElementById('big-model-select');
sel.replaceChildren(...catalog.map(m => new Option(m.name, m.id)));
sel.value = model.id;
document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });

// --- State ---
const state = {
  step: 1,
  acrylicCat: 'transparent',
  acrylic: ACRYLIC_ITEMS.find(a => a.code === 'UA-000'),
  activeFace: 'top',
  faces: Object.fromEntries(FACES.map(f => [f, { mode: f === 'top' || f === 'bottom' ? 'default' : 'none', customImg: null, fileName: null }])),
  btnTarget: 'all',
  btnPart: 'plunger',
  buttons: Object.fromEntries(layout.buttons.map(b => [b.id, { rim: 'black', plunger: 'white' }])),
  leverPart: 'balltop',
  lever: { balltop: 'yellow', dustwasher: 'black', shaft: 'black' },
  bolts: 'silver',
  feet: true,
  neutrikType: 'usbc',
  neutrikFinish: 'black',
  usbPos: -85,
  rockers: 1,
  rockerType: '2way',
  rockerSide: 'back',
  rockerPos: 'right',
  sideButtons: { back: 0, left: 0, right: 0, front: 0 },
  sideBtnColor: 'black',
};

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
controls.minDistance = 0.18;
controls.maxDistance = 1.4;
controls.target.set(0, 0.032, 0);

const keyLight = new THREE.DirectionalLight(0xffffff, 1.5);
keyLight.position.set(0.35, 0.65, 0.45);
keyLight.castShadow = true;
keyLight.shadow.mapSize.set(1024, 1024);
scene.add(keyLight);
scene.add(new THREE.AmbientLight(0xdce4f5, 0.45));

const shadowPlane = new THREE.Mesh(
  new THREE.PlaneGeometry(1.4, 1.4),
  new THREE.ShadowMaterial({ opacity: 0.28 })
);
shadowPlane.rotation.x = -Math.PI / 2;
shadowPlane.position.y = -0.001;
shadowPlane.receiveShadow = true;
scene.add(shadowPlane);

const CAM_PRESETS = {
  hero:   { pos: [0.0, 0.38, 0.50],  target: [0, 0.035, 0] },
  inside: { pos: [0.28, 0.36, 0.56], target: [0, 0.045, 0] },
  top:    { pos: [0.0, 0.60, 0.04],  target: [0, 0.032, 0] },
  back:   { pos: [0.0, 0.18, -0.52], target: [0, 0.032, 0] },
  bottom: { pos: [0.0, -0.56, -0.06], target: [0, 0.03, 0] },
  left:   { pos: [-0.52, 0.15, 0.02], target: [0, 0.032, 0] },
  right:  { pos: [0.52, 0.15, 0.02],  target: [0, 0.032, 0] },
};

let camAnim = null;
const orbit = new THREE.Spherical();
const camOff = new THREE.Vector3();
function glideCamera(name, instant = false) {
  const p = CAM_PRESETS[name] ?? CAM_PRESETS.hero;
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
const MM = 0.001;
const D = layout.dimensions_mm;
const TH = layout.layer_thickness_mm * MM; // 0.003 m
const W = D.width * MM;        // 0.400
const DEP = D.depth * MM;      // 0.180
const SH = D.side_height * MM; // 0.051
const FBW = D.front_back_width * MM; // 0.368
const LRW = D.left_right_width * MM; // 0.148
const CR = layout.corner_radius_mm * MM; // 0.005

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

function punchRect(shape, x, y, w, h) {
  const hw = w / 2, hh = h / 2;
  const p = new THREE.Path();
  p.moveTo(x - hw, y - hh);
  p.lineTo(x + hw, y - hh);
  p.lineTo(x + hw, y + hh);
  p.lineTo(x - hw, y + hh);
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
  const s = 0.0075; // half of 15mm
  const slotW = 0.0017; // half of 3.4mm slot opening
  const slotD = 0.0026;
  const shape = new THREE.Shape();
  // Perimeter with 4 crisp T-slot notches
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

// --- Sanwa OBSF-30 Arcade Button (Separate Rim & Plunger, 18mm internal barrel) ---
function buildSanwaButton30(btnMeta) {
  const grp = new THREE.Group();
  // Internal dark barrel + microswitch below outer plate (18 mm tall)
  const barrel = new THREE.Mesh(
    new THREE.CylinderGeometry(0.0146, 0.0142, 0.018, 28),
    new THREE.MeshStandardMaterial({ color: 0x1a1c22, roughness: 0.55 })
  );
  barrel.position.y = -0.009;
  grp.add(barrel);

  // Outer Rim (LatheGeometry, bottom-to-top for outward normals)
  const rimProfile = [
    new THREE.Vector2(0.0132, 0.0000),
    new THREE.Vector2(0.0167, 0.0000),
    new THREE.Vector2(0.0167, 0.0018),
    new THREE.Vector2(0.0156, 0.0032),
    new THREE.Vector2(0.0134, 0.0032),
    new THREE.Vector2(0.0132, 0.0002),
  ];
  const rim = new THREE.Mesh(new THREE.LatheGeometry(rimProfile, 36));
  rim.castShadow = true; rim.receiveShadow = true;
  rim.userData.pickType = 'button'; rim.userData.pickId = btnMeta.id; rim.userData.pickPart = 'rim';
  grp.add(rim);

  // Domed Plunger (slightly convex Sanwa profile, bottom-to-top)
  const plProfile = [
    new THREE.Vector2(0.0127, 0.0005),
    new THREE.Vector2(0.0127, 0.0046),
    new THREE.Vector2(0.0114, 0.0056),
    new THREE.Vector2(0.0070, 0.0061),
    new THREE.Vector2(0.0001, 0.0062),
  ];
  const plunger = new THREE.Mesh(new THREE.LatheGeometry(plProfile, 36));
  plunger.castShadow = true; plunger.receiveShadow = true;
  plunger.userData.pickType = 'button'; plunger.userData.pickId = btnMeta.id; plunger.userData.pickPart = 'plunger';
  grp.add(plunger);

  return { group: grp, rim, plunger };
}

// --- Sanwa JLF Lever Assembly ---
function buildSanwaJLF(leverMeta, topInnerBottomY, topOuterTopY) {
  const grp = new THREE.Group();
  grp.position.set(leverMeta.x * MM, 0, leverMeta.z * MM);

  // Steel mounting plate (53 x 95 x 1.6 mm) bolted underneath Top Inner
  const plate = new THREE.Mesh(
    new THREE.BoxGeometry(0.053, 0.0016, 0.095),
    new THREE.MeshStandardMaterial({ color: 0xc2c8d2, metalness: 0.88, roughness: 0.25 })
  );
  plate.position.y = topInnerBottomY - 0.0008;
  grp.add(plate);

  // Black JLF gimbal housing + clear square restrictor gate below plate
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

  // Internal stainless shaft
  const steelShaft = new THREE.Mesh(
    new THREE.CylinderGeometry(0.0045, 0.0045, 0.044, 20),
    new THREE.MeshStandardMaterial({ color: 0xd0d6e0, metalness: 0.9, roughness: 0.2 })
  );
  steelShaft.position.y = topOuterTopY + 0.005;
  grp.add(steelShaft);

  // Dustwasher (Ø 40 mm, resting on top outer plate)
  const dust = new THREE.Mesh(new THREE.CylinderGeometry(0.020, 0.020, 0.0014, 40));
  dust.position.y = topOuterTopY + 0.0009;
  dust.castShadow = true; dust.receiveShadow = true;
  grp.add(dust);

  // Shaft cover (Ø 11.5 mm)
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.0058, 0.0058, 0.023, 24));
  shaft.position.y = topOuterTopY + 0.0125;
  shaft.castShadow = true;
  grp.add(shaft);

  // Sanwa 35 mm Balltop
  const balltop = new THREE.Mesh(new THREE.SphereGeometry(0.0175, 36, 28));
  balltop.position.y = topOuterTopY + 0.036;
  balltop.castShadow = true; balltop.receiveShadow = true;
  grp.add(balltop);

  return { group: grp, balltop, dustwasher: dust, shaft };
}

// --- Allen Pan Head Bolts (M4 Top/Bottom, M3 Sides) — solid silver or solid black ---
const boltSteelMat = new THREE.MeshStandardMaterial({ color: 0xcfd6e0, metalness: 0.88, roughness: 0.24 });

function buildAllenPanHeadProto(headDiamM, headHeightM, hexAcrossFlatsM) {
  const grp = new THREE.Group();
  const r = headDiamM / 2;
  const h = headHeightM;
  const hexR = (hexAcrossFlatsM / 2) / Math.cos(Math.PI / 6);
  // Pan head with recessed inner bore in the SAME material (no black paint on silver bolts)
  const prof = [
    new THREE.Vector2(hexR, h * 0.45),
    new THREE.Vector2(hexR, h),
    new THREE.Vector2(r * 0.62, h),
    new THREE.Vector2(r * 0.88, h * 0.78),
    new THREE.Vector2(r, h * 0.42),
    new THREE.Vector2(r, 0),
    new THREE.Vector2(0.0001, 0),
  ];
  // Bottom-to-top profile for outward normals
  const outProf = [...prof].reverse();
  const head = new THREE.Mesh(new THREE.LatheGeometry(outProf, 24), boltSteelMat);
  head.rotation.x = Math.PI / 2; // local +Z points outward from face
  grp.add(head);
  // Inner hex socket floor (same solid material, recessed slightly so lighting shades it naturally)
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

// --- Wall-Mounted Modules (+Z = outward from wall, -Z = inward into enclosure) ---
function buildNeutrikModule(portType, finish) {
  const grp = new THREE.Group();
  const isSilver = finish === 'silver';
  const col = isSilver ? 0xc8ced8 : 0x1d2026;
  const flangeMat = new THREE.MeshStandardMaterial({ color: col, metalness: isSilver ? 0.86 : 0.35, roughness: 0.30 });
  const darkBodyMat = new THREE.MeshStandardMaterial({ color: 0x14171d, roughness: 0.55, metalness: 0.25 });
  const metalShellMat = new THREE.MeshStandardMaterial({ color: 0xc8ced8, metalness: 0.88, roughness: 0.22 });

  // Outer D-series flange (26 x 31 x 3 mm)
  const flange = new THREE.Mesh(new THREE.BoxGeometry(0.026, 0.031, 0.003), flangeMat);
  flange.position.z = 0.0015;
  grp.add(flange);

  // 2 diagonal flange mounting screws
  for (const [sx, sy] of [[-0.0095, 0.012], [0.0095, -0.012]]) {
    const sc = new THREE.Mesh(new THREE.CylinderGeometry(0.0017, 0.0017, 0.0036, 12), metalShellMat);
    sc.rotation.x = Math.PI / 2;
    sc.position.set(sx, sy, 0.0016);
    grp.add(sc);
  }

  // Front circular collar
  const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.0110, 0.0110, 0.004, 28), flangeMat);
  ring.rotation.x = Math.PI / 2;
  ring.position.z = 0.0025;
  grp.add(ring);

  // Full internal cylindrical Neutrik feedthrough barrel (Ø23.6 mm × 32 mm inward along -Z)
  const barrelLen = 0.032;
  const barrel = new THREE.Mesh(
    new THREE.CylinderGeometry(0.0118, 0.0118, barrelLen, 28),
    isSilver ? metalShellMat : darkBodyMat
  );
  barrel.rotation.x = Math.PI / 2;
  barrel.position.z = -barrelLen / 2;
  grp.add(barrel);

  // Internal rear connector shroud at inner end of Neutrik barrel
  const rearPlug = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.012, 0.006), darkBodyMat);
  rearPlug.position.z = -(barrelLen + 0.003);
  grp.add(rearPlug);

  // External port opening (USB-C vs USB-B)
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
    // I   O   II
    g.beginPath(); g.moveTo(28, 46); g.lineTo(28, 82); g.stroke();
    g.beginPath(); g.arc(64, 64, 12, 0, Math.PI * 2); g.stroke();
    g.beginPath(); g.moveTo(94, 46); g.lineTo(94, 82); g.moveTo(106, 46); g.lineTo(106, 82); g.stroke();
  } else {
    // I   O (both crisp and centered!)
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

  // Outer round 23 mm bezel flange (for Ø20 mm panel hole)
  const bezel = new THREE.Mesh(new THREE.CylinderGeometry(0.0115, 0.0115, 0.0024, 32), bezelMat);
  bezel.rotation.x = Math.PI / 2;
  bezel.position.z = 0.0012;
  grp.add(bezel);

  // Dark inner recess
  const recess = new THREE.Mesh(
    new THREE.CylinderGeometry(0.0090, 0.0090, 0.0028, 28),
    new THREE.MeshStandardMaterial({ color: 0x0d0e12, roughness: 0.7 })
  );
  recess.rotation.x = Math.PI / 2;
  recess.position.z = 0.0014;
  grp.add(recess);

  // Round rocker actuator with crisp I / O or I / O / II texture on outer (+Z) face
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

  // Internal cylindrical housing (Ø19.6 mm × 18 mm inward along -Z) + brass spade terminals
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

// --- 24 mm Side Arcade Button (18 mm internal barrel along -Z, rim+plunger facing +Z) ---
function buildSideButton24(colorId) {
  const grp = new THREE.Group();
  const barrel = new THREE.Mesh(
    new THREE.CylinderGeometry(0.0117, 0.0113, 0.018, 24),
    new THREE.MeshStandardMaterial({ color: 0x1a1c22, roughness: 0.55 })
  );
  barrel.rotation.x = Math.PI / 2;
  barrel.position.z = -0.009;
  grp.add(barrel);

  const rimMat = makeArcadeMat('black', false);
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

// --- Build Full SLIM Vewlix 3D Assembly ---
const root = new THREE.Group();
scene.add(root);

const selectionRings = new THREE.Group();
root.add(selectionRings);

const faceAssemblies = {}; // { top, bottom, front, back, left, right }
const buttonSlots = {};
const clickableTargets = [];
let rearModulesGroup = new THREE.Group();
let jlfRig = null;

const SIDE_WALLS = ['back', 'front', 'left', 'right'];

function getWallFeatures(wall) {
  const usb = (wall === 'back' && state.neutrikType !== 'none')
    ? { type: state.neutrikType, finish: state.neutrikFinish, x: state.usbPos, y: state.neutrikType === 'hole' ? (D.side_height / 2 - 4.0) : 0 }
    : null;

  const rockers = [];
  if (wall === state.rockerSide && state.rockers > 0) {
    const isWide = wall === 'back' || wall === 'front';
    const mapWide = {
      left:   state.rockers === 1 ? [-85] : [-110, -70],
      center: state.rockers === 1 ? [-45] : [-45, 45],
      right:  state.rockers === 1 ? [85]  : [70, 110],
    };
    const mapSide = {
      left:   state.rockers === 1 ? [-32] : [-36, -6],
      center: state.rockers === 1 ? [0]   : [-18, 18],
      right:  state.rockers === 1 ? [32]  : [6, 36],
    };
    const xs = (isWide ? mapWide : mapSide)[state.rockerPos] || [0];
    for (const x of xs) {
      if (usb && Math.abs(x - usb.x) < 26) continue;
      rockers.push({ x, y: 0, ways: state.rockerType });
    }
  }

  const sideBtns = [];
  const wantBtns = state.sideButtons[wall] || 0;
  if (wantBtns > 0) {
    const isWide = wall === 'back' || wall === 'front';
    const candidates = isWide ? [-125, -90, -55, 55, 90, 125] : [-34, 0, 34];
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
  if (face === 'top') {
    const inner = roundedRectShape(W, DEP, CR);
    const outer = roundedRectShape(W, DEP, CR);
    const art = roundedRectShape(W - 0.001, DEP - 0.001, Math.max(0.001, CR - 0.0005));
    for (const p of layout.posts) {
      punchCircle(inner, p.x * MM, -p.z * MM, 0.0032);
      punchCircle(outer, p.x * MM, -p.z * MM, 0.0032);
      punchCircle(art, p.x * MM, -p.z * MM, 0.0036);
    }
    for (const b of layout.buttons) {
      punchCircle(inner, b.x * MM, -b.z * MM, b.inner_hole_mm * MM);
      punchCircle(outer, b.x * MM, -b.z * MM, b.outer_hole_mm * MM);
      punchCircle(art, b.x * MM, -b.z * MM, b.outer_hole_mm * MM);
    }
    punchCircle(inner, layout.lever.x * MM, -layout.lever.z * MM, layout.lever.shaft_hole_mm * MM);
    punchCircle(outer, layout.lever.x * MM, -layout.lever.z * MM, layout.lever.shaft_hole_mm * MM);
    punchCircle(art, layout.lever.x * MM, -layout.lever.z * MM, layout.lever.shaft_hole_mm * MM);
    // Countersunk JLF & PCB mount holes on Top Inner ONLY (hidden beneath artwork & Top Outer)
    for (const h of layout.lever.mount_holes) punchCircle(inner, h.x * MM, -h.z * MM, h.diam * MM);
    for (const h of layout.pcb.mount_holes) punchCircle(inner, h.x * MM, -h.z * MM, h.diam * MM);
    return { inner, outer, art, w: W, h: DEP };
  }
  if (face === 'bottom') {
    const inner = roundedRectShape(W, DEP, CR);
    const outer = roundedRectShape(W, DEP, CR);
    const art = roundedRectShape(W - 0.001, DEP - 0.001, Math.max(0.001, CR - 0.0005));
    for (const p of layout.posts) {
      punchCircle(inner, p.x * MM, -p.z * MM, 0.0032);
      punchCircle(outer, p.x * MM, -p.z * MM, 0.0032);
      punchCircle(art, p.x * MM, -p.z * MM, 0.0036);
    }
    return { inner, outer, art, w: W, h: DEP };
  }
  const isWide = face === 'front' || face === 'back';
  const pw = isWide ? FBW : LRW;
  const inner = roundedRectShape(pw, SH, 0);
  const outer = roundedRectShape(pw, SH, 0);
  const art = roundedRectShape(pw - 0.001, SH - 0.001, 0);
  const boltXs = isWide ? [-170.5, 0, 170.5] : [-66.5, 66.5];
  for (const px of boltXs) {
    for (const py of layout.side_bolt_y_offsets_mm) {
      punchCircle(inner, px * MM, py * MM, 0.0032);
      punchCircle(outer, px * MM, py * MM, 0.0032);
      punchCircle(art, px * MM, py * MM, 0.0036);
    }
  }
  const feats = getWallFeatures(face);
  if (feats.usb) {
    if (feats.usb.type === 'hole') {
      // 10 × 8 mm pass-through hole flush with the underside of the two top layers (0.25mm triangulation guard)
      const hy = (D.side_height / 2 - 4.25) * MM;
      punchRect(inner, feats.usb.x * MM, hy, 0.010, 0.008);
      punchRect(outer, feats.usb.x * MM, hy, 0.010, 0.008);
      punchRect(art, feats.usb.x * MM, hy, 0.010, 0.008);
    } else {
      punchCircle(inner, feats.usb.x * MM, 0, 0.024);
      punchCircle(outer, feats.usb.x * MM, 0, 0.024);
      punchCircle(art, feats.usb.x * MM, 0, 0.024);
    }
  }
  for (const r of feats.rockers) {
    punchCircle(inner, r.x * MM, r.y * MM, 0.020);
    punchCircle(outer, r.x * MM, r.y * MM, 0.020);
    punchCircle(art, r.x * MM, r.y * MM, 0.020);
  }
  for (const sb of feats.sideBtns) {
    punchCircle(inner, sb.x * MM, sb.y * MM, 0.024);
    punchCircle(outer, sb.x * MM, sb.y * MM, 0.024);
    punchCircle(art, sb.x * MM, sb.y * MM, 0.024);
  }
  return { inner, outer, art, w: pw, h: SH };
}

function buildFaceAssembly(face) {
  const { inner, outer, art, w, h } = createFaceShapes(face);
  const holder = new THREE.Group();
  const innerMesh = makePanelMesh(inner, TH);
  const outerMesh = makePanelMesh(outer, TH);
  const artObj = makeArtSheet(art, w, h, face === 'bottom');

  // Attach Allen M3 pan head bolts & wall-mounted modules to side outer panels
  if (SIDE_WALLS.includes(face)) {
    const isWide = face === 'front' || face === 'back';
    const boltXs = isWide ? [-170.5, 0, 170.5] : [-66.5, 66.5];
    for (const px of boltXs) {
      for (const py of layout.side_bolt_y_offsets_mm) {
        const b = m3PanHeadProto.clone();
        b.position.set(px * MM, py * MM, TH);
        outerMesh.add(b);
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

  // In local face coordinates, +Z points OUTWARD from the box:
  // inner spans z = [0, TH], art sits at z = TH + 0.0001, outer spans z = [TH, 2*TH]
  innerMesh.position.z = 0;
  artObj.group.position.z = TH + 0.0001;
  outerMesh.position.z = TH;
  holder.add(innerMesh, artObj.group, outerMesh);

  const midY = TH * 2 + SH / 2; // 0.006 + 0.0255 = 0.0315
  let explodeDir = new THREE.Vector3(0, 1, 0);
  if (face === 'top') {
    holder.rotation.x = -Math.PI / 2;
    holder.position.set(0, TH * 2 + SH, 0); // y = 0.057 -> outer top = 0.063
    explodeDir.set(0, 1, 0);
  } else if (face === 'bottom') {
    holder.rotation.x = Math.PI / 2;
    holder.position.set(0, TH * 2, 0); // y = 0.006 -> outer bottom = 0.000
    explodeDir.set(0, -1, 0);
  } else if (face === 'front') {
    holder.position.set(0, midY, LRW / 2); // z = +0.074 -> outer = +0.080
    explodeDir.set(0, 0, 1);
  } else if (face === 'back') {
    holder.rotation.y = Math.PI;
    holder.position.set(0, midY, -LRW / 2); // z = -0.074 -> outer = -0.080
    explodeDir.set(0, 0, -1);
  } else if (face === 'right') {
    holder.rotation.y = Math.PI / 2;
    holder.position.set(FBW / 2 - TH * 2, midY, 0); // x = +0.178 -> outer = +0.184
    explodeDir.set(1, 0, 0);
  } else if (face === 'left') {
    holder.rotation.y = -Math.PI / 2;
    holder.position.set(-(FBW / 2 - TH * 2), midY, 0); // x = -0.178 -> outer = -0.184
    explodeDir.set(-1, 0, 0);
  }

  return { face, holder, innerMesh, outerMesh, artObj, basePos: holder.position.clone(), explodeDir, wMm: Math.round(w * 1000), hMm: Math.round(h * 1000) };
}

function rebuildSideWallsAndModules() {
  for (const wall of SIDE_WALLS) {
    if (faceAssemblies[wall]) root.remove(faceAssemblies[wall].holder);
    faceAssemblies[wall] = buildFaceAssembly(wall);
    root.add(faceAssemblies[wall].holder);
  }
  applyCaseMaterials();
  for (const wall of SIDE_WALLS) applyFaceArtwork(wall);
  applyExplode(motion.explodeCurrent);
}

// Build static internal frame + 6 faces + buttons + JLF
for (const face of FACES) {
  faceAssemblies[face] = buildFaceAssembly(face);
  root.add(faceAssemblies[face].holder);
}

// 6 MakerBeam XL 15x15x50 mm vertical corner & center posts
const postsGroup = new THREE.Group();
const postProto = buildMakerBeamXL(D.post_height * MM);
for (const p of layout.posts) {
  const post = postProto.clone();
  post.position.set(p.x * MM, TH * 2, p.z * MM);
  postsGroup.add(post);
}
root.add(postsGroup);

// Real Ultra Arcade ABB 5.6 PCB mounted under Top Inner on 4× 3 mm brass hex standoffs
const pcbGroup = new THREE.Group();
const standoffMat = new THREE.MeshStandardMaterial({ color: 0xd4af5a, metalness: 0.85, roughness: 0.28 });
const standoffGeo = new THREE.CylinderGeometry(0.0028, 0.0028, 0.003, 6);
const topInnerBotY = TH * 2 + SH; // 0.057 m
for (const h of layout.pcb.mount_holes) {
  const so = new THREE.Mesh(standoffGeo, standoffMat);
  so.position.set(h.x * MM, topInnerBotY - 0.0015, h.z * MM);
  pcbGroup.add(so);
}
root.add(pcbGroup);
new GLTFLoader().load('./assets/models/pcb_abb56.glb', gltf => {
  const pcbModel = gltf.scene;
  pcbModel.position.set(0.07923, topInnerBotY - 0.003, 0.03472);
  pcbModel.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  pcbGroup.add(pcbModel);
});

// Stainless Allen M4 pan head bolts on top & bottom MakerBeam holes
const bottomCornerBolts = [];
for (const p of layout.posts) {
  const topBolt = m4PanHeadProto.clone();
  topBolt.position.set(p.x * MM, -p.z * MM, TH);
  faceAssemblies.top.outerMesh.add(topBolt);

  const botBolt = m4PanHeadProto.clone();
  botBolt.position.set(p.x * MM, -p.z * MM, TH);
  faceAssemblies.bottom.outerMesh.add(botBolt);
  if (Math.abs(p.x) > 10) bottomCornerBolts.push(botBolt);
}

// Optional M4 Enclosure Feet (loaded directly from M4Feet.3mf mesh)
const feetGroup = new THREE.Group();
faceAssemblies.bottom.outerMesh.add(feetGroup);
try {
  const feetData = await (await fetch('./assets/models/m4_feet.json')).json();
  const footGeo = new THREE.BufferGeometry();
  const posArr = new Float32Array(feetData.positions.length);
  for (let i = 0; i < feetData.positions.length; i++) posArr[i] = feetData.positions[i] * MM;
  footGeo.setAttribute('position', new THREE.BufferAttribute(posArr, 3));
  footGeo.setIndex(feetData.indices);
  footGeo.computeVertexNormals();
  const footMat = new THREE.MeshStandardMaterial({ color: 0x1b1e24, roughness: 0.78, metalness: 0.05 });
  for (const p of layout.posts) {
    if (Math.abs(p.x) < 10) continue; // 4 corners only
    const foot = new THREE.Mesh(footGeo, footMat);
    foot.position.set(p.x * MM, -p.z * MM, TH);
    foot.castShadow = true;
    foot.receiveShadow = true;
    feetGroup.add(foot);
  }
} catch {}

function applyFeetVisibility() {
  feetGroup.visible = !!state.feet;
  // When feet are mounted, the 4 corner M4 bolts sit recessed inside the feet
  for (const b of bottomCornerBolts) b.position.z = state.feet ? TH + 0.0022 : TH;
  shadowPlane.position.y = state.feet ? -0.0072 : -0.001;
  document.querySelectorAll('#feet-row .seg-tab').forEach(b => b.classList.toggle('active', (b.dataset.feet === 'on') === !!state.feet));
}

// 8 Sanwa 30mm Buttons
const topOuterY = TH * 2 + SH + TH * 2; // 0.063
const buttonsGroup = new THREE.Group();
for (const b of layout.buttons) {
  const rig = buildSanwaButton30(b);
  rig.group.position.set(b.x * MM, topOuterY, b.z * MM);
  rig.group.userData.baseY = topOuterY;
  buttonsGroup.add(rig.group);
  buttonSlots[b.id] = { ...rig, meta: b };
  clickableTargets.push(rig.rim, rig.plunger);
}
root.add(buttonsGroup);

// Sanwa JLF Lever
jlfRig = buildSanwaJLF(layout.lever, TH * 2 + SH, topOuterY);
root.add(jlfRig.group);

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
  document.getElementById('acrylic-selected-code').textContent = state.acrylic.code;
  document.getElementById('acrylic-selected-info').lastElementChild.textContent = `${state.acrylic.code} · ${loc(state.acrylic)}`;
}

// Preload default Ultra Arcade artwork
function loadImage(url) {
  return new Promise((res, rej) => {
    const img = new Image(); img.crossOrigin = 'anonymous';
    img.onload = () => res(img); img.onerror = rej; img.src = url;
  });
}
const defaultArtFront = await loadImage('./assets/artworks/Artwork_Front.png').catch(() => null);
const defaultArtBack = await loadImage('./assets/artworks/Artwork_Back.png').catch(() => null);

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
    const ir = img.width / img.height, cr = c.width / c.height;
    let dw, dh;
    if (ir > cr) { dh = c.height; dw = dh * ir; } else { dw = c.width; dh = dw / ir; }
    g.drawImage(img, (c.width - dw) / 2, (c.height - dh) / 2, dw, dh);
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
    slot.rim.material = makeArcadeMat(st.rim, false);
    slot.plunger.material = makeArcadeMat(st.plunger, false);
  }
}

function applyLeverMaterials() {
  jlfRig.balltop.material = makeArcadeMat(state.lever.balltop, true);
  jlfRig.dustwasher.material = makeArcadeMat(state.lever.dustwasher, false);
  jlfRig.shaft.material = makeArcadeMat(state.lever.shaft, false);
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
    slot.group.position.y = slot.group.userData.baseY + e * 0.095;
  }
  if (jlfRig) jlfRig.group.position.y = e * 0.048;
  pcbGroup.position.y = e * 0.048;
  updateSelectionRings();
}

function updateSelectionRings() {
  while (selectionRings.children.length) selectionRings.remove(selectionRings.children[0]);
  if (state.step !== 3) return;
  const ids = getTargetButtonIds();
  for (const id of ids) {
    const slot = buttonSlots[id];
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(0.0175, 0.0195, 36),
      new THREE.MeshBasicMaterial({ color: 0xffd000, side: THREE.DoubleSide })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(slot.meta.x * MM, slot.group.position.y + 0.004, slot.meta.z * MM);
    selectionRings.add(ring);
  }
}

function getTargetButtonIds() {
  if (state.btnTarget === 'all') return layout.buttons.map(b => b.id);
  if (state.btnTarget.startsWith('btn:')) return [state.btnTarget.slice(4)];
  return layout.buttons.filter(b => b.group === state.btnTarget).map(b => b.id);
}

// --- UI Renderers ---
function renderAcrylicSwatches() {
  const wrap = document.getElementById('acrylic-swatches');
  wrap.innerHTML = '';
  for (const item of ACRYLIC_ITEMS.filter(a => a.cat === state.acrylicCat)) {
    const b = document.createElement('button');
    b.className = 'swatch' + (item.css ? ' ' + item.css : '') + (item.code === state.acrylic.code ? ' active' : '');
    if (!item.css) b.style.background = item.hex;
    b.title = `${item.code} — ${loc(item)}`;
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
  const wrap = document.getElementById('btn-swatches');
  wrap.innerHTML = '';
  const ids = getTargetButtonIds();
  const vals = ids.map(id => state.buttons[id][state.btnPart]);
  const same = vals.every(v => v === vals[0]) ? vals[0] : null;
  for (const c of ARCADE_COLORS) {
    const b = document.createElement('button');
    b.className = 'swatch' + (c.clear ? ' clear-swatch' : '') + (same === c.id ? ' active' : '');
    if (!c.clear) b.style.background = c.hex;
    b.title = loc(c);
    b.onclick = () => {
      for (const id of ids) state.buttons[id][state.btnPart] = c.id;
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
  const rows = [
    [t('sumModel'), `${model.name} (${D.width}×${D.depth}×${D.total_height} mm)`],
    [t('sumCase'), `${state.acrylic.code} · ${loc(state.acrylic)} · ${state.bolts === 'black' ? t('colorBlack') : t('colorSilver')} · ${state.feet ? t('feetOn') : t('feetOff')}`],
    [t('sumFrame'), t('sumFrameVal')],
    [t('sumLever'), `${cName(state.lever.balltop)} / ${cName(state.lever.dustwasher)} / ${cName(state.lever.shaft)}`],
    [t('sumModules'), `USB: ${neutrikTxt} · Rockers: ${rockerTxt} · Lat.: ${sideSummary}`],
    [t('sumArt'), artFaces.length ? artFaces.join(' · ') : t('artNone')],
  ];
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
  else if (state.step === 4) glideCamera('hero');
  else if (state.step === 5) updateReview();
  updateSelectionRings();
}

// --- Face 1:1 mm SVG Template Export ---
function downloadFaceTemplateSVG() {
  const f = state.activeFace;
  const fa = faceAssemblies[f];
  const Wmm = fa.wMm, Hmm = fa.hMm;
  const cx = Wmm / 2, cy = Hmm / 2;
  const holes = [];
  if (f === 'top' || f === 'bottom') {
    for (const p of layout.posts) holes.push(`<circle cx="${(cx + p.x).toFixed(2)}" cy="${(cy + p.z).toFixed(2)}" r="1.6" />`);
    if (f === 'top') {
      for (const b of layout.buttons) holes.push(`<circle cx="${(cx + b.x).toFixed(2)}" cy="${(cy + b.z).toFixed(2)}" r="${(b.outer_hole_mm / 2).toFixed(2)}" />`);
      holes.push(`<circle cx="${(cx + layout.lever.x).toFixed(2)}" cy="${(cy + layout.lever.z).toFixed(2)}" r="${(layout.lever.shaft_hole_mm / 2).toFixed(2)}" />`);
    }
  } else if (f === 'front' || f === 'back') {
    for (const px of [-170.5, 0, 170.5]) for (const py of layout.side_bolt_y_offsets_mm) holes.push(`<circle cx="${(cx + px).toFixed(2)}" cy="${(cy + py).toFixed(2)}" r="1.6" />`);
  } else {
    for (const px of [-66.5, 66.5]) for (const py of layout.side_bolt_y_offsets_mm) holes.push(`<circle cx="${(cx + px).toFixed(2)}" cy="${(cy + py).toFixed(2)}" r="1.6" />`);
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
  padrao:        { acrylic: 'UA-000',   topArt: 'default', botArt: 'default', rim: 'black', plunger: 'white',  ball: 'yellow', dust: 'black', shaft: 'black' },
  preto_matte:   { acrylic: 'UA-BM502', topArt: 'none',    botArt: 'none',    rim: 'black', plunger: 'black',  ball: 'black',  dust: 'black', shaft: 'black' },
  transparente:  { acrylic: 'UA-000',   topArt: 'none',    botArt: 'none',    rim: 'clear', plunger: 'clear',  ball: 'clear',  dust: 'clear', shaft: 'black' },
  vermelho_fume: { acrylic: 'UA-314',   topArt: 'none',    botArt: 'none',    rim: 'black', plunger: 'red',    ball: 'red',    dust: 'black', shaft: 'black' },
};
function applyPreset(name, silent = false) {
  const p = PRESETS[name];
  if (!p) return;
  state.acrylic = ACRYLIC_ITEMS.find(a => a.code === p.acrylic) ?? ACRYLIC_ITEMS[0];
  state.acrylicCat = state.acrylic.cat;
  for (const f of FACES) state.faces[f].mode = f === 'top' ? p.topArt : f === 'bottom' ? p.botArt : 'none';
  for (const b of layout.buttons) state.buttons[b.id] = { rim: p.rim, plunger: p.plunger };
  state.lever = { balltop: p.ball, dustwasher: p.dust, shaft: p.shaft };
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

// --- Raycasting (click any 3D button) ---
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
    document.getElementById('btn-target-label').textContent = hit.userData.pickId;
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
    document.getElementById('btn-target-label').textContent = b.textContent;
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
  b.onclick = () => {
    state.bolts = b.dataset.bolts;
    applyBoltMaterial();
  };
});
document.querySelectorAll('#feet-row .seg-tab').forEach(b => {
  b.onclick = () => {
    state.feet = b.dataset.feet === 'on';
    applyFeetVisibility();
  };
});
document.querySelectorAll('#neutrik-type-row .pill-btn').forEach(b => {
  b.onclick = () => {
    state.neutrikType = b.dataset.ntype;
    syncModuleControlsUI();
    rebuildSideWallsAndModules();
    glideCamera('back');
  };
});
document.querySelectorAll('#neutrik-finish-row .seg-tab').forEach(b => {
  b.onclick = () => {
    state.neutrikFinish = b.dataset.nfinish;
    syncModuleControlsUI();
    rebuildSideWallsAndModules();
    glideCamera('back');
  };
});
document.querySelectorAll('#neutrik-pos-row .pill-btn').forEach(b => {
  b.onclick = () => {
    state.usbPos = Number(b.dataset.npos);
    syncModuleControlsUI();
    rebuildSideWallsAndModules();
    glideCamera('back');
  };
});
document.querySelectorAll('#rocker-row .pill-btn').forEach(b => {
  b.onclick = () => {
    state.rockers = Number(b.dataset.rockers);
    syncModuleControlsUI();
    rebuildSideWallsAndModules();
    glideCamera(FACE_CAM[state.rockerSide] || 'back');
  };
});
document.querySelectorAll('#rocker-type-row .seg-tab').forEach(b => {
  b.onclick = () => {
    state.rockerType = b.dataset.rtype;
    syncModuleControlsUI();
    rebuildSideWallsAndModules();
    glideCamera(FACE_CAM[state.rockerSide] || 'back');
  };
});
document.querySelectorAll('#rocker-side-row .pill-btn').forEach(b => {
  b.onclick = () => {
    state.rockerSide = b.dataset.rside;
    syncModuleControlsUI();
    rebuildSideWallsAndModules();
    glideCamera(FACE_CAM[state.rockerSide] || 'back');
  };
});
document.querySelectorAll('#rocker-pos-row .pill-btn').forEach(b => {
  b.onclick = () => {
    state.rockerPos = b.dataset.rpos;
    syncModuleControlsUI();
    rebuildSideWallsAndModules();
    glideCamera(FACE_CAM[state.rockerSide] || 'back');
  };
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
    m: model.id, a: state.acrylic.code, bl: state.bolts, ft: state.feet ? 1 : 0, b: state.buttons, l: state.lever,
    nt: state.neutrikType, nf: state.neutrikFinish, up: state.usbPos,
    r: state.rockers, rt: state.rockerType, rs: state.rockerSide, rp: state.rockerPos,
    sb: state.sideButtons, sc: state.sideBtnColor,
    f: Object.fromEntries(FACES.map(k => [k, state.faces[k].mode === 'custom' ? 'none' : state.faces[k].mode])),
  };
  const url = new URL(location.href);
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
      const found = ACRYLIC_ITEMS.find(x => x.code === p.a);
      if (found) { state.acrylic = found; state.acrylicCat = found.cat; }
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
        balltop: p.l.balltop || 'yellow',
        dustwasher: p.l.dustwasher || 'black',
        shaft: p.l.shaft || 'black',
      };
    }
    if (p.bl === 'black' || p.bl === 'silver') state.bolts = p.bl;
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
    applyBoltMaterial();
    applyFeetVisibility();
    syncModuleControlsUI();
    renderSideBtnSwatches();
    rebuildSideWallsAndModules();
    renderAcrylicSwatches();
    for (const f of FACES) applyFaceArtwork(f);
    renderFaceArtUI();
    applyAllButtonMaterials();
    renderButtonSwatches();
    applyLeverMaterials();
    renderLeverSwatches();
    return true;
  } catch {
    return false;
  }
}

// Boot
applyBoltMaterial();
applyFeetVisibility();
syncModuleControlsUI();
renderSideBtnSwatches();
rebuildSideWallsAndModules();
if (!applyShareConfigIfPresent()) {
  applyPreset('padrao', true);
}
glideCamera('hero', true);
document.getElementById('loading-overlay').classList.add('hidden');

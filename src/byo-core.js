// Shared core for Ultra Arcade "Build Your Own" (BYO) custom controller builder.
// Units: millimeters (mm) with origin (0, 0) at enclosure center, +X right, +Y down (maps to +Z in 3D).

export const BYO_STORAGE_KEY = 'ultra-arcade-byo-v1';
export const MAX_BUTTONS = 38;
export const EDGE_MARGIN_MM = 5.0;
export const MIN_LASER_BRIDGE_MM = 3.0; // Industry-standard 1.0x thickness minimum web for 3mm cast acrylic
export const MIN_CAP_GAP_MM = 0.8;      // Allows standard 19mm keyboard pitch (18mm caps -> 1mm gap) without collision
export const SNAP_GRID_MM = 1.0;
export const CORNER_RADIUS_MM = 6.0;

export const ENCLOSURE_SIZES = [
  { id: 'regular', name: { pt: 'Regular', en: 'Regular' }, width: 218, depth: 127, ref: 'FLAT' },
  { id: 'xl',      name: { pt: 'XL', en: 'XL' },           width: 320, depth: 157, ref: 'FLAT XL' },
  { id: 'xl14',    name: { pt: 'XL Tall', en: 'XL Tall' }, width: 300, depth: 210, ref: 'FLAT XL14' },
  { id: 'xxl',     name: { pt: 'XXL', en: 'XXL' },         width: 355, depth: 160, ref: 'FLAT PLAT' },
];

export const SWITCH_TYPES = [
  { id: 'choc',   label: { pt: 'Choc V2', en: 'Choc V2' } },
  { id: 'cherry', label: { pt: 'Cherry MX', en: 'Cherry MX' } },
  { id: 'tact',   label: { pt: 'Auxiliar (Tact)', en: 'Aux (Tact)' } },
];

export const CAP_STYLES = [
  { id: 'circle',      label: { pt: 'Redondo', en: 'Circle' } },
  { id: 'low-profile', label: { pt: 'Low Profile', en: 'Low Profile' } },
  { id: 'xda',         label: { pt: 'XDA', en: 'XDA' } },
];

export const CIRCLE_SIZES = [
  { id: '24', label: '24 mm', capDiameter: 20.9, cutoutDiameter: 21.9 },
  { id: '30', label: '30 mm', capDiameter: 26.15, cutoutDiameter: 27.15 },
];

export const KEYCAP_SIZES = [
  { id: '1u',    label: { pt: '1u', en: '1u' },       width: 18.0,  height: 18.0, units: 1 },
  { id: '1.5u',  label: { pt: '1.5u', en: '1.5u' },   width: 27.5,  height: 18.0, units: 1.5 },
  { id: '2u',    label: { pt: '2u', en: '2u' },       width: 37.0,  height: 18.0, units: 2 },
  { id: '6.25u', label: { pt: '6.25u', en: '6.25u' }, width: 118.0, height: 18.0, units: 6.25 },
];

export const FUNCTION_PRESETS = [
  'Up', 'Down', 'Left', 'Right',
  'W', 'A', 'S', 'D',
  'LP', 'MP', 'HP', '3P',
  'LK', 'MK', 'HK', '3K',
  'L1', 'R1', 'L2', 'R2', 'L3', 'R3',
  'Start', 'Select', 'Home', 'Capture', 'Turbo', 'Touchpad',
  'Extra 1', 'Extra 2',
];

export function getEnclosureById(id) {
  return ENCLOSURE_SIZES.find(e => e.id === id) ?? ENCLOSURE_SIZES[1];
}

export function isCapAllowedForSwitch(switchType, capStyle) {
  if (switchType === 'tact') return capStyle === 'tact';
  if (switchType === 'choc' && capStyle === 'xda') return false;
  return capStyle === 'circle' || capStyle === 'low-profile' || capStyle === 'xda';
}

export function normalizeButton(raw, fallbackIndex = 1) {
  const sw = ['cherry', 'choc', 'tact'].includes(raw.switchType) ? raw.switchType : 'choc';
  let capStyle = raw.capStyle ?? (sw === 'tact' ? 'tact' : 'circle');
  if (sw === 'tact') {
    capStyle = 'tact';
  } else {
    if (!['circle', 'low-profile', 'xda'].includes(capStyle)) capStyle = 'circle';
    if (sw === 'choc' && capStyle === 'xda') capStyle = 'low-profile';
  }
  let capSize = raw.capSize;
  if (capStyle === 'tact') {
    capSize = 'tact';
  } else if (capStyle === 'circle') {
    capSize = capSize === '30' ? '30' : '24';
  } else {
    capSize = KEYCAP_SIZES.some(s => s.id === capSize) ? capSize : '1u';
  }
  const rot = capStyle === 'circle' || capStyle === 'tact'
    ? 0
    : (((Number(raw.rot) || 0) % 360) + 360) % 360;
  return {
    id: String(raw.id || `btn_${fallbackIndex}`),
    label: String(raw.label ?? `B${fallbackIndex}`).slice(0, 18),
    switchType: sw,
    capStyle,
    capSize,
    x: roundCoord(Number(raw.x) || 0),
    y: roundCoord(Number(raw.y) || 0),
    rot: Math.round(rot),
  };
}

export function roundCoord(v) {
  return Math.round(v * 10) / 10;
}

export function snapValue(v, enabled = true, step = SNAP_GRID_MM) {
  return enabled ? Math.round(v / step) * step : roundCoord(v);
}

// Geometry descriptors in mm for a placed button
export function getButtonGeometry(btn) {
  if (btn.switchType === 'tact' || btn.capStyle === 'tact') {
    return {
      capShape: 'circle',
      capRadius: 2.5,
      cutoutShape: 'circle',
      cutoutRadius: 1.85, // 3.7mm hole
      topCutoutShape: 'circle',
      topCutoutRadius: 1.85,
      width: 5.0,
      height: 5.0,
    };
  }
  if (btn.capStyle === 'circle') {
    const spec = CIRCLE_SIZES.find(c => c.id === btn.capSize) ?? CIRCLE_SIZES[0];
    return {
      capShape: 'circle',
      capRadius: spec.capDiameter / 2,
      cutoutShape: 'circle',
      cutoutRadius: spec.cutoutDiameter / 2,
      topCutoutShape: 'circle',
      topCutoutRadius: spec.cutoutDiameter / 2,
      width: spec.capDiameter,
      height: spec.capDiameter,
    };
  }
  const spec = KEYCAP_SIZES.find(k => k.id === btn.capSize) ?? KEYCAP_SIZES[0];
  return {
    capShape: 'rect',
    capHalfW: spec.width / 2,
    capHalfH: spec.height / 2,
    cutoutShape: 'rect',
    cutoutHalfW: 7.0, // 14x14mm standard MX / Choc V2 plate cutout
    cutoutHalfH: 7.0,
    topCutoutShape: 'rect',
    topCutoutHalfW: spec.width / 2 + 0.4,
    topCutoutHalfH: spec.height / 2 + 0.4,
    width: spec.width,
    height: spec.height,
  };
}

// --- 2D Distance & Containment Geometry (Exact Circle / OBB math) ---

function getOBBVertices(cx, cy, hw, hh, rotDeg) {
  const rad = (rotDeg * Math.PI) / 180;
  const c = Math.cos(rad);
  const s = Math.sin(rad);
  const ux = c * hw, uy = s * hw;
  const vx = -s * hh, vy = c * hh;
  return [
    [cx - ux - vx, cy - uy - vy],
    [cx + ux - vx, cy + uy - vy],
    [cx + ux + vx, cy + uy + vy],
    [cx - ux + vx, cy - uy + vy],
  ];
}

function pointToSegmentDist(px, py, ax, ay, bx, by) {
  const dx = bx - ax, dy = by - ay;
  const lenSq = dx * dx + dy * dy;
  if (lenSq < 1e-9) return Math.hypot(px - ax, py - ay);
  const t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / lenSq));
  return Math.hypot(px - (ax + t * dx), py - (ay + t * dy));
}

function circleToOBBDist(cx, cy, r, bx, by, hw, hh, rotDeg) {
  const rad = -(rotDeg * Math.PI) / 180;
  const dx = cx - bx, dy = cy - by;
  const lx = dx * Math.cos(rad) - dy * Math.sin(rad);
  const ly = dx * Math.sin(rad) + dy * Math.cos(rad);
  const clampedX = Math.max(-hw, Math.min(hw, lx));
  const clampedY = Math.max(-hh, Math.min(hh, ly));
  const ox = lx - clampedX;
  const oy = ly - clampedY;
  if (ox === 0 && oy === 0) {
    // Center is inside OBB
    const pen = Math.min(hw - Math.abs(lx), hh - Math.abs(ly));
    return -(pen + r);
  }
  return Math.hypot(ox, oy) - r;
}

function obbOverlapSAT(vertsA, vertsB) {
  const polys = [vertsA, vertsB];
  for (const poly of polys) {
    for (let i = 0; i < 4; i++) {
      const a = poly[i];
      const b = poly[(i + 1) % 4];
      const nx = -(b[1] - a[1]);
      const ny = b[0] - a[0];
      let minA = Infinity, maxA = -Infinity;
      for (const p of vertsA) {
        const proj = p[0] * nx + p[1] * ny;
        if (proj < minA) minA = proj;
        if (proj > maxA) maxA = proj;
      }
      let minB = Infinity, maxB = -Infinity;
      for (const p of vertsB) {
        const proj = p[0] * nx + p[1] * ny;
        if (proj < minB) minB = proj;
        if (proj > maxB) maxB = proj;
      }
      if (maxA <= minB || maxB <= minA) return false;
    }
  }
  return true;
}

function obbToOBBDist(ax, ay, ahw, ahh, arot, bx, by, bhw, bhh, brot) {
  const va = getOBBVertices(ax, ay, ahw, ahh, arot);
  const vb = getOBBVertices(bx, by, bhw, bhh, brot);
  if (obbOverlapSAT(va, vb)) return -1;
  let minDist = Infinity;
  for (let i = 0; i < 4; i++) {
    for (let j = 0; j < 4; j++) {
      const d1 = pointToSegmentDist(va[i][0], va[i][1], vb[j][0], vb[j][1], vb[(j + 1) % 4][0], vb[(j + 1) % 4][1]);
      if (d1 < minDist) minDist = d1;
      const d2 = pointToSegmentDist(vb[i][0], vb[i][1], va[j][0], va[j][1], va[(j + 1) % 4][0], va[(j + 1) % 4][1]);
      if (d2 < minDist) minDist = d2;
    }
  }
  return minDist;
}

function shapeDistance(a, b) {
  if (a.shape === 'circle' && b.shape === 'circle') {
    return Math.hypot(a.x - b.x, a.y - b.y) - (a.r + b.r);
  }
  if (a.shape === 'circle' && b.shape === 'rect') {
    return circleToOBBDist(a.x, a.y, a.r, b.x, b.y, b.hw, b.hh, b.rot);
  }
  if (a.shape === 'rect' && b.shape === 'circle') {
    return circleToOBBDist(b.x, b.y, b.r, a.x, a.y, a.hw, a.hh, a.rot);
  }
  return obbToOBBDist(a.x, a.y, a.hw, a.hh, a.rot, b.x, b.y, b.hw, b.hh, b.rot);
}

export function getButtonAABBHalfExtents(btn) {
  const g = getButtonGeometry(btn);
  if (g.capShape === 'circle') {
    const r = Math.max(g.capRadius, g.cutoutRadius);
    return { ex: r, ey: r };
  }
  const rad = ((btn.rot || 0) * Math.PI) / 180;
  const c = Math.abs(Math.cos(rad));
  const s = Math.abs(Math.sin(rad));
  const hw = Math.max(g.capHalfW, g.topCutoutHalfW);
  const hh = Math.max(g.capHalfH, g.topCutoutHalfH);
  return {
    ex: hw * c + hh * s,
    ey: hw * s + hh * c,
  };
}

export function clampButtonToMargin(btn, enclosure) {
  const { ex, ey } = getButtonAABBHalfExtents(btn);
  const maxX = Math.max(0, enclosure.width / 2 - EDGE_MARGIN_MM - ex);
  const maxY = Math.max(0, enclosure.depth / 2 - EDGE_MARGIN_MM - ey);
  return {
    x: roundCoord(Math.max(-maxX, Math.min(maxX, btn.x))),
    y: roundCoord(Math.max(-maxY, Math.min(maxY, btn.y))),
  };
}

export function validateLayout(config) {
  const enclosure = getEnclosureById(config.enclosureId);
  const buttons = config.buttons ?? [];
  const halfW = enclosure.width / 2 - EDGE_MARGIN_MM;
  const halfD = enclosure.depth / 2 - EDGE_MARGIN_MM;

  const issuesByButton = new Map();
  const addIssue = (id, type, detail) => {
    if (!issuesByButton.has(id)) issuesByButton.set(id, []);
    const list = issuesByButton.get(id);
    if (!list.some(item => item.type === type && item.detail === detail)) {
      list.push({ type, detail });
    }
  };

  const geoms = buttons.map(btn => {
    const g = getButtonGeometry(btn);
    return {
      btn,
      g,
      cutout: g.cutoutShape === 'circle'
        ? { shape: 'circle', x: btn.x, y: btn.y, r: g.cutoutRadius }
        : { shape: 'rect', x: btn.x, y: btn.y, hw: g.cutoutHalfW, hh: g.cutoutHalfH, rot: btn.rot || 0 },
      cap: g.capShape === 'circle'
        ? { shape: 'circle', x: btn.x, y: btn.y, r: g.capRadius }
        : { shape: 'rect', x: btn.x, y: btn.y, hw: g.capHalfW, hh: g.capHalfH, rot: btn.rot || 0 },
    };
  });

  // 1. Per-button margin and switch/cap compatibility checks
  for (const item of geoms) {
    const { btn } = item;
    if (!isCapAllowedForSwitch(btn.switchType, btn.capStyle)) {
      addIssue(btn.id, 'incompatible', 'XDA cannot be used on Choc V2');
    }
    const { ex, ey } = getButtonAABBHalfExtents(btn);
    const eps = 0.05;
    if (
      btn.x - ex < -halfW - eps ||
      btn.x + ex > halfW + eps ||
      btn.y - ey < -halfD - eps ||
      btn.y + ey > halfD + eps
    ) {
      addIssue(btn.id, 'margin', `Must stay inside ${EDGE_MARGIN_MM} mm edge margin`);
    }
  }

  // 2. Pairwise laser-cut bridge clearance (3.0 mm) & cap collision check (0.8 mm)
  const conflictPairs = [];
  for (let i = 0; i < geoms.length; i++) {
    for (let j = i + 1; j < geoms.length; j++) {
      const a = geoms[i];
      const b = geoms[j];
      const cutoutDist = shapeDistance(a.cutout, b.cutout);
      const capDist = shapeDistance(a.cap, b.cap);
      if (cutoutDist < MIN_LASER_BRIDGE_MM - 0.05) {
        const msg = `${a.btn.label} ↔ ${b.btn.label}: ${Math.max(0, cutoutDist).toFixed(1)} mm (< ${MIN_LASER_BRIDGE_MM} mm)`;
        addIssue(a.btn.id, 'clearance', msg);
        addIssue(b.btn.id, 'clearance', msg);
        conflictPairs.push([a.btn.id, b.btn.id, 'clearance']);
      } else if (capDist < MIN_CAP_GAP_MM - 0.05) {
        const msg = `${a.btn.label} ↔ ${b.btn.label}: caps overlap`;
        addIssue(a.btn.id, 'overlap', msg);
        addIssue(b.btn.id, 'overlap', msg);
        conflictPairs.push([a.btn.id, b.btn.id, 'overlap']);
      }
    }
  }

  const tooMany = buttons.length > MAX_BUTTONS;
  return {
    valid: !tooMany && issuesByButton.size === 0 && buttons.length > 0,
    empty: buttons.length === 0,
    tooMany,
    issuesByButton,
    conflictPairs,
    issueCount: issuesByButton.size + (tooMany ? 1 : 0),
  };
}

// --- Starter Templates ---

export const BYO_TEMPLATES = {
  blank: {
    id: 'blank',
    name: { pt: 'Em branco', en: 'Blank' },
    build(enclosureId) {
      return { enclosureId, buttons: [] };
    },
  },
  hitbox: {
    id: 'hitbox',
    name: { pt: 'Hitbox 12 + 6 Aux', en: 'Hitbox 12 + 6 Aux' },
    build(enclosureId) {
      // Authentic Ultra Arcade Hitbox FLAT / FLAT XL ergonomics (from enclosure_flat_layout.json & enclosure_flat_xl_layout.json)
      const yShift = enclosureId === 'regular' ? 0 : -15;
      const list = [
        { label: 'Left',  switchType: 'choc', capStyle: 'circle', capSize: '24', x: -87, y: -25 + yShift },
        { label: 'Down',  switchType: 'choc', capStyle: 'circle', capSize: '24', x: -58, y: -25 + yShift },
        { label: 'Right', switchType: 'choc', capStyle: 'circle', capSize: '24', x: -31, y: -14 + yShift },
        { label: 'Up',    switchType: 'choc', capStyle: 'circle', capSize: '30', x: -14, y: 39 + yShift },
        { label: 'LP',    switchType: 'choc', capStyle: 'circle', capSize: '24', x: 4,   y: -25 + yShift },
        { label: 'MP',    switchType: 'choc', capStyle: 'circle', capSize: '24', x: 30,  y: -37 + yShift },
        { label: 'HP',    switchType: 'choc', capStyle: 'circle', capSize: '24', x: 59,  y: -37 + yShift },
        { label: '3P',    switchType: 'choc', capStyle: 'circle', capSize: '24', x: 88,  y: -37 + yShift },
        { label: 'LK',    switchType: 'choc', capStyle: 'circle', capSize: '24', x: -2,  y: 6 + yShift },
        { label: 'MK',    switchType: 'choc', capStyle: 'circle', capSize: '24', x: 25,  y: -5 + yShift },
        { label: 'HK',    switchType: 'choc', capStyle: 'circle', capSize: '24', x: 54,  y: -5 + yShift },
        { label: '3K',    switchType: 'choc', capStyle: 'circle', capSize: '24', x: 83,  y: -5 + yShift },
      ];
      const auxY = -(getEnclosureById(enclosureId).depth / 2) + 11;
      const auxLabels = ['Start', 'Select', 'Home', 'L3', 'R3', 'Capture'];
      auxLabels.forEach((label, i) => {
        list.push({ label, switchType: 'tact', capStyle: 'tact', capSize: 'tact', x: -87 + i * 10, y: Math.round(auxY) });
      });
      return {
        enclosureId,
        buttons: list.map((b, i) => normalizeButton({ ...b, id: `b${i + 1}` }, i + 1)),
      };
    },
  },
  wasd: {
    id: 'wasd',
    name: { pt: 'WASD + 8 Ação', en: 'WASD + 8 Action' },
    build(enclosureId) {
      const list = [
        { label: 'W',  switchType: 'cherry', capStyle: 'xda',    capSize: '1u', x: -61, y: -26 },
        { label: 'A',  switchType: 'cherry', capStyle: 'xda',    capSize: '1u', x: -80, y: -7 },
        { label: 'S',  switchType: 'cherry', capStyle: 'xda',    capSize: '1u', x: -61, y: -7 },
        { label: 'D',  switchType: 'cherry', capStyle: 'xda',    capSize: '1u', x: -42, y: -7 },
        { label: 'LP', switchType: 'choc',   capStyle: 'circle', capSize: '24', x: 8,   y: -15 },
        { label: 'MP', switchType: 'choc',   capStyle: 'circle', capSize: '24', x: 33,  y: -26 },
        { label: 'HP', switchType: 'choc',   capStyle: 'circle', capSize: '24', x: 59,  y: -26 },
        { label: '3P', switchType: 'choc',   capStyle: 'circle', capSize: '24', x: 85,  y: -26 },
        { label: 'LK', switchType: 'choc',   capStyle: 'circle', capSize: '24', x: 4,   y: 12 },
        { label: 'MK', switchType: 'choc',   capStyle: 'circle', capSize: '24', x: 29,  y: 2 },
        { label: 'HK', switchType: 'choc',   capStyle: 'circle', capSize: '24', x: 55,  y: 2 },
        { label: '3K', switchType: 'choc',   capStyle: 'circle', capSize: '24', x: 81,  y: 2 },
      ];
      const auxY = -(getEnclosureById(enclosureId).depth / 2) + 12;
      ['Start', 'Select', 'Home', 'L3', 'R3', 'Capture'].forEach((label, i) => {
        list.push({ label, switchType: 'tact', capStyle: 'tact', capSize: 'tact', x: -80 + i * 10, y: Math.round(auxY) });
      });
      return {
        enclosureId,
        buttons: list.map((b, i) => normalizeButton({ ...b, id: `b${i + 1}` }, i + 1)),
      };
    },
  },
  xl14: {
    id: 'xl14',
    name: { pt: '14 Botões (XL)', en: '14-Button (XL)' },
    build(enclosureId) {
      const targetEnc = enclosureId === 'regular' ? 'xl' : enclosureId;
      const list = [
        { label: 'Left',    switchType: 'choc', capStyle: 'circle', capSize: '24', x: -102, y: -15 },
        { label: 'Down',    switchType: 'choc', capStyle: 'circle', capSize: '24', x: -76,  y: -25 },
        { label: 'Right',   switchType: 'choc', capStyle: 'circle', capSize: '24', x: -49,  y: -25 },
        { label: 'Up',      switchType: 'choc', capStyle: 'circle', capSize: '30', x: -8,   y: 34 },
        { label: 'Extra 1', switchType: 'choc', capStyle: 'circle', capSize: '24', x: -22,  y: -15 },
        { label: 'LP',      switchType: 'choc', capStyle: 'circle', capSize: '24', x: 14,   y: -25 },
        { label: 'MP',      switchType: 'choc', capStyle: 'circle', capSize: '24', x: 40,   y: -36 },
        { label: 'HP',      switchType: 'choc', capStyle: 'circle', capSize: '24', x: 67,   y: -36 },
        { label: '3P',      switchType: 'choc', capStyle: 'circle', capSize: '24', x: 94,   y: -36 },
        { label: 'LK',      switchType: 'choc', capStyle: 'circle', capSize: '24', x: 9,    y: 4 },
        { label: 'MK',      switchType: 'choc', capStyle: 'circle', capSize: '24', x: 35,   y: -6 },
        { label: 'HK',      switchType: 'choc', capStyle: 'circle', capSize: '24', x: 62,   y: -6 },
        { label: '3K',      switchType: 'choc', capStyle: 'circle', capSize: '24', x: 89,   y: -6 },
        { label: 'Extra 2', switchType: 'choc', capStyle: 'circle', capSize: '24', x: 30,   y: 26 },
      ];
      const auxY = -(getEnclosureById(targetEnc).depth / 2) + 12;
      ['Start', 'Select', 'Home', 'Capture'].forEach((label, i) => {
        list.push({ label, switchType: 'tact', capStyle: 'tact', capSize: 'tact', x: -115 + i * 11, y: Math.round(auxY) });
      });
      return {
        enclosureId: targetEnc,
        buttons: list.map((b, i) => normalizeButton({ ...b, id: `b${i + 1}` }, i + 1)),
      };
    },
  },
};

// --- Serialization (localStorage + compact URL/JSON encoding) ---

export function saveByoConfig(config) {
  const clean = {
    v: 1,
    enclosureId: getEnclosureById(config.enclosureId).id,
    buttons: (config.buttons ?? []).slice(0, MAX_BUTTONS).map((b, i) => normalizeButton(b, i + 1)),
  };
  try {
    localStorage.setItem(BYO_STORAGE_KEY, JSON.stringify(clean));
  } catch (e) {
    console.warn('Could not persist BYO config to localStorage', e);
  }
  return clean;
}

export function loadByoConfig() {
  try {
    const raw = localStorage.getItem(BYO_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.buttons)) {
        return {
          v: 1,
          enclosureId: getEnclosureById(parsed.enclosureId).id,
          buttons: parsed.buttons.slice(0, MAX_BUTTONS).map((b, i) => normalizeButton(b, i + 1)),
        };
      }
    }
  } catch (e) {
    console.warn('Could not read BYO config from localStorage', e);
  }
  return BYO_TEMPLATES.hitbox.build('xl');
}

export function encodeBase64Json(obj) {
  const bytes = new TextEncoder().encode(JSON.stringify(obj));
  let bin = '';
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin);
}

export function decodeBase64Json(b64) {
  const bin = atob(b64);
  const bytes = Uint8Array.from(bin, ch => ch.charCodeAt(0));
  return JSON.parse(new TextDecoder().decode(bytes));
}

export function encodeByoCompact(config) {
  const swMap = { choc: 0, cherry: 1, tact: 2 };
  const stMap = { circle: 0, 'low-profile': 1, xda: 2, tact: 3 };
  return {
    e: getEnclosureById(config.enclosureId).id,
    b: (config.buttons ?? []).slice(0, MAX_BUTTONS).map(btn => [
      btn.id,
      btn.label,
      swMap[btn.switchType] ?? 0,
      stMap[btn.capStyle] ?? 0,
      btn.capSize,
      roundCoord(btn.x),
      roundCoord(btn.y),
      Math.round(btn.rot || 0),
    ]),
  };
}

export function decodeByoCompact(data) {
  if (!data || !Array.isArray(data.b)) return null;
  const swRev = ['choc', 'cherry', 'tact'];
  const stRev = ['circle', 'low-profile', 'xda', 'tact'];
  return {
    v: 1,
    enclosureId: getEnclosureById(data.e).id,
    buttons: data.b.slice(0, MAX_BUTTONS).map((row, i) => normalizeButton({
      id: row[0],
      label: row[1],
      switchType: swRev[row[2]] ?? 'choc',
      capStyle: stRev[row[3]] ?? 'circle',
      capSize: row[4],
      x: row[5],
      y: row[6],
      rot: row[7],
    }, i + 1)),
  };
}

// --- Convert BYO Config into a 3D Builder Layout Object ---

export function buildCustomLayoutFor3D(config) {
  const enc = getEnclosureById(config.enclosureId);
  const buttons = (config.buttons ?? []).slice(0, MAX_BUTTONS).map((b, i) => normalizeButton(b, i + 1));
  const hasCherry = buttons.some(b => b.switchType === 'cherry');
  const layerCount = hasCherry ? 7 : 5;
  const heightMm = layerCount * 3.0;
  const topY = heightMm / 1000;

  const mainButtons = [];
  const auxButtons = [];

  for (const btn of buttons) {
    const x_m = btn.x / 1000;
    const z_m = btn.y / 1000;
    if (btn.switchType === 'tact') {
      auxButtons.push({
        id: btn.id,
        label: btn.label,
        position_m: [x_m, topY, z_m],
        hole_diameter_mm: 3.7,
        byo: btn,
      });
      continue;
    }

    const geom = getButtonGeometry(btn);
    // Compute physically consistent switch & cap Y heights for 5-layer (15mm) or 7-layer (21mm) acrylic stack
    let switchY, capY;
    if (btn.switchType === 'cherry') {
      switchY = topY - 0.012; // sits deep in 7-layer stack (0.009m on 21mm)
      capY = btn.capStyle === 'xda'
        ? topY - 0.0015
        : btn.capStyle === 'low-profile'
          ? topY - 0.001
          : topY - 0.002;
    } else {
      // Choc V2
      switchY = topY - 0.003; // sits on upper plate (0.012m on 15mm, 0.018m on 21mm)
      capY = btn.capStyle === 'low-profile'
        ? topY - 0.001
        : topY - 0.003;
    }

    const entry = {
      id: btn.id,
      label: btn.label,
      group: btn.capStyle === 'circle' ? 'round' : 'keycap',
      switch_type: btn.switchType,
      cap_style: btn.capStyle,
      cap_profile: btn.capStyle === 'xda' ? 'xda' : btn.capStyle === 'low-profile' ? 'xvx-low-profile' : 'circle',
      cap_size: btn.capSize,
      size_mm: btn.capStyle === 'circle' ? Number(btn.capSize) : geom.width,
      width_mm: geom.width,
      height_mm: geom.height,
      hole_diameter_mm: geom.cutoutShape === 'circle' ? geom.cutoutRadius * 2 : undefined,
      rotation_deg: btn.rot || 0,
      position_m: [x_m, capY, z_m],
      switch_y_m: switchY,
      byo: btn,
    };
    mainButtons.push(entry);
  }

  return {
    model: `Build Your Own · ${enc.name.en} (${enc.width} × ${enc.depth} mm)`,
    customByo: true,
    enclosureId: enc.id,
    units: 'meters',
    dimensions_mm: {
      width: enc.width,
      depth: enc.depth,
      height: heightMm,
    },
    corner_radius_mm: CORNER_RADIUS_MM,
    layer_thickness_mm: 3.0,
    layer_count: layerCount,
    buttons: mainButtons,
    aux: auxButtons,
    bolts: [],
    pcb_offset_m: [0, 0, 0],
  };
}

// --- 1:1 Millimeter SVG Cutout Exporter (Laser Cutter Ready) ---

function escapeXml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

export function generateCutoutSVG(config) {
  const enc = getEnclosureById(config.enclosureId);
  const W = enc.width;
  const D = enc.depth;
  const cx = W / 2;
  const cy = D / 2;
  const buttons = (config.buttons ?? []).slice(0, MAX_BUTTONS).map((b, i) => normalizeButton(b, i + 1));

  const switchCutouts = [];
  const topCutouts = [];
  const annotations = [];

  for (const btn of buttons) {
    const g = getButtonGeometry(btn);
    const px = roundCoord(cx + btn.x);
    const py = roundCoord(cy + btn.y);
    const rotAttr = btn.rot ? ` transform="rotate(${btn.rot} ${px} ${py})"` : '';
    const swTag = btn.switchType === 'cherry' ? 'MX' : btn.switchType === 'choc' ? 'CHOC' : 'AUX';
    const capTag = btn.capStyle === 'circle' ? `${btn.capSize}mm` : btn.capStyle === 'tact' ? 'Tact' : `${btn.capStyle.toUpperCase()} ${btn.capSize}`;

    if (g.cutoutShape === 'circle') {
      switchCutouts.push(
        `    <circle cx="${px}" cy="${py}" r="${g.cutoutRadius}" data-label="${escapeXml(btn.label)}" data-switch="${swTag}" />`
      );
      topCutouts.push(
        `    <circle cx="${px}" cy="${py}" r="${g.topCutoutRadius}" data-label="${escapeXml(btn.label)}" />`
      );
    } else {
      const sx = roundCoord(px - g.cutoutHalfW);
      const sy = roundCoord(py - g.cutoutHalfH);
      switchCutouts.push(
        `    <rect x="${sx}" y="${sy}" width="${g.cutoutHalfW * 2}" height="${g.cutoutHalfH * 2}" rx="0.5"${rotAttr} data-label="${escapeXml(btn.label)}" data-switch="${swTag}" />`
      );
      const tx = roundCoord(px - g.topCutoutHalfW);
      const ty = roundCoord(py - g.topCutoutHalfH);
      topCutouts.push(
        `    <rect x="${tx}" y="${ty}" width="${roundCoord(g.topCutoutHalfW * 2)}" height="${roundCoord(g.topCutoutHalfH * 2)}" rx="1"${rotAttr} data-label="${escapeXml(btn.label)}" />`
      );
    }

    annotations.push(
      `    <g data-id="${escapeXml(btn.id)}">`,
      `      <line x1="${roundCoord(px - 1.5)}" y1="${py}" x2="${roundCoord(px + 1.5)}" y2="${py}" />`,
      `      <line x1="${px}" y1="${roundCoord(py - 1.5)}" x2="${px}" y2="${roundCoord(py + 1.5)}" />`,
      `      <text x="${px}" y="${roundCoord(py - 2.2)}" text-anchor="middle" font-size="3.2">${escapeXml(btn.label)}</text>`,
      `      <text x="${px}" y="${roundCoord(py + 4.4)}" text-anchor="middle" font-size="2.2">${escapeXml(`${swTag} · ${capTag}`)}</text>`,
      `    </g>`
    );
  }

  const cherryCount = buttons.filter(b => b.switchType === 'cherry').length;
  const chocCount = buttons.filter(b => b.switchType === 'choc').length;
  const auxCount = buttons.filter(b => b.switchType === 'tact').length;

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${W}mm" height="${D}mm" viewBox="0 0 ${W} ${D}">
  <title>Ultra Arcade BYO Cutouts — ${escapeXml(enc.name.en)} (${W}x${D}mm)</title>
  <desc>1:1 millimeter laser-cut template. Total buttons: ${buttons.length} (Cherry MX: ${cherryCount}, Choc V2: ${chocCount}, Aux Tact: ${auxCount}). Edge margin: ${EDGE_MARGIN_MM}mm. Min laser bridge: ${MIN_LASER_BRIDGE_MM}mm.</desc>
  <g id="enclosure-outline" fill="none" stroke="#ff0000" stroke-width="0.15">
    <rect x="0" y="0" width="${W}" height="${D}" rx="${CORNER_RADIUS_MM}" ry="${CORNER_RADIUS_MM}" />
  </g>
  <g id="switch-plate-cutouts" fill="none" stroke="#0055ff" stroke-width="0.15">
${switchCutouts.join('\n')}
  </g>
  <g id="top-plate-cap-openings" fill="none" stroke="#00aa44" stroke-width="0.15">
${topCutouts.join('\n')}
  </g>
  <g id="reference-annotations" fill="#666666" stroke="#999999" stroke-width="0.1" font-family="sans-serif">
    <rect x="${EDGE_MARGIN_MM}" y="${EDGE_MARGIN_MM}" width="${W - EDGE_MARGIN_MM * 2}" height="${D - EDGE_MARGIN_MM * 2}" rx="2" fill="none" stroke-dasharray="2 2" />
${annotations.join('\n')}
  </g>
</svg>
`;
}

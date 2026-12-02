// =====================================================================
// SaludTec DS Builder · Evaluación 04 (Diseño de Interfaces de Programación Avanzado)
// Construye en el archivo abierto (páginas Cover, Fundamentos, Componentes,
// Pantalla de prueba):
//   · Colecciones de variables Primitives / Tokens / Spacing / Radius
//   · 8 text styles (Inter), effect style Elevation/1 y paint styles
//   · Componentes Button (12 variantes), Input (5 estados) y Card (2 layouts)
//   · Pantalla "Reservar cita" (390 × 844) solo con instancias del sistema
//   · Documentación de la paleta en la página Fundamentos
// Valores tomados de tokens/tokens.json y de la guía del Lab 12.
// =====================================================================

// ------------------------- DATOS DEL SISTEMA -------------------------
// Primitives: solo valores con hexadecimal definido en la guía del Lab 12.
// blue/50, gray/100 y green/600 quedaron PENDIENTES (ver docs/PENDIENTES.md);
// no se inventan valores.
const PRIM = {
  'blue/600': '#1F6FB2', 'blue/700': '#1F4E79', 'blue/800': '#163A5C',
  'gray/0': '#FFFFFF', 'gray/500': '#8C8C8C', 'gray/600': '#595959', 'gray/900': '#1A1A1A',
  'red/600': '#C62828'
};
// [token semántico, alias (primitivo), uso]
const TOKENS = [
  ['color/bg/primary', 'blue/700', 'Fondo del botón primario'],
  ['color/bg/primary-hover', 'blue/800', 'Botón primario en estado hover'],
  ['color/bg/surface', 'gray/0', 'Fondo de cards, inputs y pantallas'],
  ['color/text/default', 'gray/900', 'Títulos y texto principal'],
  ['color/text/muted', 'gray/600', 'Texto de ayuda y descripciones'],
  ['color/text/on-primary', 'gray/0', 'Texto sobre fondos primarios'],
  ['color/border/default', 'gray/500', 'Borde de inputs'],
  ['color/border/focus', 'blue/600', 'Anillo de foco de teclado'],
  ['color/feedback/error', 'red/600', 'Bordes y mensajes de error']
];
const SPACE = [4, 8, 12, 16, 24, 32, 48];
const RADIUS = { sm: 4, md: 8, lg: 12 };
const TSD = [
  ['Heading/Display', 40, 48, 'Bold', 'SaludTec', 'Título principal de landing o portada'],
  ['Heading/H1', 32, 40, 'Bold', 'Reserva tu cita', 'Título de pantalla'],
  ['Heading/H2', 24, 32, 'Semi Bold', 'Nuestros médicos', 'Título de sección'],
  ['Heading/H3', 20, 28, 'Semi Bold', 'Dra. Rojas – Cardiología', 'Título de card o bloque'],
  ['Body/Regular', 16, 24, 'Regular', 'Selecciona la especialidad y el horario que prefieras.', 'Texto de párrafo'],
  ['Body/Small', 14, 20, 'Regular', 'Consultorio 2 · Primer piso', 'Descripciones y texto secundario'],
  ['Label/Medium', 14, 20, 'Semi Bold', 'Confirmar reserva', 'Texto de botones y etiquetas de campos'],
  ['Caption', 12, 16, 'Regular', '8 dígitos', 'Mensajes de ayuda y metadatos']
];

const V = {};    // nombre -> Variable
const RES = {};  // nombre -> hex resuelto
const TS = {};   // text styles
let ES = null;   // effect style Elevation/1
const COMP = {}; // componentes
const PG = {};   // páginas encontradas/creadas
const REPORT = { warnings: [] };

// ------------------------- UTILIDADES -------------------------
function rgb(h) { h = h.replace('#', ''); return { r: parseInt(h.slice(0, 2), 16) / 255, g: parseInt(h.slice(2, 4), 16) / 255, b: parseInt(h.slice(4, 6), 16) / 255 }; }
function warn(m) { REPORT.warnings.push(m); console.warn(m); }
async function safe(label, fn) { try { return await fn(); } catch (e) { warn(label + ': ' + (e && e.message ? e.message : String(e))); return null; } }

// Paint SOLID enlazado a variable de color
function pv(token, opacity) {
  let p = { type: 'SOLID', color: rgb(RES[token]) };
  p = figma.variables.setBoundVariableForPaint(p, 'color', V[token]);
  if (opacity != null) p = Object.assign({}, p, { opacity: opacity });
  return p;
}
function padSet(n, prop, val) {
  n[prop] = val;
  const v = V['space/' + val];
  if (v && val > 0) { try { n.setBoundVariable(prop, v); } catch (e) { warn('bind ' + prop + ': ' + e.message); } }
}
function radius(n, name) {
  n.cornerRadius = RADIUS[name];
  ['topLeftRadius', 'topRightRadius', 'bottomLeftRadius', 'bottomRightRadius'].forEach(p => {
    try { n.setBoundVariable(p, V['radius/' + name]); } catch (e) { warn('bind radius: ' + e.message); }
  });
}
// Frame / Component con auto layout y tokens
function frame(name, o, kind) {
  o = o || {};
  const f = kind === 'component' ? figma.createComponent() : figma.createFrame();
  f.name = name; f.fills = []; f.clipsContent = !!o.clip;
  if (o.dir) {
    f.layoutMode = o.dir === 'H' ? 'HORIZONTAL' : 'VERTICAL';
    if (o.pad) { padSet(f, 'paddingTop', o.pad[0]); padSet(f, 'paddingBottom', o.pad[0]); padSet(f, 'paddingLeft', o.pad[1]); padSet(f, 'paddingRight', o.pad[1]); }
    if (o.gap != null && o.gap > 0) padSet(f, 'itemSpacing', o.gap);
    if (o.pa) f.primaryAxisAlignItems = o.pa;
    if (o.ca) f.counterAxisAlignItems = o.ca;
  }
  if (o.fill) f.fills = [pv(o.fill)];
  if (o.stroke) { f.strokes = [pv(o.stroke)]; f.strokeWeight = o.sw || 1; f.strokeAlign = o.sa || 'INSIDE'; }
  if (o.r) radius(f, o.r);
  if (o.w != null || o.h != null) f.resize(o.w != null ? o.w : Math.max(f.width, 1), o.h != null ? o.h : Math.max(f.height, 1));
  if (o.dir) {
    f.layoutSizingHorizontal = o.w != null ? 'FIXED' : 'HUG';
    f.layoutSizingVertical = o.h != null ? 'FIXED' : 'HUG';
  }
  return f;
}
function add(p, c, sw, sh) {
  p.appendChild(c);
  if (c.type === 'TEXT' && sw === 'FILL') c.textAutoResize = 'HEIGHT';
  if (sw) c.layoutSizingHorizontal = sw;
  if (sh) c.layoutSizingVertical = sh;
  return c;
}
async function T(str, style, color, o) {
  o = o || {};
  const t = figma.createText();
  try {
    await figma.loadFontAsync({ family: 'Inter', style: 'Regular' });
    t.fontName = { family: 'Inter', style: 'Regular' };
    t.characters = str;
    if (TS[style]) await t.setTextStyleIdAsync(TS[style].id);
    else { t.fontSize = 14; }
    if (color) t.fills = [pv(color)];
    t.name = (o.name || str).slice(0, 40);
    if (o.w) { t.textAutoResize = 'HEIGHT'; t.resize(o.w, t.height); }
    if (o.align) t.textAlignHorizontal = o.align;
    return t;
  } catch (e) { t.remove(); throw e; }
}
async function fx(n) { if (ES) { try { await n.setEffectStyleIdAsync(ES.id); } catch (e) { warn('effect style: ' + e.message); } } }
// Crea una propiedad de componente sin abortar el componente si falla una sola.
function addProp(set, name, type, def) {
  try { return set.addComponentProperty(name, type, def); }
  catch (e) { warn('addComponentProperty ' + name + ': ' + e.message); return null; }
}
function setP(inst, map) {
  const cp = inst.componentProperties, out = {};
  Object.keys(map).forEach(k => {
    const key = Object.keys(cp).find(x => x === k || x.indexOf(k + '#') === 0);
    if (key) out[key] = map[k]; else warn('Propiedad no encontrada: ' + k + ' en ' + inst.name);
  });
  if (Object.keys(out).length) inst.setProperties(out);
}
function tint(node, token, opacity) {
  try {
    node.findAll(n => n.type !== 'FRAME' && n.type !== 'COMPONENT' && n.type !== 'INSTANCE' && 'strokes' in n && n.strokes.length > 0)
      .forEach(n => { try { n.strokes = [pv(token, opacity)]; } catch (e) { /* instancia de solo lectura */ } });
  } catch (e) { /* tinte no disponible en este nodo */ }
}

// ------------------------- ICONOS -------------------------
const ICONS = {
  Arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  Calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  Alert: '<circle cx="12" cy="12" r="9"/><path d="M12 7v6M12 16.5v.5"/>'
};
function svgIcon(body) {
  const n = figma.createNodeFromSvg('<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + body + '</svg>');
  n.fills = []; return n;
}
function icon(name) { return COMP['Icon/' + name].createInstance(); }

// ------------------------- TOKENS / ESTILOS -------------------------
function mkColl(name) { const c = figma.variables.createVariableCollection(name); c.renameMode(c.modes[0].modeId, 'Default'); return c; }
function mkVar(coll, name, type, val) {
  let v;
  try { v = figma.variables.createVariable(name, coll, type); } catch (e) { v = figma.variables.createVariable(name, coll.id, type); }
  v.setValueForMode(coll.modes[0].modeId, val); V[name] = v; return v;
}
async function buildTokens() {
  // Precargar las fuentes usadas por los text styles y los textos (requerido por la API).
  for (const f of [{ family: 'Inter', style: 'Regular' }, { family: 'Inter', style: 'Bold' }, { family: 'Inter', style: 'Semi Bold' }]) {
    try { await figma.loadFontAsync(f); } catch (e) { warn('Fuente no disponible ' + f.style + ': ' + e.message); }
  }
  const cp = mkColl('Primitives');
  Object.keys(PRIM).forEach(k => { RES[k] = PRIM[k]; mkVar(cp, k, 'COLOR', rgb(PRIM[k])); });
  const ct = mkColl('Tokens');
  TOKENS.forEach(t => { RES[t[0]] = PRIM[t[1]]; mkVar(ct, t[0], 'COLOR', figma.variables.createVariableAlias(V[t[1]])); });
  const cs = mkColl('Spacing'); SPACE.forEach(s => mkVar(cs, 'space/' + s, 'FLOAT', s));
  const cr = mkColl('Radius'); Object.keys(RADIUS).forEach(k => mkVar(cr, 'radius/' + k, 'FLOAT', RADIUS[k]));
  TSD.forEach(d => {
    const s = figma.createTextStyle(); s.name = d[0];
    s.fontName = { family: 'Inter', style: d[3] };
    s.fontSize = d[1]; s.lineHeight = { value: d[2], unit: 'PIXELS' }; s.description = d[4];
    TS[d[0]] = s;
  });
  TOKENS.forEach(t => { try { const ps = figma.createPaintStyle(); ps.name = t[0]; ps.paints = [pv(t[0])]; ps.description = t[2]; } catch (e) { warn('paint style ' + t[0] + ': ' + e.message); } });
  ES = figma.createEffectStyle(); ES.name = 'Elevation/1';
  ES.effects = [{ type: 'DROP_SHADOW', color: { r: 0, g: 0, b: 0, a: 0.12 }, offset: { x: 0, y: 2 }, radius: 8, spread: 0, visible: true, blendMode: 'NORMAL' }];
}

// ------------------------- PÁGINAS -------------------------
function findPage(re) {
  return figma.root.children.find(p => re.test(p.name)) || null;
}
async function ensurePage(re, name) {
  let p = findPage(re);
  if (!p) { try { p = figma.createPage(); p.name = name; } catch (e) { warn('No se pudo crear la página "' + name + '": ' + e.message); return null; } }
  return p;
}
async function docRoot(page, name, w, fill) {
  await figma.setCurrentPageAsync(page);
  let r = page.children.find(c => c.name === name);
  if (r) r.children.slice().forEach(c => c.remove()); // regenera solo el contenido automático
  else { r = frame(name, { dir: 'V', w: w, pad: [64, 64], gap: 48, fill: fill || 'color/bg/surface' }); page.appendChild(r); }
  return r;
}

// ------------------------- COMPONENTES -------------------------
async function buildIcons(body) {
  Object.keys(ICONS).forEach(k => {
    const n = svgIcon(ICONS[k]); tint(n, 'color/text/default');
    const c = figma.createComponentFromNode(n); c.name = 'Icon/' + k; c.description = 'Icono 20×20 (stroke 2). Se usa en instance swap de Button e Input.';
    c.resize(20, 20); body.appendChild(c); COMP['Icon/' + k] = c;
  });
}
async function buildButton(body) {
  const types = ['Primary', 'Secondary', 'Ghost'], states = ['Default', 'Hover', 'Focus', 'Disabled'];
  const comps = [];
  for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) {
    const t = types[j], s = states[i];
    const c = frame('Type=' + t + ', State=' + s, { dir: 'H', pad: [12, 24], gap: 8, pa: 'CENTER', ca: 'CENTER', r: 'md', h: 44 }, 'component');
    const dis = s === 'Disabled';
    // Colores por tipo/estado, todos ligados a tokens semánticos.
    // Hover de Secondary/Ghost = tinte del primario al 12 % (pv con opacity).
    let fill = null, stroke = null, text = 'color/text/on-primary', opacity = null;
    if (t === 'Primary') {
      text = dis ? 'color/text/muted' : 'color/text/on-primary';
      if (dis) { fill = 'color/bg/surface'; stroke = 'color/border/default'; }
      else fill = s === 'Hover' ? 'color/bg/primary-hover' : 'color/bg/primary';
    }
    if (t === 'Secondary') {
      text = dis ? 'color/text/muted' : 'color/bg/primary';
      stroke = dis ? 'color/border/default' : 'color/bg/primary';
      if (s === 'Hover') { fill = 'color/bg/primary'; opacity = 0.12; }
    }
    if (t === 'Ghost') {
      text = dis ? 'color/text/muted' : 'color/bg/primary';
      if (s === 'Hover') { fill = 'color/bg/primary'; opacity = 0.12; }
    }
    if (s === 'Focus') text = t === 'Primary' ? 'color/text/on-primary' : (dis ? 'color/text/muted' : 'color/bg/primary');
    if (fill) c.fills = opacity != null ? [pv(fill, opacity)] : [pv(fill)];
    if (stroke) { c.strokes = [pv(stroke)]; c.strokeWeight = 1; c.strokeAlign = 'INSIDE'; }
    if (s === 'Focus') { c.strokes = [pv('color/border/focus')]; c.strokeWeight = 2; c.strokeAlign = 'OUTSIDE'; }
    const ic = icon('Arrow'); ic.name = 'Icon'; tint(ic, text); add(c, ic);
    add(c, await T('Button', 'Label/Medium', text, { name: 'Label' }));
    c.x = 24 + i * 220; c.y = 24 + j * 92; comps.push(c);
  }
  const set = figma.combineAsVariants(comps, body);
  set.name = 'Button';
  const kL = addProp(set, 'Label', 'TEXT', 'Button');
  const kB = addProp(set, 'Show icon', 'BOOLEAN', true);
  const kI = addProp(set, 'Icon', 'INSTANCE_SWAP', COMP['Icon/Arrow'] ? COMP['Icon/Arrow'].id : '');
  set.children.forEach(c => {
    const lb = c.findOne(n => n.name === 'Label' && n.type === 'TEXT');
    const icn = c.findOne(n => n.name === 'Icon' && n.type === 'INSTANCE');
    if (lb && kL) { const r = {}; r.characters = kL; lb.componentPropertyReferences = r; }
    if (icn) { const r = {}; if (kB) r.visible = kB; if (kI) r.mainComponent = kI; if (Object.keys(r).length) icn.componentPropertyReferences = r; }
  });
  set.description = 'Botón DS-SaludTec. Type: Primary/Secondary/Ghost · State: Default/Hover/Focus/Disabled (12 variantes). Auto layout horizontal, padding 12/24, gap 8, alto 44 px (≥24×24 WCAG 2.5.8). Props: Label (texto), Show icon (boolean), Icon (instance swap). Focus = anillo 2 px color/border/focus (WCAG 2.4.7).';
  fitSet(set, 24); COMP.Button = set; return set;
}
async function buildInput(body) {
  const states = ['Default', 'Focus', 'Filled', 'Error', 'Disabled'];
  const comps = [];
  for (let i = 0; i < states.length; i++) {
    const s = states[i];
    const c = frame('State=' + s, { dir: 'V', w: 320, gap: 4 }, 'component');
    c.minWidth = 200;
    const disabled = s === 'Disabled';
    add(c, await T('Label', 'Label/Medium', disabled ? 'color/text/muted' : 'color/text/default', { name: 'Label' }), 'FILL');
    const field = frame('Field', {
      dir: 'H', h: 44, pad: [12, 16], gap: 8, ca: 'CENTER', r: 'md',
      fill: 'color/bg/surface',
      stroke: s === 'Focus' ? 'color/border/focus' : s === 'Error' ? 'color/feedback/error' : disabled ? 'color/border/default' : 'color/border/default',
      sw: (s === 'Focus' || s === 'Error') ? 2 : 1
    });
    add(c, field, 'FILL', 'FIXED');
    const ic = icon('Calendar'); ic.name = 'Icon'; tint(ic, disabled ? 'color/text/muted' : 'color/text/muted'); add(field, ic);
    add(field, await T('Placeholder', 'Body/Regular', disabled ? 'color/text/muted' : s === 'Filled' ? 'color/text/default' : 'color/text/muted', { name: 'Placeholder' }), 'FILL');
    const hr = frame('Helper', { dir: 'H', gap: 4, ca: 'CENTER' });
    add(c, hr, 'FILL');
    if (s === 'Error') { const ei = icon('Alert'); ei.name = 'Error icon'; tint(ei, 'color/feedback/error'); ei.resize(16, 16); add(hr, ei); }
    add(hr, await T('Helper text', 'Caption', s === 'Error' ? 'color/feedback/error' : disabled ? 'color/text/muted' : 'color/text/muted', { name: 'Helper text' }), 'FILL');
    c.x = 24 + (i % 3) * 368; c.y = 24 + Math.floor(i / 3) * 132; comps.push(c);
  }
  const set = figma.combineAsVariants(comps, body); set.name = 'Input';
  const kL = addProp(set, 'Label', 'TEXT', 'Label');
  const kP = addProp(set, 'Placeholder', 'TEXT', 'Placeholder');
  const kH = addProp(set, 'Helper', 'TEXT', 'Helper text');
  const kSH = addProp(set, 'Show helper', 'BOOLEAN', true);
  const kSI = addProp(set, 'Show icon', 'BOOLEAN', true);
  const kIC = addProp(set, 'Icon', 'INSTANCE_SWAP', COMP['Icon/Calendar'] ? COMP['Icon/Calendar'].id : '');
  set.children.forEach(c => {
    const lb = c.findOne(n => n.name === 'Label' && n.type === 'TEXT');
    const ph = c.findOne(n => n.name === 'Placeholder');
    const ht = c.findOne(n => n.name === 'Helper text');
    const hp = c.findOne(n => n.name === 'Helper' && n.type === 'FRAME');
    const icn = c.findOne(n => n.name === 'Icon' && n.type === 'INSTANCE');
    const ref = (node, field, key) => { if (node && key) { const r = {}; r[field] = key; node.componentPropertyReferences = r; } };
    ref(lb, 'characters', kL); ref(ph, 'characters', kP); ref(ht, 'characters', kH);
    ref(hp, 'visible', kSH);
    if (icn) { const r = {}; if (kSI) r.visible = kSI; if (kIC) r.mainComponent = kIC; if (Object.keys(r).length) icn.componentPropertyReferences = r; }
  });
  set.description = 'Campo de texto DS-SaludTec. State: Default, Focus, Filled, Error, Disabled. Auto layout vertical (gap space/4); campo de 44 px con borde color/border/default, radio radius/md, ancho 320 (min 200). Error = borde color/feedback/error + ícono + mensaje (WCAG 1.4.1, no solo color). Props: Label, Placeholder, Helper, Show helper, Show icon, Icon.';
  fitSet(set, 24); COMP.Input = set; return set;
}
async function buildCard(body) {
  const bP = COMP.Button && COMP.Button.findOne(n => n.name === 'Type=Primary, State=Default');
  const bG = COMP.Button && COMP.Button.findOne(n => n.name === 'Type=Ghost, State=Default');
  if (!bP || !bG) { warn('Card: no se encontraron las variantes de Button; se omite Card.'); return null; }
  const mkBtn = (variant, label) => {
    const b = variant.createInstance(); setP(b, { Label: label, 'Show icon': false }); return b;
  };
  const mk = async (layout) => {
    const horiz = layout === 'Horizontal';
    const c = frame('Layout=' + layout, { dir: horiz ? 'H' : 'V', w: horiz ? 480 : 320, fill: 'color/bg/surface', r: 'lg', clip: true }, 'component');
    await fx(c);
    // Bloque de imagen: placeholder ligado a token (primary al 12 %)
    const img = frame('Image', { w: horiz ? 120 : 320, h: 160, fill: 'color/bg/surface', clip: true });
    img.fills = [pv('color/bg/primary', 0.12)];
    const content = frame('Content', { dir: 'V', pad: [16, 16], gap: 8 });
    add(content, await T('Caption', 'Caption', 'color/text/muted', { name: 'Caption' }), 'FILL');
    add(content, await T('Title', 'Heading/H3', 'color/text/default', { name: 'Title' }), 'FILL');
    add(content, await T('Description', 'Body/Small', 'color/text/muted', { name: 'Description' }), 'FILL');
    const actions = frame('Actions', { dir: 'H', gap: 8, ca: 'CENTER' });
    padSet(actions, 'paddingLeft', 16); padSet(actions, 'paddingRight', 16); padSet(actions, 'paddingBottom', 16);
    const b1 = mkBtn(bP, 'Elegir'); b1.name = 'Primary action';
    const b2 = mkBtn(bG, 'Ver perfil'); b2.name = 'Secondary action';
    add(actions, b1); add(actions, b2);
    if (!horiz) { add(c, img, 'FILL', 'FIXED'); add(c, content, 'FILL'); add(c, actions, 'FILL'); }
    else {
      const bodyCol = frame('Body', { dir: 'V' });
      add(c, img, 'FIXED', 'FILL'); add(c, bodyCol, 'FILL', 'HUG');
      add(bodyCol, content, 'FILL'); add(bodyCol, actions, 'FILL');
    }
    return c;
  };
  const v = await mk('Vertical'), h = await mk('Horizontal');
  v.x = 24; v.y = 24; h.x = 24 + 320 + 48; h.y = 24;
  const set = figma.combineAsVariants([v, h], body); set.name = 'Card';
  const kI = addProp(set, 'Show image', 'BOOLEAN', true);
  const kA = addProp(set, 'Show actions', 'BOOLEAN', true);
  const kC = addProp(set, 'Caption', 'TEXT', 'Especialidad');
  const kT = addProp(set, 'Title', 'TEXT', 'Nombre del médico');
  const kD = addProp(set, 'Description', 'TEXT', 'Descripción breve del médico.');
  const kS1 = addProp(set, 'Primary action', 'INSTANCE_SWAP', bP ? bP.id : '');
  const kS2 = addProp(set, 'Secondary action', 'INSTANCE_SWAP', bG ? bG.id : '');
  set.children.forEach(c => {
    const imgN = c.findOne(n => n.name === 'Image' && n.type === 'FRAME');
    const acN = c.findOne(n => n.name === 'Actions');
    const cap = c.findOne(n => n.name === 'Caption');
    const tit = c.findOne(n => n.name === 'Title');
    const des = c.findOne(n => n.name === 'Description');
    const pa = c.findOne(n => n.name === 'Primary action');
    const sa = c.findOne(n => n.name === 'Secondary action');
    const ref = (node, field, key) => { if (node && key) { const r = {}; r[field] = key; node.componentPropertyReferences = r; } };
    ref(imgN, 'visible', kI); ref(acN, 'visible', kA);
    ref(cap, 'characters', kC); ref(tit, 'characters', kT); ref(des, 'characters', kD);
    ref(pa, 'mainComponent', kS1); ref(sa, 'mainComponent', kS2);
  });
  set.description = 'Card de médico/especialidad DS-SaludTec. Layout: Vertical (320 px) y Horizontal (480 px, imagen 120 px a la izquierda). Contenido padding space/16, gap space/8, fondo color/bg/surface, radius/lg y Elevation/1. Acciones = instancias de Button (Primary "Elegir" y Ghost "Ver perfil"). Props: Show image, Show actions, Caption, Title, Description, Primary/Secondary action.';
  fitSet(set, 24); COMP.Card = set; return set;
}
function fitSet(set, pad) {
  let mx = 0, my = 0;
  set.children.forEach(c => { mx = Math.max(mx, c.x + c.width); my = Math.max(my, c.y + c.height); });
  set.resize(mx + pad, my + pad);
}

// ------------------------- PANTALLA: RESERVAR CITA -------------------------
async function buildScreen(page) {
  await figma.setCurrentPageAsync(page);
  page.children.filter(c => c.name === 'Reservar cita').forEach(c => c.remove());
  const scr = frame('Reservar cita', { dir: 'V', w: 390, h: 844, pad: [24, 24], gap: 16, fill: 'color/bg/surface' });
  page.appendChild(scr);
  add(scr, await T('Reserva tu cita', 'Heading/H1', 'color/text/default'), 'FILL');
  // Inputs
  const mkInput = async (variant, props) => {
    const src = COMP.Input && COMP.Input.findOne(n => n.name === 'State=' + variant);
    if (!src) { warn('Pantalla: falta la variante Input State=' + variant); return null; }
    const inst = src.createInstance();
    setP(inst, props);
    add(scr, inst, 'FILL');
    return inst;
  };
  await mkInput('Default', { Label: 'Paciente', Placeholder: 'Nombres y apellidos', 'Show icon': false, 'Show helper': false });
  await mkInput('Error', { Label: 'DNI', Placeholder: '8 dígitos', Helper: 'Ingrese un DNI de 8 dígitos', 'Show icon': false });
  await mkInput('Default', { Label: 'Fecha', Placeholder: 'DD/MM/AAAA', 'Show icon': true, Icon: COMP['Icon/Calendar'].id, 'Show helper': false });
  // Cards
  const mkCard = async (title, desc) => {
    const src = COMP.Card && COMP.Card.findOne(n => n.name === 'Layout=Horizontal');
    if (!src) { warn('Pantalla: falta la variante Card Layout=Horizontal'); return null; }
    const inst = src.createInstance();
    setP(inst, { Title: title, Description: desc, Caption: 'Especialidad', 'Show image': true, 'Show actions': true });
    add(scr, inst, 'FILL');
    return inst;
  };
  await mkCard('Dra. Rojas – Cardiología', 'Cardióloga · Consultorio 2 · Lun a Vie 8:00–14:00');
  await mkCard('Dr. Quispe – Pediatría', 'Pediatra · Consultorio 1 · Sáb 9:00–13:00');
  // Botón confirmar a ancho completo
  const btnSrc = COMP.Button && COMP.Button.findOne(n => n.name === 'Type=Primary, State=Default');
  if (btnSrc) {
    const confirm = btnSrc.createInstance();
    setP(confirm, { Label: 'Confirmar reserva de cita médica', 'Show icon': false });
    add(scr, confirm, 'FILL', 'FIXED');
  } else warn('Pantalla: falta Button Primary/Default para el botón confirmar.');
  return scr;
}

// ------------------------- FUNDAMENTOS (documentación de paleta) -------------------------
async function buildFundamentos(page) {
  await figma.setCurrentPageAsync(page);
  const root = await docRoot(page, 'Fundamentos', 1200);
  const title = await T('Fundamentos · DS-SaludTec', 'Heading/H1', 'color/text/default', { name: 'Title' });
  add(root, title, 'FILL');
  const sub = await T('Paleta de color: primitives y tokens semánticos (alias). Valores en hexadecimal de referencia.', 'Body/Regular', 'color/text/muted');
  add(root, sub, 'FILL');
  // Grid de tokens: una fila por token con muestra, nombre, alias y hex
  const grid = frame('Color tokens', { dir: 'V', gap: 8, fill: 'color/bg/surface' });
  add(root, grid, 'FILL');
  const rowH = frame('Header', { dir: 'H', gap: 16 });
  add(grid, rowH, 'FILL');
  for (const hd of [['Token', 360], ['Alias', 220], ['Hex', 140]]) add(rowH, await T(hd[0], 'Label/Medium', 'color/text/muted'), 'FIXED');
  const all = [];
  Object.keys(PRIM).forEach(k => all.push([k, '—', PRIM[k], k]));
  TOKENS.forEach(t => all.push([t[0], t[1], RES[t[1]], t[0]]));
  for (const [name, alias, hex] of all) {
    const row = frame('Row/' + name, { dir: 'H', gap: 16, pad: [8, 8], ca: 'CENTER' });
    add(grid, row, 'FILL');
    const sw = figma.createRectangle(); sw.name = 'Swatch'; sw.resize(48, 32);
    if (V[name]) sw.fills = [pv(name)];           // primitive o token semántico (ambos son variables)
    else sw.fills = [{ type: 'SOLID', color: rgb(PRIM[alias] || '#FFFFFF') }];
    add(row, sw, 'FIXED', 'FIXED');
    add(row, await T(name, 'Body/Small', 'color/text/default'), 'FIXED');
    add(row, await T(alias, 'Caption', 'color/text/muted'), 'FIXED');
    add(row, await T(hex, 'Caption', 'color/text/muted'), 'FIXED');
  }
}

// ------------------------- COVER -------------------------
async function buildCover(page) {
  await figma.setCurrentPageAsync(page);
  page.children.filter(c => c.name === 'Cover').forEach(c => c.remove());
  const f = frame('Cover', { w: 1440, h: 900, fill: 'color/bg/primary', clip: true });
  page.appendChild(f);
  const c = frame('Cover/Content', { dir: 'V', w: 700, gap: 24 });
  f.appendChild(c); c.x = 96; c.y = 280;
  add(c, await T('EVALUACIÓN 04 · DISEÑO DE INTERFACES DE PROGRAMACIÓN AVANZADO', 'Label/Medium', 'color/text/on-primary'), 'FILL');
  add(c, await T('SaludTec Design System', 'Heading/Display', 'color/text/on-primary'), 'FILL');
  add(c, await T('Sistema de diseño para la app de reserva de citas: tokens, componentes y pantalla de prueba', 'Heading/H3', 'color/text/on-primary'), 'FILL');
  add(c, await T('DS-SaludTec · tokens/tokens.json · repositorio evaluacion04-design-system', 'Body/Regular', 'color/text/on-primary'), 'FILL');
}

// ------------------------- MAIN -------------------------
async function build() {
  await figma.loadAllPagesAsync();
  PG.cover = await safe('Cover', () => ensurePage(/cover|portada/i, 'Cover'));
  PG.found = await safe('Fundamentos', () => ensurePage(/fundamento|foundation/i, 'Fundamentos'));
  PG.comp = await safe('Componentes', () => ensurePage(/component/i, 'Componentes'));
  PG.screens = await safe('Pantalla', () => ensurePage(/pantalla|prueba|screen/i, 'Pantalla de prueba'));
  if (!PG.cover || !PG.found || !PG.comp || !PG.screens) {
    figma.closePlugin('No se encontraron las 4 páginas (Cover, Fundamentos, Componentes, Pantalla de prueba). Créalas y vuelve a ejecutar el plugin.');
    return;
  }

  await safe('tokens/estilos', buildTokens);

  // Componentes
  await safe('página Componentes', async () => {
    await figma.setCurrentPageAsync(PG.comp);
    const root = await docRoot(PG.comp, 'Componentes', 1800);
    add(root, await T('Componentes · DS-SaludTec', 'Heading/H1', 'color/text/default', { name: 'Title' }), 'FILL');
    const body = frame('Component library', { dir: 'V', gap: 48 });
    add(root, body, 'FILL');
    await safe('Icon/*', () => buildIcons(body));
    await safe('Button', () => buildButton(body));
    await safe('Input', () => buildInput(body));
    await safe('Card', () => buildCard(body));
  });

  // Pantalla de prueba
  await safe('pantalla Reservar cita', () => buildScreen(PG.screens));

  // Fundamentos y Cover (documentación visual)
  await safe('Fundamentos', () => buildFundamentos(PG.found));
  await safe('Cover', () => buildCover(PG.cover));

  figma.closePlugin(REPORT.warnings.length
    ? 'DS-SaludTec construido con ' + REPORT.warnings.length + ' aviso(s). Revisa la consola del plugin para verlos.'
    : 'DS-SaludTec construido sin avisos. Revisa las páginas Cover, Fundamentos, Componentes y Pantalla de prueba.');
}

(async () => {
  try {
    if (figma.command === 'build' || !figma.command) await build();
  } catch (e) {
    console.error(e);
    figma.notify('Error: ' + (e && e.message ? e.message : String(e)), { timeout: 8000 });
  }
})();

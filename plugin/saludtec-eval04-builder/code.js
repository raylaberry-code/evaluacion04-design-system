// =====================================================================
// SaludTec DS Builder · Evaluación 04 (Diseño de Interfaces de Programación Avanzado)
// Construye en el archivo abierto (páginas Cover, Fundamentos, Componentes,
// Pantalla de prueba):
//   · Colecciones de variables Primitives / Tokens / Spacing / Radius
//   · 8 text styles (Inter), effect style Elevation/1 y paint styles
//   · Componentes Button (12 variantes), Input (5 estados) y Card (2 layouts)
//   · Pantalla "Reservar cita" (390 × 844) solo con instancias del sistema
//   · Documentación de la paleta y de la tipografía en la página Fundamentos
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
// [nombre, tamaño, interlineado, peso, texto de muestra, uso]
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

// Descripciones de componentes (se usan en la descripción del componente Y como texto visible en la documentación)
const DESC_ICON = 'Icono 20×20 (stroke 2). Se usa en instance swap de Button e Input.';
const DESC_BUTTON = 'Botón DS-SaludTec. Type: Primary/Secondary/Ghost · State: Default/Hover/Focus/Disabled (12 variantes). Auto layout horizontal, padding 12/24, gap 8, alto 44 px (≥24×24 WCAG 2.5.8). Props: Label (texto), Show icon (boolean), Icon (instance swap). Focus = anillo 2 px color/border/focus (WCAG 2.4.7).';
const DESC_INPUT = 'Campo de texto DS-SaludTec. State: Default, Focus, Filled, Error, Disabled. Auto layout vertical (gap space/4); campo de 44 px con borde color/border/default, radio radius/md, ancho 320 (min 200). Error = borde color/feedback/error + ícono + mensaje (WCAG 1.4.1, no solo color). Props: Label, Placeholder, Helper, Show helper, Show icon, Icon.';
const DESC_CARD = 'Card de médico/especialidad DS-SaludTec. Layout: Vertical (320 px) y Horizontal (480 px, imagen 120 px a la izquierda). Contenido padding space/16, gap space/8, fondo color/bg/surface, radius/lg y Elevation/1. Acciones = instancias de Button (Primary "Elegir" y Ghost "Ver perfil"); si no caben en una fila hacen wrap. Props: Show image, Show actions, Caption, Title, Description, Primary/Secondary action.';

const SCREEN_W = 390, SCREEN_H = 844;

const V = {};    // nombre -> Variable
const RES = {};  // nombre -> hex resuelto
const TS = {};   // text styles
const FS = { 'Regular': 'Regular', 'Bold': 'Bold', 'Semi Bold': 'Semi Bold' }; // peso -> estilo real de Inter en este archivo
let ES = null;   // effect style Elevation/1
const COMP = {}; // componentes
const PG = {};   // páginas encontradas/creadas
const REPORT = { warnings: [], notes: [] };

// ------------------------- UTILIDADES -------------------------
function rgb(h) { h = h.replace('#', ''); return { r: parseInt(h.slice(0, 2), 16) / 255, g: parseInt(h.slice(2, 4), 16) / 255, b: parseInt(h.slice(4, 6), 16) / 255 }; }
function warn(m) { REPORT.warnings.push(m); console.warn(m); }
function note(m) { REPORT.notes.push(m); console.log(m); }
async function safe(label, fn) { try { return await fn(); } catch (e) { warn(label + ': ' + (e && e.message ? e.message : String(e))); return null; } }
function fontFor(weight) { return { family: 'Inter', style: FS[weight] || weight }; }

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
// Frame / Component con auto layout y tokens.
// o.dir 'H'|'V' · o.pad [vertical, horizontal] · o.gap · o.pa/o.ca alineaciones · o.w/o.h tamaño fijo
// o.wrap: fila que pasa a otra línea cuando no caben los hijos (ancho FIXED/FILL, nunca HUG)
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
    f.layoutSizingHorizontal = (o.w != null || o.wrap) ? 'FIXED' : 'HUG';
    f.layoutSizingVertical = o.h != null ? 'FIXED' : 'HUG';
    if (o.wrap && o.dir === 'H') {
      try {
        f.layoutWrap = 'WRAP';
        if (o.gap != null && o.gap > 0) padSet(f, 'counterAxisSpacing', o.gap);
      } catch (e) { warn('wrap en ' + name + ': ' + e.message); }
    }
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
// Texto con text style y color ligado a token. o.w = ancho fijo (el alto se ajusta al contenido).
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
    if (o.w) { t.resize(o.w, Math.max(t.height, 1)); t.textAutoResize = 'HEIGHT'; }
    if (o.align) t.textAlignHorizontal = o.align;
    return t;
  } catch (e) { t.remove(); throw e; }
}
// Celda de tabla: texto de ancho fijo dentro de una fila Auto Layout
async function cell(p, str, style, color, w, name) {
  return add(p, await T(str, style, color, { w: w, name: name }), 'FIXED');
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
// Ajusta un component set: deja `pad` px de margen en los cuatro lados alrededor de las variantes.
function fitSet(set, pad) {
  let nx = Infinity, ny = Infinity, mx = 0, my = 0;
  set.children.forEach(c => { nx = Math.min(nx, c.x); ny = Math.min(ny, c.y); });
  if (!isFinite(nx)) return;
  set.children.forEach(c => { c.x = c.x - nx + pad; c.y = c.y - ny + pad; });
  set.children.forEach(c => { mx = Math.max(mx, c.x + c.width); my = Math.max(my, c.y + c.height); });
  set.resize(mx + pad, my + pad);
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
// Inter se publica como "Semi Bold" o "SemiBold" según el archivo: se usa el nombre que exista.
async function resolveFonts() {
  let styles = null;
  try { styles = (await figma.listAvailableFontsAsync()).filter(f => f.fontName.family === 'Inter').map(f => f.fontName.style); }
  catch (e) { warn('No se pudo listar las fuentes: ' + e.message); }
  if (!styles || !styles.length) { warn('No se encontraron estilos de Inter; se usan los nombres por defecto.'); return; }
  const alts = { 'Regular': ['Regular'], 'Bold': ['Bold'], 'Semi Bold': ['Semi Bold', 'SemiBold', 'Semibold'] };
  Object.keys(alts).forEach(w => {
    const hit = alts[w].find(s => styles.indexOf(s) >= 0);
    if (hit) FS[w] = hit;
    else { FS[w] = styles.indexOf('Bold') >= 0 && w !== 'Regular' ? 'Bold' : 'Regular'; warn('Inter ' + w + ' no existe en este archivo; se usa ' + FS[w] + '.'); }
  });
}
// Elimina lo que creó una ejecución anterior de este plugin (mismos nombres) para no duplicar colecciones ni estilos.
async function cleanupPrevious() {
  let n = 0;
  const colls = ['Primitives', 'Tokens', 'Spacing', 'Radius'], tn = TSD.map(d => d[0]), pn = TOKENS.map(t => t[0]);
  try { for (const c of await figma.variables.getLocalVariableCollectionsAsync()) if (colls.indexOf(c.name) >= 0) { c.remove(); n++; } } catch (e) { warn('limpieza de colecciones: ' + e.message); }
  try { for (const s of await figma.getLocalTextStylesAsync()) if (tn.indexOf(s.name) >= 0) { s.remove(); n++; } } catch (e) { warn('limpieza de text styles: ' + e.message); }
  try { for (const s of await figma.getLocalPaintStylesAsync()) if (pn.indexOf(s.name) >= 0) { s.remove(); n++; } } catch (e) { warn('limpieza de paint styles: ' + e.message); }
  try { for (const s of await figma.getLocalEffectStylesAsync()) if (s.name === 'Elevation/1') { s.remove(); n++; } } catch (e) { warn('limpieza de effect styles: ' + e.message); }
  if (n) note('Se reemplazaron ' + n + ' variable(s)/estilo(s) de una ejecución anterior.');
}
async function buildTokens() {
  await resolveFonts();
  // Precargar las fuentes usadas por los text styles y los textos (requerido por la API).
  const toLoad = Object.keys(FS).map(k => FS[k]).filter((s, i, a) => a.indexOf(s) === i);
  for (const st of toLoad) {
    try { await figma.loadFontAsync({ family: 'Inter', style: st }); } catch (e) { warn('Fuente no disponible ' + st + ': ' + e.message); }
  }
  await cleanupPrevious();
  const cp = mkColl('Primitives');
  Object.keys(PRIM).forEach(k => { RES[k] = PRIM[k]; mkVar(cp, k, 'COLOR', rgb(PRIM[k])); });
  const ct = mkColl('Tokens');
  TOKENS.forEach(t => { RES[t[0]] = PRIM[t[1]]; mkVar(ct, t[0], 'COLOR', figma.variables.createVariableAlias(V[t[1]])); });
  const cs = mkColl('Spacing'); SPACE.forEach(s => mkVar(cs, 'space/' + s, 'FLOAT', s));
  const cr = mkColl('Radius'); Object.keys(RADIUS).forEach(k => mkVar(cr, 'radius/' + k, 'FLOAT', RADIUS[k]));
  TSD.forEach(d => {
    let s = null;
    try {
      s = figma.createTextStyle(); s.name = d[0];
      s.fontName = fontFor(d[3]);
      s.fontSize = d[1]; s.lineHeight = { value: d[2], unit: 'PIXELS' };
      s.description = d[5];            // descripción = uso del estilo (antes se guardaba el texto de muestra)
      TS[d[0]] = s;
    } catch (e) { warn('text style ' + d[0] + ': ' + e.message); if (s) { try { s.remove(); } catch (e2) { /* ya eliminado */ } } }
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
// Sección de documentación: contenedor vertical con título (H2) y, si hay, una descripción.
async function section(parent, title, desc) {
  const sec = frame('Section/' + title, { dir: 'V', gap: 16 });
  add(parent, sec, 'FILL');
  add(sec, await T(title, 'Heading/H2', 'color/text/default', { name: 'Section title' }), 'FILL');
  if (desc) add(sec, await T(desc, 'Body/Small', 'color/text/muted', { name: 'Section description' }), 'FILL');
  return sec;
}

// ------------------------- COMPONENTES -------------------------
async function buildIcons(body) {
  const sec = await section(body, 'Iconos', DESC_ICON);
  const row = frame('Icon set', { dir: 'H', gap: 32 });
  add(sec, row);
  for (const k of Object.keys(ICONS)) {
    const n = svgIcon(ICONS[k]); tint(n, 'color/text/default');
    const c = figma.createComponentFromNode(n); c.name = 'Icon/' + k; c.description = DESC_ICON;
    c.resize(20, 20);
    const tile = frame('Icon tile/' + k, { dir: 'V', gap: 8, ca: 'CENTER', pad: [8, 8] });
    add(row, tile);
    add(tile, c);
    add(tile, await T('Icon/' + k, 'Caption', 'color/text/muted', { name: 'Icon label' }));
    COMP['Icon/' + k] = c;
  }
}
async function buildButton(body) {
  const sec = await section(body, 'Button', DESC_BUTTON);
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
    if (s === 'Focus') text = t === 'Primary' ? 'color/text/on-primary' : 'color/bg/primary';
    if (fill) c.fills = opacity != null ? [pv(fill, opacity)] : [pv(fill)];
    if (stroke) { c.strokes = [pv(stroke)]; c.strokeWeight = 1; c.strokeAlign = 'INSIDE'; }
    if (s === 'Focus') { c.strokes = [pv('color/border/focus')]; c.strokeWeight = 2; c.strokeAlign = 'OUTSIDE'; }
    const ic = icon('Arrow'); ic.name = 'Icon'; tint(ic, text); add(c, ic);
    add(c, await T('Button', 'Label/Medium', text, { name: 'Label' }));
    c.x = 24 + i * 220; c.y = 24 + j * 92; comps.push(c);
  }
  const set = figma.combineAsVariants(comps, sec);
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
  set.description = DESC_BUTTON;
  fitSet(set, 24); COMP.Button = set; return set;
}
async function buildInput(body) {
  const sec = await section(body, 'Input', DESC_INPUT);
  const states = ['Default', 'Focus', 'Filled', 'Error', 'Disabled'];
  const comps = [];
  for (let i = 0; i < states.length; i++) {
    const s = states[i];
    const c = frame('State=' + s, { dir: 'V', w: 320, gap: 4 }, 'component');
    c.minWidth = 200;
    const disabled = s === 'Disabled';
    add(c, await T('Label', 'Label/Medium', disabled ? 'color/text/muted' : 'color/text/default', { name: 'Label' }), 'FILL');
    // Alto 44 con padding vertical space/8: queda 28 px útiles para el texto de 24 px (con space/12 solo quedaban 20).
    const field = frame('Field', {
      dir: 'H', h: 44, pad: [8, 16], gap: 8, ca: 'CENTER', r: 'md',
      fill: 'color/bg/surface',
      stroke: s === 'Focus' ? 'color/border/focus' : s === 'Error' ? 'color/feedback/error' : 'color/border/default',
      sw: (s === 'Focus' || s === 'Error') ? 2 : 1
    });
    add(c, field, 'FILL', 'FIXED');
    const ic = icon('Calendar'); ic.name = 'Icon'; tint(ic, 'color/text/muted'); add(field, ic);
    add(field, await T('Placeholder', 'Body/Regular', disabled ? 'color/text/muted' : s === 'Filled' ? 'color/text/default' : 'color/text/muted', { name: 'Placeholder' }), 'FILL');
    const hr = frame('Helper', { dir: 'H', gap: 4, ca: 'CENTER' });
    add(c, hr, 'FILL');
    // El ícono de error conserva su tamaño nativo (20 px): al reducir una instancia sin constraints de escala el trazo se recorta.
    if (s === 'Error') { const ei = icon('Alert'); ei.name = 'Error icon'; tint(ei, 'color/feedback/error'); add(hr, ei); }
    add(hr, await T('Helper text', 'Caption', s === 'Error' ? 'color/feedback/error' : 'color/text/muted', { name: 'Helper text' }), 'FILL');
    c.x = 24 + (i % 3) * 368; c.y = 24 + Math.floor(i / 3) * 132; comps.push(c);
  }
  const set = figma.combineAsVariants(comps, sec); set.name = 'Input';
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
  set.description = DESC_INPUT;
  fitSet(set, 24); COMP.Input = set; return set;
}
async function buildCard(body) {
  const bP = COMP.Button && COMP.Button.findOne(n => n.name === 'Type=Primary, State=Default');
  const bG = COMP.Button && COMP.Button.findOne(n => n.name === 'Type=Ghost, State=Default');
  if (!bP || !bG) { warn('Card: no se encontraron las variantes de Button; se omite Card.'); return null; }
  const sec = await section(body, 'Card', DESC_CARD);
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
    // Acciones: si los dos botones no caben en una fila (card angosta) pasan a una segunda línea en vez de salirse de la card.
    const actions = frame('Actions', { dir: 'H', gap: 8, ca: 'CENTER', wrap: true });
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
  const set = figma.combineAsVariants([v, h], sec); set.name = 'Card';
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
  set.description = DESC_CARD;
  fitSet(set, 24); COMP.Card = set; return set;
}

// ------------------------- PANTALLA: RESERVAR CITA -------------------------
async function buildScreen(page) {
  await figma.setCurrentPageAsync(page);
  page.children.filter(c => c.name === 'Reservar cita').forEach(c => c.remove());
  const scr = frame('Reservar cita', { dir: 'V', w: SCREEN_W, h: SCREEN_H, pad: [24, 24], gap: 16, fill: 'color/bg/surface' });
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
  const fecha = { Label: 'Fecha', Placeholder: 'DD/MM/AAAA', 'Show icon': true, 'Show helper': false };
  if (COMP['Icon/Calendar']) fecha.Icon = COMP['Icon/Calendar'].id;
  await mkInput('Default', fecha);
  // Cards
  const cards = [];
  const mkCard = async (title, desc) => {
    const src = COMP.Card && COMP.Card.findOne(n => n.name === 'Layout=Horizontal');
    if (!src) { warn('Pantalla: falta la variante Card Layout=Horizontal'); return null; }
    const inst = src.createInstance();
    setP(inst, { Title: title, Description: desc, Caption: 'Especialidad', 'Show image': true, 'Show actions': true });
    add(scr, inst, 'FILL');
    cards.push(inst);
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

  // Verificación de distribución: el contenido (padding + gaps + alturas) debe caber en 844 px.
  const needed = () => {
    const vis = scr.children.filter(c => c.visible !== false);
    let h = scr.paddingTop + scr.paddingBottom + Math.max(0, vis.length - 1) * scr.itemSpacing;
    vis.forEach(c => { h += c.height; });
    return h;
  };
  let need = needed();
  if (need > SCREEN_H && cards.length) {
    // Con la imagen visible las cards de 342 px de ancho se hacen demasiado altas: se oculta la imagen (prop Show image = false).
    cards.forEach(c => setP(c, { 'Show image': false }));
    const after = needed();
    note('Pantalla: con las imágenes de las cards el contenido medía ' + Math.round(need) + ' px (> ' + SCREEN_H + '); se ocultaron las imágenes y ahora mide ' + Math.round(after) + ' px.');
    need = after;
  }
  if (need > SCREEN_H) {
    // Último ajuste: separación entre bloques de space/16 a space/12 (token del sistema).
    padSet(scr, 'itemSpacing', 12);
    const after = needed();
    note('Pantalla: se redujo la separación entre bloques a space/12; el contenido mide ' + Math.round(after) + ' px.');
    need = after;
  }
  if (need > SCREEN_H) warn('Pantalla: el contenido mide ' + Math.round(need) + ' px y excede los ' + SCREEN_H + ' px del frame.');
  return scr;
}

// ------------------------- FUNDAMENTOS (documentación) -------------------------
async function buildFundamentos(page) {
  await figma.setCurrentPageAsync(page);
  const root = await docRoot(page, 'Fundamentos', 1200);
  const title = await T('Fundamentos · DS-SaludTec', 'Heading/H1', 'color/text/default', { name: 'Title' });
  add(root, title, 'FILL');
  const sub = await T('Paleta de color: primitives y tokens semánticos (alias). Valores en hexadecimal de referencia.', 'Body/Regular', 'color/text/muted', { name: 'Subtitle' });
  add(root, sub, 'FILL');

  // ---- Colores: una fila por token con muestra, nombre, alias, hex y uso (columnas de ancho fijo, iguales en encabezado y filas)
  const colSec = await section(root, 'Colores');
  const grid = frame('Color tokens', { dir: 'V', gap: 8, fill: 'color/bg/surface' });
  add(colSec, grid, 'FILL');
  const COLS = [['Muestra', 64], ['Token', 260], ['Alias', 140], ['Hex', 100], ['Uso', 340]];
  const rowH = frame('Header', { dir: 'H', gap: 16, pad: [8, 8], ca: 'CENTER' });
  add(grid, rowH, 'FILL');
  for (const hd of COLS) await cell(rowH, hd[0], 'Label/Medium', 'color/text/muted', hd[1], 'Header/' + hd[0]);
  const all = [];
  Object.keys(PRIM).forEach(k => all.push([k, '—', PRIM[k], '—']));
  TOKENS.forEach(t => all.push([t[0], t[1], RES[t[1]], t[2]]));
  for (const [name, alias, hex, uso] of all) {
    const row = frame('Row/' + name, { dir: 'H', gap: 16, pad: [8, 8], ca: 'CENTER' });
    add(grid, row, 'FILL');
    const sw = figma.createRectangle(); sw.name = 'Swatch'; sw.resize(COLS[0][1], 32);
    sw.fills = [pv(name)];                         // primitive o token semántico (ambos son variables)
    sw.strokes = [pv('color/border/default')]; sw.strokeWeight = 1; sw.strokeAlign = 'INSIDE'; // borde: el blanco (gray/0) no se veía sobre fondo blanco
    radius(sw, 'sm');
    add(row, sw, 'FIXED', 'FIXED');
    await cell(row, name, 'Body/Small', 'color/text/default', COLS[1][1], 'Token');
    await cell(row, alias, 'Caption', 'color/text/muted', COLS[2][1], 'Alias');
    await cell(row, hex, 'Caption', 'color/text/muted', COLS[3][1], 'Hex');
    await cell(row, uso, 'Caption', 'color/text/muted', COLS[4][1], 'Uso');
  }

  // ---- Tipografía: cada text style con su especificación, texto de muestra y uso (datos de TSD)
  const tySec = await section(root, 'Tipografía');
  const tg = frame('Typography', { dir: 'V', gap: 8, fill: 'color/bg/surface' });
  add(tySec, tg, 'FILL');
  const th = frame('Header', { dir: 'H', gap: 16, pad: [8, 8], ca: 'CENTER' });
  add(tg, th, 'FILL');
  await cell(th, 'Estilo', 'Label/Medium', 'color/text/muted', 240, 'Header/Estilo');
  await cell(th, 'Especificación', 'Label/Medium', 'color/text/muted', 200, 'Header/Especificación');
  add(th, await T('Muestra', 'Label/Medium', 'color/text/muted', { name: 'Header/Muestra' }), 'FILL');
  await cell(th, 'Uso', 'Label/Medium', 'color/text/muted', 260, 'Header/Uso');
  for (const d of TSD) {
    const row = frame('Row/' + d[0], { dir: 'H', gap: 16, pad: [8, 8], ca: 'CENTER' });
    add(tg, row, 'FILL');
    await cell(row, d[0], 'Body/Small', 'color/text/default', 240, 'Style');
    await cell(row, 'Inter ' + d[3] + ' · ' + d[1] + '/' + d[2] + ' px', 'Caption', 'color/text/muted', 200, 'Spec');
    add(row, await T(d[4], d[0], 'color/text/default', { name: 'Sample' }), 'FILL');
    await cell(row, d[5], 'Caption', 'color/text/muted', 260, 'Uso');
  }
}

// ------------------------- COVER -------------------------
async function buildCover(page) {
  await figma.setCurrentPageAsync(page);
  page.children.filter(c => c.name === 'Cover').forEach(c => c.remove());
  const f = frame('Cover', { w: 1440, h: 900, fill: 'color/bg/primary', clip: true });
  page.appendChild(f);
  const c = frame('Cover/Content', { dir: 'V', w: 700, gap: 24 });
  f.appendChild(c); c.x = 96;
  add(c, await T('EVALUACIÓN 04 · DISEÑO DE INTERFACES DE PROGRAMACIÓN AVANZADO', 'Label/Medium', 'color/text/on-primary'), 'FILL');
  add(c, await T('SaludTec Design System', 'Heading/Display', 'color/text/on-primary'), 'FILL');
  add(c, await T('Sistema de diseño para la app de reserva de citas: tokens, componentes y pantalla de prueba', 'Heading/H3', 'color/text/on-primary'), 'FILL');
  add(c, await T('DS-SaludTec · tokens/tokens.json · repositorio evaluacion04-design-system', 'Body/Regular', 'color/text/on-primary'), 'FILL');
  c.y = Math.max(0, Math.round((f.height - c.height) / 2)); // centrado vertical según el alto real del contenido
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

  const msg = REPORT.warnings.length
    ? 'DS-SaludTec construido con ' + REPORT.warnings.length + ' aviso(s). Revisa la consola del plugin para verlos.'
    : 'DS-SaludTec construido sin avisos. Revisa las páginas Cover, Fundamentos, Componentes y Pantalla de prueba.';
  figma.closePlugin(msg + (REPORT.notes.length ? ' ' + REPORT.notes.join(' ') : ''));
}

(async () => {
  try {
    if (figma.command === 'build' || !figma.command) await build();
  } catch (e) {
    console.error(e);
    figma.closePlugin('Error: ' + (e && e.message ? e.message : String(e)));
  }
})();

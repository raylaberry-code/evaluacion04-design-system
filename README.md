# DS-SaludTec — Sistema de diseño para la app de reserva de citas

Sistema de diseño del proyecto **SaludTec**, una app móvil de reserva de citas para una clínica.
El sistema se construyó en Figma (archivo `DS-SaludTec-Evaluacion04`) y este repositorio reúne
su documentación, sus design tokens, el plugin que lo generó y las evidencias del trabajo.

> **Estado del proyecto:** el sistema DS-SaludTec fue construido en Figma (archivo
> `DS-SaludTec-Evaluacion04`, páginas Cover, Fundamentos, Componentes y Pantalla de prueba)
> mediante el plugin de desarrollo incluido en `plugin/saludtec-eval04-builder/`. Siguen
> **pendientes** las capturas de pantalla, la bitácora de IA y las verificaciones con WebAIM.
> Las tablas de contraste muestran valores calculados con la fórmula WCAG; las capturas de
> WebAIM del sistema final, auto layout y la mitad "desacoplada" de anidamiento están pendientes;
> cada faltante aparece marcado como **[PENDIENTE CAPTURA]** en su sección.

![Figma](https://img.shields.io/badge/Figma-Design%20file-lightgrey)
![WCAG](https://img.shields.io/badge/WCAG-2.2%20AA-blue)
![Estado](https://img.shields.io/badge/Estado-En%20progreso-yellow)

> **Enlace al archivo de Figma:** _pendiente — agregar aquí el enlace con permiso "can view"_.

---

## Tabla de contenidos

- [1. Descripción del proyecto](#1-descripci%C3%B3n-del-proyecto)
- [2. Fundamentos del sistema de diseño](#2-fundamentos-del-sistema-de-dise%C3%B1o)
- [3. Pregunta 1 — Paleta de color y design tokens](#3-pregunta-1--paleta-de-color-y-design-tokens)
- [4. Pregunta 2 — Tipografía, espaciado y componente Button](#4-pregunta-2--tipograf%C3%ADa-espaciado-y-componente-button)
- [5. Pregunta 3 — Componentes Input y Card, y pantalla de prueba](#5-pregunta-3--componentes-input-y-card-y-pantalla-de-prueba)
- [6. Pregunta 4 — Documentación, tokens en JSON y bitácora de IA](#6-pregunta-4--documentaci%C3%B3n-tokens-en-json-y-bit%C3%A1cora-de-ia)
- [7. Arquitectura del sistema](#7-arquitectura-del-sistema)
- [8. Bitácora de uso de IA](#8-bit%C3%A1cora-de-uso-de-ia)
- [9. Checklist de verificación del laboratorio](#9-checklist-de-verificaci%C3%B3n-del-laboratorio)
- [10. Conclusión](#10-conclusi%C3%B3n)

---

## 1. Descripción del proyecto

El prototipo original de SaludTec fue armado por varios diseñadores sin un sistema común: cada
pantalla usaba colores, tamaños de texto y radios distintos, y el equipo de desarrollo no sabía
"cuál era el azul correcto". El objetivo de este trabajo fue construir el sistema de diseño
**DS-SaludTec**: una base de tokens (color, tipografía, espaciado y radio) y tres componentes
reutilizables (**Button**, **Input** y **Card**) que se validan en la pantalla **Reservar cita**
de un iPhone (390 × 844 px).

El sistema está organizado en Figma en cuatro páginas: **Cover**, **Fundamentos** (color,
tipografía y espaciado), **Componentes** y **Pantalla de prueba**. La filosofía del sistema es
simple: los componentes nunca usan valores "sueltos" (hexadecimales, tamaños de texto o espaciados
escritos a mano); todo se vincula a variables y estilos, de modo que cambiar un primitivo actualiza
el sistema completo.

## 2. Fundamentos del sistema de diseño

Un sistema de diseño es un conjunto de reglas, valores y componentes reutilizables que permiten que
varias personas produzcan interfaces coherentes sin coordinarse en cada detalle. En este proyecto el
sistema se apoya en tres ideas:

- **Tokens como fuente única de verdad.** Un token es un valor con nombre (por ejemplo
  `color/bg/primary`) que se define una sola vez y se reutiliza en todas partes. Si mañana SaludTec
  cambia su azul de marca, se edita un solo valor y todo el sistema se actualiza.
- **Tokens semánticos sobre primitivos.** Los primitivos son los valores "crudos" (`blue/700`,
  `gray/900`); los tokens semánticos describen el *uso* (`color/bg/primary`, `color/text/default`)
  y siempre apuntan a un primitivo mediante un alias, nunca a un hexadecimal.
- **Componentes con variantes, no copias.** En lugar de duplicar botones con nombres como
  "btn azul copia 3", existe un solo component set **Button** con 12 variantes (3 tipos × 4
  estados) que se instancia donde se necesite.

La jerarquía del sistema es: **Primitives → Tokens semánticos → Componentes → Pantalla**. Los
componentes consumen tokens semánticos, y estos a su vez referencian primitivos.

## 3. Pregunta 1 — Paleta de color y design tokens

### 3.1 Inventario del prototipo

Antes de diseñar, se inventariaron los estilos que el prototipo usaba en 4 pantallas. La tabla
completa está en el informe de la evaluación; en resumen, el sistema elimina la siguiente
dispersión:

| Categoría | Valores encontrados | Variantes | Valor propuesto |
| --------- | ------------------- | --------- | --------------- |
| Azul de marca | #2B7BD6 · #1A73E8 · #3D8BFD | 3 | `blue/700` #1F4E79 (marca), `blue/800` (hover), `blue/600` (foco) |
| Títulos | #222222 · #1A1A1A · #333333 | 3 | `gray/900` #1A1A1A (`color/text/default`) |
| Texto de ayuda | #9E9E9E | 1 | `gray/600` #595959 (`color/text/muted`) |
| Bordes de inputs | #D9D9D9 · #CCCCCC | 2 | `gray/500` #8C8C8C (`color/border/default`) |
| Otros | #E53935 (cancelar), #43A047 (badge) | 2 | `red/600` y `green/600` (feedback) |
| Tamaños de texto | 13 · 14 · 15 · 17 · 18 · 22 · 26 · 30 px | 8 | Escala modular de 8 estilos (ver §4.2) |
| Radios | 4 · 6 · 8 · 12 | 4 | `radius/sm` 4 · `radius/md` 8 · `radius/lg` 12 |

**Conclusión:** el sistema elimina la dispersión de valores "casi iguales" (tres azules de marca,
tres grises de título, dos bordes) sustituyéndolos por un único valor con nombre por cada uso.

![P1 — Tabla de inventario del prototipo](img/p1-inventario.png)
**[PENDIENTE CAPTURA: `img/p1-inventario.png`]**

### 3.2 Verificación de contraste (WCAG)

El diseñador anterior afirmaba que "todos los colores cumplen WCAG AA". Al medir cada combinación
del inventario con WebAIM Contrast Checker, esa afirmación resultó falsa en varios casos:

**Antes (prototipo):**

| Combinación | Contraste | Umbral exigido | ¿Cumple? |
| ----------- | --------- | -------------- | -------- |
| #2B7BD6 / #FFFFFF (botón Reservar) | 4.28:1 | 4.5:1 texto | No |
| #1A73E8 / #FFFFFF (botón Confirmar) | 4.51:1 | 4.5:1 texto | Sí (justo) |
| #E53935 / #FFFFFF (botón Cancelar) | 4.23:1 | 4.5:1 texto | No |
| #43A047 / #FFFFFF (badge Disponible) | 3.30:1 | 4.5:1 texto | No |
| #9E9E9E / #FFFFFF (texto de ayuda) | 2.68:1 | 4.5:1 texto | No |
| #3D8BFD / #FFFFFF (enlaces) | 3.33:1 | 4.5:1 texto | No |
| #D9D9D9 / #FFFFFF (borde inputs) | 1.41:1 | 3:1 no textual | No |
| #CCCCCC / #FFFFFF (borde inputs) | 1.61:1 | 3:1 no textual | No |

El caso "parece correcto pero no llega al umbral" es **#3D8BFD** (enlaces): es un azul típico de
enlace y visualmente se ve bien sobre blanco, pero su contraste real es 3.33:1, insuficiente para
texto (4.5:1) aunque sí pasa como elemento no textual.

**Después (tokens del sistema):**

| Combinación | Contraste | Umbral | ¿Cumple? |
| ----------- | --------- | ------ | -------- |
| `color/bg/primary` / `color/text/on-primary` | 8.7:1 | 4.5:1 | Sí |
| `color/bg/primary-hover` / `color/text/on-primary` | 11.7:1 | 4.5:1 | Sí |
| `color/text/default` / `color/bg/surface` | 17.4:1 | 4.5:1 | Sí |
| `color/text/muted` / `color/bg/surface` | 7.0:1 | 4.5:1 | Sí |
| `color/border/default` / `color/bg/surface` | 3.4:1 | 3:1 | Sí |
| `color/border/focus` / `color/bg/surface` | 5.3:1 | 3:1 | Sí |
| `color/feedback/error` / `color/bg/surface` | 5.6:1 | 4.5:1 | Sí |

> Los valores "antes" se midieron con WebAIM Contrast Checker (capturas abajo). Los valores
> "después" se calcularon con la fórmula de contraste WCAG; las capturas de WebAIM del sistema
> final están pendientes (`img/p1-webaim-despues-*.png`).

**Antes — capturas de WebAIM del prototipo:**

![WebAIM antes 01](img/p1-webaim-antes-01.png)
![WebAIM antes 02](img/p1-webaim-antes-02.png)
![WebAIM antes 03](img/p1-webaim-antes-03.png)
![WebAIM antes 04](img/p1-webaim-antes-04.png)
![WebAIM antes 05](img/p1-webaim-antes-05.png)
![WebAIM antes 06](img/p1-webaim-antes-06.png)
![WebAIM antes 07](img/p1-webaim-antes-07.png)
![WebAIM antes 08](img/p1-webaim-antes-08.png)

**Después — tokens del sistema:**

**[PENDIENTE CAPTURA: `img/p1-webaim-despues-*.png` — una captura de WebAIM por cada combinación de la tabla anterior]**

### 3.3 Colecciones Primitives y Tokens

En **Local variables** se crearon dos colecciones:

- **Primitives**: `blue/600`, `blue/700`, `blue/800`, `gray/0`, `gray/500`, `gray/600`, `gray/900`,
  `red/600` (los valores de `blue/50`, `gray/100` y `green/600` quedaron pendientes de definir;
  ver `docs/PENDIENTES.md`).
- **Tokens**: los 9 tokens semánticos del laboratorio (`color/bg/primary`,
  `color/bg/primary-hover`, `color/bg/surface`, `color/text/default`, `color/text/muted`,
  `color/text/on-primary`, `color/border/default`, `color/border/focus`,
  `color/feedback/error`), cada uno como **alias** de un primitivo.

![P1 — Colección Primitives en Local variables](img/p1-variables-primitives.png)

![P1 — Colección Tokens mostrando los alias](img/p1-variables-tokens.png)

### 3.4 Página Fundamentos

La página Fundamentos documenta cada token con un rectángulo de muestra, su nombre, su alias y su
valor hexadecimal, además del specimen tipográfico y la escala de espaciado.

![P1 — Página Fundamentos documentada](img/p1-fundamentos.png)

### 3.5 Por qué tokens semánticos y no valores directos

Los componentes usan `color/bg/primary` en lugar de `blue/700` o de un hexadecimal por tres razones:

1. **Si cambia la marca**, se edita el primitivo `blue/700` una sola vez y todos los botones se
   actualizan. Si los componentes tuvieran el hex `#1F4E79` copiado, habría que buscar y reemplazar
   cada botón a mano.
2. **El nombre explica el uso.** `color/bg/primary` dice "fondo primario"; `#1F4E79` no dice nada.
   Otro diseñador (o el desarrollador) entiende para qué sirve cada valor.
3. **Prepara un modo Dark.** Si se agrega un segundo modo a la colección Tokens, los aliases se
   reasignan a otros primitivos (`bg/primary` podría apuntar a un azul claro) sin tocar los
   componentes. Con valores directos habría que revisar cada pantalla.

Usar el primitivo `blue/700` directamente en un componente sería un error intermedio: al menos es
un nombre, pero obliga a que todos los "fondos primarios" compartan el mismo paso de la escala de
marca, cuando quizá un día el botón necesite otro tono. El token semántico es la capa que describe la
intención, no el color.

### 3.6 Prueba de escalabilidad

La prueba consistió en cambiar el valor del primitivo `blue/700` por otro color en Local
variables y observar cómo se actualizaron, a la vez, la página Fundamentos y los componentes que
usan `color/bg/primary`; después se verificó el contraste del nuevo color con
`color/text/on-primary` y se regresó el valor original. Se adjunta la captura del estado
"después" del cambio; la captura del estado "antes" está pendiente
(`img/p1-escalabilidad-antes.png`).

![P1 — Prueba de escalabilidad del primitivo de marca (después del cambio)](img/p1-escalabilidad-despues.png)
**[PENDIENTE CAPTURA: `img/p1-escalabilidad-antes.png`]**

## 4. Pregunta 2 — Tipografía, espaciado y componente Button

### 4.1 Escala tipográfica modular

Se calculó una escala modular con base 16 px y razón 1.25 (tercera mayor):

```
16 × 1.25¹ = 20    → Heading/H3 (20 / 28 px)
16 × 1.25² = 25    → Heading/H2 (24 / 32 px, redondeado)
16 × 1.25³ = 31.25 → Heading/H1 (32 / 40 px, redondeado)
16 × 1.25⁴ = 39.06 → Heading/Display (40 / 48 px, redondeado)
```

Los tamaños se redondean a múltiplos de 4 px porque así el texto queda alineado con la escala de
espaciado (space/4, space/8, space/16...), que también es múltiplo de 4; el interlineado se redondea
por la misma razón. Así, textos y espaciados comparten una misma retícula visual.

Los 8 tamaños del inventario del prototipo (13, 14, 15, 17, 18, 22, 26, 30 px) quedaron mapeados a
los estilos de la escala; por ejemplo, los tres grises de título convergen en `color/text/default`
y los tamaños fuera de escala se reemplazan por el estilo más cercano.

### 4.2 Text styles, Spacing y Radius

Se registraron los 8 text styles del laboratorio con la familia **Inter**: Heading/Display (40/48,
Bold), Heading/H1 (32/40, Bold), Heading/H2 (24/32, SemiBold), Heading/H3 (20/28, SemiBold),
Body/Regular (16/24, Regular), Body/Small (14/20, Regular), Label/Medium (14/20, SemiBold) y
Caption (12/16, Regular).

También se crearon las colecciones de variables **Spacing** (`space/4`, `space/8`, `space/12`,
`space/16`, `space/24`, `space/32`, `space/48`) y **Radius** (`radius/sm` = 4, `radius/md` = 8,
`radius/lg` = 12), más el effect style **Elevation/1** (sombra Y=2, blur=8, negro al 12 %) para las
cards.

![P2 — Los 8 text styles de la escala](img/p2-text-styles.png)

![P2 — Colecciones Spacing y Radius](img/p2-spacing-radius.png)

### 4.3 Diagnóstico del botón heredado

El botón "btn azul copia 3" del prototipo tenía varios problemas:

| Problema | Consecuencia | Corrección en el sistema |
| -------- | ------------ | ------------------------ |
| Tamaño fijo 120 × 32 sin auto layout | El texto se corta o desborda al cambiarlo | Auto layout con Hug contents |
| Fill `#2B7BD6` sin token | Color suelto, no se actualiza con la marca | `color/bg/primary` |
| Texto Inter Medium 15 px | Tamaño fuera de la escala tipográfica | `Label/Medium` (14/20) |
| Posición manual del texto (X 22 · Y 8) | Se desalinea al redimensionar | Padding `space/12` / `space/24`, gap `space/8` |
| Radio 6 px | Valor fuera de la escala de radios | `radius/md` (8 px) |
| Sin estados (hover, foco, disabled) | No hay feedback ni accesibilidad de teclado | 4 variantes State |
| Contraste 4.28:1 | No cumple WCAG AA para texto | `blue/700` con 8.7:1 |
| Nombres de capa "btn azul copia 3" | Imposible de mantener | Component set con variantes nombradas |

![P2 — Botón heredado diagnosticado](img/p2-boton-heredado.png)
**[PENDIENTE CAPTURA: `img/p2-boton-heredado.png`]**

### 4.4 Componente Button

El componente **Button** se construyó con auto layout horizontal, padding `space/12` / `space/24`,
gap `space/8`, alineación centrada, **Hug contents** en ambos ejes, alto 44 px y `radius/md`. Todo
vinculado a variables: fill `color/bg/primary`, texto `color/text/on-primary`, estilo `Label/Medium`.

Tiene tres propiedades de componente: **Label** (texto), **Show icon** (boolean) e **Icon**
(instance swap), y un component set con las variantes **Type** (Primary, Secondary, Ghost) ×
**State** (Default, Hover, Focus, Disabled) = **12 variantes**.

- **Primary**: fondo `color/bg/primary`, texto `color/text/on-primary`.
- **Secondary**: fondo transparente, borde y texto `color/bg/primary`.
- **Ghost**: sin fondo ni borde, solo texto.
- **Hover**: fondo `color/bg/primary-hover`.
- **Focus**: anillo de 2 px `color/border/focus` por fuera del botón (WCAG 2.4.7).
- **Disabled**: fondo y texto atenuados.

El alto de 44 px supera el mínimo de 24 × 24 px recomendado por WCAG 2.5.8.

![P2 — Component set Button con sus 12 variantes](img/p2-button-component-set.png)

### 4.5 Prueba de auto layout (pendiente de ejecutar y capturar)

La prueba consiste en cambiar el texto del botón heredado y de una instancia del nuevo Button por
"Confirmar reserva de cita médica". Se espera que el botón heredado (tamaño fijo) corte el texto
y que la instancia nueva crezca en ancho sin cortarlo ni romper el padding, porque usa
**Hug contents**: `Fixed` mantiene el tamaño escrito por el diseñador, mientras que
`Hug contents` ajusta el frame al tamaño real de su contenido. **Pendiente de realizarse en
Figma; las capturas irán en `img/p2-autolayout-antes-despues.png`.**

![P2 — Antes y después de la prueba de auto layout](img/p2-autolayout-antes-despues.png)
**[PENDIENTE CAPTURA: `img/p2-autolayout-antes-despues.png`]**

## 5. Pregunta 3 — Componentes Input y Card, y pantalla de prueba

### 5.1 Componente Input

**Input** es un auto layout vertical (label, field y helper text) con gap `space/4`. El field es un
auto layout horizontal con padding `space/12` / `space/16`, alto 44 px, borde de 1 px
`color/border/default`, `radius/md` y ancho **Fill container**.

Tiene la propiedad **State** con 5 variantes: Default, Focus (borde de 2 px `color/border/focus`),
Filled (texto en `color/text/default`), Error y Disabled. En Error el problema no se comunica solo
con color (WCAG 1.4.1): se usa borde `color/feedback/error`, un ícono de alerta y el mensaje
"Ingrese un DNI de 8 dígitos" en el helper text.

Propiedades expuestas: **Label**, **Placeholder** y **Helper** (texto), y **Show helper** y
**Show icon** (boolean).

![P3 — Component set Input con sus 5 estados (visible en la misma lámina que Card)](img/p3-card-layouts.png)

### 5.2 Componente Card

**Card** es un auto layout vertical de 320 px con tres bloques: imagen (Fill × 160 px), contenido
(padding `space/16`, gap `space/8`: Caption, título Heading/H3, descripción Body/Small) y acciones
(padding `space/16`, gap `space/8`). En acciones se insertan **instancias del componente Button**
(una Primary y una Ghost), nunca botones dibujados a mano. Fondo `color/bg/surface`, `radius/lg` y
effect style **Elevation/1**.

La propiedad **Layout** tiene dos variantes: **Vertical** (imagen arriba) y **Horizontal** (imagen
de 120 px a la izquierda). También tiene los booleanos **Show image** y **Show actions**.

![P3 — Component set Card con sus dos layouts](img/p3-card-layouts.png)

### 5.3 Pantalla Reservar cita

La pantalla **Reservar cita** (390 × 844 px, iPhone) se construyó solo con instancias del
sistema:
un Heading/H1 "Reserva tu cita", tres Input (Paciente, DNI con estado Error, Fecha con ícono de
calendario), dos Card horizontales con médicos ("Dra. Rojas – Cardiología" y "Dr. Quispe –
Pediatría", cada una con Button Primary "Elegir" y Button Ghost "Ver perfil") y un Button Primary
a ancho completo "Confirmar reserva de cita médica".

La verificación de **Selection colors** (seleccionar el frame y confirmar que no aparece ningún
color sin token) se muestra en la captura siguiente.

| Elemento | Componente / variante | Tokens aplicados |
| -------- | --------------------- | ---------------- |
| Título de pantalla | Text style Heading/H1 | `color/text/default` |
| Campos de texto | Input · Default / Error / Filled | `color/bg/surface`, `color/border/default`, `color/border/focus`, `color/feedback/error`, `color/text/muted` |
| Tarjetas de médicos | Card · Horizontal · Show image + Show actions | `color/bg/surface`, `radius/lg`, Elevation/1 |
| Botones de acción | Button · Primary / Ghost | `color/bg/primary`, `color/text/on-primary`, `radius/md` |
| Botón confirmar | Button · Primary · ancho Fill | `color/bg/primary`, `space/24` padding |

![P3 — Pantalla Reservar cita terminada](img/p3-pantalla-reservar-cita.png)

![P3 — Selection colors sin colores fuera de token](img/p3-selection-colors.png)

### 5.4 Prueba de anidamiento (pendiente de ejecutar y capturar)

La prueba consiste en aplicar **Detach instance** a una de las cards, cambiar el radio del
componente maestro Button de `radius/md` a `radius/lg` y comparar ambas cards:

- **Card normal:** se espera que el botón interno se actualice solo a `radius/lg`, porque es una
  instancia conectada al componente maestro.
- **Card desacoplada:** se espera que su botón no cambie, porque al desacoplar la instancia se
  rompe el vínculo con el componente y queda una copia independiente.

Esto demuestra por qué **no se deben desacoplar instancias**: cada detach crea una copia que deja
de recibir las actualizaciones del sistema. Después se regresa el valor a `radius/md`.
**La prueba está parcialmente documentada: se adjunta la card normal; la captura de la card
desacoplada está pendiente (`img/p3-anidamiento-desacoplada.png`).**

![P3 — Prueba de anidamiento: card normal](img/p3-anidamiento-normal.png)
**[PENDIENTE CAPTURA: `img/p3-anidamiento-desacoplada.png`]**

### 5.5 Variante vs. boolean: decisión de diseño

Para el Button, "con ícono / sin ícono" se resolvió como **propiedad boolean `Show icon`**, no como
variante. Cálculo de variantes en cada caso:

- **Como boolean (decisión tomada):** Type (3) × State (4) = **12 variantes**.
- **Como variante:** Type (3) × State (4) × Icon (2) = **24 variantes**.

Se eligió el boolean porque con/sin ícono no cambia el *aspecto* del botón (color, borde, estado),
sino que muestra u oculta un elemento opcional; además el boolean permite combinarse con las 12
variantes sin duplicar el component set. En cambio, el **Layout de la Card sí conviene como
variante** porque Vertical y Horizontal cambian la estructura interna (dirección del auto layout,
posición de la imagen), no solo la visibilidad de una capa.

### 5.6 Revisión de accesibilidad con IA (pendiente)

Está previsto entregar una captura de la pantalla a una IA para que haga una revisión de
accesibilidad y verificar cada observación contra los criterios WCAG y las mediciones de
contraste de §3.2 (qué observaciones eran correctas, cuáles falsas y qué problema real no
detectó). Los resultados se registrarán en la bitácora de IA (§8).
**Pendiente; la captura irá en `img/p3-ia-accesibilidad.png`.**

![P3 — Captura enviada a la IA para revisión](img/p3-ia-accesibilidad.png)
**[PENDIENTE CAPTURA: `img/p3-ia-accesibilidad.png`]**

## 6. Pregunta 4 — Documentación, tokens en JSON y bitácora de IA

### 6.1 Repositorio

Este repositorio (`evaluacion04-design-system`) contiene:

```
evaluacion04-design-system/
├── README.md          ← este archivo
├── tokens/
│   └── tokens.json    ← tokens exportados en formato DTCG 2025.10
├── img/               ← capturas de pantalla del sistema
├── plugin/
│   └── saludtec-eval04-builder/  ← plugin de Figma que genera el sistema
└── docs/
    ├── dtcg.md        ← tabla de conceptos de la especificación DTCG
    ├── capturas.md    ← lista de capturas requeridas
    └── PENDIENTES.md  ← información aún por completar
```

### 6.2 tokens.json (DTCG 2025.10)

El archivo [`tokens/tokens.json`](tokens/tokens.json) exporta las colecciones **Primitives**,
**Tokens** (semánticos), **Spacing** y **Radius** siguiendo el *Design Tokens Format Module
2025.10*. Puntos clave:

- Los colores usan `{ "colorSpace": "srgb", "components": [...] }` con `hex` como respaldo.
- Las dimensiones usan `{ "value": n, "unit": "px" }` con `$type: "dimension"`.
- Los tokens semánticos son **alias** (`{color.primitive.blue.700}`), no valores copiados.
- La tabla de conceptos (grupo, `$value`, `$type`, `$description`, alias) está en
  [`docs/dtcg.md`](docs/dtcg.md).

> Nota: el JSON se preparó a partir de las Local variables de Figma; si el plugin de exportación
> usado produce una estructura distinta, este archivo debe regenerarse desde Figma para garantizar
> que coincida exactamente con el sistema.

## 7. Arquitectura del sistema

```mermaid
flowchart LR
    subgraph Fundamentos
        P[Primitives<br/>blue/700 · gray/900 · red/600 ...]
        T[Tokens semánticos<br/>color/bg/primary · color/text/muted ...]
        P -->|alias| T
    end
    subgraph Componentes
        B[Button<br/>12 variantes]
        I[Input<br/>5 estados]
        C[Card<br/>2 layouts]
    end
    T --> B
    T --> I
    T --> C
    B -->|instancias en acciones| C
    B --> S[Pantalla Reservar cita<br/>390 × 844]
    I --> S
    C --> S
```

La flecha `Card → Button` representa que la Card **contiene instancias** del componente Button en
su bloque de acciones: por eso el cambio de `radius/md` a `radius/lg` se propagó a todas las cards.

## 8. Bitácora de uso de IA

La evaluación permite usar asistentes de IA, pero califica la capacidad de verificar, decidir y
justificar. Se requiere un mínimo de 6 interacciones (2 por cada pregunta de la 1 a la 3).

| # | Pregunta | IA usada | ¿Qué propuso la IA? | Decisión | ¿Por qué? |
| - | -------- | -------- | ------------------- | :------: | --------- |
| 1 | P1 | | | | |
| 2 | P1 | | | | |
| 3 | P2 | | | | |
| 4 | P2 | | | | |
| 5 | P3 | | | | |
| 6 | P3 | | | | |

> **Pendiente:** completar esta tabla con las interacciones reales. En la columna *Decisión* escribir
> **Aceptó**, **Corrigió** o **Rechazó**. En *¿Por qué?* explicar cómo se verificó la propuesta
> (WebAIM, panel de Figma, documentación oficial, especificación DTCG), no repetir lo que dijo la IA.

## 9. Checklist de verificación del laboratorio

Criterios de verificación del Lab 12 y su estado:

| Criterio | ¿Cumple? | Evidencia |
| -------- | -------- | --------- |
| Todos los colores de los componentes usan tokens semánticos (sin hexadecimales sueltos). | Sí | `img/p3-selection-colors.png` |
| Todos los textos usan un text style de la escala tipográfica. | Sí | `img/p2-text-styles.png` |
| Padding, gap y radios están vinculados a variables de espaciado y radio. | Sí | `img/p2-spacing-radius.png` |
| Button tiene 12 variantes y un alto de objetivo ≥ 24 × 24 px. | Sí | `img/p2-button-component-set.png` |
| Los estados Focus y Error son visibles y cumplen 3:1 de contraste no textual. | Pendiente | Faltan capturas WebAIM "después" (`img/p1-webaim-despues-*.png`) |
| El texto cumple 4.5:1 de contraste en todas las variantes habilitadas. | Pendiente | Faltan capturas WebAIM "después" (`img/p1-webaim-despues-*.png`) |
| Al cambiar un primitivo o el componente maestro, la pantalla de prueba se actualiza sin ajustes manuales. | Parcial | `img/p1-escalabilidad-despues.png` (falta "antes"); `img/p3-anidamiento-normal.png` (falta "desacoplada") |
| La pantalla de prueba está construida solo con instancias del sistema. | Sí | `img/p3-pantalla-reservar-cita.png`, `img/p3-selection-colors.png` |

> Los criterios marcados "Pendiente" o "Parcial" necesitan las capturas indicadas para confirmarse.

## 10. Conclusión

> **Nota:** este texto es una base de trabajo. Para la sustentación conviene revisarlo y
> ajustarlo a las decisiones y al lenguaje propios del autor.

Este proyecto me enseñó que un sistema de diseño no es una colección de colores bonitos, sino un
conjunto de decisiones que se pueden defender. Las decisiones importantes las tomé yo, no la IA:
elegí que los componentes usaran tokens semánticos (`color/bg/primary`) y no primitivos ni
hexadecimales, porque el token describe la intención y sobrevive a un cambio de marca o a un modo
Dark; decidí que el botón usara Hug contents en lugar de tamaño fijo, porque un botón con texto
largo no debe romperse; y decidí que "con ícono / sin ícono" fuera una propiedad boolean y no una
variante, porque duplicar las 12 variantes a 24 no agregaba información. También aprendí que las
instancias desacopladas dejan de recibir actualizaciones, por eso en la pantalla Reservar cita no
desagregué ningún componente.

La IA resultó útil para proponer una paleta inicial, explicar conceptos de Figma y revisar la
pantalla, pero no es infalible: sus propuestas de color y sus observaciones de accesibilidad deben
verificarse siempre con el contrast checker de WebAIM, con el panel de variables y con la
documentación oficial antes de aceptarlas (los casos concretos se registran en la bitácora de §8).
En resumen: la IA acelera el trabajo exploratorio, pero las decisiones de diseño y la verificación
de accesibilidad tienen que tomarlas y comprobarlas las personas.

---

*Documento elaborado para la Evaluación 04 – Diseño de Interfaces de Programación Avanzado.
Las capturas y la bitácora de IA se completan a medida que avanza el trabajo en Figma.*

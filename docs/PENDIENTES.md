# Información pendiente de completar

Este archivo reúne lo que falta para la entrega final. **No presentar como evidencia hasta
completarlo.**

## Estado actual

- [x] Plugin de Figma `SaludTec-Eval04-Builder` integrado y ejecutado: genera en el archivo
      `DS-SaludTec-Evaluacion04` las 4 páginas, colecciones de variables, 8 text styles,
      Elevation/1, Button (12 variantes), Input (5 estados), Card (2 layouts), pantalla
      Reservar cita (390×844) y documentación de paleta/tipografía en Fundamentos.
- [x] `tokens/tokens.json` en formato DTCG 2025.10.
- [x] README con badges, índice, secciones por pregunta, diagrama Mermaid, bitácora vacía,
      checklist y conclusión.
- [x] 19 capturas reales integradas en `img/` (ver `docs/capturas.md`).

## Datos pendientes

- [ ] Enlace al archivo de Figma `DS-SaludTec-Evaluacion04` (permiso "can view") → agregar en README.
- [ ] Valores hexadecimales de los primitivos `blue/50`, `gray/100` y `green/600`
      (la guía del Lab 12 los nombra sin valor; no se inventaron).
- [ ] Token semántico `color/feedback/success` (badge "Disponible"): decidir alias a `green/600`
      cuando exista su valor y verificar contraste 4.5:1 con texto blanco.
- [ ] Bitácora de IA: completar las 6 filas con interacciones reales.
- [ ] Conclusión del README: revisar el texto y ajustarlo a las decisiones propias.

## Capturas pendientes (faltan en `img/`)

- [ ] `p1-inventario.png` — tabla de inventario del prototipo (complementaria; la tabla ya está
      escrita en §3.1).
- [ ] `p1-webaim-despues-*.png` — WebAIM de las 7 combinaciones de tokens (obligatoria para
      respaldar la tabla "después" de §3.2 y los criterios 5–6 del checklist).
- [ ] `p1-escalabilidad-antes.png` — estado previo al cambio de `blue/700` (ya existe la
      captura "después").
- [ ] `p2-boton-heredado.png` — botón heredado diagnosticado (complementaria; el diagnóstico
      está en tabla §4.3).
- [ ] `p2-autolayout-antes-despues.png` — prueba de auto layout con texto largo (obligatoria).
- [ ] `p3-anidamiento-desacoplada.png` — card desacoplada (ya existe la normal).
- [ ] `p3-ia-accesibilidad.png` — opcional; puede reutilizarse `p3-pantalla-reservar-cita.png`.

## Pruebas de Figma pendientes de ejecutar y capturar

- [ ] WebAIM Contrast Checker "después" (tokens del sistema) con capturas.
- [ ] Prueba de auto layout del Button con texto largo (antes/después).
- [ ] Prueba de anidamiento: falta la mitad "desacoplada" (cambio de radius ya documentado).
- [ ] Revisión de accesibilidad con IA sobre captura de la pantalla + verificación WCAG.

## Verificaciones que faltan (no dar por hechas)

- [ ] Confirmar en Figma que las colecciones del plugin coinciden con `tokens/tokens.json`
      (idealmente exportar variables con un plugin para regenerar el JSON).
- [ ] Confirmar que el README se renderiza en GitHub (badges, Mermaid, tablas).
- [ ] Mínimo 6 commits progresivos con mensajes descriptivos (la evaluación lo exige).

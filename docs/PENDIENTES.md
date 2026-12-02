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

## Datos pendientes

- [ ] Enlace al archivo de Figma `DS-SaludTec-Evaluacion04` (permiso "can view") → agregar en README.
- [ ] Valores hexadecimales de los primitivos `blue/50`, `gray/100` y `green/600`
      (la guía del Lab 12 los nombra sin valor; no se inventaron).
- [ ] Token semántico `color/feedback/success` (badge "Disponible"): decidir alias a `green/600`
      cuando exista su valor y verificar contraste 4.5:1 con texto blanco.
- [ ] Bitácora de IA: completar las 6 filas con interacciones reales.
- [ ] Conclusión del README: revisar el texto y ajustarlo a las decisiones propias.
- [ ] Capturas de pantalla: ver `docs/capturas.md`.

## Pruebas de Figma pendientes de ejecutar y capturar

- [ ] WebAIM Contrast Checker: tabla "antes" (prototipo) y "después" (tokens), con capturas.
- [ ] Prueba de escalabilidad: cambiar `blue/700` y documentar propagación + contraste.
- [ ] Prueba de auto layout del Button con texto largo (antes/después).
- [ ] Prueba de anidamiento: Detach instance en una Card + cambio radius/md → radius/lg.
- [ ] Selection colors de la pantalla Reservar cita (sin colores fuera de token).
- [ ] Revisión de accesibilidad con IA sobre captura de la pantalla + verificación WCAG.

## Verificaciones que faltan (no dar por hechas)

- [ ] Confirmar en Figma que las colecciones del plugin coinciden con `tokens/tokens.json`
      (idealmente exportar variables con un plugin para regenerar el JSON).
- [ ] Confirmar que el README se renderiza en GitHub (badges, Mermaid, tablas).
- [ ] Mínimo 6 commits progresivos con mensajes descriptivos (la evaluación lo exige).

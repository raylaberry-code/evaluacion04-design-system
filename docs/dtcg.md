# Design Tokens Format Module 2025.10 (DTCG)

Tabla de conceptos según la especificación oficial disponible en
<https://www.designtokens.org/TR/2025.10/format/> (leída directamente, no a través de una IA).

| Concepto | Cómo lo define la especificación | Ejemplo de este archivo |
| -------- | ------------------------------- | ----------------------- |
| Grupo | Objeto JSON que **no** contiene `$value`. Agrupa tokens y otros grupos; puede tener propiedades propias como `$type`, `$description`, `$deprecated` y `$extensions`. | `"color"`, `"primitive"`, `"bg"`, `"spacing"` |
| `$value` | Propiedad **obligatoria** que identifica a un objeto como token y define su valor. | `"$value": { "colorSpace": "srgb", "components": [0.1216, 0.3059, 0.4745], "hex": "#1F4E79" }` |
| `$type` | Propiedad **opcional** que indica el tipo del token (`color`, `dimension`, `number`, etc.). Si no se define en el token, se hereda del grupo padre más cercano que sí lo tenga. | `"$type": "color"` a nivel de grupo `color`; `"$type": "dimension"` en `spacing` y `radius` |
| `$description` | Metadato opcional de texto libre que documenta el propósito del token o del grupo. | `"$description": "Fondo del botón primario. Alias de blue/700 (#1F4E79)."` |
| Alias (referencia) | Un token puede referenciar a otro token en lugar de repetir el valor: `$value` admite la sintaxis `{ruta.al.token}` (llaves) o `$ref` con JSON Pointer. Los alias conservan la relación y se resuelven en cadena. | `"$value": "{color.primitive.blue.700}"` en `color.semantic.bg.primary` |

## Notas aplicadas a `tokens/tokens.json`

- Los colores se expresan como objetos `{ "colorSpace": "srgb", "components": [...] }` con `hex` como valor de respaldo legible.
- Las dimensiones (`spacing`, `radius`) usan `{ "value": <número>, "unit": "px" }` con `$type: "dimension"`.
- Los tokens semánticos de color **no repiten el hexadecimal**: todos son alias de `color.primitive.*`, tal como en las Local variables de Figma.

# Guía de Estilo Visual y Respaldo de Fondos IA (`svg-story-director`)

## 1. Identidad Visual Base
- **Personajes:**
  - Cabeza circular/ovalada blanca rellena (`#FFFFFF`) con contorno negro limpio y constante (`#141414`, `strokeWidth: 6–7px`).
  - Cabello estilizado vectorial con **sombreado cel-shading en 2 tonos** (color base + sombra más oscura al 25%).
  - Ojos ovalados negros grandes con cejas expresivas gruesas; bocas vectoriales claras y legibles en pantalla de celular.
  - Torso geométrico vestido (polígonos limpios con pliegues/costuras sutiles), brazos y piernas de trazo negro constante (`strokeWidth: 7–8px`) con zapatos ovalados negros.
- **Fondos (`flat-vector`):**
  - Contornos finos gris-carbón (`#3A3F47` o `#4A433D`, `strokeWidth: 2–3px`) para que los personajes en primer plano (trazo `#141414`, `6–7px`) resalten al instante.
  - Paleta pastel desaturada fría o cálida según escena (oficina: gris-azulado `#D7E0E4`, beige madera `#DFC9A6`, verde salvia `#9DB59B`).
- **Zonas seguras `9:16` (`1080x1920`):**
  - Cabezal `POV:` superior: `top: 170px` (evita la barra superior de TikTok/Shorts/Reels).
  - Personajes apoyados en piso: pies cerca de `y = 1520–1600px`.
  - Subtítulos inferiores: `bottom: 340–420px` (libres de la descripción y botones laterales).

## 2. Prompt Principal de Fondos con Nano Banana (por defecto)
Por defecto, genera cada fondo de escena con **Nano Banana (`image-generator`)** usando este prompt exacto para mantener 100% de coherencia visual con los personajes SVG en primer plano (si Nano Banana no está disponible o falla, usa automáticamente los fondos de respaldo en `Backgrounds.tsx`):

```text
Clean 2D flat-vector cartoon background illustration of [INSERT LOCATION HERE], in the exact style of modern viral 2D office storytelling animations. Crisp thin charcoal-gray ink outlines, flat cel-shaded desaturated pastel color palette (soft blue-gray, muted beige wood, gentle sage green accents), clean architectural perspective, uncluttered floor space in the lower third so 2D cartoon characters can stand in the foreground. Vertical 9:16 portrait composition. NO people, NO characters, NO text, NO letters, NO UI elements, NO photorealism.
```

Guarda la imagen en `remotion/public/backgrounds/<nombre>.jpg` y úsala en tu escena con `bg: "custom"` y `customBgSrc: "backgrounds/<nombre>.jpg"`.

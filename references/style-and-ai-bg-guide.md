# Guía de Estilo Visual y Respaldo de Fondos IA (`svg-story-director` v2 Cartoon Pro)

## 1. Identidad Visual Base (Cartoon Pro 3/4)
- **Personajes:**
  - **Cabeza blanca icónica (`#FFFFFF`) en silueta orgánica 3/4** (mandíbula suave, oreja posterior, cuello con sombra proyectada, sutil *rim-shade* `#E7EDF3` en el borde posterior) con contorno exterior limpio `#181A1F` (`strokeWidth: 5.8px`) y detalles internos más finos (`2.8–3.6px`).
  - **Perspectiva facial 3/4:** Ojos con *catchlights*, nariz mínima y boca desplazados hacia la dirección en la que mira el personaje (`facing="left" | "right"`) para que los personajes se miren realmente entre sí.
  - **Cuerpo ilustrado con volumen:** Vestuarios con *cel-shading* en 2 tonos y pliegues sutiles, brazos con mangas articuladas (brazo trasero sombreado detrás del torso), manos cartoon blancas de 4 dedos según gesto (`open`, `point`, `fist`, `palm_up`), pantalones ilustrados y calzado estilizado con suela.
  - **Acabado artesanal:** Efecto **Line Boil a 8 fps** (filtro SVG determinista `feTurbulence` + `feDisplacementMap`, activado por defecto y controlable con `lineBoil`) + **Squash & Stretch** elástico al hablar.
- **Fondos (`flat-vector`):**
  - Contornos finos gris-carbón (`#3A3F47` o `#4A433D`, `strokeWidth: 2–3px`) para que los personajes en primer plano (trazo `#181A1F`, `5.8px` + cabeza blanca) resalten al instante.
  - Paleta pastel desaturada fría o cálida según escena.
- **Dirección y Ritmo Viral:**
  - Cámara dinámica `"auto-speaker"` que hace *punch-in* suave al hablante y plano cerrado (`1.22x`) en emociones intensas (`shocked`, `furious`) o `cameraFocus: "closeup"`.
  - Props en mano (`blueprints`, `phone`, `coffee`, `cash`, `clipboard`, `laptop`, `hardhat_hold`, `pointing_pen`) y VFX de cómic (`shock_rays`, `anger_cloud`, `question_bang`, `lightbulb`, `speedLines`) en los remates clave.
- **Zonas seguras `9:16` (`1080x1920`):**
  - Cabezal `POV:` superior: `top: 165px`.
  - Personajes apoyados en piso: pies cerca de `y = 1520–1600px`.
  - Subtítulos inferiores (`chunk-highlight` de 2–3 palabras): `bottom: 350px`.

## 2. Prompt Principal de Fondos con Nano Banana (por defecto)
Por defecto, genera cada fondo de escena con **Nano Banana (`image-generator`)** usando este prompt exacto para mantener 100% de coherencia visual con los personajes Cartoon Pro en primer plano:

```text
Clean 2D flat-vector cartoon background illustration of [INSERT LOCATION HERE], in the exact style of modern viral 2D office storytelling animations. Crisp thin charcoal-gray ink outlines, flat cel-shaded desaturated pastel color palette (soft blue-gray, muted beige wood, gentle sage green accents), clean architectural perspective, uncluttered floor space in the lower third so 2D cartoon characters can stand in the foreground. Vertical 9:16 portrait composition. NO people, NO characters, NO text, NO letters, NO UI elements, NO photorealism.
```

Guarda la imagen en `public/backgrounds/<nombre>.jpg` y úsala en tu escena con `bg: "custom"` y `customBgSrc: "backgrounds/<nombre>.jpg"`.

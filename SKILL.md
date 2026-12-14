---
name: svg-story-director
description: >-
  Create viral 2D SVG Cartoon Pro storytelling videos (office POV, Reddit stories,
  dialogues, brand explainers) rendered with code in Remotion. Combines a modular 3/4 SVG
  character rig (iconic white head + illustrated cel-shaded body, sleeved arms, expressive
  cartoon hands, 8fps artisanal line boil, squash & stretch, 18 emotions, 10 hairstyles,
  8 outfits, 10 poses, 8 handheld props, 8 comic VFX, dynamic auto-speaker camera) over rich
  flat-vector 2D cartoon backgrounds generated with Nano Banana by default, multi-voice Azure
  TTS by default, and Viral POV v2 chunk-highlight or Brand Clean captions.
---

# SVG Story Director (`svg-story-director`) — v2 Cartoon Pro

Skill global autocontenida para producir videos 2D virales de historias con personajes vectoriales estilo **Cartoon Pro** (*cabeza blanca icónica en 3/4 + cuerpo ilustrado con mangas, manos expresivas, cel-shading en 2 tonos y Line Boil artesanal a 8 fps*) **100% por código en Remotion (React + TypeScript + SVG)**.

---

## 1. Flujo Operativo Obligatorio (Paso a Paso)

Cuando el usuario invoque esta skill en cualquier proyecto:

### Paso 1 — Brief rápido (si no lo dio ya)
Antes de escribir código, confirma en un solo mensaje breve:
1. **Historia / Guion:** Tema o diálogo (1, 2 o más personajes) y relación de aspecto (`9:16` vertical por defecto para Shorts/Reels/TikTok, o `16:9`).
2. **Casting:** Nombre, peinado, outfit, colores, accesorios (`glasses`, `sunglasses`, `hardhat`, etc.) y props en mano (`phone`, `coffee`, `blueprints`, `cash`, etc.).
3. **Motor de voz (preguntar siempre, con Azure por defecto):**
   - **Azure Speech TTS (por defecto):** Multi-voz neuronal (`es-PE-CamilaNeural`, `es-PE-AlexNeural`, `es-MX-DaliaNeural`, etc.) con *timestamps* exactos por línea/palabra para *lip-sync* y subtítulos. Requiere `AZURE_SPEECH_KEY` y `AZURE_SPEECH_REGION` en `.env`.
   - **Gemini TTS (opcional):** Si el usuario prefiere `gemini-3.8-flash-tts` / `GEMINI_API_KEY`.
   - **Audio propio (opcional):** Si el usuario ya trae un `.wav`/`.mp3`.
4. **Preset de texto y cámara:**
   - `viral-pov` (por defecto): Cabezal superior estilo cómic + **subtítulos v2 en bloques de 2–3 palabras** con resaltado amarillo activo (`#FFE135`) y rojo en palabras de impacto (`highlightWords`).
   - `brand-clean`: Subtítulos nativos limpios sin cajas.
   - `cameraMode`: `"auto-speaker"` (por defecto, hace *punch-in* suave al hablante y plano cerrado en `shocked`/`furious`), `"dramatic-punch"`, o `"static"`.

### Paso 2 — Inyectar la librería de plantillas en el proyecto
- Si el proyecto **ya tiene Remotion** (ej. `video-studio/src/` o `remotion/src/`), copia toda la carpeta `templates/engine/` de esta skill hacia `<proyecto>/src/svg-story/`.
- Si el proyecto **no tiene Remotion**, inicializa uno (`npx create-video@latest` o estructura mínima `package.json` + `remotion`) y copia `templates/engine/` en `src/svg-story/`.

### Paso 3 — Escenarios (Nano Banana por defecto + Respaldo / Creación de nuevos SVG)
1. **Por defecto (Nano Banana):**
   - En Antigravity: genera el fondo *flat-vector* 2D a medida con `image-generator` usando el prompt de `references/style-and-ai-bg-guide.md`.
   - En **Claude Code / Codex / terminal**: ejecuta `scripts/generate_bg.mjs`.
   - Úsalo en la escena con `bg: "custom"` y `customBgSrc: "backgrounds/<escena>.jpg"`.
2. **Respaldo automático o nuevos fondos 100% SVG:**
   - **Kit incluido (`Backgrounds.tsx`):** `office_cubicles`, `meeting_room`, `office_hallway`, `cozy_cafe`, `home_living`, `city_street`.

### Paso 4 — Generar audio y timestamps
Ejecuta `scripts/generate_tts.mjs`:
```powershell
node "C:\Users\Usuario\.gemini\config\skills\svg-story-director\scripts\generate_tts.mjs" --input story-script.json --out-dir public/story-audio --provider azure
```

### Paso 5 — Crear la composición declarativa y renderizar
Crea `<NombreHistoria>Reel.tsx` pasando un objeto `StoryProject` a `<StoryVideo project={...} />`, aprovecha `speakerProp`, `speakerVfx`, `speedLines`, `cameraFocus` y `highlightWords` en los remates clave, valida con `npx tsc --noEmit` y renderiza:
```powershell
npx remotion render src/index.ts <CompositionId> "../exports/<nombre>.mp4" --codec=h264 --crf=18
```
Siempre extrae un *contact sheet* de 4 fotogramas con `ffmpeg` y revísalo visualmente antes de entregar el MP4 final.

---

## 2. Catálogo de Activos Incluidos en `templates/engine/`

### 18 Emociones / Caras en perspectiva 3/4 (`EmotionFace.tsx`)
`neutral` · `happy` · `laughing` · `smug` · `angry` · `furious` · `annoyed` · `shocked` · `scared` · `sad` · `crying` · `nervous` · `tired` · `suspicious` · `confused` · `whisper` · `love` · `deadpan`
*(Incluye sombreado dramático en la frente en emociones intensas, catchlights en ojos y lip-sync con múltiples visemas.)*

### 10 Peinados Cel-Shaded (`CharacterHair.tsx`)
`bob_cut` · `curly_bun` · `ponytail` · `long_wavy` · `short_side_part` · `spiky` · `messy_bangs` · `slick_back` · `buzz_cut` · `bald_clean`

### 8 Vestuarios Ilustrados (`CharacterOutfit.tsx`)
`blazer_skirt` · `dress_tie` · `suit_tie` · `shirt_tie` · `knit_vest` · `hoodie` · `tshirt_casual` · `lab_coat`

### 10 Poses Corporales con Mangas y Manos Cartoon (`StoryCharacter.tsx`)
`idle` · `hands_on_hips` · `arms_crossed` · `pointing` · `talking_gesture` · `walk` · `sitting` · `shocked_hands` · `facepalm` · `shrug`

### 6 Accesorios
`none` · `glasses` · `round_glasses` · `sunglasses` · `earrings` · `hardhat`

### 8 Props en Mano (`PropsAndVfx.tsx`)
`none` · `phone` · `coffee` · `blueprints` · `clipboard` · `cash` · `laptop` · `hardhat_hold` · `pointing_pen`

### 8 VFX de Cómic + Líneas de Velocidad (`PropsAndVfx.tsx`)
`none` · `shock_rays` · `anger_cloud` · `question_bang` · `lightbulb` · `sweat_burst` · `heart_pop` · `sparkle` · `gloom_lines` + `line.speedLines: true`

---
name: svg-story-director
description: >-
  Create viral 2D SVG stickman & cartoon storytelling videos (office POV, Reddit stories,
  dialogues, brand explainers) rendered with code in Remotion. Combines a modular SVG character
  rig (18 emotions/faces, 10 hairstyles, 8 outfits, 10 poses, audio lip-sync) over rich
  flat-vector 2D cartoon backgrounds generated with Nano Banana by default (with a 6-scene
  pure-SVG background kit as automatic backup), multi-voice Azure TTS by default (with Gemini
  TTS / custom audio option), and Viral POV or Brand Clean caption presets.
---

# SVG Story Director (`svg-story-director`)

Skill global autocontenida para producir videos 2D virales de historias con personajes vectoriales (*stickman / flat-vector office cartoon*) **100% por código en Remotion (React + TypeScript + SVG)**.

---

## 1. Flujo Operativo Obligatorio (Paso a Paso)

Cuando el usuario invoque esta skill en cualquier proyecto:

### Paso 1 — Brief rápido (si no lo dio ya)
Antes de escribir código, confirma en un solo mensaje breve:
1. **Historia / Guion:** Tema o diálogo (1, 2 o más personajes) y relación de aspecto (`9:16` vertical por defecto para Shorts/Reels/TikTok, o `16:9`).
2. **Casting:** Nombre, peinado, outfit y colores de cada personaje.
3. **Motor de voz (preguntar siempre, con Azure por defecto):**
   - **Azure Speech TTS (por defecto):** Multi-voz neuronal (ej. `es-PE-CamilaNeural`, `es-PE-AlexNeural`, `es-MX-DaliaNeural`, `en-US-JennyNeural`, etc.) con *timestamps* exactos por línea/palabra para *lip-sync* y subtítulos. Requiere `AZURE_SPEECH_KEY` y `AZURE_SPEECH_REGION` en `.env`.
   - **Gemini TTS (opcional):** Si el usuario prefiere `gemini-3.8-flash-tts` / `GEMINI_API_KEY`.
   - **Audio propio (opcional):** Si el usuario ya trae un `.wav`/`.mp3`.
4. **Preset de texto:**
   - `viral-pov` (por defecto para historias): Cabezal blanco redondeado superior (`POV: ...`) + subtítulos blancos bold con borde negro grueso palabra por palabra abajo.
   - `brand-clean`: Subtítulos nativos limpios sin cajas (personalizables al color de marca).

### Paso 2 — Inyectar la librería de plantillas en el proyecto
- Si el proyecto **ya tiene Remotion** (ej. `remotion/src/`), copia toda la carpeta `templates/engine/` de esta skill hacia `<proyecto>/remotion/src/svg-story/`.
- Si el proyecto **no tiene Remotion**, inicializa uno (`npx create-video@latest` o estructura mínima `package.json` + `remotion`) y copia `templates/engine/` en `src/svg-story/`.

### Paso 3 — Escenarios (Nano Banana por defecto + Respaldo / Creación de nuevos SVG)
1. **Por defecto (Nano Banana):**
   - En Antigravity: genera el fondo *flat-vector* 2D a medida con `image-generator` usando el prompt de `references/style-and-ai-bg-guide.md`.
   - En **Claude Code / Codex / terminal**: ejecuta `scripts/generate_bg.mjs`:
     ```powershell
     node scripts/generate_bg.mjs --location "modern airport gate with panoramic windows" --out remotion/public/backgrounds/airport.jpg --ratio 9:16
     ```
   - Úsalo en la escena con `bg: "custom"` y `customBgSrc: "backgrounds/<escena>.jpg"`.
2. **Respaldo automático o nuevos fondos 100% SVG:**
   - **Kit incluido (`Backgrounds.tsx`):** `office_cubicles`, `meeting_room`, `office_hallway`, `cozy_cafe`, `home_living`, `city_street`.
   - **Generar un fondo SVG nuevo a medida:** Si la historia pide una locación que no está en los 6 presets (ej. gimnasio, aeropuerto, hospital, boutique) y se necesita 100% SVG, **crea un nuevo componente `<svg width="1080" height="1920" viewBox="0 0 1080 1920">` siguiendo la guía de `references/style-and-ai-bg-guide.md`** (trazos finos `#3D444C` de `2.5–4px`, paleta pastel desaturada, techo/pared/mobiliario en los dos tercios superiores y piso despejado en el tercio inferior `y: 1120..1920`) y pásalo vía `bg: "custom"` + `customBgSvg={<MiNuevoFondoSvg />}` (o agrégalo al catálogo en `Backgrounds.tsx`).

### Paso 4 — Generar audio y timestamps
Ejecuta `scripts/generate_tts.mjs` (o adapta el script al proyecto):
```powershell
node "C:\Users\Usuario\.gemini\config\skills\svg-story-director\scripts\generate_tts.mjs" --input story-script.json --out-dir remotion/public/story-audio --provider azure
```
El script genera los clips de voz por línea (o pista maestra combinada) + `timings.json` con `startFrame`, `endFrame` y `words[]` por línea para sincronizar *lip-sync* y subtítulos al fotograma exacto.

### Paso 5 — Crear la composición declarativa y renderizar
Crea `<NombreHistoria>Reel.tsx` pasando un objeto `StoryProject` a `<StoryVideo project={...} />`, regístralo en `Root.tsx`, valida con `npx tsc --noEmit` y renderiza:
```powershell
npx remotion render src/index.ts <CompositionId> "../exports/<nombre>.mp4" --codec=h264 --crf=18
```
Siempre extrae un *contact sheet* de 4 fotogramas con `ffmpeg` y revísalo visualmente antes de entregar el MP4 final.

---

## 2. Catálogo de Activos Incluidos en `templates/engine/`

### 18 Emociones / Caras (`EmotionFace.tsx`)
`neutral` · `happy` · `laughing` · `smug` · `angry` · `furious` · `annoyed` · `shocked` · `scared` · `sad` · `crying` · `nervous` · `tired` · `suspicious` · `confused` · `whisper` · `love` · `deadpan`

### 10 Peinados (`CharacterHair.tsx`)
`bob_cut` · `curly_bun` · `ponytail` · `long_wavy` · `short_side_part` · `spiky` · `messy_bangs` · `slick_back` · `buzz_cut` · `bald_clean`

### 8 Vestuarios (`CharacterOutfit.tsx`)
`blazer_skirt` · `dress_tie` · `suit_tie` · `shirt_tie` · `knit_vest` · `hoodie` · `tshirt_casual` · `lab_coat`

### 10 Poses Corporales (`StoryCharacter.tsx`)
`idle` · `hands_on_hips` · `arms_crossed` · `pointing` · `talking_gesture` · `walk` · `sitting` · `shocked_hands` · `facepalm` · `shrug`

### Accesorios
`none` · `glasses` · `round_glasses` · `earrings`

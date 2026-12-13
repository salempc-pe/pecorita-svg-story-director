# Pecorita SVG Story Director

**Skill para agentes de IA que genera videos 2D virales de historias con personajes SVG en Remotion.**

Combina un rig modular de personajes vectoriales (**18 emociones/caras, 10 peinados, 8 vestuarios, 10 poses y *lip-sync***), fondos *flat-vector* generados con **Nano Banana** por defecto (con **6 fondos 100% SVG** como respaldo automático), narración multi-voz con **Azure Speech TTS** (u opción Gemini TTS) y render rápido a MP4 en **Remotion**.

---

## Características principales

- **Rig modular de personajes SVG (`templates/engine/`):**
  - **18 emociones y estados de ánimo** (`EmotionFace.tsx`): `neutral`, `happy`, `laughing`, `smug`, `angry`, `furious`, `annoyed`, `shocked`, `scared`, `sad`, `crying`, `nervous`, `tired`, `suspicious`, `confused`, `whisper`, `love`, `deadpan` + parpadeo automático y *lip-sync*.
  - **10 peinados con cel-shading** (`CharacterHair.tsx`): `bob_cut`, `curly_bun`, `ponytail`, `long_wavy`, `short_side_part`, `spiky`, `messy_bangs`, `slick_back`, `buzz_cut`, `bald_clean`.
  - **8 vestuarios geométricos** (`CharacterOutfit.tsx`): `blazer_skirt`, `dress_tie`, `suit_tie`, `shirt_tie`, `knit_vest`, `hoodie`, `tshirt_casual`, `lab_coat`.
  - **10 poses articuladas** (`StoryCharacter.tsx`): `idle`, `hands_on_hips`, `arms_crossed`, `pointing`, `talking_gesture`, `walk`, `sitting`, `shocked_hands`, `facepalm`, `shrug` + accesorios (`glasses`, `round_glasses`, `earrings`).
- **Fondos híbridos y extensibles (`Backgrounds.tsx` + `scripts/generate_bg.mjs`):**
  - **Por defecto:** Fondos *flat-vector* 2D a medida generados con **Nano Banana** (nativo en Antigravity o vía `scripts/generate_bg.mjs` en Claude Code / Codex).
  - **Backup automático + generación de nuevos SVG:** Incluye 6 fondos base 100% SVG (`office_cubicles`, `meeting_room`, `office_hallway`, `cozy_cafe`, `home_living`, `city_street`) y soporte `customBgSvg` para que el agente dibuje nuevos escenarios SVG a medida siguiendo la guía de estilo.
- **Audio multi-voz y sincronización (`scripts/generate_tts.mjs`):**
  - **Azure Speech TTS por defecto** (`AZURE_SPEECH_KEY` + `AZURE_SPEECH_REGION` en `.env`).
  - **Gemini TTS opcional** (`--provider gemini` con `GEMINI_API_KEY` en `.env`).
  - Genera automáticamente `timings.json` con tiempos por línea y palabra para subtítulos y *lip-sync*.
- **Presets de subtítulos (`StoryVideo.tsx`):**
  - `viral-pov`: Cabezal blanco redondeado superior (`POV: ...`) + subtítulos bold palabra por palabra abajo.
  - `brand-clean`: Subtítulos nativos limpios sin cajas para cuentas de marca.

---

## Estructura del repositorio

```text
.
├── SKILL.md                             # Instrucciones principales de la skill
├── references/
│   └── style-and-ai-bg-guide.md         # Guía de estilo visual y prompt Nano Banana
├── scripts/
│   ├── generate_bg.mjs                  # Generador de fondos flat-vector (Nano Banana / Gemini)
│   └── generate_tts.mjs                 # Generador multi-voz Azure / Gemini + timings.json
└── templates/
    └── engine/                          # Librería React + TypeScript + SVG para Remotion
        ├── types.ts
        ├── EmotionFace.tsx
        ├── CharacterHair.tsx
        ├── CharacterOutfit.tsx
        ├── StoryCharacter.tsx
        ├── Backgrounds.tsx
        ├── StoryVideo.tsx
        └── index.ts
```

---

## Instalación

Clona este repositorio directamente en tu carpeta global de skills:

```bash
# Antigravity (Windows)
git clone https://github.com/salempc-pe/pecorita-svg-story-director.git "C:\Users\%USERNAME%\.gemini\config\skills\svg-story-director"

# Claude Code (global en Windows)
git clone https://github.com/salempc-pe/pecorita-svg-story-director.git "C:\Users\%USERNAME%\.claude\skills\svg-story-director"

# Claude Code (solo en un proyecto)
git clone https://github.com/salempc-pe/pecorita-svg-story-director.git ".claude/skills/svg-story-director"
```

### Variables de entorno (`.env` en tu proyecto)

```env
# Opción por defecto (Azure Speech TTS)
AZURE_SPEECH_KEY=tu_clave_azure
AZURE_SPEECH_REGION=eastus

# Opción alternativa (Gemini TTS)
GEMINI_API_KEY=tu_clave_gemini
```

---

## Uso rápido

En cualquier proyecto con tu agente de IA:

> *"Usa `svg-story-director` para crear un Reel 9:16 de 2 personajes en una oficina sobre..."*

El agente inyectará `templates/engine/` en tu proyecto de Remotion, generará las voces + `timings.json`, preparará los fondos y renderizará el MP4 final.

---

## Licencia

MIT — libre para uso personal y comercial.

#!/usr/bin/env node
/**
 * Flat-vector 2D cartoon background generator for svg-story-director.
 * Works in Antigravity, Claude Code, Codex, or any terminal using GEMINI_API_KEY in .env.
 *
 * Usage:
 *   node scripts/generate_bg.mjs --location "modern airport gate with panoramic windows" --out remotion/public/backgrounds/airport.jpg [--ratio 9:16]
 */
import fs from "node:fs";
import path from "node:path";

function getArg(name, fallback) {
  const idx = process.argv.indexOf(`--${name}`);
  return idx !== -1 && process.argv[idx + 1] ? process.argv[idx + 1] : fallback;
}

function loadEnv(envPath = ".env") {
  const vars = { ...process.env };
  if (fs.existsSync(envPath)) {
    for (const line of fs.readFileSync(envPath, "utf8").split(/\r?\n/)) {
      const m = line.match(/^([A-Z0-9_]+)=(.+)$/);
      if (m) vars[m[1]] = m[2].trim().replace(/^["']|["']$/g, "");
    }
  }
  return vars;
}

async function main() {
  const location = getArg("location");
  const outPath = getArg("out", "remotion/public/backgrounds/scene.jpg");
  const ratio = getArg("ratio", "9:16");
  const timeOfDay = getArg("time", "daytime");

  if (!location) {
    console.error(
      'Usage: node generate_bg.mjs --location "office hallway with glass doors" --out remotion/public/backgrounds/hallway.jpg [--ratio 9:16] [--time daytime|sunset|night]'
    );
    process.exit(1);
  }

  const env = loadEnv();
  if (!env.GEMINI_API_KEY) {
    console.error("Missing GEMINI_API_KEY in .env (fallback: use pure-SVG backgrounds in Backgrounds.tsx)");
    process.exit(1);
  }

  const orientation =
    ratio === "16:9" ? "Horizontal 16:9 widescreen composition." : "Vertical 9:16 portrait composition.";

  const prompt = `Clean 2D flat-vector cartoon background illustration of ${location} during ${timeOfDay}, in the exact style of modern viral 2D office storytelling animations. Crisp thin charcoal-gray ink outlines, flat cel-shaded desaturated pastel color palette (soft blue-gray, muted beige wood, gentle sage green accents), clean architectural perspective, uncluttered floor space in the lower third so 2D cartoon characters can stand comfortably in the foreground. ${orientation} STRICT: NO people, NO characters, NO text, NO letters, NO UI elements, NO photorealism.`;

  const models = ["gemini-2.5-flash-image", "gemini-2.0-flash-exp-image-generation"];
  let saved = false;

  for (const model of models) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${env.GEMINI_API_KEY}`;
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          responseModalities: ["IMAGE"],
          imageConfig: { aspectRatio: ratio },
        },
      }),
    });

    if (!res.ok) {
      console.error(`Model ${model} failed (${res.status}): ${(await res.text()).slice(0, 220)}`);
      continue;
    }

    const data = await res.json();
    const part = data?.candidates?.[0]?.content?.parts?.find((p) => p.inlineData?.data);
    if (!part) {
      console.error(`Model ${model} returned no image data`);
      continue;
    }

    fs.mkdirSync(path.dirname(path.resolve(outPath)), { recursive: true });
    fs.writeFileSync(outPath, Buffer.from(part.inlineData.data, "base64"));
    console.log(`Generated flat-vector background with ${model}: ${outPath}`);
    saved = true;
    break;
  }

  if (!saved) {
    console.error("All image models failed. Use pure-SVG fallback or author a custom SVG scene in Backgrounds.tsx.");
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});

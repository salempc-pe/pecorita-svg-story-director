#!/usr/bin/env node
/**
 * Multi-voice TTS generator for svg-story-director.
 * Default provider: Azure Speech TTS (AZURE_SPEECH_KEY + AZURE_SPEECH_REGION in .env)
 * Optional provider: --provider gemini (GEMINI_API_KEY in .env)
 *
 * Input JSON format:
 * {
 *   "fps": 30,
 *   "pauseFrames": 6,
 *   "lines": [
 *     { "id": "l1", "speakerId": "boss", "voice": "es-PE-CamilaNeural", "text": "¿Renuncias hoy?" }
 *   ]
 * }
 */
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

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

function escapeXml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function probeDurationSec(filePath) {
  const out = execFileSync(
    "ffprobe",
    [
      "-v",
      "error",
      "-show_entries",
      "format=duration",
      "-of",
      "default=noprint_wrappers=1:nokey=1",
      filePath,
    ],
    { encoding: "utf8" }
  ).trim();
  return parseFloat(out) || 2.0;
}

function buildWordTimings(text, startFrame, endFrame) {
  const tokens = text.trim().split(/\s+/).filter(Boolean);
  if (!tokens.length) return [];
  const totalFrames = Math.max(1, endFrame - startFrame);
  const weights = tokens.map((w) => Math.max(2, w.length));
  const weightSum = weights.reduce((a, b) => a + b, 0);
  let cursor = startFrame;
  return tokens.map((word, i) => {
    const dur =
      i === tokens.length - 1
        ? endFrame - cursor
        : Math.max(2, Math.round((weights[i] / weightSum) * totalFrames));
    const item = { word, startFrame: cursor, endFrame: Math.min(endFrame, cursor + dur) };
    cursor += dur;
    return item;
  });
}

async function synthAzure({ text, voice, rate, outPath, key, region }) {
  const langMatch = voice.match(/^([a-z]{2}-[A-Z]{2})/);
  const lang = langMatch ? langMatch[1] : "es-PE";
  const ssml = `<speak version="1.0" xml:lang="${lang}"><voice name="${voice}"><prosody rate="${rate || "+6%"}">${escapeXml(text)}</prosody></voice></speak>`;

  const res = await fetch(
    `https://${region}.tts.speech.microsoft.com/cognitiveservices/v1`,
    {
      method: "POST",
      headers: {
        "Ocp-Apim-Subscription-Key": key,
        "Content-Type": "application/ssml+xml",
        "X-Microsoft-OutputFormat": "audio-24khz-96kbitrate-mono-mp3",
        "User-Agent": "svg-story-director",
      },
      body: ssml,
    }
  );
  if (!res.ok) {
    throw new Error(`Azure TTS failed (${res.status}): ${await res.text()}`);
  }
  const buf = Buffer.from(await res.arrayBuffer());
  fs.writeFileSync(outPath, buf);
}

async function synthGemini({ text, voice, outPath, apiKey }) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash-tts:generateContent?key=${apiKey}`;
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ parts: [{ text }] }],
      generationConfig: {
        responseModalities: ["AUDIO"],
        speechConfig: {
          voiceConfig: { prebuiltVoiceConfig: { voiceName: voice || "Aoede" } },
        },
      },
    }),
  });
  if (!res.ok) {
    throw new Error(`Gemini TTS failed (${res.status}): ${await res.text()}`);
  }
  const data = await res.json();
  const part = data?.candidates?.[0]?.content?.parts?.find((p) => p.inlineData?.data);
  if (!part) throw new Error("Gemini TTS returned no audio data");
  fs.writeFileSync(outPath, Buffer.from(part.inlineData.data, "base64"));
}

async function main() {
  const inputPath = getArg("input");
  const outDir = getArg("out-dir", "remotion/public/story-audio");
  const provider = getArg("provider", "azure").toLowerCase();
  if (!inputPath) {
    console.error("Usage: node generate_tts.mjs --input script.json --out-dir remotion/public/story-audio [--provider azure|gemini]");
    process.exit(1);
  }

  const env = loadEnv();
  const spec = JSON.parse(fs.readFileSync(inputPath, "utf8"));
  const fps = spec.fps || 30;
  const pauseFrames = spec.pauseFrames ?? 6;
  fs.mkdirSync(outDir, { recursive: true });

  const results = [];
  let cursorFrame = 0;

  for (const line of spec.lines) {
    const ext = provider === "azure" ? "mp3" : "wav";
    const fileName = `${line.id}.${ext}`;
    const fullPath = path.join(outDir, fileName);

    if (provider === "azure") {
      if (!env.AZURE_SPEECH_KEY || !env.AZURE_SPEECH_REGION) {
        throw new Error("Missing AZURE_SPEECH_KEY or AZURE_SPEECH_REGION in .env");
      }
      await synthAzure({
        text: line.text,
        voice: line.voice || "es-PE-CamilaNeural",
        rate: line.rate,
        outPath: fullPath,
        key: env.AZURE_SPEECH_KEY,
        region: env.AZURE_SPEECH_REGION,
      });
    } else {
      if (!env.GEMINI_API_KEY) throw new Error("Missing GEMINI_API_KEY in .env");
      await synthGemini({
        text: line.text,
        voice: line.voice || "Aoede",
        outPath: fullPath,
        apiKey: env.GEMINI_API_KEY,
      });
    }

    const durSec = probeDurationSec(fullPath);
    const durFrames = Math.ceil(durSec * fps);
    const startFrame = cursorFrame;
    const endFrame = startFrame + durFrames;
    cursorFrame = endFrame + pauseFrames;

    results.push({
      ...line,
      audioFile: fileName,
      durationSec: Number(durSec.toFixed(3)),
      startFrame,
      endFrame,
      words: buildWordTimings(line.text, startFrame, endFrame),
    });
    console.log(`Generated ${fileName} (${durSec.toFixed(2)}s -> frames ${startFrame}..${endFrame})`);
  }

  const timingsPath = path.join(outDir, "timings.json");
  fs.writeFileSync(
    timingsPath,
    JSON.stringify({ fps, totalFrames: cursorFrame, provider, lines: results }, null, 2)
  );
  console.log(`Saved timings to ${timingsPath} (total ${cursorFrame} frames)`);
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});

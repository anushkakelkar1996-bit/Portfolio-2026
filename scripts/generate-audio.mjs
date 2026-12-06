// Generates the voices and ambience for No Word For It with ElevenLabs.
//
//   ELEVENLABS_API_KEY=...  ELEVENLABS_VOICE_ID=...  node scripts/generate-audio.mjs
//
// Both values can live in .env.local instead. For each word it writes, into
// public/no-word-for-it/audio/:
//   <id>-word.mp3 + <id>-word.json   the word in its own language, with a
//                                    start time for every character
//   <id>-meaning.mp3                 the meaning in English, same voice
//   <id>-ambience.mp3                a short loop of the place
// Files that already exist are skipped, so it is safe to run again.
// Pass --only=komorebi,saudade to do a few, or --no-ambience to skip sound.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root = new URL("..", import.meta.url).pathname;
loadEnv(join(root, ".env.local"));

const KEY = process.env.ELEVENLABS_API_KEY;
const VOICE = process.env.ELEVENLABS_VOICE_ID;
if (!KEY || !VOICE) {
  console.error("Set ELEVENLABS_API_KEY and ELEVENLABS_VOICE_ID (in .env.local or the shell).");
  process.exit(1);
}

const args = Object.fromEntries(process.argv.slice(2).map((a) => a.replace(/^--/, "").split("=")));
const only = args.only ? new Set(args.only.split(",")) : null;
const words = JSON.parse(readFileSync(join(root, "src/content/no-word-for-it/words.json"), "utf8"));
const out = join(root, "public/no-word-for-it/audio");
mkdirSync(out, { recursive: true });

const API = "https://api.elevenlabs.io/v1";
const settings = { stability: 0.55, similarity_boost: 0.8, style: 0.15, use_speaker_boost: true };

for (const w of words) {
  if (only && !only.has(w.id)) continue;
  const text = w.script || w.word;

  const wordMp3 = join(out, `${w.id}-word.mp3`);
  if (!existsSync(wordMp3)) {
    const r = await post(`/text-to-speech/${VOICE}/with-timestamps?output_format=mp3_44100_128`, {
      text,
      model_id: "eleven_multilingual_v2",
      voice_settings: settings,
    });
    const j = await r.json();
    writeFileSync(wordMp3, Buffer.from(j.audio_base64, "base64"));
    writeFileSync(join(out, `${w.id}-word.json`), JSON.stringify(j.alignment));
    console.log("word    ", w.id);
  }

  const meaningMp3 = join(out, `${w.id}-meaning.mp3`);
  if (!existsSync(meaningMp3)) {
    const r = await post(`/text-to-speech/${VOICE}?output_format=mp3_44100_128`, {
      text: w.meaning,
      model_id: "eleven_multilingual_v2",
      voice_settings: settings,
    });
    writeFileSync(meaningMp3, Buffer.from(await r.arrayBuffer()));
    console.log("meaning ", w.id);
  }

  const ambMp3 = join(out, `${w.id}-ambience.mp3`);
  if (!("no-ambience" in args) && !existsSync(ambMp3)) {
    const r = await post(`/sound-generation`, {
      text: `${w.ambience}. Quiet, distant, seamless ambient loop, no music, no voices up close.`,
      duration_seconds: 12,
      prompt_influence: 0.4,
    });
    writeFileSync(ambMp3, Buffer.from(await r.arrayBuffer()));
    console.log("ambience", w.id);
  }
}
const voiced = words.map((w) => w.id).filter((id) => existsSync(join(out, `${id}-word.json`)));
writeFileSync(join(out, "manifest.json"), JSON.stringify(voiced));
console.log(`Done. ${voiced.length} of ${words.length} words voiced.`);

async function post(path, body) {
  for (let attempt = 0; attempt < 4; attempt++) {
    const r = await fetch(API + path, {
      method: "POST",
      headers: { "xi-api-key": KEY, "content-type": "application/json" },
      body: JSON.stringify(body),
    });
    if (r.ok) return r;
    if (r.status === 429 || r.status >= 500) {
      await new Promise((s) => setTimeout(s, 1500 * 2 ** attempt));
      continue;
    }
    throw new Error(`${path} failed: ${r.status} ${await r.text()}`);
  }
  throw new Error(`${path} kept failing`);
}

function loadEnv(file) {
  if (!existsSync(file)) return;
  for (const line of readFileSync(file, "utf8").split("\n")) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
  }
}

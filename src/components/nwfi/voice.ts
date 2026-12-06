// Plays a word, then its meaning, and reports when each letter is spoken.
// Uses the ElevenLabs files from scripts/generate-audio.mjs when they exist,
// and falls back to the browser's own voice when they don't.

export type Alignment = { characters: string[]; character_start_times_seconds: number[] };

export type Speak = {
  id: string;
  text: string; // what the voice says: native script when there is one
  meaning: string;
  lang: string;
  english: boolean;
  onLetters: (starts: number[]) => void; // seconds from now, one per letter of `text`
  onMeaning: () => void;
  onEnd: () => void;
};

const BASE = "/no-word-for-it/audio";
let current: { stop: () => void } | null = null;
const cache = new Map<string, Promise<Alignment | null>>();
// The generator writes a list of the words it has voiced, so the page asks
// for audio only when it exists.
let manifest: Promise<Set<string>> | null = null;

export async function hasAudio(id: string) {
  manifest ??= fetch(`${BASE}/manifest.json`)
    .then((r) => (r.ok ? (r.json() as Promise<string[]>) : []))
    .then((ids) => new Set(ids))
    .catch(() => new Set<string>());
  return (await manifest).has(id);
}

async function alignment(id: string) {
  if (!(await hasAudio(id))) return null;
  if (!cache.has(id)) {
    cache.set(
      id,
      fetch(`${BASE}/${id}-word.json`)
        .then((r) => (r.ok ? (r.json() as Promise<Alignment>) : null))
        .catch(() => null),
    );
  }
  return cache.get(id)!;
}

export function stopVoice() {
  current?.stop();
  current = null;
}

export async function speak(s: Speak) {
  stopVoice();
  let stopped = false;
  const token = { stop: () => (stopped = true) };
  current = token;

  const align = await alignment(s.id);
  if (stopped) return;
  if (align) playFiles(s, align, token);
  else playSynth(s, token);
}

function playFiles(s: Speak, align: Alignment, token: { stop: () => void }) {
  const word = new Audio(`${BASE}/${s.id}-word.mp3`);
  const meaning = new Audio(`${BASE}/${s.id}-meaning.mp3`);
  let stopped = false;
  token.stop = () => {
    stopped = true;
    word.pause();
    meaning.pause();
  };
  word.addEventListener("playing", () => s.onLetters(align.character_start_times_seconds), { once: true });
  word.addEventListener("ended", () => {
    if (stopped) return;
    if (!s.english) return s.onEnd();
    setTimeout(() => {
      if (stopped) return;
      s.onMeaning();
      meaning.play().catch(() => s.onEnd());
    }, 450);
  });
  meaning.addEventListener("ended", () => !stopped && s.onEnd());
  word.play().catch(() => playSynth(s, token));
}

function playSynth(s: Speak, token: { stop: () => void }) {
  const synth = typeof window !== "undefined" ? window.speechSynthesis : null;
  if (!synth) {
    s.onLetters([...s.text].map(() => 0));
    s.onMeaning();
    return s.onEnd();
  }
  synth.cancel();
  let stopped = false;
  token.stop = () => {
    stopped = true;
    synth.cancel();
  };
  const voices = synth.getVoices();
  const pick = (lang: string) =>
    voices.find((v) => v.lang === lang) ?? voices.find((v) => v.lang.startsWith(lang.split("-")[0]));

  const u = new SpeechSynthesisUtterance(s.text);
  u.lang = s.lang;
  const v = pick(s.lang);
  if (v) u.voice = v;
  u.rate = 0.82;
  // The browser doesn't say when each letter lands, so spread them across
  // an estimate of the word's length.
  u.onstart = () => {
    const n = [...s.text].length;
    const per = Math.min(0.11, 0.9 / n);
    s.onLetters([...s.text].map((_, i) => i * per));
  };
  u.onend = () => {
    if (stopped) return;
    if (!s.english) return s.onEnd();
    setTimeout(() => {
      if (stopped) return;
      s.onMeaning();
      const m = new SpeechSynthesisUtterance(s.meaning);
      m.lang = "en-GB";
      const ev = pick("en-GB");
      if (ev) m.voice = ev;
      m.rate = 0.92;
      m.onend = () => !stopped && s.onEnd();
      synth.speak(m);
    }, 450);
  };
  synth.speak(u);
}

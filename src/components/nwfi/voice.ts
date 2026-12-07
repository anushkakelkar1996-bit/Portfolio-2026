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

import { audioCtx } from "./sfx";

const BASE = "/no-word-for-it/audio";
// Women's voices that ship with macOS, iOS, Windows, Chrome and Android, across the book's languages.
const FEMALE =
  /\b(female|woman|samantha|karen|moira|tessa|serena|kate|stephanie|martha|fiona|victoria|allison|ava|susan|zoe|kyoko|o-ren|joana|catarina|luciana|ellen|sara|alva|klara|nora|satu|anna|petra|helena|amelie|audrey|aurelie|marie|monica|paulina|marisol|alice|federica|melina|milena|katya|zuzana|lana|tingting|ting-ting|sin-ji|mei-jia|yuna|kanya|lekha|damayanti|laila|mariska|ewa|zosia|ioana|yelda|carmit|libby|sonia|hazel|aria|jenny|zira|nanami|haruka|heami|xiaoxiao|huihui|swara|kalpana|neerja|hoda|salma|tünde|amira|nicky|catherine)\b/i;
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

// How loud the voice is right now, 0 to 1, for the gradients to move with.
// ElevenLabs files are measured; the browser voice can't be, so it is
// estimated from when each letter is said.
let meter: (() => number) | null = null;
export const voiceLevel = () => (meter ? Math.min(1, Math.max(0, meter())) : 0);

const meters = new WeakMap<HTMLAudioElement, () => number>();
function measure(el: HTMLAudioElement) {
  if (meters.has(el)) return meters.get(el)!;
  const c = audioCtx();
  // Routing through a context that isn't running would silence the voice.
  if (!c || c.state !== "running") return null;
  try {
    const an = c.createAnalyser();
    an.fftSize = 512;
    c.createMediaElementSource(el).connect(an).connect(c.destination);
    const buf = new Uint8Array(an.fftSize);
    const read = () => {
      an.getByteTimeDomainData(buf);
      let sum = 0;
      for (const v of buf) sum += ((v - 128) / 128) ** 2;
      return Math.sqrt(sum / buf.length) * 4;
    };
    meters.set(el, read);
    return read;
  } catch {
    return null;
  }
}

// Each letter lands as a soft swell that fades, like a syllable.
const letterMeter = (starts: number[]) => {
  const t0 = performance.now() / 1000;
  return () => {
    const t = performance.now() / 1000 - t0;
    let v = 0;
    for (const s of starts) if (t >= s) v = Math.max(v, Math.exp(-(t - s) * 7));
    return v * 0.9;
  };
};
// The meaning has no letter times, so it gets a gentle speech-like rhythm.
const talkMeter = () => {
  const t0 = performance.now() / 1000;
  return () => {
    const t = performance.now() / 1000 - t0;
    return 0.3 + 0.3 * Math.abs(Math.sin(t * 9.5) * Math.sin(t * 2.3));
  };
};

export function stopVoice() {
  current?.stop();
  current = null;
  meter = null;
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
  word.addEventListener(
    "playing",
    () => {
      s.onLetters(align.character_start_times_seconds);
      meter = measure(word) ?? letterMeter(align.character_start_times_seconds);
    },
    { once: true },
  );
  meaning.addEventListener("playing", () => (meter = measure(meaning) ?? talkMeter()), { once: true });
  word.addEventListener("ended", () => {
    meter = null;
    if (stopped) return;
    if (!s.english) return s.onEnd();
    setTimeout(() => {
      if (stopped) return;
      s.onMeaning();
      meaning.play().catch(() => s.onEnd());
    }, 450);
  });
  meaning.addEventListener("ended", () => {
    meter = null;
    if (!stopped) s.onEnd();
  });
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
  // Browsers don't say which voices are women's, so prefer known names,
  // and the better-sounding Enhanced or Premium versions where installed.
  const rank = (v: SpeechSynthesisVoice) =>
    (FEMALE.test(v.name) ? 2 : 0) + (/enhanced|premium|natural|neural/i.test(v.name) ? 1 : 0);
  const best = (list: SpeechSynthesisVoice[]) => list.sort((x, y) => rank(y) - rank(x))[0];
  const pick = (lang: string) => {
    const norm = (l: string) => l.replace("_", "-").toLowerCase();
    const exact = voices.filter((v) => norm(v.lang) === lang.toLowerCase());
    const near = voices.filter((v) => norm(v.lang).startsWith(lang.split("-")[0].toLowerCase()));
    const e = best(exact);
    // A woman's voice from a neighbouring accent beats a man's from the right one.
    return e && FEMALE.test(e.name) ? e : best(near) ?? e;
  };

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
    const starts = [...s.text].map((_, i) => i * per);
    s.onLetters(starts);
    meter = letterMeter(starts);
  };
  u.onend = () => {
    meter = null;
    if (stopped) return;
    if (!s.english) return s.onEnd();
    setTimeout(() => {
      if (stopped) return;
      s.onMeaning();
      const m = new SpeechSynthesisUtterance(s.meaning);
      m.lang = "en-GB";
      const ev = pick("en-GB");
      if (ev) m.voice = ev;
      // Unhurried, so the meaning lands softly.
      m.rate = 0.88;
      m.onstart = () => !stopped && (meter = talkMeter());
      m.onend = () => {
        meter = null;
        if (!stopped) s.onEnd();
      };
      synth.speak(m);
    }, 450);
  };
  synth.speak(u);
}

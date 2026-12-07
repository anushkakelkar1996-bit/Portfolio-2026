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
      // Unhurried, so the meaning lands softly.
      m.rate = 0.88;
      m.onend = () => !stopped && s.onEnd();
      synth.speak(m);
    }, 450);
  };
  synth.speak(u);
}

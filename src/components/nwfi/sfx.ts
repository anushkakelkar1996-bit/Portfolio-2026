// The paper sound of a page turning, made in code rather than loaded: a
// short burst of filtered noise that sweeps up as the leaf lifts. Flicking
// faster raises its pitch and shortens it.

let ctx: AudioContext | null = null;
let paper: AudioBuffer | null = null;
let last = 0;

// One shared audio context. First created during a click, so it starts running;
// voice.ts borrows it to measure how loud the voice is.
export function audioCtx(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!ctx) {
    const C = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!C) return null;
    ctx = new C();
  }
  if (ctx.state === "suspended") ctx.resume().catch(() => {});
  return ctx;
}

export function pageTurn() {
  const c = audioCtx();
  if (!c) return;
  const now = performance.now();
  // 0 for an unhurried turn, 1 for a fast flick.
  const speed = Math.min(1, Math.max(0, (700 - (now - last)) / 500));
  last = now;

  if (!paper) {
    paper = c.createBuffer(1, Math.round(c.sampleRate * 0.7), c.sampleRate);
    const d = paper.getChannelData(0);
    // Slightly brown noise: softer and more like paper than plain hiss.
    let b = 0;
    for (let i = 0; i < d.length; i++) {
      b = 0.86 * b + 0.14 * (Math.random() * 2 - 1);
      d[i] = b * 2.4;
    }
  }

  const t = c.currentTime;
  const dur = 0.5 - speed * 0.3;
  const src = c.createBufferSource();
  src.buffer = paper;
  src.playbackRate.value = 1 + speed * 0.7;

  const band = c.createBiquadFilter();
  band.type = "bandpass";
  band.Q.value = 0.7;
  const f = 1 + speed * 0.8;
  band.frequency.setValueAtTime(700 * f, t);
  band.frequency.exponentialRampToValueAtTime(2600 * f, t + dur * 0.55);
  band.frequency.exponentialRampToValueAtTime(1400 * f, t + dur);

  const gain = c.createGain();
  const peak = 0.22 - speed * 0.08;
  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.exponentialRampToValueAtTime(peak * 0.5, t + 0.04);
  gain.gain.exponentialRampToValueAtTime(peak, t + dur * 0.5);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);

  src.connect(band).connect(gain).connect(c.destination);
  src.start(t);
  src.stop(t + dur + 0.05);
}

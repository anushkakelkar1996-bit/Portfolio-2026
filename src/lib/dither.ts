// Atkinson dithering: the trick Bill Atkinson wrote for MacPaint so a screen
// with only black and white pixels could show photographs.
//
// Each pixel snaps to black or white, and the "mistake" (how far it was from
// the real grey) is shared with six neighbours ahead of it. Atkinson only
// passes on 6/8 of the error, so pure highlights and shadows stay clean
// instead of filling with noise. That missing quarter is the whole look.

export type DitherOptions = {
  contrast: number; // 1 = unchanged
  brightness: number; // -100..100
};

// Turns RGBA pixels into a 1-bit map (1 = ink, 0 = paper).
export function atkinson(src: ImageData, { contrast, brightness }: DitherOptions): Uint8Array {
  const { width: w, height: h, data } = src;
  const lum = new Float32Array(w * h);
  for (let i = 0, p = 0; p < lum.length; i += 4, p++) {
    // Perceived brightness, then contrast around mid-grey.
    const y = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
    lum[p] = (y - 128) * contrast + 128 + brightness;
  }

  const out = new Uint8Array(w * h);
  const spread = [
    [1, 0],
    [2, 0],
    [-1, 1],
    [0, 1],
    [1, 1],
    [0, 2],
  ];
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const p = y * w + x;
      const old = lum[p];
      const next = old < 128 ? 0 : 255;
      out[p] = next === 0 ? 1 : 0;
      const err = (old - next) / 8;
      for (const [dx, dy] of spread) {
        const nx = x + dx;
        const ny = y + dy;
        if (nx >= 0 && nx < w && ny < h) lum[ny * w + nx] += err;
      }
    }
  }
  return out;
}

// Paints a 1-bit map into a canvas at one canvas pixel per dot.
export function paint(
  canvas: HTMLCanvasElement,
  bits: Uint8Array,
  w: number,
  h: number,
  ink: string,
  paper: string,
) {
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;
  const img = ctx.createImageData(w, h);
  const a = hex(ink);
  const b = hex(paper);
  for (let p = 0, i = 0; p < bits.length; p++, i += 4) {
    const c = bits[p] ? a : b;
    img.data[i] = c[0];
    img.data[i + 1] = c[1];
    img.data[i + 2] = c[2];
    img.data[i + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
}

// Draws an image scaled down to `cols` dots wide and returns its pixels.
export function sample(img: CanvasImageSource & { width: number; height: number }, cols: number): ImageData {
  const w = Math.max(1, Math.round(cols));
  const h = Math.max(1, Math.round((img.height / img.width) * w));
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d", { willReadFrequently: true })!;
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(img, 0, 0, w, h);
  return ctx.getImageData(0, 0, w, h);
}

function hex(s: string): [number, number, number] {
  const n = parseInt(s.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

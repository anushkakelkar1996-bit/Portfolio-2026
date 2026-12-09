"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { atkinson, paint, sample } from "@/lib/dither";

// 1-Bit: drop in a photo, get back the kind of picture a 1984 Mac could draw.
// Everything runs in the browser; the photo never leaves the page.

const SAMPLE = "/about/reel-1-top.jpg";
const WIDTH = 720; // dots across at 1×

const INKS = [
  { id: "mac", label: "Black on white", ink: "#000000", paper: "#ffffff" },
  { id: "paper", label: "Graphite on cream", ink: "#2b2a27", paper: "#f3efe4" },
  { id: "teal", label: "Teal on white", ink: "#2f8a8a", paper: "#fcfcfb" },
] as const;

const DOTS = [1, 2, 3, 4] as const;

export function OneBit() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const file = useRef<HTMLInputElement>(null);
  const [img, setImg] = useState<HTMLImageElement | null>(null);
  const [src, setSrc] = useState(SAMPLE);
  const [contrast, setContrast] = useState(1.15);
  const [brightness, setBrightness] = useState(0);
  const [dot, setDot] = useState<(typeof DOTS)[number]>(2);
  const [inkId, setInkId] = useState<(typeof INKS)[number]["id"]>("mac");
  const [peek, setPeek] = useState(false);
  const [over, setOver] = useState(false);
  const [info, setInfo] = useState<{ w: number; h: number; ink: number } | null>(null);

  const ink = INKS.find((i) => i.id === inkId)!;

  // Load whichever photo is current.
  useEffect(() => {
    const i = new Image();
    i.onload = () => setImg(i);
    i.src = src;
  }, [src]);

  // Re-dither whenever anything changes.
  useEffect(() => {
    if (!img || !canvas.current) return;
    const px = sample(img, WIDTH / dot);
    const bits = atkinson(px, { contrast, brightness });
    paint(canvas.current, bits, px.width, px.height, ink.ink, ink.paper);
    let n = 0;
    for (const b of bits) n += b;
    setInfo({ w: px.width, h: px.height, ink: Math.round((n / bits.length) * 100) });
  }, [img, contrast, brightness, dot, ink]);

  const open = useCallback((f: File | null | undefined) => {
    if (!f || !f.type.startsWith("image/")) return;
    setSrc((old) => {
      if (old.startsWith("blob:")) URL.revokeObjectURL(old);
      return URL.createObjectURL(f);
    });
  }, []);

  // Paste a photo straight from the clipboard.
  useEffect(() => {
    const onPaste = (e: ClipboardEvent) => {
      const item = [...(e.clipboardData?.items ?? [])].find((i) => i.type.startsWith("image/"));
      if (item) open(item.getAsFile());
    };
    window.addEventListener("paste", onPaste);
    return () => window.removeEventListener("paste", onPaste);
  }, [open]);

  // Save at a size where each dot is a crisp square, not a blur.
  const save = () => {
    const c = canvas.current;
    if (!c) return;
    const scale = Math.max(1, Math.round(1440 / c.width));
    const out = document.createElement("canvas");
    out.width = c.width * scale;
    out.height = c.height * scale;
    const ctx = out.getContext("2d")!;
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(c, 0, 0, out.width, out.height);
    out.toBlob((b) => {
      if (!b) return;
      const a = document.createElement("a");
      a.href = URL.createObjectURL(b);
      a.download = "1-bit.png";
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    }, "image/png");
  };

  const reset = () => {
    setContrast(1.15);
    setBrightness(0);
    setDot(2);
    setInkId("mac");
  };

  return (
    <div className="ob-tool">
      <div
        className={`ob-frame${over ? " is-over" : ""}`}
        style={{ "--paper": ink.paper, "--ar": info ? info.w / info.h : 1 } as React.CSSProperties}
        onDragOver={(e) => {
          e.preventDefault();
          setOver(true);
        }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setOver(false);
          open(e.dataTransfer.files[0]);
        }}
      >
        <button
          type="button"
          className="ob-screen"
          aria-label="Hold to see the original photo"
          onPointerDown={() => setPeek(true)}
          onPointerUp={() => setPeek(false)}
          onPointerLeave={() => setPeek(false)}
          onKeyDown={(e) => e.key === " " && setPeek(true)}
          onKeyUp={() => setPeek(false)}
        >
          <canvas ref={canvas} className="ob-canvas" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt="" className={`ob-original${peek ? " on" : ""}`} />
        </button>
        <div className="ob-drop" aria-hidden>
          Drop it here
        </div>
      </div>

      <p className="ob-status">
        {info ? (
          <>
            <span>
              {info.w} × {info.h} dots
            </span>
            <span>1 bit</span>
            <span>{info.ink}% ink</span>
            <span className="ob-hint">Hold the picture to see the original</span>
          </>
        ) : (
          <span>Developing…</span>
        )}
      </p>

      <div className="ob-controls">
        <label className="ob-field">
          <span>
            Contrast <output>{contrast.toFixed(2)}</output>
          </span>
          <input type="range" min={0.5} max={2.5} step={0.05} value={contrast} onChange={(e) => setContrast(+e.target.value)} />
        </label>
        <label className="ob-field">
          <span>
            Brightness <output>{brightness > 0 ? `+${brightness}` : brightness}</output>
          </span>
          <input type="range" min={-80} max={80} step={1} value={brightness} onChange={(e) => setBrightness(+e.target.value)} />
        </label>

        <div className="ob-field">
          <span>Dot size</span>
          <div className="ob-seg" role="radiogroup" aria-label="Dot size">
            {DOTS.map((d) => (
              <button key={d} type="button" role="radio" aria-checked={dot === d} className={dot === d ? "on" : ""} onClick={() => setDot(d)}>
                {d}×
              </button>
            ))}
          </div>
        </div>

        <div className="ob-field">
          <span>Ink</span>
          <div className="ob-inks" role="radiogroup" aria-label="Ink">
            {INKS.map((i) => (
              <button
                key={i.id}
                type="button"
                role="radio"
                aria-checked={inkId === i.id}
                aria-label={i.label}
                title={i.label}
                className={inkId === i.id ? "on" : ""}
                style={{ "--ink": i.ink, "--paper": i.paper } as React.CSSProperties}
                onClick={() => setInkId(i.id)}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="ob-actions">
        <button type="button" className="ob-btn ob-primary" onClick={() => file.current?.click()}>
          Choose a photo
        </button>
        <button type="button" className="ob-btn" onClick={save}>
          Save PNG
        </button>
        <button type="button" className="ob-btn" onClick={() => window.print()}>
          Print
        </button>
        <button type="button" className="ob-btn ob-quiet" onClick={reset}>
          Reset
        </button>
        <input ref={file} type="file" accept="image/*" hidden onChange={(e) => open(e.target.files?.[0])} />
      </div>
      <p className="ob-private">You can also drag a photo in or paste one. It stays in your browser and is never uploaded.</p>
    </div>
  );
}

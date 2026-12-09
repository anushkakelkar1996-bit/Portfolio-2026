"use client";

import { useEffect, useRef } from "react";
import { atkinson, paint, sample } from "@/lib/dither";
import "./covers.css";

// 1-Bit: the sample photo sits on a small sheet, and the dithered version
// prints over it line by line, like an old printer, then rests and repeats.
// Dithered once on load; the sweep is a CSS clip, so it costs nothing to run.

export function BitCover() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const img = new Image();
    img.onload = () => {
      if (!ref.current) return;
      const px = sample(img, 220);
      paint(ref.current, atkinson(px, { contrast: 1.15, brightness: 0 }), px.width, px.height, "#000000", "#ffffff");
    };
    img.src = "/about/reel-1-top.jpg";
  }, []);

  return (
    <div className="bit-cover">
      <div className="bit-sheet">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/about/reel-1-top.jpg" alt="" />
        <canvas ref={ref} aria-hidden />
      </div>
    </div>
  );
}

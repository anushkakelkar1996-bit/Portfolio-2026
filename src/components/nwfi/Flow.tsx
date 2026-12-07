"use client";

// A slow, grainy field of colour for each place. One small WebGL shader,
// four kinds of motion (soft blobs, a ripple swirl, long streaks, a rippling
// dot grid) and eight palettes. Pages caught mid-turn get a still CSS version
// of the same colours, so only the open pages ever run a canvas.

import { useEffect, useRef } from "react";
import { voiceLevel } from "./voice";

export const PALETTES: [string, string, string, string][] = [
  ["#3d8fc4", "#7fc8a9", "#f5b8c8", "#ffe08a"], // meadow
  ["#ef6b3a", "#f39b4a", "#f7c7b0", "#fff1e6"], // ember
  ["#f08a4b", "#f4a6c0", "#a9c6d9", "#f7d36b"], // sorbet
  ["#ef4e3e", "#f28b6e", "#f7b98f", "#fff3ea"], // coral
  ["#1f74b5", "#5fb3c7", "#bfd8b8", "#f6d36a"], // lagoon
  ["#4f6b1e", "#9aa83a", "#d9d77e", "#f6f3d8"], // moss
  ["#1e5873", "#7fb2bf", "#c9dcd9", "#efe9dc"], // tide
  ["#3a3f8f", "#8d9ee6", "#f2a5a0", "#f6efe0"], // dusk
];

// Neighbouring pages never share both motion and palette.
export function look(i: number) {
  return { palette: (i * 5) % PALETTES.length, mode: (i * 3) % 4, seed: ((i * 7.31) % 10) + 1 };
}

const VERT = `attribute vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }`;
const FRAG = `
precision highp float;
uniform vec2 res; uniform float t; uniform float seed; uniform int mode; uniform float amp;
uniform vec3 c0; uniform vec3 c1; uniform vec3 c2; uniform vec3 c3;
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p); vec2 u = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1., 0.)), u.x), mix(hash(i + vec2(0., 1.)), hash(i + vec2(1., 1.)), u.x), u.y);
}
float fbm(vec2 p){ float v = 0., a = .5; for (int i = 0; i < 4; i++) { v += a * noise(p); p *= 2.03; a *= .5; } return v; }
void main(){
  vec2 uv = gl_FragCoord.xy / res;
  vec2 p = uv; p.x *= res.x / res.y;
  float tt = t * .045;
  // While the voice speaks, the colour swells and ripples with its loudness.
  vec2 q = p * 1.5 + seed + amp * .35 * vec2(noise(p * 3. + t * .9), noise(p * 3. - t * .9));
  float v;
  if (mode == 0) {
    vec2 w = vec2(fbm(q + tt), fbm(q + vec2(5.2, 1.3) - tt));
    v = fbm(q + 2.6 * w + tt * .5);
  } else if (mode == 1) {
    vec2 d = p - vec2(.42 * res.x / res.y, .62);
    float r = length(d), a = atan(d.y, d.x);
    // Fade the angular wobble out toward the centre so it doesn't pinch into a star.
    float w = fbm(vec2(cos(a), sin(a)) * 1.4 * smoothstep(0., .35, r) + vec2(r * 2.5) + seed + tt);
    v = mix(.5 + .5 * sin(r * 15. - t * .5 + w * 5.), fbm(q + w), .5);
  } else if (mode == 2) {
    vec2 s = vec2(q.x * 3.2, q.y * .22 - tt * 1.6);
    v = fbm(s + .8 * fbm(s * 1.4 + tt));
  } else {
    // A loose grid of soft dots, bent by noise and only showing through in patches.
    vec2 bend = .22 * vec2(fbm(q + tt), fbm(q + 3.1 - tt));
    vec2 g = (p + bend) * 7.; vec2 f = fract(g) - .5; vec2 id = floor(g) / 7.;
    float wave = .5 + .5 * sin(length(id - vec2(.55, .25)) * 11. - t * .7 + fbm(id * 3. + seed) * 3.);
    float dotm = smoothstep(.5, .08, length(f * vec2(1., 1.25))) * smoothstep(.26, .58, fbm(q * .8 + tt * 2.));
    v = mix(fbm(q * 1.2 + tt), wave, dotm * .7);
  }
  vec3 col = mix(c0, c1, smoothstep(.18, .46, v));
  col = mix(col, c2, smoothstep(.42, .62, v));
  col = mix(col, c3, smoothstep(.6, .82, v));
  col += amp * .07;
  col += (hash(gl_FragCoord.xy + fract(t * 7.) * 91.) - .5) * .11;
  gl_FragColor = vec4(col, 1.);
}`;

const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);

// The still version: blurred blobs of the same four colours.
export function stillFlow(i: number) {
  const { palette } = look(i);
  const [a, b, c, d] = PALETTES[palette];
  return [
    `radial-gradient(40% 30% at 70% 30%, ${d}, transparent 70%)`,
    `radial-gradient(45% 35% at 25% 65%, ${c}, transparent 70%)`,
    `radial-gradient(60% 40% at 60% 85%, ${b}, transparent 75%)`,
    a,
  ].join(",");
}

export function Flow({ index, live }: { index: number; live: boolean }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = ref.current;
    if (!live || !box) return;
    // A fresh canvas per run: a context that has been released can't be reused.
    const canvas = document.createElement("canvas");
    canvas.setAttribute("aria-hidden", "true");
    box.appendChild(canvas);
    const gl = canvas.getContext("webgl", { antialias: false, premultipliedAlpha: false });
    if (!gl) return () => canvas.remove();
    const { palette, mode, seed } = look(index);

    const sh = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return () => canvas.remove();
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const u = (n: string) => gl.getUniformLocation(prog, n);
    PALETTES[palette].forEach((hex, k) => gl.uniform3fv(u(`c${k}`), rgb(hex)));
    gl.uniform1f(u("seed"), seed);
    gl.uniform1i(u("mode"), mode);

    const fit = () => {
      // Drawn at one pixel per CSS pixel: the colour is soft anyway, and the
      // grain reads better slightly coarse.
      const w = Math.max(1, Math.round(canvas.clientWidth));
      const h = Math.max(1, Math.round(canvas.clientHeight));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
      gl.uniform2f(u("res"), w, h);
    };
    const ro = new ResizeObserver(fit);
    ro.observe(canvas);
    fit();

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Time runs faster while the voice speaks, so the motion quickens without jumping.
    let clock = seed * 9;
    let amp = 0;
    let raf = 0;
    let last = 0;
    const draw = (now: number) => {
      raf = reduced ? 0 : requestAnimationFrame(draw);
      if (now - last < 33) return; // ~30fps is plenty for something this slow
      const dt = last ? Math.min(0.1, (now - last) / 1000) : 0;
      last = now;
      amp += ((reduced ? 0 : voiceLevel()) - amp) * 0.3;
      clock += dt * (1 + amp * 4);
      gl.uniform1f(u("amp"), amp);
      gl.uniform1f(u("t"), clock);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      canvas.classList.add("is-on");
    };
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      gl.getExtension("WEBGL_lose_context")?.loseContext();
      canvas.remove();
    };
  }, [index, live]);

  return (
    <div className="nw-flow" ref={ref} style={{ background: stillFlow(index) }} />
  );
}

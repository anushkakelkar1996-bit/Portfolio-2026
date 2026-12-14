/* eslint-disable */
// @ts-nocheck
"use client";
// A small shim so the design canvas's component logic runs as React state.
// Each canvas component is a class with renderVals(); setState re-renders.
import { useReducer, useState } from "react";

export class DCLogic {
  props: any;
  state: any = {};
  _r?: () => void;
  constructor(p: any) {
    this.props = p || {};
  }
  setState(patch: any) {
    this.state = { ...this.state, ...(typeof patch === "function" ? patch(this.state) : patch) };
    this._r?.();
  }
}

export function useDC(Cls: any, props: any) {
  const [, force] = useReducer((x: number) => x + 1, 0);
  const [L0, setL] = useState(() => new Cls(props));
  // Fast Refresh keeps old state but swaps in a new class: start fresh then.
  const L = L0 instanceof Cls ? L0 : new Cls(props);
  if (L !== L0) setL(L);
  L.props = props;
  L._r = force;
  return L.renderVals();
}

// "a: b; c-d: e" -> { a: "b", cD: "e" }
const cache = new Map<string, Record<string, string>>();
export function sx(css: string) {
  let o = cache.get(css);
  if (o) return o;
  o = {};
  for (const decl of css.split(";")) {
    const i = decl.indexOf(":");
    if (i < 0) continue;
    const k = decl.slice(0, i).trim();
    const val = decl.slice(i + 1).trim();
    if (!k) continue;
    o[k.startsWith("--") ? k : k.replace(/-([a-z])/g, (_, c) => c.toUpperCase())] = val;
  }
  if (cache.size < 2000) cache.set(css, o);
  return o;
}

// prefix every class in a runtime class string: pc("hf-", "st on") -> "hf-st hf-on"
export function pc(prefix: string, cls: string) {
  return String(cls).split(/\s+/).filter(Boolean).map((c) => prefix + c).join(" ");
}

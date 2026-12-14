/* eslint-disable */
// @ts-nocheck
"use client";
// Runs the design canvas's component logic as React state, with the canvas's
// mount and unmount hooks (the autoplay films use them).
import { useEffect, useReducer, useState } from "react";

export class DCLogic {
  props: any;
  state: any = {};
  _r?: () => void;
  constructor(p: any) {
    this.props = p || {};
  }
  setState(patch: any, cb?: () => void) {
    this.state = { ...this.state, ...(typeof patch === "function" ? patch(this.state) : patch) };
    this._r?.();
    cb?.();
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
  useEffect(() => {
    L.componentDidMount?.();
    return () => L.componentWillUnmount?.();
  }, [L]);
  return L.renderVals();
}

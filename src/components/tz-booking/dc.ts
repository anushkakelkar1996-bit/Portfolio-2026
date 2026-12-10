/* eslint-disable */
// @ts-nocheck
"use client";
// Runs the design canvas's component logic as React state, with the
// canvas lifecycle (componentDidMount / componentWillUnmount).
import { useEffect, useReducer, useState } from "react";
export { sx } from "@/components/hcp-funding/dc";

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
    if (cb) setTimeout(cb, 0);
  }
}

export function useDC(Cls: any, props: any) {
  const [, force] = useReducer((x: number) => x + 1, 0);
  const [L] = useState(() => new Cls(props));
  L.props = props;
  L._r = force;
  useEffect(() => {
    L.componentDidMount?.();
    return () => L.componentWillUnmount?.();
  }, []);
  return L.renderVals();
}

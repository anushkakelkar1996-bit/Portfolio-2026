"use client";

import { useEffect } from "react";
import { boot } from "@/lib/boot";

// Marks the visit as started after the first page hydrates. Runs in the root
// layout, which stays mounted across page changes, so it fires once per load.
export function Booted() {
  useEffect(() => {
    boot.hydrated = true;
  }, []);
  return null;
}

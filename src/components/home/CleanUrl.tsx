"use client";

import { useEffect } from "react";

// Links like /#housecall (case-study Back links, sidebar) still jump to their
// card, but the address bar settles back to the bare domain.
export function CleanUrl() {
  useEffect(() => {
    const clean = () => {
      const id = decodeURIComponent(location.hash.slice(1));
      if (!id) return;
      document.getElementById(id)?.scrollIntoView({ block: "start" });
      history.replaceState(history.state, "", location.pathname + location.search);
    };
    clean();
    window.addEventListener("hashchange", clean);
    return () => window.removeEventListener("hashchange", clean);
  }, []);
  return null;
}

"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Media } from "@/components/home/Mockups";
import { playIntro, pieces, type Piece } from "@/content/play";

// The Playground: pieces scattered on a dotted canvas. Each can be picked up
// and moved; a click without a drag opens its write-up. On phones the canvas
// becomes a plain column and nothing drags.

type Offset = { x: number; y: number };

export function Canvas() {
  const [offsets, setOffsets] = useState<Record<string, Offset>>({});
  const [order, setOrder] = useState<string[]>(pieces.map((p) => p.id));
  const [held, setHeld] = useState<string | null>(null);
  const [open, setOpen] = useState<Piece | null>(null);
  const drag = useRef<{
    id: string;
    sx: number;
    sy: number;
    ox: number;
    oy: number;
    moved: boolean;
  } | null>(null);

  const down = (p: Piece) => (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.button !== 0) return;
    const o = offsets[p.id] ?? { x: 0, y: 0 };
    drag.current = {
      id: p.id,
      sx: e.clientX,
      sy: e.clientY,
      ox: o.x,
      oy: o.y,
      moved: false,
    };
    setOrder((ids) => [...ids.filter((i) => i !== p.id), p.id]);
    // Phones: let the page scroll, treat it as a tap.
    if (!window.matchMedia("(min-width: 821px)").matches) return;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const move = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d || !window.matchMedia("(min-width: 821px)").matches) return;
    const dx = e.clientX - d.sx;
    const dy = e.clientY - d.sy;
    if (!d.moved && Math.hypot(dx, dy) < 4) return;
    if (!d.moved) setHeld(d.id);
    d.moved = true;
    setOffsets((o) => ({ ...o, [d.id]: { x: d.ox + dx, y: d.oy + dy } }));
  };

  const up = (p: Piece) => () => {
    const d = drag.current;
    drag.current = null;
    setHeld(null);
    if (d && !d.moved) setOpen(p);
  };

  return (
    <>
      <div className="pg-canvas">
        <header className="pg-head">
          <svg
            className="pg-ico"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect x="7" y="3" width="14" height="14" rx="3" />
            <path d="M17 21H6a3 3 0 0 1-3-3V7" />
            <circle cx="12" cy="8" r="1.4" />
            <path d="m21 13-3.5-3.5L11 16" />
          </svg>
          <h1>Playground</h1>
          <p>{playIntro}</p>
        </header>

        <ul className="pg-pieces">
          {pieces.map((p) => {
            const o = offsets[p.id] ?? { x: 0, y: 0 };
            return (
              <li
                key={p.id}
                className={`pg-piece${held === p.id ? " held" : ""}`}
                style={
                  {
                    "--x": `${p.x}%`,
                    "--y": `${p.y}%`,
                    "--w": `${p.w}%`,
                    "--tilt": `${p.tilt}deg`,
                    "--dx": `${o.x}px`,
                    "--dy": `${o.y}px`,
                    zIndex: order.indexOf(p.id) + 1,
                  } as React.CSSProperties
                }
              >
                <button
                  type="button"
                  className="pg-print"
                  aria-label={`${p.title}: read about it`}
                  onPointerDown={down(p)}
                  onPointerMove={move}
                  onPointerUp={up(p)}
                  onPointerCancel={() => {
                    drag.current = null;
                    setHeld(null);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setOpen(p);
                    }
                  }}
                >
                  <Media mock={p.mock} ratio="4 / 3" />
                </button>
                <p className="pg-cap">{p.caption}</p>
              </li>
            );
          })}
        </ul>
        <p className="pg-hint" aria-hidden="true">
          Drag things around. Click one to read about it.
        </p>
      </div>
      {open && <Sheet piece={open} onClose={() => setOpen(null)} />}
    </>
  );
}

// The write-up: slides in from the right over a soft scrim.
function Sheet({ piece, onClose }: { piece: Piece; onClose: () => void }) {
  const close = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const before = document.activeElement as HTMLElement | null;
    close.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      before?.focus();
    };
  }, [onClose]);

  const w = piece.writeup;
  // Portalled to <body> so it sits above the sticky nav; wrapped in .home so
  // the mockup inside keeps its styles.
  return createPortal(
    <div className="home play pg-portal">
      <div className="pg-sheet-wrap" onClick={onClose}>
        <aside
          className="pg-sheet"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pg-sheet-h"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="pg-sheet-top">
            <span className="pg-kind">
              {piece.building ? "Building now" : piece.kind}
            </span>
            <button
              ref={close}
              type="button"
              className="pg-close"
              onClick={onClose}
              aria-label="Close"
            >
              <svg
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M4 4l8 8M12 4l-8 8" />
              </svg>
            </button>
          </div>
          <h2 id="pg-sheet-h">{piece.title}</h2>
          <div className="pg-sheet-media">
            <Media mock={piece.mock} ratio="4 / 3" />
          </div>
          <dl className="pg-notes">
            <dt>Why I made it</dt>
            <dd>{w.why}</dd>
            <dt>What I built</dt>
            <dd>{w.built}</dd>
            <dt>What I&rsquo;d change</dt>
            <dd>{w.change}</dd>
          </dl>
          {w.links.length > 0 && (
            <div className="pg-links">
              {w.links.map((l) => (
                <Link key={l.href} href={l.href} className="pg-link">
                  {l.label}
                  <svg
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M6 3h7v7M13 3 4 12" />
                  </svg>
                </Link>
              ))}
            </div>
          )}
        </aside>
      </div>
    </div>,
    document.body,
  );
}

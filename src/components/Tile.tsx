"use client";

import Link from "next/link";
import { useRef } from "react";
import type { ArtifactKind, Shape, Tone } from "@/content/types";
import { Artifact } from "./Artifact";
import { Emph } from "./Emph";

export type TileItem = {
  key: string;
  href?: string;
  title: string; // project name
  tagline: string; // the outcome, shown first
  tone: Tone;
  shape: Shape;
  artifact: ArtifactKind;
  tags: string[];
};

// One project in the grid. On hover: a soft light follows the cursor, the
// artifact lifts, its callouts drift outward, the corner arrow turns.
// The pointer position goes straight into CSS variables (no re-renders).
export function Tile({ item, index }: { item: TileItem; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [left, right] = item.tags;

  const onPointerMove = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  const body = (
    <>
      <div
        ref={ref}
        onPointerMove={onPointerMove}
        className={`relative grid place-items-center overflow-hidden rounded-(--radius-tile) bg-tile transition-colors duration-(--dur-slow) group-hover:bg-tile-hover ${
          item.shape === "wide" ? "aspect-[4/3] md:aspect-[2/1]" : "aspect-square"
        }`}
      >
        {/* Cursor light */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 motion-reduce:hidden"
          style={{
            background:
              "radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), rgb(255 255 255 / 0.7), transparent 60%)",
          }}
        />

        <Artifact kind={item.artifact} tone={item.tone} wide={item.shape === "wide"} />

        {/* Callouts: the tags, pinned to the artifact's corners */}
        {left && (
          <span
            aria-hidden="true"
            className="absolute top-[18%] left-[9%] rounded-lg bg-raised px-2.5 py-1.5 text-[0.75rem] text-fg shadow-(--shadow-pill) transition-[translate] duration-500 ease-out group-hover:-translate-x-1.5 group-hover:-translate-y-1 motion-reduce:transition-none"
          >
            {left}
          </span>
        )}
        {right && (
          <span
            aria-hidden="true"
            className="absolute right-[9%] bottom-[20%] flex items-center gap-1.5 rounded-lg bg-raised px-2.5 py-1.5 text-[0.75rem] text-fg shadow-(--shadow-pill) transition-[translate] duration-500 ease-out group-hover:translate-x-1.5 group-hover:translate-y-1 motion-reduce:transition-none"
          >
            <span className="size-1.5 rounded-full bg-moss" />
            {right}
          </span>
        )}

        {/* Corner arrow: points up-right at rest, turns to point right */}
        {item.href && (
          <span
            aria-hidden="true"
            className="absolute bottom-4 left-4 grid size-8 place-items-center rounded-full bg-raised text-fg shadow-[0_1px_2px_rgb(23_23_23/0.08)] transition-colors duration-(--dur-slow) group-hover:bg-fg group-hover:text-surface"
          >
            <svg
              viewBox="0 0 16 16"
              width="14"
              height="14"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="-rotate-45 transition-transform duration-(--dur-slow) ease-out group-hover:rotate-0 motion-reduce:transition-none"
            >
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </span>
        )}
      </div>

      <div className="mt-3.5 px-1">
        <h3 className="text-title text-fg">
          <Emph text={item.tagline} />
        </h3>
        <p className="mt-0.5 text-caption text-fg-muted">
          <Emph text={item.title} />
          {item.tags.length > 0 && <span> · {item.tags.join(", ")}</span>}
        </p>
      </div>
    </>
  );

  return (
    <li
      data-reveal
      className={item.shape === "wide" ? "md:col-span-2" : ""}
      // Second column trails the first slightly as rows scroll in
      style={{ "--reveal-delay": `${(index % 2) * 90}ms` } as React.CSSProperties}
    >
      {item.href ? (
        <Link href={item.href} className="group block rounded-(--radius-tile)">
          {body}
        </Link>
      ) : (
        <div className="group">{body}</div>
      )}
    </li>
  );
}

export function TileGrid({ items }: { items: TileItem[] }) {
  return (
    <ul className="grid gap-x-5 gap-y-10 md:grid-cols-2">
      {items.map((item, i) => (
        <Tile key={item.key} item={item} index={i} />
      ))}
    </ul>
  );
}

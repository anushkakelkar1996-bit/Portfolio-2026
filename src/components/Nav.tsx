"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { site } from "@/lib/site";
import { Monogram } from "./Monogram";

const items = [
  { label: "Work", href: "/" },
  { label: "Play", href: "/play" },
  { label: "About", href: "/about" },
];

// Sticky nav. A highlight slides under whichever link you point at, and
// rests on the current page. Once you scroll, the pill picks up a shadow.
export function Nav() {
  const pathname = usePathname();
  const current = pathname.startsWith("/work") ? "/" : pathname;
  const [hovered, setHovered] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [box, setBox] = useState<{ left: number; width: number } | null>(null);
  const refs = useRef<Record<string, HTMLAnchorElement | null>>({});

  const target = hovered ?? current;

  useEffect(() => {
    const el = refs.current[target];
    setBox(el ? { left: el.offsetLeft, width: el.offsetWidth } : null);
  }, [target]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-30 h-(--nav-h)">
      {/* Progressive blur: content softly dissolves as it scrolls under the
          nav, strongest at the top edge and fading to nothing below. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -bottom-6 -z-10 bg-surface/70 backdrop-blur-md [mask-image:linear-gradient(to_bottom,black_45%,transparent)]"
      />
      <div className="mx-auto grid h-full max-w-page grid-cols-[1fr_auto_1fr] items-center px-gutter">
        <Link href="/" aria-label={`Ak, ${site.name}, home`} className="w-fit text-[1.625rem]">
          <Monogram className="font-normal" />
        </Link>

        <nav
          aria-label="Main"
          onMouseLeave={() => setHovered(null)}
          className={`relative flex rounded-full p-1 transition-[background-color,box-shadow] duration-(--dur-slow) ${
            scrolled ? "bg-raised/85 shadow-(--shadow-pill) backdrop-blur-md" : "bg-tile"
          }`}
        >
          {box && (
            <span
              aria-hidden="true"
              className="absolute top-1 bottom-1 rounded-full bg-raised shadow-[0_1px_2px_rgb(23_23_23/0.08)] transition-[left,width] duration-(--dur-slow) ease-out motion-reduce:transition-none"
              style={{ left: box.left, width: box.width }}
            />
          )}
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              ref={(el) => {
                refs.current[item.href] = el;
              }}
              onMouseEnter={() => setHovered(item.href)}
              onFocus={() => setHovered(item.href)}
              onBlur={() => setHovered(null)}
              aria-current={item.href === current ? "page" : undefined}
              className="relative rounded-full px-3.5 py-1.5 text-ui text-fg-muted transition-colors duration-(--dur-ui) hover:text-fg aria-[current=page]:text-fg"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

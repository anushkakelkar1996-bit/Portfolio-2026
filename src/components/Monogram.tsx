// "Ak" set in Newsreader italic, light. A typographic mark for now; a
// hand-drawn version can replace the text later without changing callers.
export function Monogram({ className = "font-light" }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-block italic leading-none tracking-[-0.04em] ${className}`}
      style={{ fontFamily: "var(--font-newsreader-italic), var(--font-serif)" }}
    >
      Ak
    </span>
  );
}

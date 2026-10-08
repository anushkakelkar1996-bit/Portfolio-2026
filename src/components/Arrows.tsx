// Two arrows, two meanings. Internal: a flat arrow that nudges sideways,
// "this continues here". External: a small diagonal that nudges up and out,
// "this leaves the site". Both are decorative; the link text carries meaning.

const base =
  "inline-block shrink-0 transition-transform duration-(--dur-ui) ease-soft motion-reduce:transition-none";

export function ArrowInternal({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      width="14"
      height="14"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`${base} group-hover:translate-x-[3px] group-focus-visible:translate-x-[3px] ${className}`}
    >
      <path d="M2 8h11M9 4l4 4-4 4" />
    </svg>
  );
}

export function ArrowExternal({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 12 12"
      width="10"
      height="10"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`${base} group-hover:translate-x-[2px] group-hover:-translate-y-[2px] group-focus-visible:translate-x-[2px] group-focus-visible:-translate-y-[2px] ${className}`}
    >
      <path d="M3 9l6-6M4.5 3H9v4.5" />
    </svg>
  );
}

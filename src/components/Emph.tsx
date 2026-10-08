import { Fragment } from "react";

// Renders "make them _legible_ enough" with "legible" in italic.
// One italic word per headline is the rule; this keeps it in the copy,
// where you can see it, instead of in markup.
export function Emph({ text }: { text: string }) {
  const parts = text.split(/_([^_]+)_/);
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? <em key={i}>{part}</em> : <Fragment key={i}>{part}</Fragment>,
      )}
    </>
  );
}

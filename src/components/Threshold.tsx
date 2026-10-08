import { Monogram } from "./Monogram";

// One full screen of atmosphere before the work. The only place on the
// site with light, blur, and grain. The background is a placeholder
// gradient; a real blurred photo or slow video becomes another layer under
// .atmos__grain later.
export function Threshold() {
  return (
    <section aria-label="Intro" className="atmos atmos--light h-[calc(100svh-var(--bar-h))]">
      <div className="atmos__light" aria-hidden="true" />
      <div className="atmos__grain" aria-hidden="true" />

      <a
        href="#work"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[clamp(6rem,18vw,11rem)] text-ink transition-transform duration-(--dur-slow) ease-soft hover:scale-[1.03] motion-reduce:transition-none"
      >
        <Monogram className="font-normal" />
        <span className="sr-only">Skip the intro and go to the work</span>
      </a>

      <p
        aria-hidden="true"
        className="meta absolute bottom-6 left-1/2 -translate-x-1/2 text-ink/70"
      >
        Scroll
      </p>
    </section>
  );
}

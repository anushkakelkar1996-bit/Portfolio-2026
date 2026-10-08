import { site } from "@/lib/site";
import { Emph } from "./Emph";

// The only place with atmosphere. Everything below the hero is flat paper.
// The background is a placeholder gradient; a real photo or slow video
// slots in as another layer under .atmos__scrim later.
export function Hero() {
  return (
    <header className="atmos on-dark text-cream">
      <div className="atmos__light" aria-hidden="true" />
      <div className="atmos__scrim" aria-hidden="true" />
      <div className="atmos__grain" aria-hidden="true" />

      <div className="mx-auto flex min-h-[72svh] max-w-page flex-col justify-end px-gutter pt-24 pb-10 md:min-h-[78svh] md:pb-16">
        <p className="meta mb-4 text-cream/80">{site.role}</p>
        <h1 className="text-display font-light">{site.name}</h1>
        <p className="text-lede mt-6 max-w-[32rem] text-cream/90">
          <Emph text={site.positioning} />
        </p>
      </div>
    </header>
  );
}

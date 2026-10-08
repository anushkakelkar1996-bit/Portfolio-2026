import type { ArtifactKind, Tone } from "@/content/types";

// Placeholder product artifacts: quiet wireframes of a desktop window, a
// phone, or a UI panel, so the grid reads as designed before real
// screenshots exist. Replace with next/image inside the same frame later.

const tint: Record<Tone, string> = {
  moss: "bg-moss/20",
  sage: "bg-sage/30",
  kraft: "bg-kraft/35",
};

const Line = ({ w, strong = false }: { w: string; strong?: boolean }) => (
  <span
    className={`block h-1.5 rounded-full ${strong ? "bg-fg/15" : "bg-fg/[0.07]"}`}
    style={{ width: w }}
  />
);

function Desktop({ tone }: { tone: Tone }) {
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-1.5 border-b border-rule px-3 py-2.5">
        {[0, 1, 2].map((i) => (
          <span key={i} className="size-2 rounded-full bg-fg/10" />
        ))}
        <span className="mx-auto h-3 w-1/3 rounded-full bg-fg/[0.05]" />
      </div>
      <div className="grid flex-1 grid-cols-[28%_1fr] gap-4 p-4">
        <div className="flex flex-col gap-2.5 pt-1">
          <Line w="70%" strong />
          <Line w="85%" />
          <Line w="60%" />
          <Line w="75%" />
        </div>
        <div className="flex flex-col gap-3">
          <div className={`flex-1 rounded-lg ${tint[tone]}`} />
          <Line w="55%" strong />
          <Line w="80%" />
        </div>
      </div>
    </div>
  );
}

function Phone({ tone }: { tone: Tone }) {
  return (
    <div className="flex h-full flex-col gap-3 p-3.5 pt-3">
      <span className="mx-auto h-1.5 w-1/3 rounded-full bg-fg/10" />
      <Line w="50%" strong />
      <div className={`h-[38%] rounded-xl ${tint[tone]}`} />
      <Line w="80%" />
      <Line w="65%" />
      <div className="mt-auto flex gap-2">
        <span className="h-7 flex-1 rounded-full bg-fg/[0.06]" />
        <span className="h-7 flex-1 rounded-full bg-fg/80" />
      </div>
    </div>
  );
}

function Panel({ tone }: { tone: Tone }) {
  const bars = [40, 65, 50, 85, 60, 75];
  return (
    <div className="flex h-full flex-col gap-4 p-4">
      <div className="flex items-center justify-between">
        <Line w="40%" strong />
        <span className="flex h-4 w-7 items-center rounded-full bg-moss/80 p-0.5">
          <span className="ml-auto size-3 rounded-full bg-raised" />
        </span>
      </div>
      <div className="flex flex-1 items-end gap-2">
        {bars.map((h, i) => (
          <span
            key={i}
            className={`flex-1 rounded-md ${i === 3 ? "bg-moss/70" : tint[tone]}`}
            style={{ height: `${h}%` }}
          />
        ))}
      </div>
      <div className="flex flex-col gap-2">
        <Line w="75%" />
        <Line w="50%" />
      </div>
    </div>
  );
}

// Square tiles size the artifact by width. Wide tiles (2:1) size it by
// height, or a tall artifact would overflow the tile.
const frame: Record<
  ArtifactKind,
  { square: string; wide: string; shape: string }
> = {
  desktop: {
    square: "w-[78%]",
    wide: "h-[74%]",
    shape: "aspect-[16/10] rounded-(--radius-artifact)",
  },
  phone: {
    square: "w-[38%]",
    wide: "h-[86%]",
    shape: "aspect-[9/18] rounded-[22px]",
  },
  panel: {
    square: "w-[62%]",
    wide: "h-[72%]",
    shape: "aspect-[5/4] rounded-(--radius-artifact)",
  },
};

// Fills its (relatively positioned) tile and centers the artifact. The
// absolute flex box gives the artifact's percentage height a definite
// height to resolve against; a grid cell sized "auto" would not.
export function Artifact({
  kind,
  tone,
  wide,
}: {
  kind: ArtifactKind;
  tone: Tone;
  wide?: boolean;
}) {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 flex items-center justify-center"
    >
      <div
        className={`overflow-hidden bg-raised shadow-(--shadow-artifact) transition-[translate,scale,box-shadow] duration-500 ease-out group-hover:-translate-y-1.5 group-hover:scale-[1.02] group-hover:shadow-(--shadow-artifact-lift) motion-reduce:transition-none ${frame[kind].shape} ${wide ? frame[kind].wide : frame[kind].square}`}
      >
        {kind === "desktop" && <Desktop tone={tone} />}
        {kind === "phone" && <Phone tone={tone} />}
        {kind === "panel" && <Panel tone={tone} />}
      </div>
    </div>
  );
}

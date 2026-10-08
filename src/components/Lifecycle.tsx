// Five silhouettes of a poppy's life cycle, bud to dispersal. Each maps to
// one part of a case study. Drawn on a 24 x 32 grid: stems are strokes,
// everything else is filled, all in currentColor so state is just color.

const leaf = "M12 25C9.5 24.5 7.5 22.5 7 20c2.5.3 4.3 2 5 5Z";

const stages = [
  // 0. Bud: setup
  <>
    <path d="M12 31c0-6 .5-12 0-16" className="stem" />
    <path d={leaf} />
    <path d="M12 4.5c2.6 2.5 3.4 6.3 0 10.5-3.4-4.2-2.6-8 0-10.5Z" />
  </>,
  // 1. Bloom: the real problem
  <>
    <path d="M12 31V15" className="stem" />
    <path d={leaf} />
    <path d="M12 15c-4.5 0-7.5-3.5-7.5-8 3 .5 5.5 2.5 7.5 5Z" />
    <path d="M12 15c4.5 0 7.5-3.5 7.5-8-3 .5-5.5 2.5-7.5 5Z" />
    <path d="M12 12c-2-3-1.8-6 0-8 1.8 2 2 5 0 8Z" />
  </>,
  // 2. Petals falling: constraints
  <>
    <path d="M12 31V14" className="stem" />
    <path d={leaf} />
    <ellipse cx="12" cy="11" rx="2.6" ry="3.2" />
    <path d="M13.5 12.5c3.5 0 5.5 2.5 5 5.5-2.5-1-4.5-3-5-5.5Z" />
    <path d="M16.5 23.5c1.8-1 3.6-.4 4 1.4-1.8 1-3.6.4-4-1.4Z" />
  </>,
  // 3. Seed pod: decisions
  <>
    <path d="M12 31V15" className="stem" />
    <path d={leaf} />
    <ellipse cx="12" cy="10.5" rx="3.6" ry="4.6" />
    <path d="M8.4 5.6l1.8 1.2L12 5.4l1.8 1.4 1.8-1.2" className="stem" />
  </>,
  // 4. Dispersal: outcome
  <>
    <path d="M12 31c0-7 0-13 .5-16.2" className="stem" />
    <path d={leaf} />
    <g transform="rotate(40 13 10.5)">
      <ellipse cx="13" cy="10.5" rx="3.4" ry="4.4" />
      <path d="M9.6 6l1.6 1L13 5.8 14.8 7l1.6-1" className="stem" />
    </g>
    <circle cx="20" cy="12" r=".9" />
    <circle cx="21.6" cy="16" r=".9" />
    <circle cx="18.8" cy="18.6" r=".9" />
    <circle cx="22" cy="21.6" r=".9" />
  </>,
];

export function LifecycleIcon({
  stage,
  className = "",
}: {
  stage: number;
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 32"
      width="18"
      height="24"
      fill="currentColor"
      className={`[&_.stem]:fill-none [&_.stem]:stroke-current [&_.stem]:[stroke-width:1.3] [&_.stem]:[stroke-linecap:round] [&_.stem]:[stroke-linejoin:round] ${className}`}
    >
      {stages[stage]}
    </svg>
  );
}

export const LIFECYCLE_COUNT = stages.length;

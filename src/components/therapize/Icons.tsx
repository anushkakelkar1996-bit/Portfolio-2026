// A small 1.5px-stroke icon set for the Therapize screens, drawn on a 24 grid
// so every screen uses the same icon language instead of text glyphs.

type P = { s?: number; className?: string };

const base = (s: number, className?: string) => ({
  width: s,
  height: s,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  className: `ic ${className ?? ""}`,
  "aria-hidden": true,
});

export const IcBack = ({ s = 20, className }: P) => (
  <svg {...base(s, className)}>
    <path d="M15 5l-7 7 7 7" />
  </svg>
);
export const IcChev = ({ s = 16, className }: P) => (
  <svg {...base(s, className)}>
    <path d="M9 6l6 6-6 6" />
  </svg>
);
export const IcCheck = ({ s = 16, className }: P) => (
  <svg {...base(s, className)}>
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
);
export const IcPlay = ({ s = 14, className }: P) => (
  <svg {...base(s, className)}>
    <path d="M8 5.5v13l10-6.5z" fill="currentColor" />
  </svg>
);
export const IcLock = ({ s = 14, className }: P) => (
  <svg {...base(s, className)}>
    <rect x="5" y="11" width="14" height="9" rx="2" />
    <path d="M8 11V8a4 4 0 018 0v3" />
  </svg>
);
export const IcSend = ({ s = 16, className }: P) => (
  <svg {...base(s, className)}>
    <path d="M4 12l16-8-6 16-2.5-6.5z" />
  </svg>
);
export const IcAlert = ({ s = 16, className }: P) => (
  <svg {...base(s, className)}>
    <path d="M12 4l9 16H3z" />
    <path d="M12 10v4M12 17.2v.1" />
  </svg>
);
export const IcCloudOff = ({ s = 16, className }: P) => (
  <svg {...base(s, className)}>
    <path d="M3 3l18 18M7 18h10a4 4 0 001.5-7.7A6 6 0 008.3 7.4M5.3 9.8A4 4 0 007 18" />
  </svg>
);
export const IcPlus = ({ s = 16, className }: P) => (
  <svg {...base(s, className)}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);
export const IcSearch = ({ s = 16, className }: P) => (
  <svg {...base(s, className)}>
    <circle cx="11" cy="11" r="6.5" />
    <path d="M16 16l4 4" />
  </svg>
);

/* tab bar */
export const IcToday = ({ s = 22, className }: P) => (
  <svg {...base(s, className)}>
    <rect x="4" y="5" width="16" height="15" rx="2.5" />
    <path d="M4 10h16M9 3v4M15 3v4" />
  </svg>
);
export const IcClients = ({ s = 22, className }: P) => (
  <svg {...base(s, className)}>
    <circle cx="9" cy="9" r="3.5" />
    <path d="M3 19c.8-3 3.2-4.5 6-4.5s5.2 1.5 6 4.5M16 6.2a3.2 3.2 0 010 6.1M17.5 14.6c1.8.6 3 2.1 3.5 4.4" />
  </svg>
);
export const IcInbox = ({ s = 22, className }: P) => (
  <svg {...base(s, className)}>
    <path d="M4 6h16v12H4z" />
    <path d="M4 7l8 6 8-6" />
  </svg>
);
export const IcMe = ({ s = 22, className }: P) => (
  <svg {...base(s, className)}>
    <circle cx="12" cy="9" r="4" />
    <path d="M5 20c1-3.5 3.8-5.5 7-5.5s6 2 7 5.5" />
  </svg>
);

/** iOS-style status bar glyphs. */
export function StatusBar({ t = "9:41", dark }: { t?: string; dark?: boolean }) {
  return (
    <div className={`sb${dark ? " dark" : ""}`} aria-hidden="true">
      <span>{t}</span>
      <i className="sb-isl" />
      <span className="sb-r">
        <svg width="17" height="11" viewBox="0 0 17 11" fill="currentColor">
          <rect x="0" y="7" width="3" height="4" rx="0.8" />
          <rect x="4.6" y="5" width="3" height="6" rx="0.8" />
          <rect x="9.2" y="2.5" width="3" height="8.5" rx="0.8" />
          <rect x="13.8" y="0" width="3" height="11" rx="0.8" />
        </svg>
        <svg width="15" height="11" viewBox="0 0 15 11" fill="currentColor">
          <path d="M7.5 2.3c2.1 0 4 .8 5.4 2.1l1.1-1.1A9.2 9.2 0 007.5.7 9.2 9.2 0 001 3.3l1.1 1.1A7.6 7.6 0 017.5 2.3zM7.5 5.5c1.2 0 2.3.4 3.1 1.2l1.1-1.1a6 6 0 00-8.4 0l1.1 1.1c.8-.8 1.9-1.2 3.1-1.2zM9.4 8.3a2.7 2.7 0 00-3.8 0L7.5 10.2z" />
        </svg>
        <svg width="25" height="12" viewBox="0 0 25 12" fill="none">
          <rect x="0.5" y="0.5" width="21" height="11" rx="3.2" stroke="currentColor" opacity="0.4" />
          <rect x="2" y="2" width="16" height="8" rx="2" fill="currentColor" />
          <path d="M23 4v4c.8-.3 1.3-1.1 1.3-2S23.8 4.3 23 4z" fill="currentColor" opacity="0.4" />
        </svg>
      </span>
    </div>
  );
}

export type Tab = "today" | "clients" | "inbox" | "me";

export function TabBar({ on }: { on: Tab }) {
  const tabs: [Tab, string, React.ReactNode][] = [
    ["today", "Today", <IcToday key="t" />],
    ["clients", "Clients", <IcClients key="c" />],
    ["inbox", "Messages", <IcInbox key="i" />],
    ["me", "Profile", <IcMe key="m" />],
  ];
  return (
    <nav className="tb" aria-hidden="true">
      {tabs.map(([k, l, ic]) => (
        <span key={k} className={k === on ? "on" : ""}>
          {ic}
          {l}
        </span>
      ))}
    </nav>
  );
}

/* web sidebar */
export const IcNote = ({ s = 18, className }: P) => (
  <svg {...base(s, className)}>
    <path d="M6 3.5h8l4 4V20a.5.5 0 01-.5.5h-11A.5.5 0 016 20z" />
    <path d="M14 3.5V8h4M9 12h6M9 15.5h6" />
  </svg>
);
export const IcCal = ({ s = 18, className }: P) => (
  <svg {...base(s, className)}>
    <rect x="4" y="5" width="16" height="15" rx="2.5" />
    <path d="M4 10h16M9 3v4M15 3v4M8 14h2M14 14h2M8 17h2" />
  </svg>
);
export const IcChart = ({ s = 18, className }: P) => (
  <svg {...base(s, className)}>
    <path d="M4 20h16M7 16v-4M12 16V8M17 16v-6" />
  </svg>
);
export const IcGear = ({ s = 18, className }: P) => (
  <svg {...base(s, className)}>
    <circle cx="12" cy="12" r="3" />
    <path d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M5.6 18.4l1.8-1.8M16.6 7.4l1.8-1.8" />
  </svg>
);
export const IcBell = ({ s = 18, className }: P) => (
  <svg {...base(s, className)}>
    <path d="M6 16V11a6 6 0 0112 0v5l1.5 2h-15z" />
    <path d="M10 20.5a2 2 0 004 0" />
  </svg>
);
export const IcVideo = ({ s = 14, className }: P) => (
  <svg {...base(s, className)}>
    <rect x="3" y="6.5" width="12.5" height="11" rx="2" />
    <path d="M15.5 10.5l5-3v9l-5-3" />
  </svg>
);
export const IcClip = ({ s = 14, className }: P) => (
  <svg {...base(s, className)}>
    <path d="M20 11.5l-7.8 7.8a4.6 4.6 0 01-6.5-6.5L13.5 5a3 3 0 014.3 4.3l-7.6 7.6a1.5 1.5 0 01-2.1-2.1l7-7" />
  </svg>
);

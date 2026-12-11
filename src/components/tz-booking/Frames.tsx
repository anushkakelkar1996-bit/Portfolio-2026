// Device frames for case study screens: a desktop browser bar.
// Phone frames and zoomed close-ups are CSS-only (see booking.css).
export function BrowserBar({ url }: { url: string }) {
  return (
    <div className="tzb-bb" aria-hidden="true">
      <span className="tzb-bb-dots"><i /><i /><i /></span>
      <span className="tzb-bb-url">
        <svg width="10" height="11" viewBox="0 0 10 11" fill="none"><rect x="1.2" y="4.6" width="7.6" height="5.4" rx="1.4" stroke="currentColor" strokeWidth="1.1" /><path d="M3 4.6V3.2a2 2 0 0 1 4 0v1.4" stroke="currentColor" strokeWidth="1.1" /></svg>
        {url}
      </span>
      <span className="tzb-bb-end" />
    </div>
  );
}

export const WORDMARK = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAG0AAAAYCAYAAADwF3MkAAAJAUlEQVR4nO2ae2zdZRnHPzs9PSflrE3tbrpqM6hkjMy6UQkXySIoclsihohIlsCmLJCYSJR4lxGGl8zLDMZFZ6ZhikBQEIJmYeoQMSJzVVGY3bQu023Z5katW5u2pyf+8X2evc/5ndNutLAtkSc5+f1+7+953/e5X97fmXb3mk8yCSgAI5OZ+BpMHXKTnPeawk4h5E8A583ALXZ/FBgFvsr/p+LeBNwItAAbgd5TQURU2mygEXnfP4EmYAjoAj6emfcAsOsk0He6wQxgNZLTzzhFSsuRQuRy4B/AFpSzhmz8l8DHgHVh3q6TRN+rAScSXcaDUWAfcBBFnanuNSlackDF7hcgCwIoI0/LAQPA15BlOTTb+1cSCq/weuNBeQpztwNno6j0R44v9OPtNSlaYiGyy67TUcweA9qAkuG12vtRpOhRG88bTull7Ju3n8+H6hzZFMYjjX5fqPOugIyplfENYGYG36EV8Vqg1hgjXsXodNqj0Cdb1IGMoM3WaOY4BpwD7gR2AKtsbA7wJ+BFFL//a8Q6gY3ALOBi4FfAf4Aj9nsEuGicvQrAB4CfI4WP2tqbgPdlaPou8AegD3jOmGoCvois/RlkJBVb80lgEDgEHAD2Al+3eQ7NhrcdeAFYb2vcDvza5h1B+fwuJESQkuYBPcAek9VzwAVh7ZuB39jcHbbHDtvnz7Z2D3Cb0RFl8ilgs+GMoNC7AVhUV4rIYuYhl4/QYdedhuPh0uFaYG2d9d5rzLwV+LeN+bwngUsC7k7b9532WwXcCwwD5wOdhnemvZsHXI0iQC9S+ldQvsWesfkzgI8AlxotTSiCLA77n4sM9Mow1mBzV6Ecvxg4DBRRQdYQcFsz9xfWkccoKeXMArqBbyPD7AB+ZGNO9xHbf5n9lgI/pTqNkQNuBc4Bfhg2W2iEXk/ysEp4vxblurVIwO8J8+eistihiHKiK2w9UsSFSHB/sfE7kWIArgnMgDzxauR9n0HKLSOL3A18DimnYGuut3ldwApUVB00Wm8I614J7DfhzLU9tti7DmCNyagXeDtwXZg7Gu5dMc8iQ5xj13cZfSBjuwcpOI8q8G4bXwm8HniL0TRmc9aSURg22V2yxcYGkBeMMHEv9iHgx3b/Aqo8rwXOoNpzC6Q+71EUjpyJYeDdKJw1AFcAz9taZWO4A1npNiTUA2HtXUhZg4ZfQiHsE8hTGoH5hpszOoeohvOBflQN/hYp9Qkb/6DxCbA1M2+IJND9NrbP9m9DoX0tKWrdZHyCjNw9cwXwuPEwDDxtY/chOV6EQu8x8OQ5RNLusF2zyTBa1gbgYZIFjCJrdOLnBNzLSWHlIaAdNeyLkTLmGDODSGk5w2+iOiQvp1phTusACn0l4I3AEuA8knLcGL2AaA3z1xnNXr73o7C+IeC8w65eJDgUA/8bbW/34oPIS5fa80rkWV4bXGbjY6h2aDN5zEfRYWfYZ0mG52MV2lggvGgLVzK4w+H+4XBfsV+O+gqfH+4fzBIQ9m9AnlEMtDgN+5GXtKEc41BEoXMZ8DakqLmZtaMBHSUZFsiqPZq4AecRf9+yZ/eUCrVeGmEPqXK9iZRrVwPfsXceEZymBmo92GXhkNXDsdK1Ibw8SGq6PZ+VqFbatjpE50nCjo2nrzEK/ACFjWYkvBZS+zAdVYU+t43k/VsNLyosj3Llrfb8L1SF9RreXUiBLujYXjhEBTr/Xi06DNi1RMpdcdyhgJSyCHkZqDK+1+77A66vP4gq4plGc8lommXPoyhkV0HeiPUwA3Lz6D3+/ozs5DpQtKv3bVF5jcCXgb+Twl+/re9HZrHXO2y/uciQHArIELpJCvsSKkZc8C2kYqQSrmWqe6sLgN9R7UEFUrkPElzBeDlUh1dIXnouqZDZitqRfnv2KnwmaswX277rSOnJq/SjJJnUgG9WodoKvaF2xZWpjedZGCEJqEzKgY8GnNXIo8aMGffoIao91elqzzzHfS4LY3eTqrI8ymkOnhedv2gYN1IrmDIqQBx6SCH0zDAew24FGcr99rwXuIOksCWoPbkNGaJ7z4ywV4vROEySSV3Ihesjdl9E8biUwYvhsZ7SciRFlcLY34DH7Pk64NNIcX5MlkMW+RgyDPf+rKVlTxz2hftFJIM5G/hGnXkVUkPu0AV8PrPu+0kFxS9snzziOYbE/rB2Cfge8jSQwp4NuOcBHyYdImwmtQJrUHPuigd5+gp0yFAD08JH0NmoULjUnnej8vsO4PtIoOfYu2dQmLs5s14fssZDyELvA34CnIX6uIWGdwQl+y4j0C14GTKe29GJy1UolA7YnquA3xvuEnQiA/CS7dOHhL7QaJiBDOlxVOFtQYWF94be/P4VhayFqHDy3NVt4zNRYdJpNIPy+j5U1d4CfMHGx9Ahe6y221CJ/7xdx1DfuinstRv1oSPG93ST08XoVOWjqLLdGEPiARRm9qOTjQ4UckqoZ4lwCbWnKB6LMWFdjoqCB9DxzvWogb7BCFoe5r6ErKqH9DloaXjfgtqBjSSlPY1y2jeB14X1htGnpDH03a8Refg2ZOExp92DestOkkGCyvCVSLkVdNy2lOpCpBsZU9H4dWgw3iN4QbXX+GsGnkL92meRYjpIlSrIKTYghYE8tR94cFqdvxvkkGV1mgC2o4TtB8WxOOnJzF2A8lDZNniR1B+V7dqFLLqD1Mj3Uf1taj4pxPoR1N7AgEMzEtgVpIZ2M8ob7SjvVExoe2xOO7J4kKIfQkJuJ51+PEUK0W6IV5EKJ8+/eVurFRVwIMU2GW/uyQNG52Dgwf+y4bI+C3iDyakXFTKHSWlintHXV09pDjXHJ7ZRPDzO4mOMNJCKi3J4n12v3liEJmQcRSbukcaDuL5/qWhBJy4gD3yC8Xmqt14TUsZ4p0WOM973tmyv+bJhos8J9YQ5wvjMeZswQhJwOfN+oj3qfZsaInn1ZKCSuS9S3ex3IkUe77NKLGaOMvHxnuNEKIQ1pqSwSMzpABNZ+kTeeKIwGxUum8LYGpTDGzO42W+DU90/tkOThVzNzWkErxZNB0jh1kv3AXSSsiCDeyJ/JTjZcEzp/wOpHVrav7+8zgAAAABJRU5ErkJggg==";

const ico = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

// Small illustrated portrait, drawn like a cropped photo (no real person).
export function Portrait({ who = "client", size = 32 }: { who?: "client" | "therapist"; size?: number }) {
  const t = who === "therapist";
  const id = t ? "pt" : "pc";
  return (
    <svg className="tzb-pt" width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
      <defs>
        <linearGradient id={id + "bg"} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={t ? "#dfe9e3" : "#efe4d8"} /><stop offset="1" stopColor={t ? "#c6d8cd" : "#dfcbb6"} /></linearGradient>
        <radialGradient id={id + "sk"} cx=".45" cy=".4" r=".7"><stop offset="0" stopColor={t ? "#c99772" : "#f1cfb0"} /><stop offset="1" stopColor={t ? "#a9754f" : "#dcae88"} /></radialGradient>
        <clipPath id={id + "c"}><circle cx="20" cy="20" r="20" /></clipPath>
      </defs>
      <g clipPath={`url(#${id}c)`}>
        <rect width="40" height="40" fill={`url(#${id}bg)`} />
        {t ? (
          <>
            <circle cx="20" cy="9.5" r="4.6" fill="#2b211d" />
            <path d="M10.5 19c0-6.4 4.2-10.4 9.5-10.4s9.5 4 9.5 10.4c0 2.6-.6 4.6-1.5 6H12c-.9-1.4-1.5-3.4-1.5-6z" fill="#2b211d" />
          </>
        ) : (
          <path d="M8.5 31c-1-4-1.5-8.2-.6-12.2C9.4 12 14 7.6 20 7.6s10.6 4.4 12.1 11.2c.9 4 .4 8.2-.6 12.2z" fill="#3a2a22" />
        )}
        <path d="M14.6 29.5h10.8v6H14.6z" fill={`url(#${id}sk)`} />
        <ellipse cx="20" cy="19.6" rx="6.4" ry="7.6" fill={`url(#${id}sk)`} />
        {t ? <path d="M13.6 17.2c1-4.6 4-6.4 6.6-6.4 2.8 0 5.6 1.8 6.4 6.2-2.6-1.4-5-3-6.4-4.6-1.4 1.8-3.8 3.6-6.6 4.8z" fill="#2b211d" /> : <path d="M13.4 18.6c.6-5 3.4-7.6 6.8-7.6 3.6 0 6 2.4 6.6 6.6-3.4-.4-6.6-2.2-8.4-4.4-1.2 2.6-2.8 4.4-5 5.4z" fill="#3a2a22" />}
        <path d="M4 44c0-8 6.6-12.6 16-12.6S36 36 36 44z" fill={t ? "#2e6b4f" : "#d9c7b3"} />
        <path d="M16.2 31.6 20 35.2l3.8-3.6" fill="none" stroke={t ? "#24573f" : "#c8b49e"} strokeWidth="1.2" />
      </g>
    </svg>
  );
}

// Right side of an in-app top bar: search, bell with unread dot, portrait avatar, overflow menu.
export function NavRight({ who = "client", compact = false }: { who?: "client" | "therapist"; compact?: boolean }) {
  const t = who === "therapist";
  return (
    <span className={"tzb-nr" + (compact ? " c" : "")}>
      {!compact && (
        <span className="tzb-nr-search">
          <svg width="14" height="14" viewBox="0 0 24 24" {...ico}><circle cx="11" cy="11" r="6.5" /><path d="M20 20l-4-4" /></svg>
          {t ? "Search clients" : "Search therapists"}
          <kbd>⌘K</kbd>
        </span>
      )}
      <span className="tzb-nr-ic" title="Notifications">
        <svg width="18" height="18" viewBox="0 0 24 24" {...ico}><path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z" /><path d="M10 20a2 2 0 0 0 4 0" /></svg>
        <i />
      </span>
      <span className="tzb-nr-me">
        <Portrait who={who} size={compact ? 26 : 32} />
        {!compact && <span className="tzb-nr-n"><b>{t ? "Dr. Meera Rao" : "Rhe K."}</b><em>{t ? "Rao Counseling" : "Anxiety plan"}</em></span>}
        <svg className="tzb-kebab" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="5.5" r="1.7" /><circle cx="12" cy="12" r="1.7" /><circle cx="12" cy="18.5" r="1.7" /></svg>
      </span>
    </span>
  );
}

// Avatar + overflow menu chip, for bars that already have their own icons.
export function MeChip({ who = "client" }: { who?: "client" | "therapist" }) {
  return (
    <span className="tzb-nr-me tzb-mechip">
      <Portrait who={who} size={30} />
      <svg className="tzb-kebab" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="5.5" r="1.7" /><circle cx="12" cy="12" r="1.7" /><circle cx="12" cy="18.5" r="1.7" /></svg>
    </span>
  );
}

// In-app top bar for static desktop screens: wordmark, tabs, search, bell, profile.
export function AppTop({ who = "client", active }: { who?: "client" | "therapist"; active: string }) {
  const tabs = who === "therapist" ? ["Today", "Schedule", "Clients", "Messages"] : ["Home", "Care plan", "Find a therapist", "Messages"];
  return (
    <div className="tzb-apptop">
      <img src={WORDMARK} alt="Therapize" />
      <nav>{tabs.map((t) => <span key={t} className={t === active ? "on" : ""}>{t}</span>)}</nav>
      <NavRight who={who} />
    </div>
  );
}

import { EB_Garamond } from "next/font/google";
import "./covers.css";

// No Word For It: rows of all fifty words, each in its own script, drift past
// like a type specimen. Every 8s the book opens on one of them, plays it and
// sinks back. Pure CSS, so it costs nothing to run. Sizes are in em of the
// card's width (see covers.css), so the cover scales with its card.

const serif = EB_Garamond({
  subsets: ["latin", "latin-ext", "greek", "cyrillic"],
  style: ["normal", "italic"],
  weight: "400",
  display: "swap",
});

const ALL = ["木漏れ日", "saudade", "hiraeth", "iktsuarpok", "gezelligheid", "hygge", "lagom", "sisu", "friluftsliv", "Fernweh", "Schmäh", "dépaysement", "sobremesa", "abbiocco", "μεράκι", "тоска", "lítost", "gluggaveður", "cafuné", "jam karet", "kilig", "जुगाड़", "تقبرني", "طرب", "ubuntu", "눈치", "缘分", "fiaca", "dreich", "craic", "hüzün", "kuleana", "elvágyódás", "kombinować", "dor", "инат", "sevdah", "შემომეჭამა", "تعارف", "פרגון", "เกรงใจ", "怕输", "lepak", "pole", "àṣẹ", "sankofa", "ahorita", "ayni", "tūrangawaewae", "dadirri"];

// Two copies per row, so the loop is seamless.
const row = (k: number) => {
  const r = ALL.filter((_, i) => i % 4 === k);
  return [...r, ...r];
};
const ROWS = [
  { words: row(1), dur: 70, rev: false, lead: false },
  { words: row(2), dur: 85, rev: true, lead: false },
  { words: row(0), dur: 55, rev: false, lead: true },
  { words: row(3), dur: 75, rev: true, lead: false },
];

// Definitions exactly as in the book.
const BOOK = [
  { num: "01", script: "木漏れ日", word: "komorebi", language: "Japanese", meaning: "Sunlight filtering through the leaves of trees." },
  { num: "22", script: "जुगाड़", word: "jugaad", language: "Hindi", meaning: "A clever, improvised fix made from whatever is at hand." },
  { num: "26", script: "눈치", word: "nunchi", language: "Korean", meaning: "The subtle art of sensing what others are thinking and feeling in a room." },
  { num: "24", script: "طرب", word: "tarab", language: "Arabic", meaning: "Musically induced ecstasy; being transported by music." },
  { num: "15", script: "μεράκι", word: "meraki", language: "Greek", meaning: "Doing something with soul, creativity or love; putting something of yourself into your work." },
  { num: "40", script: "פרגון", word: "firgun", language: "Hebrew", meaning: "Generous, unselfish joy in someone else’s success." },
];

export function NwCover() {
  return (
    <div className={`nwc ${serif.className}`} aria-hidden="true">
      <div className="nwc-rows">
        {ROWS.map((r, i) => (
          <div key={i} className={`nwc-row${r.rev ? " rev" : ""}${r.lead ? " lead" : ""}`} style={{ animationDuration: `${r.dur}s` }}>
            {r.words.map((w, j) => (
              <span key={j}>{w}</span>
            ))}
          </div>
        ))}
      </div>
      <div className="nwc-dim" />
      <div className="nwc-card">
        <div className="nwc-pages">
          {BOOK.map((w, i) => (
            <div key={w.num} className="nwc-page" style={{ "--i": i } as React.CSSProperties}>
              <div className="nwc-top">
                <span>
                  No. {w.num} · {w.language}
                </span>
                <span className="nwc-pill">
                  <span className="nwc-wave">
                    <i />
                    <i />
                    <i />
                    <i />
                    <i />
                  </span>
                  Listening
                </span>
              </div>
              <p className="nwc-script">{w.script}</p>
              <p className="nwc-word">{w.word}</p>
              <p className="nwc-mean">{w.meaning}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

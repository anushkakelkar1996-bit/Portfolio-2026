// The light of each place, and the voice to use when no ElevenLabs audio
// has been generated yet. Each front is painted from a few colours of that
// place, never a literal picture: sea, hills, a lit window, dusk.

export type Light =
  | { kind: "dapple"; c: [string, string, string] } // base, deep, sun
  | { kind: "horizon"; c: [string, string, string, string]; at?: number } // sky top, sky low, sea high, sea deep
  | { kind: "hills"; c: [string, string, string, string] } // sky, near, mid, far
  | { kind: "glow"; c: [string, string, string] } // flame, room, dark
  | { kind: "dusk"; c: [string, string, string, string] } // top, mid, low, sun
  | { kind: "mist"; c: [string, string, string] }; // top, middle, bottom

export type Place = { light: Light; lang: string };

export const PLACES: Record<string, Place> = {
  komorebi: { lang: "ja-JP", light: { kind: "dapple", c: ["#3D5A40", "#18291F", "#FFEDB0"] } },
  saudade: { lang: "pt-PT", light: { kind: "horizon", c: ["#9FB3C2", "#D2D8D8", "#7C93A3", "#34505F"], at: 46 } },
  hiraeth: { lang: "cy-GB", light: { kind: "hills", c: ["#C9CEC4", "#2E3D2B", "#55694F", "#8D9C86"] } },
  iktsuarpok: { lang: "en-CA", light: { kind: "dusk", c: ["#33405A", "#8C8FA8", "#F0E6E0", "#E7C1A6"] } },
  gezelligheid: { lang: "nl-NL", light: { kind: "glow", c: ["#F6C978", "#B8642E", "#1E1612"] } },
  hygge: { lang: "da-DK", light: { kind: "glow", c: ["#FFD48A", "#9A5428", "#1B1410"] } },
  lagom: { lang: "sv-SE", light: { kind: "horizon", c: ["#C8D6DE", "#E6ECEB", "#A9BCC4", "#6D8794"], at: 55 } },
  sisu: { lang: "fi-FI", light: { kind: "mist", c: ["#AEB9C2", "#E3E7EA", "#C6CDD2"] } },
  friluftsliv: { lang: "nb-NO", light: { kind: "hills", c: ["#BFD0DA", "#24372F", "#3F5A55", "#7F95A0"] } },
  fernweh: { lang: "de-DE", light: { kind: "dusk", c: ["#2F3C55", "#7E7A93", "#D9A88A", "#F2C58E"] } },
  schmaeh: { lang: "de-AT", light: { kind: "glow", c: ["#F3D7A6", "#7B5A43", "#2A211C"] } },
  depaysement: { lang: "fr-FR", light: { kind: "mist", c: ["#D7CFC3", "#EFE9E0", "#B9AFA2"] } },
  sobremesa: { lang: "es-ES", light: { kind: "dusk", c: ["#E2B78E", "#E9C9A4", "#F1DDC2", "#FFF0D2"] } },
  abbiocco: { lang: "it-IT", light: { kind: "dapple", c: ["#C99A63", "#7A5638", "#FFF1C9"] } },
  meraki: { lang: "el-GR", light: { kind: "horizon", c: ["#8FB8D8", "#D6E6EE", "#3E7FAA", "#1F4E78"], at: 52 } },
  toska: { lang: "ru-RU", light: { kind: "mist", c: ["#59606B", "#9AA1A8", "#D9DCDD"] } },
  litost: { lang: "cs-CZ", light: { kind: "glow", c: ["#E9B86E", "#4C4250", "#1A1820"] } },
  gluggavedur: { lang: "is-IS", light: { kind: "hills", c: ["#9AA6AE", "#2F3637", "#4E5859", "#7D878B"] } },
  cafune: { lang: "pt-BR", light: { kind: "dusk", c: ["#3E5D6B", "#C9877A", "#F0B88C", "#FFD9A0"] } },
  jamkaret: { lang: "id-ID", light: { kind: "dapple", c: ["#5E7A4A", "#2A3D24", "#F4E6A8"] } },
  kilig: { lang: "fil-PH", light: { kind: "dusk", c: ["#41365E", "#B5638A", "#F29A86", "#FFD08A"] } },
  jugaad: { lang: "hi-IN", light: { kind: "dusk", c: ["#C9663A", "#E59A4E", "#F2C77C", "#FFF0B0"] } },
  yaaburnee: { lang: "ar-LB", light: { kind: "glow", c: ["#F0C27E", "#3E3A52", "#15141E"] } },
  tarab: { lang: "ar-EG", light: { kind: "dusk", c: ["#2A1C2E", "#5B3446", "#B5654A", "#E9A35B"] } },
  ubuntu: { lang: "zu-ZA", light: { kind: "horizon", c: ["#E8C08A", "#F4DDB6", "#B88A55", "#7A5531"], at: 60 } },
  nunchi: { lang: "ko-KR", light: { kind: "mist", c: ["#C9CED6", "#EEF0F2", "#DADDE2"] } },
  yuanfen: { lang: "zh-CN", light: { kind: "hills", c: ["#DCD9CB", "#3D4A44", "#6B7A70", "#A9B2A6"] } },
  fiaca: { lang: "es-AR", light: { kind: "dapple", c: ["#B9A27A", "#6E5A3E", "#FFF4D0"] } },
  dreich: { lang: "en-GB", light: { kind: "mist", c: ["#6E767A", "#9AA0A2", "#7F8A84"] } },
  craic: { lang: "en-IE", light: { kind: "glow", c: ["#F2B860", "#6B3C22", "#1C120D"] } },
  huzun: { lang: "tr-TR", light: { kind: "horizon", c: ["#8B95A0", "#C7C6C0", "#6E7C86", "#3B4A55"], at: 50 } },
  kuleana: { lang: "en-US", light: { kind: "horizon", c: ["#7CC0D8", "#D9EEF0", "#2F9BB0", "#13667E"], at: 48 } },
  elvagyodas: { lang: "hu-HU", light: { kind: "dusk", c: ["#3A4A60", "#8E8FA0", "#D7B9A0", "#EBCB9E"] } },
  kombinowac: { lang: "pl-PL", light: { kind: "glow", c: ["#EDC98A", "#5A4A3C", "#1C1916"] } },
  dor: { lang: "ro-RO", light: { kind: "hills", c: ["#D8C9B2", "#2C3A2C", "#5A6A4E", "#9AA284"] } },
  inat: { lang: "sr-RS", light: { kind: "dapple", c: ["#8A6A48", "#3E2E22", "#FFE4B0"] } },
  sevdah: { lang: "bs-BA", light: { kind: "horizon", c: ["#B9C4B4", "#DDE3D6", "#5E8A80", "#2F5A55"], at: 54 } },
  shemomedjamo: { lang: "ka-GE", light: { kind: "glow", c: ["#F4C77E", "#8A3E2C", "#22120E"] } },
  taarof: { lang: "fa-IR", light: { kind: "glow", c: ["#E8B974", "#7A3F3A", "#1E1214"] } },
  firgun: { lang: "he-IL", light: { kind: "dusk", c: ["#D9C8A8", "#ECDDBE", "#F6EBD2", "#FFF6DE"] } },
  krengjai: { lang: "th-TH", light: { kind: "dapple", c: ["#6E8A5A", "#2E4228", "#FFF0B8"] } },
  kiasu: { lang: "en-SG", light: { kind: "glow", c: ["#F6D58A", "#C0602E", "#24130C"] } },
  lepak: { lang: "ms-MY", light: { kind: "glow", c: ["#EFD7A0", "#3C5A55", "#101C1C"] } },
  pole: { lang: "sw-TZ", light: { kind: "dusk", c: ["#E6A15A", "#EDBB74", "#F5D79A", "#FFF0C0"] } },
  ase: { lang: "yo-NG", light: { kind: "dusk", c: ["#6A3A2A", "#B8653A", "#E8A250", "#FFD27A"] } },
  sankofa: { lang: "en-GH", light: { kind: "dapple", c: ["#B07A3E", "#5C3A1E", "#FFE3A0"] } },
  ahorita: { lang: "es-MX", light: { kind: "dusk", c: ["#3D6E8A", "#E28C6A", "#F4B880", "#FFE0A0"] } },
  ayni: { lang: "es-PE", light: { kind: "hills", c: ["#B9C7D4", "#4A3E30", "#7E6C52", "#B4A88E"] } },
  turangawaewae: { lang: "en-NZ", light: { kind: "dapple", c: ["#3E5E48", "#14261C", "#E6F2C8"] } },
  dadirri: { lang: "en-AU", light: { kind: "horizon", c: ["#E9C9A0", "#F4E2C6", "#9AA58A", "#5E6A50"], at: 58 } },
};

// Paint a light as CSS backgrounds. Kept as plain gradients so the pages stay
// light enough to copy into the strips of a turning leaf.
export function paint(l: Light): string {
  switch (l.kind) {
    case "dapple": {
      const [base, deep, sun] = l.c;
      const s = (x: number, y: number, r: number, a: number) =>
        `radial-gradient(circle at ${x}% ${y}%, ${hexA(sun, a)} 0 ${r}%, transparent ${r * 3}%)`;
      return [
        s(22, 30, 3, 0.9), s(63, 22, 4, 0.75), s(78, 64, 2, 0.6), s(40, 72, 5, 0.45), s(55, 48, 9, 0.25),
        `linear-gradient(160deg, ${base} 0%, ${deep} 100%)`,
      ].join(",");
    }
    case "horizon": {
      const [a, b, c, d] = l.c;
      const at = l.at ?? 50;
      return `linear-gradient(180deg, ${a} 0%, ${b} ${at}%, ${c} ${at + 0.6}%, ${d} 100%)`;
    }
    case "hills": {
      const [sky, near, mid, far] = l.c;
      return [
        `radial-gradient(ellipse 90% 30% at 30% 100%, ${near} 0 70%, transparent 71%)`,
        `radial-gradient(ellipse 80% 34% at 85% 88%, ${mid} 0 70%, transparent 71%)`,
        `radial-gradient(ellipse 110% 40% at 40% 82%, ${far} 0 70%, transparent 71%)`,
        `linear-gradient(180deg, ${sky}, ${hexA(sky, 0.85)})`,
      ].join(",");
    }
    case "glow": {
      const [flame, room, dark] = l.c;
      return `radial-gradient(circle at 50% 44%, ${flame} 0 7%, ${hexA(room, 0.75)} 24%, transparent 52%), linear-gradient(180deg, ${room}22, ${dark} 70%), ${dark}`;
    }
    case "dusk": {
      const [top, mid, low, sun] = l.c;
      return `radial-gradient(ellipse 70% 40% at 50% 104%, ${sun} 0 30%, transparent 70%), linear-gradient(180deg, ${top} 0%, ${mid} 55%, ${low} 100%)`;
    }
    case "mist": {
      const [a, b, c] = l.c;
      return `linear-gradient(180deg, ${a} 0%, ${b} 48%, ${c} 100%)`;
    }
  }
}

function hexA(hex: string, a: number) {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${a})`;
}

// The Contents list groups the words by region, keyed by each word's `place`.
// Georgia sits with Europe and Turkey with the Middle East; Hawaiʻi with the Pacific.
export const REGIONS = ["Europe", "Middle East and Africa", "Asia and Pacific", "Americas"] as const;
export type Region = (typeof REGIONS)[number];

const REGION_OF: Record<string, Region> = {
  Portugal: "Europe",
  Wales: "Europe",
  Netherlands: "Europe",
  Denmark: "Europe",
  Sweden: "Europe",
  Finland: "Europe",
  Norway: "Europe",
  Germany: "Europe",
  Austria: "Europe",
  France: "Europe",
  Spain: "Europe",
  Italy: "Europe",
  Greece: "Europe",
  Russia: "Europe",
  Czechia: "Europe",
  Iceland: "Europe",
  Scotland: "Europe",
  Ireland: "Europe",
  Hungary: "Europe",
  Poland: "Europe",
  Romania: "Europe",
  Serbia: "Europe",
  "Bosnia and Herzegovina": "Europe",
  Georgia: "Europe",
  Lebanon: "Middle East and Africa",
  Egypt: "Middle East and Africa",
  "South Africa": "Middle East and Africa",
  Turkey: "Middle East and Africa",
  Iran: "Middle East and Africa",
  Israel: "Middle East and Africa",
  Tanzania: "Middle East and Africa",
  Nigeria: "Middle East and Africa",
  Ghana: "Middle East and Africa",
  Japan: "Asia and Pacific",
  Indonesia: "Asia and Pacific",
  Philippines: "Asia and Pacific",
  India: "Asia and Pacific",
  "South Korea": "Asia and Pacific",
  China: "Asia and Pacific",
  "Hawaiʻi": "Asia and Pacific",
  Thailand: "Asia and Pacific",
  Singapore: "Asia and Pacific",
  Malaysia: "Asia and Pacific",
  "Aotearoa New Zealand": "Asia and Pacific",
  Australia: "Asia and Pacific",
  "Nunavut, Canada": "Americas",
  Brazil: "Americas",
  Argentina: "Americas",
  Mexico: "Americas",
  Peru: "Americas",
};

// A place missing from the table falls into the last group rather than vanishing.
export const regionOf = (place: string): Region => REGION_OF[place] ?? "Americas";

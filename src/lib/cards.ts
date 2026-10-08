import type { CardItem } from "@/components/CardGrid";
import { experiments } from "@/content/experiments";
import { caseStudies } from "@/content/work";

// Content shaped for the card grid. Home uses workCards, /play uses playCards.

export const workCards: CardItem[] = caseStudies.map((c) => ({
  key: c.slug,
  href: `/work/${c.slug}`,
  label: `Case ${c.number}`,
  title: c.title,
  tagline: c.tagline,
  years: c.years,
  tone: c.tone,
  ratio: c.ratio,
  tags: c.tags,
}));

export const playCards: CardItem[] = experiments.map((e, i) => ({
  key: `exp-${i}`,
  href: e.href,
  label: `Experiment ${String(i + 1).padStart(2, "0")}`,
  title: e.name,
  tagline: e.tagline,
  years: e.years,
  tone: e.tone,
  ratio: e.ratio,
  tags: e.tags,
}));

import type { TileItem } from "@/components/Tile";
import { experiments } from "@/content/experiments";
import { caseStudies } from "@/content/work";

// Content shaped for the tile grid.

export const workTiles: TileItem[] = caseStudies.map((c) => ({
  key: c.slug,
  href: `/work/${c.slug}`,
  title: c.title,
  tagline: c.tagline,
  tone: c.tone,
  shape: c.shape,
  artifact: c.artifact,
  tags: c.tags,
}));

export const playTiles: TileItem[] = experiments.map((e, i) => ({
  key: `exp-${i}`,
  href: e.href,
  title: e.name,
  tagline: e.tagline,
  tone: e.tone,
  shape: e.shape,
  artifact: e.artifact,
  tags: e.tags,
}));

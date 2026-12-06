"use client";

import { Phone } from "@/components/gofundme/Phone";
import { PhoneStage, useStory } from "./Story";

// GoFundMe: the redesigned checkout. Give once is the default, the donor
// picks an amount, and monthly giving is explained right there.
// Beats: 0 default, 1 picks $50, 2-4 the monthly nudge shows.

export function GfmCover({ bg }: { bg: string }) {
  const [ref, beat] = useStory(5, 1500, 3);
  return (
    <PhoneStage bg={bg} stageRef={ref}>
      <Phone screen="checkout" beat={beat} />
    </PhoneStage>
  );
}

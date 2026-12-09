"use client";

import { useState } from "react";
import { Phone } from "@/components/gofundme/Phone";
import { BitCover } from "@/components/home/covers/BitCover";
import { NwCover } from "@/components/home/covers/NwCover";
import { tints, type Mock } from "@/content/home";

// Small live mockups inside the work and project cards. Their buttons sit
// above the card's link, so pressing them never opens the case study.

const money = (n: number) => "$" + n.toLocaleString("en-US");
const stop = (e: React.MouseEvent) => {
  e.preventDefault();
  e.stopPropagation();
};

// The GoFundMe cover is the coded checkout from the case study, built from
// the shipped screens: tap an amount, and the monthly prompt slides in.
function GoFundMe() {
  return (
    <div className="gfm-cover">
      <Phone screen="checkout" />
    </div>
  );
}

function Estimate() {
  const [choice, setChoice] = useState<"keep" | "trim" | null>(null);
  const [flash, setFlash] = useState(0);
  const hrs = choice === "trim" ? 3 : 3.5;
  const labor = hrs * 120;
  const pick = (c: "keep" | "trim") => (e: React.MouseEvent) => {
    stop(e);
    setChoice(c);
    setFlash((n) => n + 1);
  };
  const msg =
    choice === "trim"
      ? "Trimmed to your 3 hr average."
      : choice === "keep"
        ? "Kept. I'll remember this job ran long."
        : "Labor is 30 min over your average.";
  return (
    <div className="mk est">
      <div className="hd">
        <span className="spark">✦</span>Estimate draft
      </div>
      <div className="row">
        <span>Water heater, 50 gal</span>
        <span>$1,180</span>
      </div>
      <div key={flash} className={`row${flash ? " flash" : ""}`}>
        <span>Labor, {hrs} hr</span>
        <span>{money(labor)}</span>
      </div>
      <div className="row">
        <span>Permit</span>
        <span>$75</span>
      </div>
      <div className="row">
        <span>Haul away</span>
        <span>$140</span>
      </div>
      <div className="row tot">
        <span>Total</span>
        <span>{money(1180 + labor + 75 + 140)}</span>
      </div>
      <div className="note">
        <span>{msg}</span>
        <div className="mchips">
          <button type="button" className={choice === "keep" ? "on" : undefined} onClick={pick("keep")}>
            Keep
          </button>
          <button type="button" className={choice === "trim" ? "on" : undefined} onClick={pick("trim")}>
            Trim to 3 hr
          </button>
        </div>
      </div>
    </div>
  );
}

function Payment() {
  const [paid, setPaid] = useState(false);
  return (
    <div className="mk phone">
      <span className="k">Invoice #2041</span>
      <span className="amt">$1,815</span>
      <span className="k">Water heater install</span>
      <button type="button" className={`tapb${paid ? " paid" : ""}`} onClick={(e) => (stop(e), setPaid((p) => !p))}>
        {paid ? "Paid $1,815 ✓" : "Tap to collect"}
      </button>
    </div>
  );
}

function MarginPage() {
  return (
    <div className="mk page">
      <div>
        It was the best of times, it was the worst of times, it was <mark>the age of wisdom</mark>, it was the age of
        foolishness…
      </div>
      <div className="mn">who decides which one it is?</div>
    </div>
  );
}

function Jars() {
  const fills = [
    ["#f6e7b0", "#e58fae"],
    ["#f7d6e3", "#8fb0e6"],
    ["#f6e7b0", "#e2c35e"],
  ];
  return (
    <div className="jars">
      {fills.map(([a, b], i) => (
        <span key={i} className="jar">
          <i style={{ "--a": a, "--b": b } as React.CSSProperties} />
        </span>
      ))}
    </div>
  );
}

function Digest() {
  const rows = [
    ["1 album, on repeat", "x14"],
    ["Gouache sky study", "1"],
    ["Wobbly bowls", "3"],
    ["Good soup", "∞"],
  ];
  return (
    <div className="mk rcpt">
      <div className="c">THE DIGEST · NO. 11</div>
      {rows.map(([a, b]) => (
        <div key={a} className="row">
          <span>{a}</span>
          <span>{b}</span>
        </div>
      ))}
    </div>
  );
}

// Stand-in for a project still being built: a quiet window with lines that
// shimmer, so the slot reads as "in progress", not as missing.
function Wip() {
  return (
    <div className="mk wip">
      <div className="wip-bar">
        <i />
        <i />
        <i />
      </div>
      <div className="sklines">
        <i style={{ width: "62%" }} />
        <i style={{ width: "88%" }} />
        <i style={{ width: "74%" }} />
      </div>
      <span className="wip-chip">Building now</span>
    </div>
  );
}

const MOCKS: Record<Mock, () => React.ReactNode> = {
  gfm: GoFundMe,
  hcp: Estimate,
  pay: Payment,
  mar: MarginPage,
  nw: NwCover,
  goal: Jars,
  dig: Digest,
  bit: BitCover,
  wip: Wip,
};

export function Media({ mock, ratio }: { mock: Mock; ratio: string }) {
  const Inner = MOCKS[mock];
  return (
    <div className="media" style={{ "--ar": ratio, "--bg": tints[mock] } as React.CSSProperties}>
      <div className="stage">
        <Inner />
      </div>
    </div>
  );
}

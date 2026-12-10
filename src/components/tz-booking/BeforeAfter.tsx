"use client";
// Before / after, as the full prototypes: one segmented toggle, one screen at
// full column width, so the two homes can be compared at real size.
import { useState } from "react";
import { BrowserBar } from "./Frames";
import { Fit } from "@/components/hcp-funding/Fit";
import { TzBefore } from "./TzBefore";
import { TzClient } from "./TzClient";

const CAP = {
  before: "Before: home led with search and an empty state. Nothing pointed back to the client's own therapist.",
  after: "After: the plan is the home. Each session shows its status, and only the sessions without a time ask for an action.",
};

export function BeforeAfter() {
  const [v, setV] = useState<"before" | "after">("after");
  return (
    <div className="tzb-ba">
      <div className="tzb-ba-row">
        <div className="tzb-seg" role="tablist" aria-label="Compare the home screen">
          {(["before", "after"] as const).map((k) => (
            <button key={k} role="tab" aria-selected={v === k} className={v === k ? "on" : ""} onClick={() => setV(k)}>
              {k === "before" ? "Before" : "After"}
            </button>
          ))}
        </div>
      </div>
      <figure className="fig tzb-ba-fig">
        <span className="tag"><span className="dot"></span>Live prototype<em className="tzb-ctx">{v === "before" ? "Client app · home before" : "Client app · home after"}</em></span>
        <div className="shot tzb-brw"><BrowserBar url={v === "after" ? "therapize.com/care-plan" : "therapize.com/therapists/meera-rao"} />
          <Fit w={1200} h={780}>{v === "before" ? <TzBefore autoplay={false} showCap={false} /> : <TzClient autoplay={false} showCap={false} />}</Fit>
        </div>
        <figcaption className="tzb-ba-cap">{CAP[v]}</figcaption>
      </figure>
    </div>
  );
}

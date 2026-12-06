"use client";

import { useEffect, useState } from "react";
import "./phone.css";

// A coded phone showing GoFundMe screens. "checkout" and "organizer" loop
// through a short interaction; "before" is the original checkout, still.

type Screen = "checkout" | "organizer" | "before";

const AMOUNTS = ["$5", "$25", "$50", "$150", "$200", "$500"];

function useTick(on: boolean) {
  const [t, setT] = useState(0);
  useEffect(() => {
    if (!on || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setT((n) => n + 1), 1500);
    return () => clearInterval(id);
  }, [on]);
  return t;
}

// Pass `beat` to drive it from outside (the landing cover does, so its step
// bars stay in sync); otherwise it runs its own loop.
export function Phone({ screen, beat }: { screen: Screen; beat?: number }) {
  const t = useTick(screen !== "before" && beat === undefined);
  // Before the first tick (and with reduced motion) show the settled state.
  const p = beat ?? (t === 0 ? 3 : t % 6);
  const picked = p >= 1 && p <= 4;
  const tap = p === 1;
  const prompt = p >= 2 && p <= 4;

  return (
    <div className="gp" aria-hidden="true">
      <div className="gp-sc">
        <div className="gp-isl" />
        <div className="gp-sb">
          <span>9:41</span>
          <span>•••</span>
        </div>
        <div className="gp-hd">
          <span className="gp-back">‹</span>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="gp-logo" src="/work/gofundme/logo.png" alt="" width={472} height={162} />
          <span className="gp-u">Sign in</span>
        </div>

        {screen === "checkout" && (
          <div className="gp-body">
            <div className="gp-title">
              <b>Enter your donation for</b>
              <br />
              Help the Moore Family rebuild
            </div>
            <div className="gp-seg">
              <span className="gp-pill" />
              <span className="on">Give once</span>
              <span>
                Monthly <i className="gp-heart">♥</i>
              </span>
            </div>
            <div className="gp-amts">
              {AMOUNTS.map((a) => {
                const on = picked && a === "$50";
                return (
                  <span key={a} className={`gp-amt${on ? " on" : ""}`}>
                    {a}
                    <span className={`gp-ring${on && tap ? " tap" : on ? " out" : ""}`} />
                  </span>
                );
              })}
            </div>
            <Other />
            <div className={`gp-prompt${prompt ? " show" : ""}`}>
              <div className="gp-lav">
                <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="#4b4842" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 12.5h2.5l3 1.5h3a1.2 1.2 0 0 0 0-2.4H9" />
                  <path d="M5.5 12.5V17h-2.5v-4.5M8.5 17l4.6-.9 3.9-2.6a1.2 1.2 0 0 0-1.3-2l-2.6 1.6" />
                  <path d="M12.5 8.3s-2.6-1.5-2.6-3.3a1.4 1.4 0 0 1 2.6-.8 1.4 1.4 0 0 1 2.6.8c0 1.8-2.6 3.3-2.6 3.3z" />
                </svg>
                <span>
                  <b>Interested in giving monthly?</b>
                  Giving monthly could help the fundraiser reach their goal faster.
                  <u>Explore Giving Monthly</u>
                </span>
              </div>
            </div>
            <div className="gp-tip">
              <b>Tip GoFundMe services</b>
              <span className="gp-fine">
                GoFundMe has a 0% platform fee for organizers and relies on the generosity of donors like you to operate.
              </span>
              <span className="gp-tipv">
                <b>$ 0</b> (17%)
              </span>
              <span className="gp-slider">
                <span />
                <span />
                <span />
              </span>
              <span className="gp-u gp-c">Enter custom tip</span>
            </div>
            <div className="gp-pay">
              <b>Payment method</b>
              <div className="gp-card">
                <span className="gp-radio on" />
                <b className="gp-visa">VISA</b>•••• 1234
              </div>
            </div>
          </div>
        )}

        {screen === "before" && (
          <div className="gp-body">
            <div className="gp-title">
              Choose your donation amount for
              <br />
              <b>Help the Moore Family rebuild</b>
            </div>
            <div className="gp-seg">
              <span className="gp-pill right" />
              <span>Give once</span>
              <span className="on">
                <i className="gp-heart">♥</i> Monthly
              </span>
            </div>
            <div className="gp-amts">
              {AMOUNTS.map((a) => (
                <span key={a} className="gp-amt">
                  {a}
                </span>
              ))}
            </div>
            <Other />
            <div className="gp-pay">
              <b>Payment method</b>
              <div className="gp-card col">
                <span>
                  <span className="gp-radio on" />
                  <b className="gp-visa">VISA</b>•••• 1234
                </span>
                <span>
                  <span className="gp-radio" />
                  PayPal
                </span>
              </div>
            </div>
            <div className="gp-check">
              <span />
              Don&rsquo;t display my name publicly on the fundraiser.
            </div>
            <div className="gp-sum">
              <b>Your monthly donation</b>
              <span>
                Your donation<span>$0</span>
              </span>
              <span>
                Convenience fee (5%)<span>$0</span>
              </span>
              <span className="tot">
                Total due today<span>$0</span>
              </span>
            </div>
          </div>
        )}

        {screen === "organizer" && (
          <div className="gp-body org">
            <b className="gp-big">Edit fundraiser</b>
            <div className="gp-tabs">
              <span>Details</span>
              <span className="on">Settings</span>
              <span>Team</span>
            </div>
            <span className="gp-sec">Fundraiser page</span>
            {[
              ["Allow donations on fundraiser", true],
              ["Allow recurring donations", picked],
              ["Allow words of support", false],
              ["Allow fundraiser discovery", false],
            ].map(([label, on]) => (
              <div key={label as string} className="gp-tg">
                {label}
                <span className={`gp-track${on ? " on" : ""}`}>
                  <span />
                </span>
              </div>
            ))}
            <span className="gp-sec plain">Recent donations</span>
            {[
              ["JR", "$25 · just now", picked],
              ["MK", "$100 · 2 hrs ago", false],
              ["AL", "$15 · yesterday", picked],
            ].map(([i, amt, show]) => (
              <div key={i as string} className="gp-don">
                <span className="gp-av">{i}</span>
                <span className="gp-grow">{amt}</span>
                <span className={`gp-tag${show ? " show" : ""}`}>Monthly</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function Other() {
  return (
    <div className="gp-other">
      <span>$&nbsp;&nbsp;Other amount</span>
      <b>USD</b>
    </div>
  );
}

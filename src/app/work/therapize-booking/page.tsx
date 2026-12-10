import type { Metadata } from "next";
import Link from "next/link";
import { Poppins } from "next/font/google";
import { SectionTabs } from "@/components/home/SectionTabs";
import { Sidebar } from "@/components/home/Sidebar";
import { Main } from "@/components/tz-booking/Main";
import { Main2 } from "@/components/tz-booking/Main2";
import { Main3 } from "@/components/tz-booking/Main3";
import "../../home.css";
import "../gofundme/case.css";
import "./booking.css";

// Phone screens use Poppins, the geometric sans of the mobile booking pattern.
const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-poppins" });

export const metadata: Metadata = {
  title: "Therapize: turning one-time bookings into recurring purchases",
  description: "A repeat-booking redesign for Therapize: one weekly booking for the whole care plan instead of a new checkout every session.",
};

// Therapize repeat-booking case study, inside the homepage shell, laid out
// like the Housecall Pro case. The sections come from the design canvas,
// converted by dc2tsx.py into components/tz-booking.
const TABS = [
  { id: "overview", label: "Overview" },
  { id: "challenge", label: "Challenge" },
  { id: "before", label: "Before" },
  { id: "process", label: "Process" },
  { id: "decisions", label: "Decisions" },
  { id: "versions", label: "Versions" },
  { id: "final", label: "Final design" },
  { id: "impact", label: "Impact" },
];

export default function TherapizeBookingCase() {
  return (
    <div className="home">
      <div className="shell">
        <Sidebar />
        <main id="content" tabIndex={-1} className={`main cs tzb-page ${poppins.variable}`}>
          <SectionTabs
            tabs={TABS}
            lead={
              <Link href="/#therapize" className="cs-back">
                <span aria-hidden="true">←</span> Work
              </Link>
            }
          />
          <Main />
          <Main2 />
          <Main3 />
          <Link href="/work/hcp-funding" className="cs-next">
            <span className="cs-cap">Next case study</span>
            <span className="cs-next-t">
              Housecall Pro <span className="arr" aria-hidden="true">→</span>
            </span>
          </Link>
        </main>
      </div>
    </div>
  );
}
